import { editAddsNoJobTime, latestQueueEdit, type FullbayEditBatch, type FullbayQueueEdit, type FullbayQueueRequest } from "@/lib/fullbay-edit-queue";
import { isStaleMoveTimeQueueEdit, moveTimeLeftoversApplied } from "@/lib/move-time";
import { buildNonProEdit } from "@/lib/nonpro";
import type { DayReport, Decision, Finding, NonProEditPayload, NonProRemainder } from "@/lib/types";

/** Decisions represented by one submit: queued edits plus decided rejects. */
export function decisionsFromQueueRequest(request: FullbayQueueRequest, reports: DayReport[]): Record<string, Decision> {
  const batch: FullbayEditBatch = {
    id: "submit-preview",
    submittedAt: request.submittedAt,
    shopId: request.shopId,
    days: request.days,
    edits: request.edits,
    decided: request.decided,
  };
  return withRecordedDecisions({}, [batch], reports);
}

/**
 * Decisions the Summary, Review, and day punches should use.
 * A finding with no decision in this browser takes the latest recorded batch
 * decision from the Fullbay queue. A decision already in this browser wins,
 * so an unsaved change still previews on top.
 * Rejected lines, and lines that add no job time, contribute a reject.
 */
export function withRecordedDecisions(
  local: Record<string, Decision>,
  batches: FullbayEditBatch[],
  reports: DayReport[],
): Record<string, Decision> {
  const findings = new Map<string, Finding>();
  for (const report of reports) {
    for (const finding of report.findings) findings.set(finding.id, finding);
  }
  const leftoversOpen = moveTimeLeftoversApplied(reports);
  const recorded: Record<string, Decision> = {};
  for (const findingId of mentionedFindingIds(batches)) {
    if (local[findingId]) continue;
    const decision = recordedDecision(batches, findingId, findings.get(findingId), leftoversOpen);
    if (decision) recorded[findingId] = decision;
  }
  return { ...recorded, ...local };
}

function mentionedFindingIds(batches: FullbayEditBatch[]): Set<string> {
  const ids = new Set<string>();
  for (const batch of batches) {
    for (const edit of batch.edits) ids.add(edit.findingId);
    for (const item of batch.decided ?? []) ids.add(item.findingId);
  }
  return ids;
}

function recordedDecision(
  batches: FullbayEditBatch[],
  findingId: string,
  finding: Finding | undefined,
  leftoversOpen: boolean,
): Decision | null {
  const edit = latestQueueEdit(batches, findingId);
  const editBatch = edit ? batchContaining(batches, edit) : null;
  const decidedOnly = newestDecidedOnly(batches, findingId);
  const editIsLatest = edit != null && editBatch != null && (decidedOnly == null || !isNewer(decidedOnly, editBatch));
  if (editIsLatest && edit) {
    if (isStaleMoveTimeQueueEdit(edit, leftoversOpen)) return null;
    if (edit.status === "rejected" || edit.status === "failed" || editAddsNoJobTime(edit)) return rejectDecision(finding);
    return decisionFromEdit(edit, finding);
  }
  if (decidedOnly) return rejectDecision(finding);
  return null;
}

/** Newest batch that records this finding as decided and does not queue an edit for it. That is a reject. */
function newestDecidedOnly(batches: FullbayEditBatch[], findingId: string): FullbayEditBatch | null {
  let best: FullbayEditBatch | null = null;
  for (const batch of batches) {
    if (batch.edits.some((edit) => edit.findingId === findingId)) continue;
    if (!(batch.decided ?? []).some((item) => item.findingId === findingId)) continue;
    if (!best || isNewer(batch, best)) best = batch;
  }
  return best;
}

function batchContaining(batches: FullbayEditBatch[], edit: FullbayQueueEdit): FullbayEditBatch | null {
  return batches.find((batch) => batch.edits.includes(edit)) ?? null;
}

/** Same order as latestQueueEdit: later submittedAt, then later id. */
function isNewer(a: FullbayEditBatch, b: FullbayEditBatch): boolean {
  if (a.submittedAt !== b.submittedAt) return a.submittedAt > b.submittedAt;
  return a.id > b.id;
}

function rejectDecision(finding: Finding | undefined): Decision {
  if (finding?.nonPro) return { kind: "reject", start: "", end: "", nonProEditType: "keep" };
  return { kind: "reject", start: "", end: "" };
}

function decisionFromEdit(edit: FullbayQueueEdit, finding: Finding | undefined): Decision | null {
  if (finding?.nonPro) {
    if (!edit.nonPro || edit.nonPro.editType === "keep") return rejectDecision(finding);
    const decision = withCorrections(decisionFromNonPro(edit, finding), edit);
    const built = buildNonProEdit(finding, decision);
    return built.ok ? decision : null;
  }
  return withCorrections(clockDecision(edit), edit);
}

function clockDecision(edit: FullbayQueueEdit): Decision {
  const creditedMinutes = Number.isFinite(edit.minutes) && edit.minutes >= 0 ? edit.minutes : undefined;
  if (edit.decision === "override") {
    return {
      kind: "override",
      start: edit.newClockIn,
      end: edit.newClockOut,
      ...(creditedMinutes != null ? { creditedMinutes } : {}),
    };
  }
  return { kind: "accept", start: "", end: "", ...(creditedMinutes != null ? { creditedMinutes } : {}) };
}

function withCorrections(decision: Decision, edit: FullbayQueueEdit): Decision {
  const corrections = edit.corrections;
  if (!corrections || corrections.length === 0) return decision;
  const shiftOut = corrections.find((item) => item.type === "clock_out")?.newTime ?? "";
  const soOut = corrections.find((item) => item.type === "so_out")?.newTime ?? "";
  if (!shiftOut && !soOut) return decision;
  return {
    ...decision,
    ...(shiftOut ? { shiftClockOut: shiftOut } : {}),
    soClockOut: soOut || shiftOut,
  };
}

function decisionFromNonPro(edit: FullbayQueueEdit, finding: Finding): Decision {
  const payload = edit.nonPro as NonProEditPayload;
  const kind = edit.decision === "override" ? "override" : "accept";
  const base: Decision = { kind, start: "", end: "", nonProEditType: payload.editType };
  const row = payload.rows[0];
  const next = payload.rows[1];
  if (payload.editType === "extend_prev_out") return { ...base, end: row?.newClockOut ?? "" };
  if (payload.editType === "move_next_in") return { ...base, start: row?.newClockIn ?? "" };
  if (payload.editType === "split") {
    const prevOut = row?.newClockOut ?? "";
    const nextIn = next?.newClockIn ?? prevOut;
    return nextIn && nextIn !== prevOut ? { ...base, split: prevOut, end: nextIn } : { ...base, split: prevOut };
  }
  if (payload.editType === "partial") {
    const remainder = partialRemainder(payload, finding);
    return {
      ...base,
      start: payload.keptClockIn ?? "",
      end: payload.keptClockOut ?? "",
      ...(remainder ? { nonProRemainder: remainder } : {}),
    };
  }
  if (payload.editType === "move_to_so") {
    return {
      ...base,
      start: row?.newClockIn ?? "",
      end: row?.newClockOut ?? "",
      targetOrderId: row?.orderId ?? edit.orderId,
    };
  }
  return base;
}

function partialRemainder(payload: NonProEditPayload, finding: Finding): NonProRemainder | null {
  const previous = finding.nonPro?.previous;
  const next = finding.nonPro?.next;
  const touchesPrev = previous
    ? payload.rows.some((row) => row.orderId === previous.orderId && row.clockIn === previous.clockIn && row.newClockOut !== row.clockOut)
    : false;
  const touchesNext = next
    ? payload.rows.some((row) => row.orderId === next.orderId && row.clockOut === next.clockOut && row.newClockIn !== row.clockIn)
    : false;
  if (touchesPrev && touchesNext) return "both";
  if (touchesPrev) return "previous";
  if (touchesNext) return "next";
  return null;
}
