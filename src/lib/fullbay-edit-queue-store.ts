import { mkdir, rename, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { liveDataPath, readStoredJson, seedDataPath } from "@/lib/durable-file";
import { applyConfirmations, latestQueueEdit, rejectFailureInQueue, submitRefusal, supersedeStaleCodyEdit, type FullbayConfirmResult, type FullbayEditBatch, type FullbayQueueEdit, type FullbayQueueRequest } from "@/lib/fullbay-edit-queue";
import { withoutStaleMoveTimeEdits } from "@/lib/move-time";
import { readMoveTimeLeftovers } from "@/lib/move-time-store";
import { readSignoffs } from "@/lib/signoff-store";

let writeChain: Promise<unknown> = Promise.resolve();

export function queueFilePath(): string {
  return liveDataPath(process.env.FULLBAY_EDIT_QUEUE_PATH, "fullbay-edit-queue.json");
}

export function queueSeedPath(): string {
  return seedDataPath(process.env.FULLBAY_EDIT_QUEUE_SEED_PATH, "fullbay-edit-queue.seed.json");
}

/** When FULLBAY_EDIT_QUEUE_TOKEN is unset, the demo queue stays open. POST and confirm send x-fullbay-edit-token when it is set. */
export function queueAuthorized(request: Request): boolean {
  const token = process.env.FULLBAY_EDIT_QUEUE_TOKEN;
  if (!token) return true;
  return request.headers.get("x-fullbay-edit-token") === token;
}

export async function readQueue(): Promise<FullbayEditBatch[]> {
  const parsed = await readStoredJson(queueFilePath(), queueSeedPath());
  if (!parsed || typeof parsed !== "object") return [];
  const batches = (parsed as { batches?: FullbayEditBatch[] }).batches;
  return Array.isArray(batches) ? batches : [];
}

export async function enqueueBatch(request: FullbayQueueRequest, id = crypto.randomUUID()): Promise<FullbayEditBatch> {
  const batch: FullbayEditBatch = { id, ...request, days: [...request.days].sort() };
  await withQueueLock(async () => {
    const batches = await readQueue();
    batches.push(batch);
    await writeQueue(batches);
  });
  return batch;
}

/**
 * When move-time leftovers are open, mark Cody's pending edit in batch 4d4ebbfa superseded
 * and return the queue. A queue that is already marked is left in place.
 */
export async function supersedeMoveTimePending(): Promise<FullbayEditBatch[]> {
  return withQueueLock(async () => {
    const batches = await readQueue();
    if ((await readMoveTimeLeftovers()).length === 0) return batches;
    const superseded = supersedeStaleCodyEdit(batches);
    if (!superseded.changed) return batches;
    await writeQueue(superseded.batches);
    return superseded.batches;
  });
}

/** Writes a batch only when none of its shop days are signed off or already queued. */
export async function enqueueIfAllowed(
  request: FullbayQueueRequest,
  id = crypto.randomUUID(),
): Promise<{ ok: true; batch: FullbayEditBatch } | { ok: false; error: string }> {
  const batch: FullbayEditBatch = { id, ...request, days: [...request.days].sort() };
  return withQueueLock(async () => {
    let batches = await readQueue();
    const leftoversOpen = (await readMoveTimeLeftovers()).length > 0;
    if (leftoversOpen) {
      const superseded = supersedeStaleCodyEdit(batches);
      if (superseded.changed) {
        batches = superseded.batches;
        await writeQueue(batches);
      }
    }
    const signoffs = await readSignoffs();
    const refusal = submitRefusal(withoutStaleMoveTimeEdits(batches, leftoversOpen), signoffs, batch);
    if (refusal) return { ok: false, error: refusal };
    batches.push(batch);
    await writeQueue(batches);
    return { ok: true, batch };
  });
}

/**
 * Appends one pending resubmission for a line whose latest status is still failed.
 * Does not apply the submit lock: the day was already submitted, and this is the manager's call.
 */
export async function enqueueManagerDecision(
  findingId: string,
  build: (failed: FullbayQueueEdit) => { ok: true; edit: FullbayQueueEdit } | { ok: false; error: string },
  now: string,
): Promise<{ ok: true; batch: FullbayEditBatch } | { ok: false; status: number; error: string }> {
  if (Number.isNaN(Date.parse(now))) return { ok: false, status: 400, error: "now must be an ISO timestamp." };
  return withQueueLock(async () => {
    const batches = await readQueue();
    const latest = latestQueueEdit(batches, findingId);
    if (!latest) return { ok: false, status: 404, error: "That line is not in the apply queue." };
    if (latest.status !== "failed") return { ok: false, status: 409, error: "Only a failed Fullbay line can take a manager decision." };
    const built = build(latest);
    if (!built.ok) return { ok: false, status: 400, error: built.error };
    const batch: FullbayEditBatch = {
      id: crypto.randomUUID(),
      submittedAt: now,
      shopId: latest.shopId,
      days: [latest.day],
      edits: [built.edit],
      decided: [],
    };
    batches.push(batch);
    await writeQueue(batches);
    return { ok: true, batch };
  });
}

/** Records a manager rejection of a failed line. Fullbay is left unchanged. */
export async function rejectFailedEdit(
  findingId: string,
  by: string,
  now: string,
): Promise<{ ok: true; batch: FullbayEditBatch } | { ok: false; status: number; error: string }> {
  return withQueueLock(async () => {
    const batches = await readQueue();
    const rejected = rejectFailureInQueue(batches, findingId, by, now);
    if (!rejected.ok) {
      const status = rejected.error === "That line is not in the apply queue." ? 404 : 409;
      return { ok: false, status, error: rejected.error };
    }
    await writeQueue(rejected.batches);
    return { ok: true, batch: rejected.batch };
  });
}

export async function confirmQueuedBatch(
  batchId: string,
  results: FullbayConfirmResult[],
  now: string,
): Promise<{ ok: true; batch: FullbayEditBatch } | { ok: false; status: number; error: string }> {
  return withQueueLock(async () => {
    let batches = await readQueue();
    if ((await readMoveTimeLeftovers()).length > 0) {
      const superseded = supersedeStaleCodyEdit(batches);
      if (superseded.changed) {
        batches = superseded.batches;
        await writeQueue(batches);
      }
    }
    const index = batches.findIndex((batch) => batch.id === batchId);
    const current = index >= 0 ? batches[index] : undefined;
    if (!current) return { ok: false, status: 404, error: "Batch not found." };
    const applied = applyConfirmations(current, results, now);
    if (!applied.ok) return { ok: false, status: 400, error: applied.error };
    batches[index] = applied.batch;
    await writeQueue(batches);
    return { ok: true, batch: applied.batch };
  });
}

/**
 * Insert a batch by id, or replace the batch that already has that id.
 * Does not check sign-off, and the caller must not fire the submit webhook.
 */
export async function upsertQueuedBatches(
  incoming: FullbayEditBatch[],
): Promise<{ upserted: Array<{ id: string; action: "inserted" | "updated" }> }> {
  return withQueueLock(async () => {
    const batches = await readQueue();
    const upserted: Array<{ id: string; action: "inserted" | "updated" }> = [];
    for (const batch of incoming) {
      const index = batches.findIndex((item) => item.id === batch.id);
      if (index >= 0) {
        batches[index] = batch;
        upserted.push({ id: batch.id, action: "updated" });
      } else {
        batches.push(batch);
        upserted.push({ id: batch.id, action: "inserted" });
      }
    }
    await writeQueue(batches);
    return { upserted };
  });
}

async function withQueueLock<T>(work: () => Promise<T>): Promise<T> {
  const run = writeChain.then(work, work);
  writeChain = run.then(
    () => undefined,
    () => undefined,
  );
  return run;
}

async function writeQueue(batches: FullbayEditBatch[]): Promise<void> {
  const file = queueFilePath();
  await mkdir(dirname(file), { recursive: true });
  const temporary = `${file}.${process.pid}.tmp`;
  await writeFile(/* turbopackIgnore: true */ temporary, `${JSON.stringify({ batches }, null, 2)}\n`);
  await rename(temporary, file);
}
