import { buildPlan, shopName, techsWithFindings } from "@/lib/review";
import { CODY_KESTER_MOVE_TIME_ID, decisionsWithoutStaleMoveTime, isMoveTimeFollowUp, isReopenedMoveTimeFinding, moveTimeLeftoversApplied, STALE_CODY_BATCH_ID, withoutStaleMoveTimeEdits } from "@/lib/move-time";
import { SHOPS, type ClockCorrection, type DayReport, type Decision, type NonProChange, type NonProEditPayload, type NonProEditType, type PlannedEdit, type ShopFilter, type ShopId, type Submission } from "@/lib/types";
import { formatClock } from "@/lib/time";

export type FullbayApplyStatus = "pending" | "applied" | "failed" | "already_done" | "not_a_gap" | "rejected" | "superseded";

/**
 * What a branch manager sends after Fullbay cannot apply a line as written.
 * `extend_prev_out` moves the previous service order's Out.
 * `trim_attendance_move_next_in` deletes or trims a Non-Pro, Shop Meeting, or attendance punch and moves the next Clock In.
 * `move_nonpro_to_so` puts that punch on a chosen service order.
 * `custom` is a free-text instruction.
 */
export type ManagerCallType = "extend_prev_out" | "trim_attendance_move_next_in" | "move_nonpro_to_so" | "custom";

export interface ManagerCall {
  type: ManagerCallType;
  /** HH:MM. The new Out, or the next job's new Clock In. */
  time?: string;
  /** `delete` removes the attendance punch. `trim` shortens it. */
  attendance?: "delete" | "trim";
  /** Service order that receives a Non-Pro punch. */
  orderId?: string;
  /** Free-text instruction. */
  text?: string;
}

/** One accepted or overridden clock edit waiting for a Fullbay Time Stamp apply. */
export interface FullbayQueueEdit {
  findingId: string;
  day: string;
  shopId: ShopId;
  shopName: string;
  techName: string;
  orderId: string;
  work: string;
  decision: "accept" | "override";
  newClockIn: string;
  newClockOut: string;
  minutes: number;
  status: FullbayApplyStatus;
  appliedAt: string | null;
  applyNote: string | null;
  /**
   * Clock times already on the Fullbay row when status is `already_done`.
   * Older saved rows omit these.
   */
  currentClockIn?: string | null;
  currentClockOut?: string | null;
  /**
   * Set when a manager rejects this failed line and leaves Fullbay unchanged.
   * Older rows omit these. `applyNote` stays the original failure note.
   */
  failureRejectedAt?: string | null;
  failureRejectedBy?: string | null;
  /**
   * Non-Pro attendance choice. Absent on older queue rows and on ordinary gap edits.
   * `keep` is not queued. `rows` lists every service-order punch this choice changes.
   */
  nonPro?: NonProEditPayload;
  /**
   * Non-Pro row shortened or removed by this same service-order edit.
   * Absent on older queue rows. `nonPro` remains the attendance-choice payload.
   */
  nonProChange?: NonProChange;
  /**
   * Forgotten clock-out. A shift clock-out correction plus an SO Out edit.
   * Older queue rows omit this.
   */
  corrections?: ClockCorrection[];
  /**
   * True when a branch manager sent this line after Fullbay could not apply the original edit.
   * Older rows omit it.
   */
  managerDecision?: boolean;
  /**
   * The call that manager made. Present when `managerDecision` is true.
   * Older rows omit it.
   */
  managerCall?: ManagerCall;
  /**
   * When this line was confirmed failed. Older failed rows omit it.
   */
  failedAt?: string | null;
}

/** A finding the manager accepted, overrode, or rejected. Undecided findings are omitted. */
export interface DecidedFinding {
  findingId: string;
  day: string;
  shopId: ShopId;
}

export interface FullbayEditBatch {
  id: string;
  submittedAt: string;
  shopId: ShopFilter;
  days: string[];
  edits: FullbayQueueEdit[];
  /** Absent on batches stored before auto sign-off. Treat a missing list as empty. */
  decided?: DecidedFinding[];
  /** Absent on older batches. A failed line rejected in the app is recorded here. */
  audit?: QueueAuditEvent[];
}

/** Who rejected a failed Fullbay line, and when. */
export interface QueueAuditEvent {
  at: string;
  by: string;
  action: "reject_failure";
  findingId: string;
  /** Original Fullbay failure note. */
  note: string | null;
}

export interface FullbayQueueRequest {
  submittedAt: string;
  shopId: ShopFilter;
  days: string[];
  edits: FullbayQueueEdit[];
  decided?: DecidedFinding[];
}

export const AUTO_SIGNOFF_NOTE = "Auto-approved after all edits applied";

export interface FullbayConfirmResult {
  findingId: string;
  /**
   * `already_done` means Fullbay is already correct, so the line is resolved rather than failed.
   * `not_a_gap` means the line was not a real gap (already correct, nothing to add). It is resolved
   * and contributes no job-time minutes.
   */
  status: "applied" | "failed" | "already_done" | "not_a_gap";
  applyNote?: string | null;
  /** Optional HH:MM times currently in Fullbay. Used when status is `already_done`. */
  currentClockIn?: string | null;
  currentClockOut?: string | null;
}

const CONFIRM_STATUSES = new Set<FullbayConfirmResult["status"]>(["applied", "failed", "already_done", "not_a_gap"]);
const APPLY_STATUSES = new Set<FullbayApplyStatus>(["pending", "applied", "failed", "already_done", "not_a_gap", "rejected", "superseded"]);

export function isConfirmStatus(value: unknown): value is FullbayConfirmResult["status"] {
  return typeof value === "string" && CONFIRM_STATUSES.has(value as FullbayConfirmResult["status"]);
}

const CLOCK = /^([01]\d|2[0-3]):[0-5]\d$/;
const DAY = /^\d{4}-\d{2}-\d{2}$/;

export function isClockTime(value: string): boolean {
  return CLOCK.test(value);
}

/** Applied, already-done, and not-a-gap edits are finished. A rejection after failure is finished too. Pending and failed still block sign-off. */
export function editIsResolved(status: FullbayApplyStatus): boolean {
  return status === "applied" || status === "already_done" || status === "not_a_gap" || status === "rejected";
}

/** Pending and failed lines still need a Fullbay result. A rejection after failure does not. */
export function editBlocksSignoff(status: FullbayApplyStatus): boolean {
  return status === "pending" || status === "failed";
}

/**
 * True when this line must not add job time.
 * `not_a_gap` is explicit. A note that says the edit was not applied, or that it was a false gap, is the same outcome.
 * "not re-applied" is a duplicate of a real apply and does not match.
 */
export function editAddsNoJobTime(edit: { status: string; applyNote?: string | null }): boolean {
  if (edit.status === "not_a_gap") return true;
  const note = edit.applyNote ?? "";
  if (/false gap/i.test(note)) return true;
  return /\bnot applied\b/i.test(note);
}

/** Minutes of job time a confirmed edit adds. Pending, failed, not-a-gap, and false-gap notes add none. */
export function minutesPickedUp(edit: Pick<FullbayQueueEdit, "status" | "applyNote" | "minutes">): number {
  if (edit.status !== "applied" && edit.status !== "already_done") return 0;
  if (editAddsNoJobTime(edit)) return 0;
  if (!Number.isFinite(edit.minutes) || edit.minutes <= 0) return 0;
  return edit.minutes;
}

const SHOP_IDS = new Set<string>(SHOPS.map((shop) => shop.id));

/** Accepted and overridden plan rows only. Rejected rows stay out of the apply queue. */
export function queueEditFromPlanned(edit: PlannedEdit): FullbayQueueEdit {
  if (edit.decision !== "accept" && edit.decision !== "override") {
    throw new Error("Only accepted and overridden edits are queued.");
  }
  const queued: FullbayQueueEdit = {
    findingId: edit.findingId,
    day: edit.day,
    shopId: edit.shopId,
    shopName: shopName(edit.shopId),
    techName: edit.techName,
    orderId: edit.orderId,
    work: edit.work,
    decision: edit.decision,
    newClockIn: edit.start,
    newClockOut: edit.end,
    minutes: edit.minutes,
    status: "pending",
    appliedAt: null,
    applyNote: null,
  };
  if (edit.nonPro && edit.nonPro.editType !== "keep") queued.nonPro = edit.nonPro;
  if (edit.nonProChange) queued.nonProChange = edit.nonProChange;
  if (edit.corrections && edit.corrections.length > 0) queued.corrections = edit.corrections;
  return queued;
}

export function submissionToQueueRequest(submission: Submission): FullbayQueueRequest {
  const decided = [...submission.edits, ...submission.rejected].map((edit) => ({
    findingId: edit.findingId,
    day: edit.day,
    shopId: edit.shopId,
  }));
  return {
    submittedAt: submission.submittedAt,
    shopId: submission.shopId,
    days: [...submission.days].sort(),
    edits: submission.edits.map(queueEditFromPlanned),
    decided,
  };
}

/** Full decided list, with applied and pending edits removed. A failed finding stays so it can be pushed again. */
export function queueRequestForSubmit(batches: FullbayEditBatch[], submission: Submission): FullbayQueueRequest {
  const request = submissionToQueueRequest(submission);
  const allowed = new Set(editsForSubmit(batches, submission.edits).map((edit) => edit.findingId));
  return { ...request, edits: request.edits.filter((edit) => allowed.has(edit.findingId)) };
}

export function parseQueueRequest(body: unknown): { ok: true; value: FullbayQueueRequest } | { ok: false; error: string } {
  if (!body || typeof body !== "object") return { ok: false, error: "Expected a JSON object." };
  const record = body as Record<string, unknown>;
  const submittedAt = record.submittedAt;
  if (typeof submittedAt !== "string" || Number.isNaN(Date.parse(submittedAt))) {
    return { ok: false, error: "submittedAt must be an ISO timestamp." };
  }
  const shopId = record.shopId;
  if (typeof shopId !== "string" || (shopId !== "all" && !SHOP_IDS.has(shopId))) {
    return { ok: false, error: "shopId must be all or a known shop." };
  }
  if (!Array.isArray(record.days) || record.days.some((day) => typeof day !== "string" || !DAY.test(day))) {
    return { ok: false, error: "days must be YYYY-MM-DD values." };
  }
  const days = (record.days as string[]).slice().sort();
  if (!Array.isArray(record.edits)) return { ok: false, error: "edits must be an array." };
  const decided = parseDecided(record.decided);
  if (!decided.ok) return decided;

  const edits: FullbayQueueEdit[] = [];
  const seen = new Set<string>();
  for (const item of record.edits) {
    const parsed = parseQueueEdit(item);
    if (!parsed.ok) return parsed;
    if (seen.has(parsed.value.findingId)) return { ok: false, error: `Duplicate finding ${parsed.value.findingId}.` };
    seen.add(parsed.value.findingId);
    edits.push(parsed.value);
  }

  return {
    ok: true,
    value: {
      submittedAt,
      shopId: shopId as ShopFilter,
      days,
      edits,
      decided: decided.value,
    },
  };
}

/**
 * One stored batch, including id and the apply status already on each edit.
 * Unlike a submit, this does not reset status to pending.
 */
export function parseStoredBatch(body: unknown): { ok: true; value: FullbayEditBatch } | { ok: false; error: string } {
  if (!body || typeof body !== "object") return { ok: false, error: "Each batch must be an object." };
  const record = body as Record<string, unknown>;
  const id = requiredText(record.id, "id");
  if (!id.ok) return id;
  const parsed = parseQueueRequest(record);
  if (!parsed.ok) return parsed;
  if (!Array.isArray(record.edits)) return { ok: false, error: "edits must be an array." };
  const edits: FullbayQueueEdit[] = [];
  for (let index = 0; index < parsed.value.edits.length; index += 1) {
    const raw = record.edits[index];
    const base = parsed.value.edits[index];
    if (!raw || typeof raw !== "object" || !base) return { ok: false, error: "Each edit must be an object." };
    const stored = storedEditFields(raw as Record<string, unknown>, base);
    if (!stored.ok) return stored;
    edits.push(stored.value);
  }
  const audit = parseAudit(record.audit);
  if (!audit.ok) return audit;
  return {
    ok: true,
    value: {
      id: id.value,
      submittedAt: parsed.value.submittedAt,
      shopId: parsed.value.shopId,
      days: parsed.value.days,
      edits,
      decided: parsed.value.decided,
      ...(audit.value ? { audit: audit.value } : {}),
    },
  };
}

/** `{ batches: [...] }`, one batch object, or a bare array. Ids in one body must be unique. */
export function parseRestoreRequest(body: unknown): { ok: true; batches: FullbayEditBatch[] } | { ok: false; error: string } {
  const list = restoreBatchList(body);
  if (!list.ok) return list;
  if (list.value.length === 0) return { ok: false, error: "batches must include at least one batch." };
  const batches: FullbayEditBatch[] = [];
  const seen = new Set<string>();
  for (const item of list.value) {
    const parsed = parseStoredBatch(item);
    if (!parsed.ok) return parsed;
    if (seen.has(parsed.value.id)) return { ok: false, error: `Duplicate batch ${parsed.value.id}.` };
    seen.add(parsed.value.id);
    batches.push(parsed.value);
  }
  return { ok: true, batches };
}

function restoreBatchList(body: unknown): { ok: true; value: unknown[] } | { ok: false; error: string } {
  if (Array.isArray(body)) return { ok: true, value: body };
  if (!body || typeof body !== "object") return { ok: false, error: "Expected a JSON object." };
  const record = body as Record<string, unknown>;
  if (Array.isArray(record.batches)) return { ok: true, value: record.batches };
  if (typeof record.id === "string" && Array.isArray(record.edits)) return { ok: true, value: [body] };
  return { ok: false, error: "Expected { batches } or one batch." };
}

function storedEditFields(
  raw: Record<string, unknown>,
  base: FullbayQueueEdit,
): { ok: true; value: FullbayQueueEdit } | { ok: false; error: string } {
  let status: FullbayApplyStatus = "pending";
  if (raw.status != null) {
    if (typeof raw.status !== "string" || !APPLY_STATUSES.has(raw.status as FullbayApplyStatus)) {
      return { ok: false, error: "Each edit status must be pending, applied, failed, already_done, not_a_gap, rejected, or superseded." };
    }
    status = raw.status as FullbayApplyStatus;
  }
  const appliedAt = optionalTimestamp(raw.appliedAt, "appliedAt");
  if (!appliedAt.ok) return appliedAt;
  if (raw.applyNote != null && typeof raw.applyNote !== "string") return { ok: false, error: "applyNote must be a string." };
  const edit: FullbayQueueEdit = {
    ...base,
    status,
    appliedAt: appliedAt.value,
    applyNote: typeof raw.applyNote === "string" ? raw.applyNote : null,
  };
  if ("currentClockIn" in raw || "currentClockOut" in raw) {
    const clockIn = optionalStoredClock(raw.currentClockIn, "currentClockIn");
    if (!clockIn.ok) return clockIn;
    const clockOut = optionalStoredClock(raw.currentClockOut, "currentClockOut");
    if (!clockOut.ok) return clockOut;
    edit.currentClockIn = clockIn.value;
    edit.currentClockOut = clockOut.value;
  }
  if ("failureRejectedAt" in raw || "failureRejectedBy" in raw) {
    const rejectedAt = optionalTimestamp(raw.failureRejectedAt, "failureRejectedAt");
    if (!rejectedAt.ok) return rejectedAt;
    if (raw.failureRejectedBy != null && typeof raw.failureRejectedBy !== "string") {
      return { ok: false, error: "failureRejectedBy must be a string." };
    }
    edit.failureRejectedAt = rejectedAt.value;
    edit.failureRejectedBy = typeof raw.failureRejectedBy === "string" ? raw.failureRejectedBy : null;
  }
  if ("failedAt" in raw) {
    const failedAt = optionalTimestamp(raw.failedAt, "failedAt");
    if (!failedAt.ok) return failedAt;
    edit.failedAt = failedAt.value;
  }
  return { ok: true, value: edit };
}

function optionalTimestamp(value: unknown, label: string): { ok: true; value: string | null } | { ok: false; error: string } {
  if (value == null || value === "") return { ok: true, value: null };
  if (typeof value !== "string" || Number.isNaN(Date.parse(value))) return { ok: false, error: `${label} must be an ISO timestamp.` };
  return { ok: true, value };
}

function optionalStoredClock(value: unknown, label: string): { ok: true; value: string | null } | { ok: false; error: string } {
  if (value == null || value === "") return { ok: true, value: null };
  if (typeof value !== "string" || !isClockTime(value)) return { ok: false, error: `${label} must be HH:MM.` };
  return { ok: true, value };
}

function parseAudit(value: unknown): { ok: true; value: QueueAuditEvent[] | undefined } | { ok: false; error: string } {
  if (value == null) return { ok: true, value: undefined };
  if (!Array.isArray(value)) return { ok: false, error: "audit must be an array." };
  const events: QueueAuditEvent[] = [];
  for (const item of value) {
    if (!item || typeof item !== "object") return { ok: false, error: "Each audit event must be an object." };
    const record = item as Record<string, unknown>;
    if (typeof record.at !== "string" || Number.isNaN(Date.parse(record.at))) {
      return { ok: false, error: "audit.at must be an ISO timestamp." };
    }
    const by = requiredText(record.by, "audit.by");
    if (!by.ok) return by;
    if (record.action !== "reject_failure") return { ok: false, error: "audit.action must be reject_failure." };
    const findingId = requiredText(record.findingId, "audit.findingId");
    if (!findingId.ok) return findingId;
    if (record.note != null && typeof record.note !== "string") return { ok: false, error: "audit.note must be a string." };
    events.push({
      at: record.at,
      by: by.value,
      action: "reject_failure",
      findingId: findingId.value,
      note: typeof record.note === "string" ? record.note : null,
    });
  }
  return { ok: true, value: events };
}

function parseDecided(value: unknown): { ok: true; value: DecidedFinding[] } | { ok: false; error: string } {
  if (value == null) return { ok: true, value: [] };
  if (!Array.isArray(value)) return { ok: false, error: "decided must be an array." };
  const decided: DecidedFinding[] = [];
  const seen = new Set<string>();
  for (const item of value) {
    if (!item || typeof item !== "object") return { ok: false, error: "Each decided finding must be an object." };
    const record = item as Record<string, unknown>;
    const findingId = requiredText(record.findingId, "decided findingId");
    if (!findingId.ok) return findingId;
    if (typeof record.day !== "string" || !DAY.test(record.day)) return { ok: false, error: "Each decided day must be YYYY-MM-DD." };
    if (typeof record.shopId !== "string" || !SHOP_IDS.has(record.shopId)) {
      return { ok: false, error: "Each decided shopId must be a known shop." };
    }
    const key = `${record.day}|${record.shopId}|${findingId.value}`;
    if (seen.has(key)) return { ok: false, error: `Duplicate decided finding ${findingId.value}.` };
    seen.add(key);
    decided.push({ findingId: findingId.value, day: record.day, shopId: record.shopId as ShopId });
  }
  return { ok: true, value: decided };
}

function parseQueueEdit(item: unknown): { ok: true; value: FullbayQueueEdit } | { ok: false; error: string } {
  if (!item || typeof item !== "object") return { ok: false, error: "Each edit must be an object." };
  const edit = item as Record<string, unknown>;
  const findingId = requiredText(edit.findingId, "findingId");
  if (!findingId.ok) return findingId;
  const day = edit.day;
  if (typeof day !== "string" || !DAY.test(day)) return { ok: false, error: "Each edit day must be YYYY-MM-DD." };
  const shopId = edit.shopId;
  if (typeof shopId !== "string" || !SHOP_IDS.has(shopId)) return { ok: false, error: "Each edit shopId must be a known shop." };
  const techName = requiredText(edit.techName, "techName");
  if (!techName.ok) return techName;
  const orderId = requiredText(edit.orderId, "orderId");
  if (!orderId.ok) return orderId;
  if (typeof edit.work !== "string") return { ok: false, error: "Each edit work must be a string." };
  if (edit.decision !== "accept" && edit.decision !== "override") {
    return { ok: false, error: "Each edit decision must be accept or override." };
  }
  if (typeof edit.newClockIn !== "string" || !CLOCK.test(edit.newClockIn)) {
    return { ok: false, error: "newClockIn must be HH:MM." };
  }
  if (typeof edit.newClockOut !== "string" || !CLOCK.test(edit.newClockOut)) {
    return { ok: false, error: "newClockOut must be HH:MM." };
  }
  if (typeof edit.minutes !== "number" || !Number.isFinite(edit.minutes) || edit.minutes < 0) {
    return { ok: false, error: "minutes must be a non-negative number." };
  }
  const nonPro = parseNonPro(edit.nonPro);
  if (!nonPro.ok) return nonPro;
  const nonProChange = parseNonProChange(edit.nonProChange);
  if (!nonProChange.ok) return nonProChange;
  const corrections = parseCorrections(edit.corrections);
  if (!corrections.ok) return corrections;
  const manager = parseManagerFields(edit);
  if (!manager.ok) return manager;
  return {
    ok: true,
    value: {
      findingId: findingId.value,
      day,
      shopId: shopId as ShopId,
      shopName: shopName(shopId as ShopId),
      techName: techName.value,
      orderId: orderId.value,
      work: edit.work,
      decision: edit.decision,
      newClockIn: edit.newClockIn,
      newClockOut: edit.newClockOut,
      minutes: edit.minutes,
      status: "pending",
      appliedAt: null,
      applyNote: null,
      ...(nonPro.value ? { nonPro: nonPro.value } : {}),
      ...(nonProChange.value ? { nonProChange: nonProChange.value } : {}),
      ...(corrections.value ? { corrections: corrections.value } : {}),
      ...manager.value,
    },
  };
}

const MANAGER_CALL_TYPES = new Set<ManagerCallType>(["extend_prev_out", "trim_attendance_move_next_in", "move_nonpro_to_so", "custom"]);

/** Optional. A normal submit omits both. A manager resubmission sets the flag and the call. */
function parseManagerFields(
  edit: Record<string, unknown>,
): { ok: true; value: { managerDecision?: true; managerCall?: ManagerCall } } | { ok: false; error: string } {
  if (edit.managerDecision == null || edit.managerDecision === false) {
    if (edit.managerCall != null) return { ok: false, error: "managerCall requires managerDecision: true." };
    return { ok: true, value: {} };
  }
  if (edit.managerDecision !== true) return { ok: false, error: "managerDecision must be true." };
  const call = parseManagerCall(edit.managerCall);
  if (!call.ok) return call;
  return { ok: true, value: { managerDecision: true, managerCall: call.value } };
}

function parseManagerCall(value: unknown): { ok: true; value: ManagerCall } | { ok: false; error: string } {
  if (!value || typeof value !== "object") return { ok: false, error: "managerCall must be an object." };
  const call = value as Record<string, unknown>;
  if (typeof call.type !== "string" || !MANAGER_CALL_TYPES.has(call.type as ManagerCallType)) {
    return { ok: false, error: "managerCall.type must be extend_prev_out, trim_attendance_move_next_in, move_nonpro_to_so, or custom." };
  }
  const type = call.type as ManagerCallType;
  if (type === "custom") {
    if (typeof call.text !== "string" || call.text.trim().length === 0) return { ok: false, error: "managerCall.text is required." };
    if (call.text.trim().length > 2000) return { ok: false, error: "managerCall.text must be 2000 characters or fewer." };
    return { ok: true, value: { type, text: call.text.trim() } };
  }
  if (type === "move_nonpro_to_so") {
    const orderId = requiredText(call.orderId, "managerCall.orderId");
    if (!orderId.ok) return orderId;
    return { ok: true, value: { type, orderId: orderId.value } };
  }
  if (typeof call.time !== "string" || !CLOCK.test(call.time)) return { ok: false, error: "managerCall.time must be HH:MM." };
  if (type === "extend_prev_out") return { ok: true, value: { type, time: call.time } };
  if (call.attendance !== "delete" && call.attendance !== "trim") {
    return { ok: false, error: "managerCall.attendance must be delete or trim." };
  }
  return { ok: true, value: { type, time: call.time, attendance: call.attendance } };
}

/** One sentence the review and the operator can read for a manager resubmission. */
export function managerCallSummary(call: ManagerCall): string {
  if (call.type === "extend_prev_out") return `Extend the previous Out to ${formatClock(call.time ?? "")}.`;
  if (call.type === "trim_attendance_move_next_in") {
    const verb = call.attendance === "delete" ? "Delete" : "Trim";
    return `${verb} the attendance punch and move the next Clock In to ${formatClock(call.time ?? "")}.`;
  }
  if (call.type === "move_nonpro_to_so") return `Move the Non-Pro punch onto ${call.orderId ?? ""}.`;
  const text = call.text?.trim() ?? "";
  return text.length > 0 ? text : "Custom instruction.";
}

const CORRECTION_TYPES = new Set(["clock_out", "so_out"]);

/** Optional. Older edits omit it. Each row names the type, the tech, the SO, and the old and new times. */
function parseCorrections(value: unknown): { ok: true; value: ClockCorrection[] | undefined } | { ok: false; error: string } {
  if (value == null) return { ok: true, value: undefined };
  if (!Array.isArray(value) || value.length === 0) return { ok: false, error: "corrections must be a non-empty array." };
  const corrections: ClockCorrection[] = [];
  for (const item of value) {
    if (!item || typeof item !== "object") return { ok: false, error: "Each correction must be an object." };
    const record = item as Record<string, unknown>;
    if (typeof record.type !== "string" || !CORRECTION_TYPES.has(record.type)) {
      return { ok: false, error: "corrections.type must be clock_out or so_out." };
    }
    const tech = requiredText(record.tech, "corrections.tech");
    if (!tech.ok) return tech;
    if (typeof record.so !== "string") return { ok: false, error: "corrections.so must be a string." };
    if (record.type === "so_out" && record.so.trim().length === 0) {
      return { ok: false, error: "An SO Out correction needs an SO number." };
    }
    if (typeof record.oldTime !== "string" || !CLOCK.test(record.oldTime)) {
      return { ok: false, error: "corrections.oldTime must be HH:MM." };
    }
    if (typeof record.newTime !== "string" || !CLOCK.test(record.newTime)) {
      return { ok: false, error: "corrections.newTime must be HH:MM." };
    }
    corrections.push({
      type: record.type as ClockCorrection["type"],
      tech: tech.value,
      so: record.so,
      oldTime: record.oldTime,
      newTime: record.newTime,
    });
  }
  return { ok: true, value: corrections };
}

const MOVE_CLOCK = /^([01]\d|2[0-3]):[0-5]\d(?::[0-5]\d)?$/;

function parseMoveClock(value: unknown, label: string): { ok: true; value: string } | { ok: false; error: string } {
  if (typeof value !== "string" || !MOVE_CLOCK.test(value)) return { ok: false, error: `${label} must be HH:MM or HH:MM:SS.` };
  return { ok: true, value };
}

function parseMoveSpan(value: unknown, label: string): { ok: true; value: { in: string; out: string } } | { ok: false; error: string } {
  if (!value || typeof value !== "object") return { ok: false, error: `${label} must be { in, out }.` };
  const span = value as Record<string, unknown>;
  const clockIn = parseMoveClock(span.in, `${label}.in`);
  if (!clockIn.ok) return clockIn;
  const clockOut = parseMoveClock(span.out, `${label}.out`);
  if (!clockOut.ok) return clockOut;
  if (clockOut.value <= clockIn.value) return { ok: false, error: `${label}.out must be after ${label}.in.` };
  return { ok: true, value: { in: clockIn.value, out: clockOut.value } };
}

/** Optional on older edits. A shorten has original and new. A removal has remove: true. */
function parseNonProChange(value: unknown): { ok: true; value: NonProChange | undefined } | { ok: false; error: string } {
  if (value == null) return { ok: true, value: undefined };
  if (typeof value !== "object") return { ok: false, error: "nonProChange must be an object." };
  const record = value as Record<string, unknown>;
  if (record.remove === true && record.new == null) {
    if (record.original == null) return { ok: true, value: { remove: true } };
    const original = parseMoveSpan(record.original, "nonProChange.original");
    if (!original.ok) return original;
    return { ok: true, value: { remove: true, original: original.value } };
  }
  const original = parseMoveSpan(record.original, "nonProChange.original");
  if (!original.ok) return original;
  const next = parseMoveSpan(record.new, "nonProChange.new");
  if (!next.ok) return next;
  return { ok: true, value: { original: original.value, new: next.value } };
}

const NON_PRO_TYPES = new Set<NonProEditType>(["extend_prev_out", "move_next_in", "split", "move_to_so", "partial", "keep"]);

function parseNonPro(value: unknown): { ok: true; value: NonProEditPayload | undefined } | { ok: false; error: string } {
  if (value == null) return { ok: true, value: undefined };
  if (typeof value !== "object") return { ok: false, error: "nonPro must be an object." };
  const record = value as Record<string, unknown>;
  const editType = record.editType;
  if (typeof editType !== "string" || !NON_PRO_TYPES.has(editType as NonProEditType)) {
    return { ok: false, error: "nonPro.editType must be extend_prev_out, move_next_in, split, move_to_so, partial, or keep." };
  }
  if (editType === "keep") return { ok: false, error: "A keep decision is not a Fullbay edit." };
  const queuedType = editType as Exclude<NonProEditType, "keep">;
  if (typeof record.originalClockIn !== "string" || !CLOCK.test(record.originalClockIn)) {
    return { ok: false, error: "nonPro.originalClockIn must be HH:MM." };
  }
  if (typeof record.originalClockOut !== "string" || !CLOCK.test(record.originalClockOut)) {
    return { ok: false, error: "nonPro.originalClockOut must be HH:MM." };
  }
  if (!Array.isArray(record.rows) || record.rows.length === 0) return { ok: false, error: "nonPro.rows must list each affected service order." };
  const rows: NonProEditPayload["rows"] = [];
  for (const item of record.rows) {
    if (!item || typeof item !== "object") return { ok: false, error: "Each nonPro row must be an object." };
    const row = item as Record<string, unknown>;
    const rowOrderId = requiredText(row.orderId, "nonPro orderId");
    if (!rowOrderId.ok) return rowOrderId;
    if (typeof row.work !== "string") return { ok: false, error: "Each nonPro work must be a string." };
    if (typeof row.shopId !== "string" || !SHOP_IDS.has(row.shopId)) return { ok: false, error: "Each nonPro shopId must be a known shop." };
    for (const field of ["clockIn", "clockOut", "newClockIn", "newClockOut"] as const) {
      if (typeof row[field] !== "string" || !CLOCK.test(row[field])) return { ok: false, error: `nonPro ${field} must be HH:MM.` };
    }
    rows.push({
      orderId: rowOrderId.value,
      work: row.work,
      shopId: row.shopId as ShopId,
      clockIn: row.clockIn as string,
      clockOut: row.clockOut as string,
      newClockIn: row.newClockIn as string,
      newClockOut: row.newClockOut as string,
    });
  }
  const kept = parseKeptNonPro(record.keptClockIn, record.keptClockOut);
  if (!kept.ok) return kept;
  if (queuedType === "partial" && !kept.value) {
    return { ok: false, error: "A partial Non-Pro edit needs keptClockIn and keptClockOut." };
  }
  return {
    ok: true,
    value: {
      editType: queuedType,
      originalClockIn: record.originalClockIn,
      originalClockOut: record.originalClockOut,
      rows,
      ...(kept.value ?? {}),
    },
  };
}

function parseKeptNonPro(
  clockIn: unknown,
  clockOut: unknown,
): { ok: true; value: { keptClockIn: string; keptClockOut: string } | undefined } | { ok: false; error: string } {
  if (clockIn == null && clockOut == null) return { ok: true, value: undefined };
  if (typeof clockIn !== "string" || !CLOCK.test(clockIn)) return { ok: false, error: "nonPro.keptClockIn must be HH:MM." };
  if (typeof clockOut !== "string" || !CLOCK.test(clockOut)) return { ok: false, error: "nonPro.keptClockOut must be HH:MM." };
  if (clockOut <= clockIn) return { ok: false, error: "nonPro.keptClockOut must be after keptClockIn." };
  return { ok: true, value: { keptClockIn: clockIn, keptClockOut: clockOut } };
}

function requiredText(value: unknown, label: string): { ok: true; value: string } | { ok: false; error: string } {
  if (typeof value !== "string" || value.trim().length === 0) return { ok: false, error: `${label} is required.` };
  return { ok: true, value: value.trim() };
}

export function latestBatch(batches: FullbayEditBatch[]): FullbayEditBatch | null {
  if (batches.length === 0) return null;
  return [...batches].sort(compareBatchDesc)[0] ?? null;
}

export function pendingBatches(batches: FullbayEditBatch[]): FullbayEditBatch[] {
  return [...batches].filter((batch) => batch.edits.some((edit) => edit.status === "pending")).sort(compareBatchDesc);
}

export function batchForSubmission(batches: FullbayEditBatch[], submission: Submission): FullbayEditBatch | null {
  const days = [...submission.days].sort().join("\0");
  const matches = batches.filter(
    (batch) => batch.submittedAt === submission.submittedAt && batch.shopId === submission.shopId && [...batch.days].sort().join("\0") === days,
  );
  return matches.sort(compareBatchDesc)[0] ?? null;
}

/** Latest queued batch whose filter covers this shop day. Rejected-only batches have no edits and do not block. */
export function unappliedEditsForShopDay(batches: FullbayEditBatch[], day: string, shopId: ShopId): FullbayQueueEdit[] {
  const matching = batches.filter((batch) => batch.days.includes(day) && (batch.shopId === "all" || batch.shopId === shopId));
  const latest = matching.sort(compareBatchDesc)[0];
  if (!latest) return [];
  return latest.edits.filter((edit) => edit.day === day && edit.shopId === shopId && editBlocksSignoff(edit.status));
}

/** One pending or failed line named in the sign-off warning. */
export interface SignoffLineBlock {
  findingId: string;
  day: string;
  shopId: ShopId;
  label: string;
  status: FullbayApplyStatus;
  /** Failed lines focus Reject (leave Fullbay as is). Other lines focus the row. */
  focusId: string;
}

export const SIGNOFF_APPLY_PREFIX = "Fullbay apply is not confirmed for ";
export const SIGNOFF_APPLY_SUFFIX = ". Mark the day done after each accepted edit is confirmed applied.";

/** Element to focus when a warning that names this line is opened. */
export function lineRevealFocusId(findingId: string, status: FullbayApplyStatus | null): string {
  return status === "failed" ? `${findingId}-reject-failure` : `finding-${findingId}`;
}

export function signoffLineLabel(edit: Pick<FullbayQueueEdit, "techName" | "orderId" | "status">): string {
  return `${edit.techName} ${edit.orderId} (${edit.status})`;
}

/** Pending and failed lines that block this shop day, in queue order. A failed line still blocks after a later batch omits it. */
export function signoffLineBlocks(batches: FullbayEditBatch[], day: string, shopId: ShopId): SignoffLineBlock[] {
  const listed = unappliedEditsForShopDay(batches, day, shopId);
  const seen = new Set(listed.map((edit) => edit.findingId));
  const stillFailed = [...latestEditsForShopDay(batches, day, shopId).values()].filter(
    (edit) => edit.status === "failed" && !seen.has(edit.findingId),
  );
  return [...listed, ...stillFailed].map((edit) => ({
    findingId: edit.findingId,
    day: edit.day,
    shopId: edit.shopId,
    label: signoffLineLabel(edit),
    status: edit.status,
    focusId: lineRevealFocusId(edit.findingId, edit.status),
  }));
}

export function signoffApplyMessage(blocks: SignoffLineBlock[]): string | null {
  if (blocks.length === 0) return null;
  return `${SIGNOFF_APPLY_PREFIX}${blocks.map((block) => block.label).join(", ")}${SIGNOFF_APPLY_SUFFIX}`;
}

export function signoffApplyBlock(batches: FullbayEditBatch[], day: string, shopId: ShopId): string | null {
  return signoffApplyMessage(signoffLineBlocks(batches, day, shopId));
}

export function applyConfirmations(
  batch: FullbayEditBatch,
  results: FullbayConfirmResult[],
  now: string,
): { ok: true; batch: FullbayEditBatch } | { ok: false; error: string } {
  if (results.length === 0) return { ok: false, error: "results must include at least one edit." };
  const ids = new Set(batch.edits.map((edit) => edit.findingId));
  for (const result of results) {
    if (!result || typeof result.findingId !== "string" || !ids.has(result.findingId)) {
      return { ok: false, error: `Unknown finding ${result?.findingId ?? ""}.` };
    }
    if (!isConfirmStatus(result.status)) {
      return { ok: false, error: "Status must be applied, failed, already_done, or not_a_gap." };
    }
  }
  const byId = new Map(results.map((result) => [result.findingId, result]));
  return {
    ok: true,
    batch: {
      ...batch,
      edits: batch.edits.map((edit) => {
        const result = byId.get(edit.findingId);
        if (!result || edit.status === "superseded") return edit;
        const note = typeof result.applyNote === "string" && result.applyNote.trim().length > 0 ? result.applyNote.trim() : null;
        const resolved = editIsResolved(result.status);
        const rest: FullbayQueueEdit = { ...edit };
        delete rest.failedAt;
        return {
          ...rest,
          status: result.status,
          appliedAt: resolved ? now : null,
          applyNote: note,
          currentClockIn: result.status === "already_done" ? result.currentClockIn ?? null : null,
          currentClockOut: result.status === "already_done" ? result.currentClockOut ?? null : null,
          ...(result.status === "failed" ? { failedAt: now } : {}),
        };
      }),
    },
  };
}

function compareBatchDesc(a: FullbayEditBatch, b: FullbayEditBatch): number {
  if (a.submittedAt !== b.submittedAt) return a.submittedAt < b.submittedAt ? 1 : -1;
  return a.id < b.id ? 1 : -1;
}

/** Newest queued edit for a finding. A later confirm replaces an earlier one. */
export function latestQueueEdit(batches: FullbayEditBatch[], findingId: string): FullbayQueueEdit | null {
  const matches = batches.flatMap((batch) => batch.edits.filter((edit) => edit.findingId === findingId).map((edit) => ({ edit, batch })));
  matches.sort((a, b) => compareBatchDesc(a.batch, b.batch));
  return matches[0]?.edit ?? null;
}

/**
 * Mark the latest failed edit for a finding as rejected. Fullbay is left as it is.
 * The original failure note stays on the edit. The batch audit records who and when.
 */
export function rejectFailureInQueue(
  batches: FullbayEditBatch[],
  findingId: string,
  by: string,
  now: string,
): { ok: true; batches: FullbayEditBatch[]; batch: FullbayEditBatch } | { ok: false; error: string } {
  const actor = by.trim();
  if (actor.length === 0) return { ok: false, error: "A name is required." };
  if (Number.isNaN(Date.parse(now))) return { ok: false, error: "now must be an ISO timestamp." };
  const matches = batches.flatMap((batch) => batch.edits.filter((edit) => edit.findingId === findingId).map((edit) => ({ edit, batch })));
  matches.sort((a, b) => compareBatchDesc(a.batch, b.batch));
  const match = matches[0];
  if (!match) return { ok: false, error: "That line is not in the apply queue." };
  if (match.edit.status !== "failed") return { ok: false, error: "Only a failed Fullbay line can be rejected." };
  const note = match.edit.applyNote?.trim() ? match.edit.applyNote.trim() : null;
  let updated: FullbayEditBatch | null = null;
  const next = batches.map((batch) => {
    if (batch.id !== match.batch.id) return batch;
    const replacement: FullbayEditBatch = {
      ...batch,
      edits: batch.edits.map((edit) =>
        edit.findingId === findingId
          ? { ...edit, status: "rejected", failureRejectedAt: now, failureRejectedBy: actor }
          : edit,
      ),
      audit: [...(batch.audit ?? []), { at: now, by: actor, action: "reject_failure", findingId, note }],
    };
    updated = replacement;
    return replacement;
  });
  if (!updated) return { ok: false, error: "That line is not in the apply queue." };
  return { ok: true, batches: next, batch: updated };
}

/**
 * The pending Cody edit in batch 4d4ebbfa is replaced by the move-time reopen.
 * Other edits in the queue stay as they are.
 */
export function supersedeStaleCodyEdit(batches: FullbayEditBatch[]): { batches: FullbayEditBatch[]; changed: boolean } {
  let changed = false;
  const next = batches.map((batch) => {
    if (batch.id !== STALE_CODY_BATCH_ID) return batch;
    let batchChanged = false;
    const edits = batch.edits.map((edit) => {
      if (edit.findingId !== CODY_KESTER_MOVE_TIME_ID || edit.status !== "pending") return edit;
      batchChanged = true;
      changed = true;
      return { ...edit, status: "superseded" as const, applyNote: "Superseded by the Non-Pro move-time reopen. Not sent." };
    });
    return batchChanged ? { ...batch, edits } : batch;
  });
  return { batches: changed ? next : batches, changed };
}

/** Review copy for a queued finding. Resolved and pending rows are not open actions. A failed row asks for a manager call. */
export function reviewApplyText(edit: FullbayQueueEdit): string {
  if (edit.status === "superseded") return "Superseded. Decide the move-time line again.";
  if (edit.status === "pending" && edit.managerDecision && edit.managerCall) {
    return `Waiting on Fullbay. ${managerCallSummary(edit.managerCall)}`;
  }
  if (edit.status === "pending") return "Waiting on Fullbay.";
  if (edit.status === "failed") {
    const note = edit.applyNote?.trim() ?? "";
    return note.length > 0 ? `Needs your call. Fullbay shows: ${note}` : "Needs your call.";
  }
  if (edit.status === "rejected") return rejectedAfterFailureText(edit);
  if (edit.status === "not_a_gap") return notAGapText(edit);
  if (edit.status === "already_done") return alreadyDoneText(edit);
  return "Edits already updated";
}

/** A failed line the manager rejected. The original Fullbay note stays on the sentence. */
export function rejectedAfterFailureText(edit: { applyNote?: string | null }): string {
  const note = edit.applyNote?.trim() ?? "";
  return note.length > 0 ? `Rejected after Fullbay failure. ${note}` : "Rejected after Fullbay failure.";
}

/** Label for a line that was not a real gap, so it adds no job time. */
export function notAGapText(edit: { applyNote?: string | null }): string {
  const base = "Not a gap. Fullbay was already correct, so this line adds no job time.";
  const note = edit.applyNote?.trim() ?? "";
  return note.length > 0 ? appendSentence(base, note) : base;
}

/** Label for a line Fullbay already had right, including a manual edit or a false gap. */
export function alreadyDoneText(edit: {
  applyNote?: string | null;
  currentClockIn?: string | null;
  currentClockOut?: string | null;
}): string {
  let text = "Already updated in Fullbay (edited manually)";
  const note = edit.applyNote?.trim() ?? "";
  if (note.length > 0) text = appendSentence(text, note);
  const times = currentTimesText(edit.currentClockIn, edit.currentClockOut);
  if (times) text = appendSentence(text, times);
  return text;
}

function appendSentence(base: string, extra: string): string {
  return `${base}${/[.!?]$/.test(base) ? " " : ". "}${extra}`;
}

function currentTimesText(clockIn: string | null | undefined, clockOut: string | null | undefined): string | null {
  const start = clockIn?.trim() ?? "";
  const end = clockOut?.trim() ?? "";
  if (start.length > 0 && end.length > 0) return `Current times ${formatClock(start)}–${formatClock(end)}`;
  if (start.length > 0) return `Current clock-in ${formatClock(start)}`;
  if (end.length > 0) return `Current clock-out ${formatClock(end)}`;
  return null;
}

/** Accept, Reject, and Override stay available only for a finding that was never pushed, or whose latest push failed. */
export function findingCanBeDecided(batches: FullbayEditBatch[], findingId: string): boolean {
  const latest = latestQueueEdit(batches, findingId);
  return latest == null || latest.status === "failed" || latest.status === "superseded";
}

/**
 * Edits to send. Applied and pending findings stay out, so nothing is pushed twice.
 * A finding that was never pushed, or whose latest push failed, can be sent even on a shop day
 * that was already submitted (for example a line the manager left undecided on the first submit).
 */
export function editsForSubmit<T extends { findingId: string; day: string; shopId: ShopId }>(batches: FullbayEditBatch[], edits: T[]): T[] {
  return edits.filter((edit) => {
    const latest = latestQueueEdit(batches, edit.findingId);
    return latest == null || latest.status === "failed" || latest.status === "superseded";
  });
}

/** An earlier submit already recorded a decision, so this line does not block a later Submit. */
export function earlierSubmitCountsAsDecided(status: FullbayApplyStatus): boolean {
  return status === "applied" || status === "failed" || status === "rejected" || status === "pending" || status === "already_done" || status === "not_a_gap";
}

function findingAlreadyDecided(batches: FullbayEditBatch[], findingId: string): boolean {
  const latest = latestQueueEdit(batches, findingId);
  return latest != null && earlierSubmitCountsAsDecided(latest.status);
}

/**
 * Suggestions on the current shop and day that still have no accept, reject, or edited choice,
 * in the same order Review shows them. Applied, failed, and rejected lines from earlier submits are skipped.
 */
export function suggestionsNeedingDecision(
  reports: DayReport[],
  decisions: Record<string, Decision>,
  batches: FullbayEditBatch[],
  signoffs: { day: string; shopId: ShopId; doneAt?: string | null }[] = [],
): PlannedEdit[] {
  const leftoversOpen = moveTimeLeftoversApplied(reports);
  const visible = withoutStaleMoveTimeEdits(batches, leftoversOpen);
  const activeDecisions = decisionsWithoutStaleMoveTime(decisions, leftoversOpen);
  const signed = new Set(signoffs.filter((item) => item.doneAt).map((item) => `${item.day}|${item.shopId}`));
  const open = new Map(
    buildPlan(reports, activeDecisions).undecided
      .filter((edit) => !findingAlreadyDecided(visible, edit.findingId))
      .map((edit) => [edit.findingId, edit]),
  );
  const ordered: PlannedEdit[] = [];
  const days = [...new Set(reports.map((report) => report.day))].sort();
  for (const day of days) {
    for (const report of reports.filter((item) => item.day === day)) {
      const signedDay = leftoversOpen && signed.has(`${report.day}|${report.shopId}`);
      for (const tech of techsWithFindings(report)) {
        const findings = report.findings.filter((finding) => finding.techId === tech.id).slice().sort((a, b) => a.start.localeCompare(b.start));
        for (const finding of findings) {
          if (signedDay && !isReopenedMoveTimeFinding(finding.id)) continue;
          const edit = open.get(finding.id);
          if (edit) ordered.push(edit);
        }
      }
    }
  }
  return ordered;
}

/** Required findings for this submit that are neither in the request nor already decided on an earlier submit. */
export function undecidedSubmitFindingIds(
  batches: FullbayEditBatch[],
  request: { shopId: ShopFilter; days: string[]; decided?: DecidedFinding[]; edits?: Array<{ findingId: string }> },
  requiredFindingIds: (pair: ShopDayRef) => string[],
): string[] {
  const covered = new Set<string>();
  for (const item of request.decided ?? []) covered.add(item.findingId);
  for (const edit of request.edits ?? []) covered.add(edit.findingId);
  const missing: string[] = [];
  const seen = new Set<string>();
  for (const pair of shopDaysCovered(request.shopId, request.days)) {
    for (const findingId of requiredFindingIds(pair)) {
      if (seen.has(findingId) || covered.has(findingId) || findingAlreadyDecided(batches, findingId)) continue;
      seen.add(findingId);
      missing.push(findingId);
    }
  }
  return missing;
}

export interface ShopDayRef {
  day: string;
  shopId: ShopId;
}

export interface RecordedSignoff extends ShopDayRef {
  doneAt: string;
  note?: string | null;
}

/** Shop/day pairs a submit covers. All shops expands to every shop. */
export function shopDaysCovered(shopId: ShopFilter, days: string[]): ShopDayRef[] {
  const shops = shopId === "all" ? SHOPS.map((shop) => shop.id) : [shopId];
  const pairs: ShopDayRef[] = [];
  for (const day of days) {
    for (const id of shops) pairs.push({ day, shopId: id });
  }
  return pairs;
}

function pairKey(day: string, shopId: ShopId): string {
  return `${day}|${shopId}`;
}

function labelPairs(pairs: ShopDayRef[]): string {
  return pairs.map((pair) => `${shopName(pair.shopId)} ${pair.day}`).join(", ");
}

/**
 * Refuse another submit when any covered shop and day is signed off, or when the request
 * would push a shop day that was already submitted with nothing new: every edit on that
 * day must be a never-pushed finding or a retry of a failed one. Applied, already_done, or pending edits are refused.
 * An all-shops batch counts as submitted for every shop on those days.
 */
export function submitRefusal(
  batches: FullbayEditBatch[],
  signoffs: RecordedSignoff[],
  request: { shopId: ShopFilter; days: string[]; edits?: Array<ShopDayRef & { findingId?: string }> },
  openFollowUpPairs: ShopDayRef[] = [],
): string | null {
  const pairs = shopDaysCovered(request.shopId, request.days);
  const seen = new Set(pairs.map((pair) => pairKey(pair.day, pair.shopId)));
  for (const edit of request.edits ?? []) {
    const key = pairKey(edit.day, edit.shopId);
    if (seen.has(key)) continue;
    seen.add(key);
    pairs.push({ day: edit.day, shopId: edit.shopId });
  }

  const signed = pairs.filter((pair) => signoffs.some((signoff) => signoff.day === pair.day && signoff.shopId === pair.shopId && signoff.doneAt));
  const blockingSigned = signed.filter((pair) => {
    const edits = (request.edits ?? []).filter((edit) => edit.day === pair.day && edit.shopId === pair.shopId);
    if (edits.length > 0) return edits.some((edit) => edit.findingId == null || !isMoveTimeFollowUp(edit.findingId));
    return !openFollowUpPairs.some((open) => open.day === pair.day && open.shopId === pair.shopId);
  });
  if (blockingSigned.length > 0) {
    return `Already signed off: ${labelPairs(blockingSigned)}. Submit is closed for a signed-off shop and day.`;
  }

  const submitted = new Set<string>();
  for (const batch of batches) {
    for (const pair of shopDaysCovered(batch.shopId, batch.days)) submitted.add(pairKey(pair.day, pair.shopId));
  }
  const again = pairs.filter((pair) => submitted.has(pairKey(pair.day, pair.shopId)));
  if (again.length === 0) return null;

  const editsOnSubmitted = (request.edits ?? []).filter((edit) => submitted.has(pairKey(edit.day, edit.shopId)));
  const onlyNewOrFailed =
    editsOnSubmitted.length > 0 &&
    editsOnSubmitted.every((edit) => {
      if (edit.findingId == null) return false;
      const latest = latestQueueEdit(batches, edit.findingId);
      return latest == null || latest.status === "failed" || latest.status === "superseded";
    });
  if (onlyNewOrFailed) return null;
  return `Already submitted: ${labelPairs(again)}. Submit is closed for a shop and day that was already submitted.`;
}

export type ShopDayLock = "open" | "signed-off" | "submitted";

/**
 * Shop days in scope whose recommendations are all decided, whose accepted edits are applied,
 * already_done, or not_a_gap, and which have nothing pending or failed. A shop with no recommendations is left out.
 * A resolved edit counts as a decision when an older batch has no decided list.
 */
export function shopDaysToAutoSignOff(
  batches: FullbayEditBatch[],
  scope: ShopDayRef[],
  requiredFindingIds: (pair: ShopDayRef) => string[],
): ShopDayRef[] {
  return scope.filter((pair) => {
    const required = requiredFindingIds(pair);
    if (required.length === 0) return false;
    const latest = latestEditsForShopDay(batches, pair.day, pair.shopId);
    for (const edit of latest.values()) {
      if (editBlocksSignoff(edit.status)) return false;
    }
    const decided = decidedFindingIds(batches, pair.day, pair.shopId);
    for (const [findingId, edit] of latest) {
      if (editIsResolved(edit.status)) decided.add(findingId);
    }
    return required.every((findingId) => decided.has(findingId));
  });
}

function decidedFindingIds(batches: FullbayEditBatch[], day: string, shopId: ShopId): Set<string> {
  const ids = new Set<string>();
  for (const batch of batches) {
    for (const item of batch.decided ?? []) {
      if (item.day === day && item.shopId === shopId) ids.add(item.findingId);
    }
  }
  return ids;
}

/** Newest queued edit for each finding on one shop day. A later batch replaces an earlier one. */
export function latestEditsForShopDay(batches: FullbayEditBatch[], day: string, shopId: ShopId): Map<string, FullbayQueueEdit> {
  const latest = new Map<string, { edit: FullbayQueueEdit; batch: FullbayEditBatch }>();
  for (const batch of batches) {
    for (const edit of batch.edits) {
      if (edit.day !== day || edit.shopId !== shopId) continue;
      const current = latest.get(edit.findingId);
      if (!current || compareBatchDesc(batch, current.batch) < 0) latest.set(edit.findingId, { edit, batch });
    }
  }
  return new Map([...latest.entries()].map(([findingId, value]) => [findingId, value.edit]));
}

export function shopDayLock(
  batches: FullbayEditBatch[],
  signoffs: RecordedSignoff[],
  day: string,
  shopId: ShopId,
): ShopDayLock {
  if (signoffs.some((signoff) => signoff.day === day && signoff.shopId === shopId && signoff.doneAt)) return "signed-off";
  const submitted = batches.some((batch) =>
    shopDaysCovered(batch.shopId, batch.days).some((pair) => pair.day === day && pair.shopId === shopId),
  );
  return submitted ? "submitted" : "open";
}
