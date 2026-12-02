import assert from "node:assert/strict";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, it } from "node:test";
import { buildAdminPayload } from "@/lib/admin";
import {
  applyConfirmations,
  parseQueueRequest,
  parseStoredBatch,
  pendingBatches,
  reviewApplyText,
  signoffApplyBlock,
  type FullbayEditBatch,
  type FullbayQueueEdit,
} from "@/lib/fullbay-edit-queue";
import {
  buildManagerResubmission,
  needsDecisionFindings,
  shopDayNeedsCall,
  type ManagerCallContext,
  type ManagerPunch,
} from "@/lib/manager-decision";
import type { DayReport } from "@/lib/types";

const day = "2026-10-06";

function punch(orderId: string, clockIn: string, clockOut: string, work = "Work"): ManagerPunch {
  return { orderId, work, shopId: "dayton", clockIn, clockOut };
}

function context(patch: Partial<ManagerCallContext> = {}): ManagerCallContext {
  const previous = punch("D-100", "08:00", "09:00", "Brakes");
  const next = punch("D-200", "10:00", "11:00", "Oil");
  return {
    suggestion: "Extend D-100 through 10:00.",
    span: { start: "09:00", end: "10:00" },
    attendance: { start: "09:00", end: "10:00", label: "Non-Pro" },
    previous,
    next,
    punches: [previous, next],
    orders: [
      { orderId: "D-100", work: "Brakes", shopId: "dayton" },
      { orderId: "D-200", work: "Oil", shopId: "dayton" },
      { orderId: "D-300", work: "Tires", shopId: "dayton" },
    ],
    ...patch,
  };
}

function failedEdit(patch: Partial<FullbayQueueEdit> = {}): FullbayQueueEdit {
  return {
    findingId: "gap-1",
    day,
    shopId: "dayton",
    shopName: "Dayton",
    techName: "Cole Lozan",
    orderId: "D-100",
    work: "Brakes",
    decision: "accept",
    newClockIn: "09:00",
    newClockOut: "10:00",
    minutes: 60,
    status: "failed",
    appliedAt: null,
    applyNote: "Clock out overlaps the next punch",
    failedAt: "2026-10-07T12:00:00.000Z",
    ...patch,
  };
}

function batch(id: string, edits: FullbayQueueEdit[], submittedAt = "2026-10-07T12:00:00.000Z"): FullbayEditBatch {
  return { id, submittedAt, shopId: "dayton", days: [day], edits };
}

describe("manager resubmission", () => {
  it("extends the previous Out into a pending edit the operator can apply", () => {
    const built = buildManagerResubmission(failedEdit(), { type: "extend_prev_out", time: "10:00" }, context());
    assert.equal(built.ok, true);
    if (!built.ok) return;
    assert.equal(built.edit.status, "pending");
    assert.equal(built.edit.managerDecision, true);
    assert.deepEqual(built.edit.managerCall, { type: "extend_prev_out", time: "10:00" });
    assert.equal(built.edit.orderId, "D-100");
    assert.equal(built.edit.newClockIn, "08:00");
    assert.equal(built.edit.newClockOut, "10:00");
    assert.equal(built.edit.nonPro?.editType, "extend_prev_out");
    assert.equal(built.edit.decision, "override");
    const queued = batch("next", [built.edit], "2026-10-07T13:00:00.000Z");
    const pending = pendingBatches([batch("old", [failedEdit()]), queued]);
    assert.deepEqual(pending.map((item) => item.id), ["next"]);
    assert.equal(pending[0]?.edits[0]?.managerDecision, true);
    assert.equal(reviewApplyText(built.edit), "Waiting on Fullbay. Extend the previous Out to 10:00 AM.");
    assert.equal(needsDecisionFindings([batch("old", [failedEdit()]), queued]).length, 0);
  });

  it("rejects an Out that overlaps the next service order", () => {
    const overlapping = context();
    overlapping.next = punch("D-200", "09:30", "11:00", "Oil");
    overlapping.punches = [overlapping.previous!, overlapping.next];
    const built = buildManagerResubmission(failedEdit(), { type: "extend_prev_out", time: "10:00" }, overlapping);
    assert.equal(built.ok, false);
    if (built.ok) return;
    assert.match(built.error, /D-200/);
  });

  it("trims the attendance punch or deletes it and moves the next Clock In", () => {
    const trimmed = buildManagerResubmission(
      failedEdit(),
      { type: "trim_attendance_move_next_in", time: "09:30", attendance: "trim" },
      context(),
    );
    assert.equal(trimmed.ok, true);
    if (!trimmed.ok) return;
    assert.deepEqual(trimmed.edit.managerCall, { type: "trim_attendance_move_next_in", time: "09:30", attendance: "trim" });
    assert.equal(trimmed.edit.orderId, "D-200");
    assert.equal(trimmed.edit.newClockIn, "09:30");
    assert.equal(trimmed.edit.newClockOut, "11:00");
    assert.equal(trimmed.edit.nonPro?.keptClockIn, "09:00");
    assert.ok(trimmed.edit.nonPro?.keptClockOut);

    const tooEarly = buildManagerResubmission(
      failedEdit(),
      { type: "trim_attendance_move_next_in", time: "09:00", attendance: "trim" },
      context(),
    );
    assert.equal(tooEarly.ok, false);

    const removed = buildManagerResubmission(
      failedEdit(),
      { type: "trim_attendance_move_next_in", time: "09:00", attendance: "delete" },
      context(),
    );
    assert.equal(removed.ok, true);
    if (!removed.ok) return;
    assert.equal(removed.edit.managerCall?.attendance, "delete");
    assert.equal(removed.edit.nonPro?.keptClockIn, undefined);
    assert.equal(removed.edit.minutes, 60);
  });

  it("moves the Non-Pro span onto a chosen service order", () => {
    const moved = buildManagerResubmission(failedEdit(), { type: "move_nonpro_to_so", orderId: "d-300" }, context());
    assert.equal(moved.ok, true);
    if (!moved.ok) return;
    assert.equal(moved.edit.managerDecision, true);
    assert.deepEqual(moved.edit.managerCall, { type: "move_nonpro_to_so", orderId: "D-300" });
    assert.equal(moved.edit.orderId, "D-300");
    assert.equal(moved.edit.newClockIn, "09:00");
    assert.equal(moved.edit.newClockOut, "10:00");
    assert.equal(moved.edit.nonPro?.editType, "move_to_so");

    const covered = buildManagerResubmission(failedEdit(), { type: "move_nonpro_to_so", orderId: "D-100" }, {
      ...context(),
      attendance: { start: "08:30", end: "09:30", label: "Non-Pro" },
    });
    assert.equal(covered.ok, false);
    if (covered.ok) return;
    assert.match(covered.error, /D-100/);
  });

  it("sends a custom instruction without moving a clock", () => {
    const built = buildManagerResubmission(failedEdit(), { type: "custom", text: "  Leave the meeting punch. " }, context());
    assert.equal(built.ok, true);
    if (!built.ok) return;
    assert.deepEqual(built.edit.managerCall, { type: "custom", text: "Leave the meeting punch." });
    assert.equal(built.edit.newClockIn, "09:00");
    assert.equal(built.edit.newClockOut, "10:00");
    assert.equal(built.edit.managerDecision, true);
    const empty = buildManagerResubmission(failedEdit(), { type: "custom", text: "   " }, context());
    assert.equal(empty.ok, false);
  });

  it("keeps a manager resubmission on restore and stamps failedAt when Fullbay confirms a failure", () => {
    const stored = parseStoredBatch({
      id: "batch-1",
      submittedAt: "2026-10-07T13:00:00.000Z",
      shopId: "dayton",
      days: [day],
      edits: [
        {
          ...failedEdit({ status: "pending", applyNote: null, failedAt: null }),
          managerDecision: true,
          managerCall: { type: "custom", text: "Leave it on D-100 from 09:10 to 09:40." },
        },
      ],
    });
    assert.equal(stored.ok, true);
    if (!stored.ok) return;
    assert.equal(stored.value.edits[0]?.managerDecision, true);
    assert.equal(stored.value.edits[0]?.managerCall?.text, "Leave it on D-100 from 09:10 to 09:40.");

    const confirmed = applyConfirmations(
      stored.value,
      [{ findingId: "gap-1", status: "failed", applyNote: "SO is invoiced" }],
      "2026-10-07T14:00:00.000Z",
    );
    assert.equal(confirmed.ok, true);
    if (!confirmed.ok) return;
    assert.equal(confirmed.batch.edits[0]?.failedAt, "2026-10-07T14:00:00.000Z");
    assert.equal(confirmed.batch.edits[0]?.managerDecision, true);
    assert.equal(reviewApplyText(confirmed.batch.edits[0]!), "Needs your call. Fullbay shows: SO is invoiced");

    const rejectedFlag = parseQueueRequest({
      submittedAt: "2026-10-07T13:00:00.000Z",
      shopId: "dayton",
      days: [day],
      edits: [{ ...failedEdit(), managerCall: { type: "custom", text: "no flag" } }],
    });
    assert.equal(rejectedFlag.ok, false);
  });
});

describe("needs your call", () => {
  it("lists open failures and still blocks sign-off after a later batch omits the line", () => {
    const failed = failedEdit();
    const older = batch("older", [failed]);
    const newer = batch("newer", [], "2026-10-07T15:00:00.000Z");
    assert.deepEqual(needsDecisionFindings([older, newer]), [
      {
        findingId: "gap-1",
        shopId: "dayton",
        shop: "Dayton",
        day,
        tech: "Cole Lozan",
        so: "D-100",
        applyNote: "Clock out overlaps the next punch",
        failedAt: "2026-10-07T12:00:00.000Z",
      },
    ]);
    assert.equal(shopDayNeedsCall([older, newer], day, ["dayton"]), true);
    assert.match(signoffApplyBlock([older, newer], day, "dayton") ?? "", /Cole Lozan D-100 \(failed\)/);
    const decided = buildManagerResubmission(failed, { type: "custom", text: "Use 09:15." }, context());
    assert.equal(decided.ok, true);
    if (!decided.ok) return;
    const sent = batch("sent", [decided.edit], "2026-10-07T16:00:00.000Z");
    assert.equal(needsDecisionFindings([older, sent]).length, 0);
    assert.match(signoffApplyBlock([older, sent], day, "dayton") ?? "", /\(pending\)/);
  });

  it("badges the admin cell and keeps the day unsigned", () => {
    const report: DayReport = {
      day,
      shopId: "dayton",
      technicians: [{ id: "tech-1", shopId: "dayton", name: "Cole Lozan", clockedHours: 8, soHours: 7 }],
      orders: [],
      findings: [
        {
          id: "gap-1",
          day,
          shopId: "dayton",
          techId: "tech-1",
          kind: "gap",
          start: "09:00",
          end: "10:00",
          minutes: 60,
          detail: "Gap",
          recommendation: {
            orderId: "D-100",
            work: "Brakes",
            start: "09:00",
            end: "10:00",
            minutes: 60,
            summary: "Extend D-100 through 10:00.",
          },
        },
      ],
    };
    const cell = buildAdminPayload({
      today: "2026-10-09",
      start: day,
      end: day,
      reports: [report],
      batches: [batch("old", [failedEdit()])],
      signoffs: [{ day, shopId: "dayton", doneAt: "2026-10-07T18:00:00.000Z", note: null }],
      history: [],
    }).grid.shops.find((shop) => shop.id === "dayton")?.cells.find((item) => item.day === day);
    assert.equal(cell?.needsCall, 1);
    assert.equal(cell?.tone, "yellow");
    assert.equal(cell?.title, "Needs your call");
    assert.equal(cell?.signedOffAt, "2026-10-07T18:00:00.000Z");
  });
});

describe("manager decision endpoint", () => {
  const quietDay = "2026-01-15";

  it("posts a pending batch, lists the failure, and still rejects through the old route", async () => {
    const directory = mkdtempSync(join(tmpdir(), "manager-decision-"));
    const previous = {
      queue: process.env.FULLBAY_EDIT_QUEUE_PATH,
      queueSeed: process.env.FULLBAY_EDIT_QUEUE_SEED_PATH,
      signoff: process.env.SHOP_DAY_SIGNOFF_PATH,
      signoffSeed: process.env.SHOP_DAY_SIGNOFF_SEED_PATH,
      webhook: process.env.SUBMIT_WEBHOOK_URL,
    };
    process.env.FULLBAY_EDIT_QUEUE_PATH = join(directory, "queue.json");
    process.env.FULLBAY_EDIT_QUEUE_SEED_PATH = join(directory, "queue.seed.json");
    process.env.SHOP_DAY_SIGNOFF_PATH = join(directory, "signoffs.json");
    process.env.SHOP_DAY_SIGNOFF_SEED_PATH = join(directory, "signoffs.seed.json");
    delete process.env.SUBMIT_WEBHOOK_URL;
    writeFileSync(process.env.FULLBAY_EDIT_QUEUE_SEED_PATH, `${JSON.stringify({ batches: [] })}\n`);
    writeFileSync(process.env.SHOP_DAY_SIGNOFF_SEED_PATH, `${JSON.stringify({ signoffs: [] })}\n`);
    try {
      const { POST: restore } = await import("@/app/api/fullbay-edits/restore/route");
      const { POST: decide } = await import("@/app/api/fullbay-edits/manager-decision/route");
      const { POST: submit } = await import("@/app/api/fullbay-edits/route");
      const { GET: pending } = await import("@/app/api/fullbay-edits/pending/route");
      const { GET: needs } = await import("@/app/api/fullbay-edits/needs-decision/route");
      const { POST: confirm } = await import("@/app/api/fullbay-edits/confirm/route");
      const { POST: rejectFailure } = await import("@/app/api/fullbay-edits/reject-failure/route");

      const seeded = await restore(
        new Request("http://127.0.0.1/api/fullbay-edits/restore", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({
            batches: [
              {
                id: "failed-batch",
                submittedAt: "2026-10-07T12:00:00.000Z",
                shopId: "dayton",
                days: [quietDay],
                edits: [failedEdit({ day: quietDay, failedAt: undefined })],
              },
            ],
          }),
        }),
      );
      assert.equal(seeded.status, 200);

      const open = await needs();
      const openBody = (await open.json()) as { findings: { findingId: string; applyNote: string; failedAt: string | null; so: string }[] };
      assert.equal(openBody.findings.length, 1);
      assert.equal(openBody.findings[0]?.findingId, "gap-1");
      assert.equal(openBody.findings[0]?.so, "D-100");
      assert.equal(openBody.findings[0]?.applyNote, "Clock out overlaps the next punch");
      assert.equal(openBody.findings[0]?.failedAt, null);

      const missingPrevious = await decide(
        new Request("http://127.0.0.1/api/fullbay-edits/manager-decision", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ findingId: "gap-1", type: "extend_prev_out", time: "10:00" }),
        }),
      );
      assert.equal(missingPrevious.status, 400);

      const blocked = await submit(
        new Request("http://127.0.0.1/api/fullbay-edits", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({
            submittedAt: "2026-10-07T12:30:00.000Z",
            shopId: "dayton",
            days: [quietDay],
            edits: [{ ...failedEdit({ day: quietDay }), status: undefined, managerDecision: true, managerCall: { type: "custom", text: "no" } }],
          }),
        }),
      );
      assert.equal(blocked.status, 400);

      const sent = await decide(
        new Request("http://127.0.0.1/api/fullbay-edits/manager-decision", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ findingId: "gap-1", type: "custom", text: "Leave the meeting punch and add 09:10-09:40 on D-100." }),
        }),
      );
      assert.equal(sent.status, 200);
      const sentBody = (await sent.json()) as { batch: FullbayEditBatch; autoSignedOff: unknown[] };
      assert.deepEqual(sentBody.autoSignedOff, []);
      const resent = sentBody.batch.edits[0];
      assert.equal(resent?.managerDecision, true);
      assert.equal(resent?.status, "pending");
      assert.deepEqual(resent?.managerCall, {
        type: "custom",
        text: "Leave the meeting punch and add 09:10-09:40 on D-100.",
      });
      assert.equal(resent?.findingId, "gap-1");
      assert.equal(resent?.newClockIn, "09:00");
      assert.equal(resent?.newClockOut, "10:00");

      const waiting = await pending();
      const waitingBody = (await waiting.json()) as { batches: FullbayEditBatch[] };
      const listed = waitingBody.batches.find((item) => item.id === sentBody.batch.id);
      assert.equal(listed?.edits[0]?.managerDecision, true);
      assert.deepEqual(listed?.edits[0]?.managerCall, resent?.managerCall);
      const cleared = await needs();
      const clearedBody = (await cleared.json()) as { findings: unknown[] };
      assert.deepEqual(clearedBody.findings, []);

      const again = await confirm(
        new Request("http://127.0.0.1/api/fullbay-edits/confirm", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({
            batchId: sentBody.batch.id,
            results: [{ findingId: "gap-1", status: "failed", applyNote: "Still overlaps" }],
          }),
        }),
      );
      assert.equal(again.status, 200);
      const againBody = (await again.json()) as { batch: FullbayEditBatch };
      assert.equal(againBody.batch.edits[0]?.failedAt != null, true);
      assert.equal(againBody.batch.edits[0]?.managerDecision, true);

      const retry = await submit(
        new Request("http://127.0.0.1/api/fullbay-edits", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({
            submittedAt: new Date(Date.now() + 60 * 60 * 1000).toISOString(),
            shopId: "dayton",
            days: [quietDay],
            edits: [
              {
                findingId: "gap-1",
                day: quietDay,
                shopId: "dayton",
                techName: "Cole Lozan",
                orderId: "D-100",
                work: "Brakes",
                decision: "override",
                newClockIn: "09:05",
                newClockOut: "09:50",
                minutes: 45,
              },
            ],
            decided: [{ findingId: "gap-1", day: quietDay, shopId: "dayton" }],
          }),
        }),
      );
      assert.equal(retry.status, 200);

      const rejected = await rejectFailure(
        new Request("http://127.0.0.1/api/fullbay-edits/reject-failure", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ findingId: "not-this-one" }),
        }),
      );
      assert.equal(rejected.status, 404);

      const failedAgain = await confirm(
        new Request("http://127.0.0.1/api/fullbay-edits/confirm", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({
            batchId: ((await retry.json()) as { id: string }).id,
            results: [{ findingId: "gap-1", status: "failed", applyNote: "nope" }],
          }),
        }),
      );
      assert.equal(failedAgain.status, 200);
      const failedBody = (await failedAgain.json()) as { batch: { id: string } };
      const leave = await rejectFailure(
        new Request("http://127.0.0.1/api/fullbay-edits/reject-failure", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ findingId: "gap-1" }),
        }),
      );
      assert.equal(leave.status, 200);
      const leaveBody = (await leave.json()) as { batch: FullbayEditBatch };
      assert.equal(leaveBody.batch.edits.find((edit) => edit.findingId === "gap-1")?.status, "rejected");
      assert.equal(leaveBody.batch.id, failedBody.batch.id);
      const done = await needs();
      const doneBody = (await done.json()) as { findings: unknown[] };
      assert.deepEqual(doneBody.findings, []);
    } finally {
      restoreEnv("FULLBAY_EDIT_QUEUE_PATH", previous.queue);
      restoreEnv("FULLBAY_EDIT_QUEUE_SEED_PATH", previous.queueSeed);
      restoreEnv("SHOP_DAY_SIGNOFF_PATH", previous.signoff);
      restoreEnv("SHOP_DAY_SIGNOFF_SEED_PATH", previous.signoffSeed);
      restoreEnv("SUBMIT_WEBHOOK_URL", previous.webhook);
      rmSync(directory, { recursive: true, force: true });
    }
  });
});

function restoreEnv(name: string, value: string | undefined) {
  if (value === undefined) delete process.env[name];
  else process.env[name] = value;
}
