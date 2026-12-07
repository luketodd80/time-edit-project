import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { liveDataPath, seedDataPath } from "@/lib/durable-file";
import type { RecordedSignoff, ShopDayRef } from "@/lib/fullbay-edit-queue";
import { SHOPS, type ShopId } from "@/lib/types";

const DAY = /^\d{4}-\d{2}-\d{2}$/;

let writeChain: Promise<unknown> = Promise.resolve();

interface SignoffDocument {
  signoffs: RecordedSignoff[];
  removed: ShopDayRef[];
}

export function signoffFilePath(): string {
  return liveDataPath(process.env.SHOP_DAY_SIGNOFF_PATH, "shop-day-signoffs.json");
}

export function signoffSeedPath(): string {
  return seedDataPath(process.env.SHOP_DAY_SIGNOFF_SEED_PATH, "shop-day-signoffs.seed.json");
}

/**
 * Live file wins over the seed.
 * A tombstone in the file that is actually read hides that shop and day, so a reopened pair
 * does not come back from the seed when the live file is missing.
 * A sign-off written to the live file after a removal is the current row.
 */
export async function readSignoffs(): Promise<RecordedSignoff[]> {
  const live = await readSignoffDocument(signoffFilePath());
  if (live) return visibleSignoffs(live);
  const seed = await readSignoffDocument(signoffSeedPath());
  if (!seed) return [];
  return visibleSignoffs(seed);
}

/**
 * Records a sign-off for a shop and day.
 * The earliest `doneAt` wins, so a restore can send the original time and a later call does not move it forward.
 * A previous removal of this pair is cleared, so the day can be signed off again.
 */
export async function recordSignoff(day: string, shopId: ShopId, doneAt: string, note?: string | null): Promise<RecordedSignoff> {
  const run = writeChain.then(() => writeSignoff(day, shopId, doneAt, note), () => writeSignoff(day, shopId, doneAt, note));
  writeChain = run.then(
    () => undefined,
    () => undefined,
  );
  return run;
}

/** Writes each shop day that is not already signed off. Returns only the new rows. */
export async function recordAutoSignoffs(pairs: ShopDayRef[], doneAt: string, note: string): Promise<RecordedSignoff[]> {
  const run = writeChain.then(() => writeAutoSignoffs(pairs, doneAt, note), () => writeAutoSignoffs(pairs, doneAt, note));
  writeChain = run.then(
    () => undefined,
    () => undefined,
  );
  return run;
}

/**
 * Removes one shop-day sign-off.
 * When the seed still has that pair, a tombstone is stored with it so the next read, and a deploy that drops the live file, does not bring the row back.
 * Returns whether a sign-off was removed.
 */
export async function removeSignoff(day: string, shopId: ShopId): Promise<boolean> {
  const run = writeChain.then(() => writeRemoval(day, shopId), () => writeRemoval(day, shopId));
  writeChain = run.then(
    () => undefined,
    () => undefined,
  );
  return run;
}

async function writeSignoff(day: string, shopId: ShopId, doneAt: string, note?: string | null): Promise<RecordedSignoff> {
  const file = signoffFilePath();
  const signoffs = await readSignoffs();
  const live = await readSignoffDocument(file);
  const removed = withoutPair(live?.removed ?? [], day, shopId);
  const index = signoffs.findIndex((signoff) => signoff.day === day && signoff.shopId === shopId);
  const stored = storedNote(note);
  const removedChanged = hasPair(live?.removed ?? [], day, shopId);
  if (index >= 0) {
    const existing = signoffs[index]!;
    const incoming = Date.parse(doneAt);
    const current = Date.parse(existing.doneAt);
    if (Number.isNaN(incoming) || incoming >= current) {
      if (removedChanged) await persistSignoffs(file, signoffs, removed);
      await clearSeedTombstone(day, shopId);
      return existing;
    }
    const next: RecordedSignoff = { ...existing, doneAt, note: stored ?? existing.note ?? null };
    signoffs[index] = next;
    await persistSignoffs(file, signoffs, removed);
    await clearSeedTombstone(day, shopId);
    return next;
  }
  const next: RecordedSignoff = { day, shopId, doneAt, note: stored };
  signoffs.push(next);
  await persistSignoffs(file, signoffs, removed);
  await clearSeedTombstone(day, shopId);
  return next;
}

async function writeAutoSignoffs(pairs: ShopDayRef[], doneAt: string, note: string): Promise<RecordedSignoff[]> {
  const file = signoffFilePath();
  const signoffs = await readSignoffs();
  const live = await readSignoffDocument(file);
  let removed = live?.removed ?? [];
  const created: RecordedSignoff[] = [];
  for (const pair of pairs) {
    if (signoffs.some((signoff) => signoff.day === pair.day && signoff.shopId === pair.shopId)) continue;
    const next: RecordedSignoff = { day: pair.day, shopId: pair.shopId, doneAt, note: storedNote(note) };
    signoffs.push(next);
    removed = withoutPair(removed, pair.day, pair.shopId);
    created.push(next);
  }
  if (created.length === 0) return [];
  await persistSignoffs(file, signoffs, removed);
  for (const pair of created) await clearSeedTombstone(pair.day, pair.shopId);
  return created;
}

async function writeRemoval(day: string, shopId: ShopId): Promise<boolean> {
  const visible = await readSignoffs();
  if (!hasPair(visible, day, shopId)) return false;

  const livePath = signoffFilePath();
  const seedPath = signoffSeedPath();
  const live = await readSignoffDocument(livePath);
  const signoffs = withoutPair(visible, day, shopId);
  const removed = withTombstone(live?.removed ?? [], day, shopId);
  if (livePath !== seedPath) {
    const seed = await readSignoffDocument(seedPath);
    if (seed && hasPair(seed.signoffs, day, shopId)) {
      await persistSignoffs(seedPath, seed.signoffs, withTombstone(seed.removed, day, shopId));
    }
  }
  await persistSignoffs(livePath, signoffs, removed);
  return true;
}

/** A new sign-off cancels a seed tombstone so the pair behaves like any other signed-off day. */
async function clearSeedTombstone(day: string, shopId: ShopId): Promise<void> {
  const seedPath = signoffSeedPath();
  if (seedPath === signoffFilePath()) return;
  const seed = await readSignoffDocument(seedPath);
  if (!seed || !hasPair(seed.removed, day, shopId)) return;
  await persistSignoffs(seedPath, seed.signoffs, withoutPair(seed.removed, day, shopId));
}

function visibleSignoffs(document: SignoffDocument): RecordedSignoff[] {
  const removed = new Set(document.removed.map((item) => pairKey(item.day, item.shopId)));
  return document.signoffs.filter((signoff) => !removed.has(pairKey(signoff.day, signoff.shopId)));
}

async function readSignoffDocument(path: string): Promise<SignoffDocument | null> {
  try {
    const raw = await readFile(/* turbopackIgnore: true */ path, "utf8");
    return parseSignoffDocument(JSON.parse(raw) as unknown);
  } catch (error) {
    if (isMissingFile(error)) return null;
    throw error;
  }
}

function parseSignoffDocument(parsed: unknown): SignoffDocument {
  if (!parsed || typeof parsed !== "object") return { signoffs: [], removed: [] };
  const record = parsed as { signoffs?: unknown; removed?: unknown };
  const signoffs = Array.isArray(record.signoffs) ? record.signoffs.flatMap(storedSignoff) : [];
  const removed = Array.isArray(record.removed) ? record.removed.flatMap(storedShopDay) : [];
  return { signoffs, removed };
}

function storedSignoff(value: unknown): RecordedSignoff[] {
  if (!value || typeof value !== "object") return [];
  const signoff = value as { day?: unknown; shopId?: unknown; doneAt?: unknown; note?: unknown };
  if (typeof signoff.day !== "string" || !DAY.test(signoff.day)) return [];
  if (typeof signoff.shopId !== "string" || !SHOPS.some((shop) => shop.id === signoff.shopId)) return [];
  if (typeof signoff.doneAt !== "string") return [];
  return [{ day: signoff.day, shopId: signoff.shopId as ShopId, doneAt: signoff.doneAt, note: storedNote(signoff.note) }];
}

function storedShopDay(value: unknown): ShopDayRef[] {
  if (!value || typeof value !== "object") return [];
  const pair = value as { day?: unknown; shopId?: unknown };
  if (typeof pair.day !== "string" || !DAY.test(pair.day)) return [];
  if (typeof pair.shopId !== "string" || !SHOPS.some((shop) => shop.id === pair.shopId)) return [];
  return [{ day: pair.day, shopId: pair.shopId as ShopId }];
}

function storedNote(note: unknown): string | null {
  return typeof note === "string" && note.trim().length > 0 ? note.trim() : null;
}

function pairKey(day: string, shopId: string): string {
  return `${day}|${shopId}`;
}

function hasPair(items: { day: string; shopId: string }[], day: string, shopId: string): boolean {
  return items.some((item) => item.day === day && item.shopId === shopId);
}

function withoutPair<T extends { day: string; shopId: string }>(items: T[], day: string, shopId: string): T[] {
  return items.filter((item) => item.day !== day || item.shopId !== shopId);
}

function withTombstone(removed: ShopDayRef[], day: string, shopId: ShopId): ShopDayRef[] {
  if (hasPair(removed, day, shopId)) return removed;
  return [...removed, { day, shopId }];
}

async function persistSignoffs(file: string, signoffs: RecordedSignoff[], removed: ShopDayRef[]): Promise<void> {
  await mkdir(dirname(file), { recursive: true });
  const temporary = `${file}.${process.pid}.tmp`;
  const body = removed.length > 0 ? { signoffs, removed } : { signoffs };
  await writeFile(/* turbopackIgnore: true */ temporary, `${JSON.stringify(body, null, 2)}\n`);
  await rename(temporary, file);
}

function isMissingFile(error: unknown): boolean {
  return typeof error === "object" && error !== null && "code" in error && error.code === "ENOENT";
}
