import {
  managerCallSummary,
  type FullbayEditBatch,
  type FullbayQueueEdit,
  type ManagerCall,
} from "@/lib/fullbay-edit-queue";
import { buildNonProEdit, normalizeOrderId } from "@/lib/nonpro";
import type { DayReport, Finding, NonProEditPayload, NonProNeighbor, ShopId } from "@/lib/types";
import { formatClock, parseClock } from "@/lib/time";

const ATTENDANCE = /non[-\s]?pro|shop\s*meeting|attendance/i;

/** One service-order punch a manager call can extend, move, or overlap. */
export interface ManagerPunch {
  orderId: string;
  work: string;
  shopId: ShopId;
  clockIn: string;
  clockOut: string;
}

export interface ManagerCallContext {
  suggestion: string;
  /** Gap or attendance window the choice edits. */
  span: { start: string; end: string };
  /** Non-Pro, Shop Meeting, or attendance punch. Absent when this line has none. */
  attendance: { start: string; end: string; label: string } | null;
  previous: ManagerPunch | null;
  next: ManagerPunch | null;
  punches: ManagerPunch[];
  orders: { orderId: string; work: string; shopId: ShopId }[];
}

export interface NeedsDecisionFinding {
  findingId: string;
  shopId: ShopId;
  shop: string;
  day: string;
  tech: string;
  so: string;
  applyNote: string | null;
  failedAt: string | null;
}

/** Open failures, oldest first. A newer pending or rejected edit for the same finding is not listed. */
export function needsDecisionFindings(batches: FullbayEditBatch[]): NeedsDecisionFinding[] {
  const latest = new Map<string, { edit: FullbayQueueEdit; submittedAt: string; id: string }>();
  for (const batch of batches) {
    for (const edit of batch.edits) {
      const current = latest.get(edit.findingId);
      const newer =
        !current ||
        batch.submittedAt > current.submittedAt ||
        (batch.submittedAt === current.submittedAt && batch.id > current.id);
      if (newer) latest.set(edit.findingId, { edit, submittedAt: batch.submittedAt, id: batch.id });
    }
  }
  const open: NeedsDecisionFinding[] = [];
  for (const { edit } of latest.values()) {
    if (edit.status !== "failed") continue;
    open.push({
      findingId: edit.findingId,
      shopId: edit.shopId,
      shop: edit.shopName,
      day: edit.day,
      tech: edit.techName,
      so: edit.orderId,
      applyNote: edit.applyNote,
      failedAt: edit.failedAt ?? null,
    });
  }
  open.sort((a, b) => {
    const aAt = a.failedAt ?? "";
    const bAt = b.failedAt ?? "";
    if (aAt !== bAt) return aAt < bAt ? -1 : 1;
    if (a.day !== b.day) return a.day < b.day ? -1 : 1;
    return a.tech.localeCompare(b.tech);
  });
  return open;
}

export function shopDayNeedsCall(batches: FullbayEditBatch[], day: string, shopIds: ShopId[]): boolean {
  return needsDecisionFindings(batches).some((item) => item.day === day && shopIds.includes(item.shopId));
}

/** Neighbors and punches for the choices on one finding. */
export function managerCallContext(report: DayReport, finding: Finding): ManagerCallContext {
  const suggestion = finding.recommendation?.summary ?? finding.suggested ?? "No edit.";
  const span = { start: hhmm(finding.start), end: hhmm(finding.end) };
  const attendance = attendanceSpan(finding);
  const punches = punchesFor(report, finding);
  const windowStart = attendance?.start ?? span.start;
  const windowEnd = attendance?.end ?? span.end;
  const previous = (finding.nonPro?.previous ? asPunch(finding.nonPro.previous) : null) ?? neighborBefore(punches, windowStart);
  const next = (finding.nonPro?.next ? asPunch(finding.nonPro.next) : null) ?? neighborAfter(punches, windowEnd);
  return {
    suggestion,
    span,
    attendance,
    previous,
    next,
    punches,
    orders: ordersFor(report, finding, punches),
  };
}

/** Context from the queued clocks when the finding is not on a loaded day. Overlap checks then have nothing to hit. */
export function contextForEdit(reports: DayReport[], edit: FullbayQueueEdit): ManagerCallContext {
  const report = reports.find((item) => item.day === edit.day && item.shopId === edit.shopId);
  const finding = report?.findings.find((item) => item.id === edit.findingId);
  if (report && finding) return managerCallContext(report, finding);
  return {
    suggestion: edit.work,
    span: { start: hhmm(edit.newClockIn), end: hhmm(edit.newClockOut) },
    attendance: null,
    previous: null,
    next: null,
    punches: [],
    orders: [],
  };
}

/**
 * A pending resubmission for one failed line.
 * Extend, trim, and move reuse the Non-Pro overlap rules when this day has punches.
 * Custom text does not move a clock, so it has no overlap check.
 */
export function buildManagerResubmission(
  failed: FullbayQueueEdit,
  call: ManagerCall,
  context: ManagerCallContext,
): { ok: true; edit: FullbayQueueEdit } | { ok: false; error: string } {
  if (failed.status !== "failed") return { ok: false, error: "Only a failed Fullbay line can take a manager decision." };
  if (call.type === "extend_prev_out") return buildExtend(failed, call, context);
  if (call.type === "trim_attendance_move_next_in") return buildTrim(failed, call, context);
  if (call.type === "move_nonpro_to_so") return buildMove(failed, call, context);
  return buildCustom(failed, call);
}

function buildExtend(
  failed: FullbayQueueEdit,
  call: ManagerCall,
  context: ManagerCallContext,
): { ok: true; edit: FullbayQueueEdit } | { ok: false; error: string } {
  const time = call.time ?? "";
  if (!parseClock(time)) return { ok: false, error: "Enter the new clock-out as HH:MM." };
  const previous = context.previous;
  if (!previous) return { ok: false, error: "There is no earlier service order that can take this span." };
  const finding = syntheticFinding(failed, context, context.span);
  const built = buildNonProEdit(finding, { kind: "accept", start: "", end: time, nonProEditType: "extend_prev_out" });
  if (!built.ok) return built;
  return {
    ok: true,
    edit: pendingFrom(failed, {
      orderId: previous.orderId,
      work: previous.work || failed.work,
      newClockIn: hhmm(previous.clockIn),
      newClockOut: time,
      minutes: built.minutes,
      nonPro: built.payload,
      managerCall: { type: "extend_prev_out", time },
    }),
  };
}

function buildTrim(
  failed: FullbayQueueEdit,
  call: ManagerCall,
  context: ManagerCallContext,
): { ok: true; edit: FullbayQueueEdit } | { ok: false; error: string } {
  const time = call.time ?? "";
  if (!parseClock(time)) return { ok: false, error: "Enter the new Clock In as HH:MM." };
  if (call.attendance !== "delete" && call.attendance !== "trim") {
    return { ok: false, error: "Choose delete or trim for the attendance punch." };
  }
  const next = context.next;
  if (!next) return { ok: false, error: "There is no later service order whose Clock In can move." };
  const span = context.attendance ?? context.span;
  if (call.attendance === "trim" && !context.attendance) {
    return { ok: false, error: "This line has no Non-Pro, Shop Meeting, or attendance punch to trim." };
  }
  if (call.attendance === "delete") return buildDelete(failed, time, next, span, context);
  const finding = syntheticFinding(failed, context, span);
  const built = buildNonProEdit(finding, { kind: "accept", start: time, end: "", nonProEditType: "move_next_in" });
  if (!built.ok) return built;
  if (!built.payload.keptClockIn || !built.payload.keptClockOut) {
    return { ok: false, error: "Leave at least one minute of the attendance punch, or choose delete." };
  }
  return {
    ok: true,
    edit: pendingFrom(failed, {
      orderId: next.orderId,
      work: next.work || failed.work,
      newClockIn: time,
      newClockOut: hhmm(next.clockOut),
      minutes: built.minutes,
      nonPro: built.payload,
      managerCall: { type: "trim_attendance_move_next_in", time, attendance: "trim" },
    }),
  };
}

function buildDelete(
  failed: FullbayQueueEdit,
  time: string,
  next: ManagerPunch,
  span: { start: string; end: string },
  context: ManagerCallContext,
): { ok: true; edit: FullbayQueueEdit } | { ok: false; error: string } {
  const timeMin = parseClock(time);
  const outMin = parseClock(next.clockOut);
  if (timeMin == null || outMin == null || timeMin >= outMin) {
    return { ok: false, error: "The new Clock In has to be before that service order's clock-out." };
  }
  const overlap = overlapMessage(time, hhmm(next.clockOut), next, context.punches);
  if (overlap) return { ok: false, error: overlap };
  const nextIn = parseClock(next.clockIn);
  const added = nextIn == null ? 0 : Math.max(0, nextIn - timeMin);
  const payload: NonProEditPayload = {
    editType: "move_next_in",
    originalClockIn: span.start,
    originalClockOut: span.end,
    rows: [
      {
        orderId: next.orderId,
        work: next.work,
        shopId: next.shopId,
        clockIn: hhmm(next.clockIn),
        clockOut: hhmm(next.clockOut),
        newClockIn: time,
        newClockOut: hhmm(next.clockOut),
      },
    ],
  };
  return {
    ok: true,
    edit: pendingFrom(failed, {
      orderId: next.orderId,
      work: next.work || failed.work,
      newClockIn: time,
      newClockOut: hhmm(next.clockOut),
      minutes: added,
      nonPro: payload,
      managerCall: { type: "trim_attendance_move_next_in", time, attendance: "delete" },
    }),
  };
}

function buildMove(
  failed: FullbayQueueEdit,
  call: ManagerCall,
  context: ManagerCallContext,
): { ok: true; edit: FullbayQueueEdit } | { ok: false; error: string } {
  const orderId = normalizeOrderId(call.orderId ?? "");
  if (!orderId) return { ok: false, error: "Enter a service order number such as D-90273." };
  const span = context.attendance ?? context.span;
  const known = context.orders.find((order) => order.orderId === orderId);
  const finding = syntheticFinding(failed, context, span);
  const built = buildNonProEdit(finding, {
    kind: "accept",
    start: span.start,
    end: span.end,
    nonProEditType: "move_to_so",
    targetOrderId: orderId,
  });
  if (!built.ok) return built;
  const startMin = parseClock(span.start);
  const endMin = parseClock(span.end);
  const minutes = startMin != null && endMin != null && endMin > startMin ? endMin - startMin : built.minutes;
  return {
    ok: true,
    edit: pendingFrom(failed, {
      orderId,
      work: known?.work || failed.work,
      newClockIn: span.start,
      newClockOut: span.end,
      minutes,
      nonPro: built.payload,
      managerCall: { type: "move_nonpro_to_so", orderId },
    }),
  };
}

function buildCustom(failed: FullbayQueueEdit, call: ManagerCall): { ok: true; edit: FullbayQueueEdit } | { ok: false; error: string } {
  const text = call.text?.trim() ?? "";
  if (text.length === 0) return { ok: false, error: "Write the instruction." };
  if (text.length > 2000) return { ok: false, error: "The instruction must be 2000 characters or fewer." };
  return {
    ok: true,
    edit: pendingFrom(failed, {
      managerCall: { type: "custom", text },
    }),
  };
}

function pendingFrom(
  failed: FullbayQueueEdit,
  patch: {
    orderId?: string;
    work?: string;
    newClockIn?: string;
    newClockOut?: string;
    minutes?: number;
    nonPro?: NonProEditPayload;
    managerCall: ManagerCall;
  },
): FullbayQueueEdit {
  return {
    findingId: failed.findingId,
    day: failed.day,
    shopId: failed.shopId,
    shopName: failed.shopName,
    techName: failed.techName,
    orderId: patch.orderId ?? failed.orderId,
    work: patch.work ?? failed.work,
    decision: "override",
    newClockIn: patch.newClockIn ?? failed.newClockIn,
    newClockOut: patch.newClockOut ?? failed.newClockOut,
    minutes: patch.minutes ?? failed.minutes,
    status: "pending",
    appliedAt: null,
    applyNote: null,
    managerDecision: true,
    managerCall: patch.managerCall,
    ...(patch.nonPro ? { nonPro: patch.nonPro } : {}),
  };
}

function syntheticFinding(failed: FullbayQueueEdit, context: ManagerCallContext, span: { start: string; end: string }): Finding {
  const startMin = parseClock(span.start);
  const endMin = parseClock(span.end);
  const minutes = startMin != null && endMin != null && endMin > startMin ? endMin - startMin : failed.minutes;
  return {
    id: failed.findingId,
    day: failed.day,
    shopId: failed.shopId,
    techId: "",
    kind: "gap",
    start: span.start,
    end: span.end,
    minutes,
    detail: context.suggestion,
    nonPro: {
      previous: context.previous,
      next: context.next,
      canSplit: false,
      orders: context.orders,
      punches: context.punches,
    },
    recommendation: null,
  };
}

function overlapMessage(start: string, end: string, self: ManagerPunch | null, punches: ManagerPunch[]): string | null {
  const startMin = parseClock(start);
  const endMin = parseClock(end);
  if (startMin == null || endMin == null || endMin <= startMin) return "The end has to be after the start.";
  for (const punch of punches) {
    if (self && samePunch(punch, self)) continue;
    const punchStart = parseClock(punch.clockIn);
    const punchEnd = parseClock(punch.clockOut);
    if (punchStart == null || punchEnd == null) continue;
    if (startMin < punchEnd && punchStart < endMin) {
      const work = punch.work ? ` / ${punch.work}` : "";
      return `That overlaps ${punch.orderId}${work} (${formatClock(punch.clockIn)}–${formatClock(punch.clockOut)}).`;
    }
  }
  return null;
}

function samePunch(punch: ManagerPunch, other: ManagerPunch): boolean {
  return punch.orderId === other.orderId && punch.shopId === other.shopId && punch.clockIn === other.clockIn && punch.clockOut === other.clockOut;
}

function punchesFor(report: DayReport, finding: Finding): ManagerPunch[] {
  const fromReview = finding.nonPro?.punches.map(asPunch) ?? [];
  if (fromReview.length > 0) return fromReview;
  const punches: ManagerPunch[] = [];
  for (const item of report.findings) {
    if (item.techId !== finding.techId || item.kind !== "as_is") continue;
    const parsed = orderFromDetail(item.detail);
    if (!parsed) continue;
    punches.push({ orderId: parsed.orderId, work: parsed.work, shopId: item.shopId, clockIn: hhmm(item.start), clockOut: hhmm(item.end) });
  }
  const recommendation = finding.recommendation;
  if (recommendation?.soClockIn && recommendation.soClockOut) {
    const clockIn = hhmm(recommendation.soClockIn);
    const clockOut = hhmm(recommendation.soClockOut);
    const already = punches.some((punch) => punch.orderId === recommendation.orderId && punch.clockIn === clockIn);
    if (!already) {
      punches.push({ orderId: recommendation.orderId, work: recommendation.work, shopId: finding.shopId, clockIn, clockOut });
    }
  }
  return punches;
}

function ordersFor(report: DayReport, finding: Finding, punches: ManagerPunch[]): ManagerCallContext["orders"] {
  const orders: ManagerCallContext["orders"] = [];
  const seen = new Set<string>();
  function add(orderId: string, work: string, shopId: ShopId) {
    if (seen.has(orderId)) return;
    seen.add(orderId);
    orders.push({ orderId, work, shopId });
  }
  for (const order of finding.nonPro?.orders ?? []) add(order.orderId, order.work, order.shopId);
  for (const punch of punches) add(punch.orderId, punch.work, punch.shopId);
  for (const order of report.orders) add(order.id, order.title, order.shopId);
  return orders;
}

function attendanceSpan(finding: Finding): { start: string; end: string; label: string } | null {
  if (finding.nonPro) return { start: hhmm(finding.start), end: hhmm(finding.end), label: "Non-Pro" };
  const original = finding.recommendation?.nonProChange?.original;
  if (original) return { start: hhmm(original.in), end: hhmm(original.out), label: "Non-Pro" };
  const text = `${finding.detail} ${finding.suggested ?? ""}`;
  if (ATTENDANCE.test(text)) return { start: hhmm(finding.start), end: hhmm(finding.end), label: "Attendance" };
  return null;
}

function neighborBefore(punches: ManagerPunch[], start: string): ManagerPunch | null {
  const startMin = parseClock(start);
  if (startMin == null) return null;
  let best: ManagerPunch | null = null;
  let bestEnd = -1;
  for (const punch of punches) {
    const end = parseClock(punch.clockOut);
    if (end == null || end > startMin) continue;
    if (end > bestEnd) {
      best = punch;
      bestEnd = end;
    }
  }
  return best;
}

function neighborAfter(punches: ManagerPunch[], end: string): ManagerPunch | null {
  const endMin = parseClock(end);
  if (endMin == null) return null;
  let best: ManagerPunch | null = null;
  let bestStart = Number.POSITIVE_INFINITY;
  for (const punch of punches) {
    const start = parseClock(punch.clockIn);
    if (start == null || start < endMin) continue;
    if (start < bestStart) {
      best = punch;
      bestStart = start;
    }
  }
  return best;
}

function asPunch(neighbor: NonProNeighbor): ManagerPunch {
  return {
    orderId: neighbor.orderId,
    work: neighbor.work,
    shopId: neighbor.shopId,
    clockIn: hhmm(neighbor.clockIn),
    clockOut: hhmm(neighbor.clockOut),
  };
}

function orderFromDetail(detail: string): { orderId: string; work: string } | null {
  const foreign = /^(?:Dayton|Covington|Greenville|Springfield|Mobile|Columbus)\s+/.exec(detail.trim());
  const text = foreign ? detail.trim().slice(foreign[0].length) : detail.trim();
  const match = /^([A-Za-z]{1,3}-\d+)\s*\/\s*([\s\S]+)$/.exec(text);
  if (!match) return null;
  return { orderId: match[1].toUpperCase(), work: match[2].replace(/\.\s*$/, "").trim() };
}

function hhmm(value: string): string {
  const match = /^(\d{2}:\d{2})/.exec(value.trim());
  return match?.[1] ?? value.trim();
}

export function describeManagerChoice(call: ManagerCall): string {
  return managerCallSummary(call);
}
