import { AUTO_SIGNOFF_NOTE, isClockTime, shopDaysCovered, shopDaysToAutoSignOff, type ManagerCall, type ManagerCallType } from "@/lib/fullbay-edit-queue";
import { enqueueManagerDecision, queueAuthorized, readQueue } from "@/lib/fullbay-edit-queue-store";
import { buildManagerResubmission, contextForEdit } from "@/lib/manager-decision";
import { applyMoveTimeLeftovers } from "@/lib/move-time";
import { readMoveTimeLeftovers } from "@/lib/move-time-store";
import { withRecordedDecisions } from "@/lib/recorded-decisions";
import { overUtilizationSubmitError, requiredDecisionFindingIds } from "@/lib/review";
import { SEED } from "@/lib/seed";
import { recordAutoSignoffs } from "@/lib/signoff-store";
import { notifySubmitWebhook } from "@/lib/submit-webhook";
import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const TYPES = new Set<ManagerCallType>(["extend_prev_out", "trim_attendance_move_next_in", "move_nonpro_to_so", "custom"]);

/**
 * A branch manager's call on a failed line.
 * Every type except the reject button creates a new pending batch the operator applies like any other edit.
 */
export async function POST(request: Request) {
  if (!queueAuthorized(request)) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }
  const parsed = parseDecisionBody(body);
  if (!parsed.ok) return NextResponse.json({ ok: false, error: parsed.error }, { status: 400 });
  const reports = applyMoveTimeLeftovers(SEED, await readMoveTimeLeftovers());
  const now = new Date().toISOString();
  const queued = await readQueue();
  const stored = await enqueueManagerDecision(
    parsed.value.findingId,
    (failed) => {
      const built = buildManagerResubmission(failed, parsed.value.call, contextForEdit(reports, failed));
      if (!built.ok) return built;
      const previewBatch = {
        id: "manager-preview",
        submittedAt: now,
        shopId: built.edit.shopId,
        days: [built.edit.day],
        edits: [built.edit],
        decided: [{ findingId: built.edit.findingId, day: built.edit.day, shopId: built.edit.shopId }],
      };
      const scoped = reports.filter((report) => report.day === built.edit.day && report.shopId === built.edit.shopId);
      const preview = withRecordedDecisions({}, [...queued, previewBatch], scoped);
      const over = overUtilizationSubmitError(scoped, preview);
      if (over) return { ok: false as const, error: over };
      return built;
    },
    now,
  );
  if (!stored.ok) return NextResponse.json({ ok: false, error: stored.error }, { status: stored.status });
  const batches = await readQueue();
  const ready = shopDaysToAutoSignOff(batches, shopDaysCovered(stored.batch.shopId, stored.batch.days), (pair) =>
    requiredDecisionFindingIds(SEED, pair),
  );
  const autoSignedOff = await recordAutoSignoffs(ready, now, AUTO_SIGNOFF_NOTE);
  await notifySubmitWebhook(stored.batch);
  return NextResponse.json({ ok: true, batch: stored.batch, autoSignedOff });
}

function parseDecisionBody(body: unknown): { ok: true; value: { findingId: string; call: ManagerCall } } | { ok: false; error: string } {
  if (!body || typeof body !== "object") return { ok: false, error: "Expected a JSON object." };
  const record = body as Record<string, unknown>;
  if (typeof record.findingId !== "string" || record.findingId.trim().length === 0) {
    return { ok: false, error: "findingId is required." };
  }
  if (typeof record.type !== "string" || !TYPES.has(record.type as ManagerCallType)) {
    return { ok: false, error: "type must be extend_prev_out, trim_attendance_move_next_in, move_nonpro_to_so, or custom." };
  }
  const type = record.type as ManagerCallType;
  if (type === "custom") {
    if (typeof record.text !== "string" || record.text.trim().length === 0) return { ok: false, error: "text is required." };
    if (record.text.trim().length > 2000) return { ok: false, error: "text must be 2000 characters or fewer." };
    return { ok: true, value: { findingId: record.findingId.trim(), call: { type, text: record.text.trim() } } };
  }
  if (type === "move_nonpro_to_so") {
    if (typeof record.orderId !== "string" || record.orderId.trim().length === 0) return { ok: false, error: "orderId is required." };
    return { ok: true, value: { findingId: record.findingId.trim(), call: { type, orderId: record.orderId.trim() } } };
  }
  if (typeof record.time !== "string" || !isClockTime(record.time)) return { ok: false, error: "time must be HH:MM." };
  if (type === "extend_prev_out") {
    return { ok: true, value: { findingId: record.findingId.trim(), call: { type, time: record.time } } };
  }
  if (record.attendance !== "delete" && record.attendance !== "trim") {
    return { ok: false, error: "attendance must be delete or trim." };
  }
  return {
    ok: true,
    value: { findingId: record.findingId.trim(), call: { type, time: record.time, attendance: record.attendance } },
  };
}
