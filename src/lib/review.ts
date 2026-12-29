import { applyForgotHours, buildClockCorrections, forgotModeFromDecision, forgotTimeError } from "@/lib/forgot-clock-out";
import { isReopenedMoveTimeFinding, resolvedNonProChange } from "@/lib/move-time";
import { buildNonProEdit, nonProEditType } from "@/lib/nonpro";
import { SHOPS, type DayReport, type Decision, type Finding, type ForgotClockOut, type PlannedEdit, type ServiceOrder, type ShopFilter, type ShopId, type Signoff, type SkippedOrder, type Submission, type Technician } from "@/lib/types";
import { appliedWindow, creditedMinutesOf, parseClock, UTILIZATION_ROUNDING_MINUTES, utilizationDisplay } from "@/lib/time";

export const UTILIZATION_GOAL = 0.98;

export function shopName(shopId: ShopId): string {
  return SHOPS.find((shop) => shop.id === shopId)?.name ?? shopId;
}

export function shopsWithData(reports: DayReport[]): ShopId[] {
  const present = new Set(reports.map((report) => report.shopId));
  return SHOPS.filter((shop) => present.has(shop.id)).map((shop) => shop.id);
}

export function shopsInScope(shopId: ShopFilter, reports: DayReport[]): ShopId[] {
  const loaded = shopsWithData(reports);
  if (shopId === "all") return loaded;
  return loaded.filter((id) => id === shopId);
}

export function filterReports(reports: DayReport[], shopId: ShopFilter, days: string[]): DayReport[] {
  return reports.filter(
    (report) => days.includes(report.day) && (shopId === "all" || report.shopId === shopId),
  );
}

export function signoffKey(day: string, shopId: ShopId): string {
  return `${day}|${shopId}`;
}

/**
 * Copies server sign-offs into the browser review.
 * A local done flag that the server no longer has is dropped, so a reopened shop day is open again.
 */
export function mergeServerSignoffs(
  local: Record<string, Signoff>,
  server: { day: string; shopId: ShopId; doneAt: string; note?: string | null }[],
): Record<string, Signoff> {
  const serverKeys = new Set(server.map((item) => signoffKey(item.day, item.shopId)));
  let changed = false;
  const signoffs: Record<string, Signoff> = { ...local };
  for (const [key, value] of Object.entries(signoffs)) {
    if (!value.doneAt || serverKeys.has(key)) continue;
    delete signoffs[key];
    changed = true;
  }
  for (const item of server) {
    const key = signoffKey(item.day, item.shopId);
    if (signoffs[key]?.doneAt) continue;
    const note = typeof item.note === "string" && item.note.trim().length > 0 ? item.note.trim() : null;
    signoffs[key] = note ? { attested: true, doneAt: item.doneAt, note } : { attested: true, doneAt: item.doneAt };
    changed = true;
  }
  return changed ? signoffs : local;
}

export type DayChipTone = "done" | "due" | "open";

/**
 * Done when every shop in the current filter is signed off.
 * The chip then carries the latest sign-off time. A due day that is not done stays Due.
 */
export function dayChipState(
  day: string,
  shopIds: ShopId[],
  signoffs: Record<string, Signoff>,
  dueDays: string[],
): { tone: DayChipTone; doneAt: string | null; note: string | null } {
  const doneAts = shopIds.map((shopId) => signoffs[signoffKey(day, shopId)]?.doneAt ?? null);
  if (shopIds.length > 0 && doneAts.every((doneAt) => Boolean(doneAt))) {
    const doneAt = doneAts.filter((doneAt): doneAt is string => Boolean(doneAt)).sort().at(-1) ?? null;
    const notes = shopIds.map((shopId) => {
      const note = signoffs[signoffKey(day, shopId)]?.note;
      return typeof note === "string" && note.trim().length > 0 ? note.trim() : null;
    });
    const shared = notes[0];
    const note = shared != null && notes.every((item) => item === shared) ? shared : null;
    return { tone: "done", doneAt, note };
  }
  if (dueDays.includes(day)) return { tone: "due", doneAt: null, note: null };
  return { tone: "open", doneAt: null, note: null };
}

export function statusLabel(status: ServiceOrder["status"]): string {
  if (status === "priorities") return "Open on priorities";
  if (status === "office") return "Office tab, not invoiced";
  return "Invoiced / closed";
}

export function orderFor(report: DayReport, orderId: string): ServiceOrder | undefined {
  return report.orders.find((order) => order.id === orderId);
}

export function techFor(report: DayReport, techId: string): Technician | undefined {
  return report.technicians.find((tech) => tech.id === techId);
}

/**
 * Findings a manager must accept, reject, or override for this shop and day.
 * Invoiced orders and rows with no recommendation are not included. An empty list means this shop has nothing to sign off.
 */
/**
 * Findings a submit must decide.
 * On a signed-off shop day, once move-time leftovers are open, only those reopened lines count.
 */
export function requiredFindingsForSubmit(
  reports: DayReport[],
  pair: { day: string; shopId: ShopId },
  signoffs: { day: string; shopId: ShopId; doneAt?: string | null }[],
  leftoversOpen: boolean,
): string[] {
  const ids = requiredDecisionFindingIds(reports, pair);
  if (!leftoversOpen) return ids;
  const signed = signoffs.some((item) => item.day === pair.day && item.shopId === pair.shopId && item.doneAt);
  if (!signed) return ids;
  return ids.filter((id) => isReopenedMoveTimeFinding(id));
}

export function requiredDecisionFindingIds(reports: DayReport[], pair: { day: string; shopId: ShopId }): string[] {
  const report = reports.find((item) => item.day === pair.day && item.shopId === pair.shopId);
  if (!report) return [];
  return report.findings
    .filter((finding) => {
      if (techFor(report, finding.techId) == null) return false;
      if (finding.forgotClockOut) return true;
      if (finding.nonPro) return true;
      return finding.recommendation != null && isEligible(report, finding);
    })
    .map((finding) => finding.id);
}

/** Eligible orders are open on priorities or sitting on the office tab. Invoiced orders are not. */
export function isEligible(report: DayReport, finding: Finding): boolean {
  if (!finding.recommendation) return false;
  const order = orderFor(report, finding.recommendation.orderId);
  return order != null && order.status !== "invoiced";
}

export function techsWithFindings(report: DayReport): Technician[] {
  const ids = new Set(report.findings.map((finding) => finding.techId));
  return report.technicians.filter((tech) => ids.has(tech.id));
}

export function techsWithoutFindings(report: DayReport): Technician[] {
  const ids = new Set(report.findings.map((finding) => finding.techId));
  return report.technicians.filter((tech) => !ids.has(tech.id));
}

export interface TechOutlook {
  recommendedMinutes: number;
  requiredMinutes: number;
  optionalMinutes: number;
  /** Minutes from Non-Pro choices that assign the span to a service order. Keep adds none. */
  choiceMinutes: number;
  /** SO minutes still needed to reach 98%, from hours that count. A pending midnight punch is left out. */
  minutesToGoal: number;
  ifRequired: number | null;
  ifAll: number | null;
  /** Clocked and SO hours after a forgotten clock-out is excluded or corrected. */
  countedClockedHours: number;
  countedSoHours: number;
  /** Midnight hours held out of utilization until the manager sets both end times. */
  pendingClockedHours: number;
  pendingSoHours: number;
}

/**
 * Utilization if every eligible recommendation is kept, plus Non-Pro spans the manager has assigned.
 * An undecided Non-Pro row adds nothing. Keep adds nothing. Rejects and the no-order flag add nothing.
 */
export function techOutlook(report: DayReport, tech: Technician, decisions: Record<string, Decision> = {}): TechOutlook {
  let requiredMinutes = 0;
  let optionalMinutes = 0;
  let choiceMinutes = 0;
  for (const finding of report.findings) {
    if (finding.techId !== tech.id) continue;
    if (finding.nonPro) {
      choiceMinutes += nonProMinutes(finding, decisions[finding.id]);
      continue;
    }
    if (!finding.recommendation || !isEligible(report, finding)) continue;
    if (finding.recommendation.optional) optionalMinutes += finding.recommendation.minutes;
    else requiredMinutes += finding.recommendation.minutes;
  }
  const counted = countedHoursForTech(report, tech, decisions);
  const minutesToGoal = Math.max(0, Math.round((UTILIZATION_GOAL * counted.clockedHours - counted.soHours) * 60));
  const projected = requiredMinutes + optionalMinutes + choiceMinutes;
  return {
    recommendedMinutes: requiredMinutes + optionalMinutes,
    requiredMinutes,
    optionalMinutes,
    choiceMinutes,
    minutesToGoal,
    ifRequired: utilization(counted.soHours + (requiredMinutes + choiceMinutes) / 60, counted.clockedHours),
    ifAll: utilization(counted.soHours + projected / 60, counted.clockedHours),
    countedClockedHours: counted.clockedHours,
    countedSoHours: counted.soHours,
    pendingClockedHours: counted.pendingClockedHours,
    pendingSoHours: counted.pendingSoHours,
  };
}

/** Hours that count for utilization. A midnight punch stays out until both end times are set. */
export function countedHoursForTech(
  report: DayReport,
  tech: Technician,
  decisions: Record<string, Decision>,
): { clockedHours: number; soHours: number; pendingClockedHours: number; pendingSoHours: number } {
  let clockedHours = tech.clockedHours;
  let soHours = tech.soHours;
  let pendingClockedHours = 0;
  let pendingSoHours = 0;
  for (const finding of report.findings) {
    if (finding.techId !== tech.id || !finding.forgotClockOut) continue;
    const next = applyForgotHours(clockedHours, soHours, finding.forgotClockOut, forgotModeFromDecision(finding.forgotClockOut, decisions[finding.id]));
    clockedHours = next.clockedHours;
    soHours = next.soHours;
    pendingClockedHours += next.pendingClockedHours;
    pendingSoHours += next.pendingSoHours;
  }
  return { clockedHours, soHours, pendingClockedHours, pendingSoHours };
}

function nonProMinutes(finding: Finding, decision: Decision | undefined): number {
  const built = buildNonProEdit(finding, decision);
  return built.ok ? built.minutes : 0;
}

export function ordersWithoutEdit(report: DayReport): ServiceOrder[] {
  const edited = new Set(
    report.findings.flatMap((finding) => (finding.recommendation ? [finding.recommendation.orderId] : [])),
  );
  return report.orders.filter((order) => !edited.has(order.id));
}

export function attest(current: Signoff | undefined, attested: boolean): Signoff {
  if (!attested) return { attested: false, doneAt: null };
  return { attested: true, doneAt: current?.doneAt ?? null, ...(current?.note ? { note: current.note } : {}) };
}

/** A day stays open until the utilization checkbox is checked. */
export function markDone(current: Signoff | undefined, now: string): Signoff | null {
  if (!current?.attested) return null;
  return { attested: true, doneAt: now, ...(current.note ? { note: current.note } : {}) };
}

export type AuditStatus = "approved" | "open";

/** Approved when every shop in view is marked done. A day with any shop still open is not approved. */
export function auditStatus(day: string, shopIds: ShopId[], signoffs: Record<string, Signoff>): AuditStatus {
  if (shopIds.length === 0) return "open";
  const done = shopIds.every((shopId) => Boolean(signoffs[signoffKey(day, shopId)]?.doneAt));
  return done ? "approved" : "open";
}

export function auditLabel(status: AuditStatus): string {
  return status === "approved" ? "Approved" : "Not approved";
}

export function utilization(soHours: number, clockedHours: number): number | null {
  if (clockedHours <= 0) return null;
  return soHours / clockedHours;
}

export function goalText(ratio: number | null): string {
  if (ratio == null) return "No clocked hours";
  const shown = ratio > 1 ? 1 : ratio;
  const points = (shown - UTILIZATION_GOAL) * 100;
  const label = Math.abs(points).toFixed(1);
  if (Number(label) === 0) return "At the 98% goal";
  if (points > 0) return `${label} points above the 98% goal`;
  return `${label} points below the 98% goal`;
}

export interface TechTotal {
  shopId: ShopId;
  techId: string;
  name: string;
  clockedHours: number;
  baselineSoHours: number;
  addedMinutes: number;
  /** Midnight clocked hours left out until a forgotten clock-out is corrected. */
  pendingClockedHours: number;
  pendingSoHours: number;
}

export function addedMinutes(report: DayReport, finding: Finding, decision: Decision | undefined): number {
  if (finding.nonPro) return nonProMinutes(finding, decision);
  if (!decision || !isEligible(report, finding) || !finding.recommendation) return 0;
  if (decision.kind === "reject") return 0;
  const credited = creditedMinutesOf(decision);
  if (credited != null) return credited;
  const window = appliedWindow(finding.recommendation, decision);
  if (!window.valid) return 0;
  return movedMinutes(report, finding, window.start, window.end, window.minutes);
}

/**
 * Minutes the service-order punch actually grows.
 * A Clock In that would land on the previous Out is bumped one minute, matching Fullbay apply.
 */
function movedMinutes(report: DayReport, finding: Finding, start: string, end: string, fallback: number): number {
  const recommendation = finding.recommendation;
  if (!recommendation) return fallback;
  const punch = serviceOrderPunch(report, finding, recommendation.orderId);
  if (!punch) return fallback;
  const startMin = parseClock(start);
  const endMin = parseClock(end);
  const punchIn = parseClock(punch.start);
  const punchOut = parseClock(punch.end);
  if (startMin == null || endMin == null || punchIn == null || punchOut == null) return fallback;
  if (recommendation.summary.startsWith("Start ")) {
    let nextIn = startMin;
    const previousEnd = previousPunchEnd(report, finding);
    if (previousEnd != null && nextIn <= previousEnd) nextIn = previousEnd + 1;
    const moved = Math.max(0, punchIn - nextIn);
    return moved > fallback ? fallback : moved;
  }
  const moved = Math.max(0, endMin - punchOut);
  return moved > fallback ? fallback : moved;
}

function serviceOrderPunch(report: DayReport, finding: Finding, orderId: string): Finding | null {
  const rows = report.findings.filter(
    (item) => item.techId === finding.techId && item.kind === "as_is" && item.detail.includes(orderId),
  );
  if (recommendationStarts(finding)) {
    return rows.find((item) => item.start === finding.end || item.start === finding.recommendation?.end) ?? rows[0] ?? null;
  }
  return rows.find((item) => item.end === finding.start || item.end === finding.recommendation?.start) ?? rows[0] ?? null;
}

function recommendationStarts(finding: Finding): boolean {
  return Boolean(finding.recommendation?.summary.startsWith("Start "));
}

function previousPunchEnd(report: DayReport, finding: Finding): number | null {
  const gapStart = parseClock(finding.start);
  if (gapStart == null) return null;
  let best: number | null = null;
  for (const item of report.findings) {
    if (item.techId !== finding.techId || item.kind !== "as_is") continue;
    const end = parseClock(item.end);
    if (end == null || end > gapStart) continue;
    if (best == null || end > best) best = end;
  }
  return best;
}

export function overUtilizationMessage(techName: string, soHours: number, clockedHours: number): string {
  const ratio = utilization(soHours, clockedHours);
  const percent = ratio == null ? "—" : `${(ratio * 100).toFixed(1)}%`;
  return `This edit would put ${techName} at ${percent}. SO time can't be more than clocked time (${clockedHours.toFixed(2)} h). Reduce or reject an edit for this tech.`;
}

export interface OverUtilizationIssue {
  shopId: ShopId;
  day: string;
  techId: string;
  techName: string;
  findingIds: string[];
  soHours: number;
  clockedHours: number;
  message: string;
}

/**
 * Accepted and overridden lines, including pending and previewed ones, cannot push SO time
 * past clocked time. Half a minute covers timestamp rounding.
 */
export function overUtilizationIssues(reports: DayReport[], decisions: Record<string, Decision>): OverUtilizationIssue[] {
  const issues: OverUtilizationIssue[] = [];
  for (const report of reports) {
    const totals = techTotals([report], decisions);
    for (const total of totals) {
      const soHours = soHoursAfter(total);
      if (utilizationExcessMinutes(soHours, total.clockedHours) <= UTILIZATION_ROUNDING_MINUTES) continue;
      const findingIds = report.findings
        .filter((finding) => finding.techId === total.techId && addedMinutes(report, finding, decisions[finding.id]) > 0)
        .map((finding) => finding.id);
      issues.push({
        shopId: report.shopId,
        day: report.day,
        techId: total.techId,
        techName: total.name,
        findingIds,
        soHours,
        clockedHours: total.clockedHours,
        message: overUtilizationMessage(total.name, soHours, total.clockedHours),
      });
    }
  }
  return issues;
}

function utilizationExcessMinutes(soHours: number, clockedHours: number): number {
  if (!(clockedHours > 0)) return 0;
  return Math.max(0, (soHours - clockedHours) * 60);
}

export function utilizationLabel(soHours: number, clockedHours: number): string {
  return utilizationDisplay(soHours, clockedHours).text;
}

export function techTotals(reports: DayReport[], decisions: Record<string, Decision>): TechTotal[] {
  const totals = new Map<string, TechTotal>();
  for (const report of reports) {
    for (const tech of report.technicians) {
      const key = `${report.shopId}|${tech.id}`;
      const current = totals.get(key) ?? {
        shopId: report.shopId,
        techId: tech.id,
        name: tech.name,
        clockedHours: 0,
        baselineSoHours: 0,
        addedMinutes: 0,
        pendingClockedHours: 0,
        pendingSoHours: 0,
      };
      const counted = countedHoursForTech(report, tech, decisions);
      current.clockedHours += counted.clockedHours;
      current.baselineSoHours += counted.soHours;
      current.pendingClockedHours += counted.pendingClockedHours;
      current.pendingSoHours += counted.pendingSoHours;
      totals.set(key, current);
    }
    for (const finding of report.findings) {
      const minutes = addedMinutes(report, finding, decisions[finding.id]);
      if (minutes === 0) continue;
      const key = `${report.shopId}|${finding.techId}`;
      const current = totals.get(key);
      if (current) current.addedMinutes += minutes;
    }
  }
  return [...totals.values()];
}

export function soHoursAfter(total: TechTotal): number {
  return total.baselineSoHours + total.addedMinutes / 60;
}

/** Baseline and corrected utilization for one trail day, limited to the shops currently in view. */
export function dayUtilization(
  reports: DayReport[],
  day: string,
  shopIds: ShopId[],
  decisions: Record<string, Decision>,
): { original: number | null; corrected: number | null } {
  const scoped = reports.filter((report) => report.day === day && shopIds.includes(report.shopId));
  const sum = sumTotals(techTotals(scoped, decisions));
  return {
    original: utilization(sum.baselineSoHours, sum.clockedHours),
    corrected: utilization(sum.baselineSoHours + sum.addedMinutes / 60, sum.clockedHours),
  };
}

export function sumTotals(totals: TechTotal[]): {
  clockedHours: number;
  baselineSoHours: number;
  addedMinutes: number;
  pendingClockedHours: number;
  pendingSoHours: number;
} {
  return totals.reduce(
    (sum, total) => ({
      clockedHours: sum.clockedHours + total.clockedHours,
      baselineSoHours: sum.baselineSoHours + total.baselineSoHours,
      addedMinutes: sum.addedMinutes + total.addedMinutes,
      pendingClockedHours: sum.pendingClockedHours + (total.pendingClockedHours ?? 0),
      pendingSoHours: sum.pendingSoHours + (total.pendingSoHours ?? 0),
    }),
    { clockedHours: 0, baselineSoHours: 0, addedMinutes: 0, pendingClockedHours: 0, pendingSoHours: 0 },
  );
}

function plannedEdit(
  report: DayReport,
  finding: Finding,
  decision: Decision | undefined,
): PlannedEdit | null {
  if (finding.forgotClockOut) return plannedForgotEdit(report, finding, finding.forgotClockOut, decision);
  if (finding.nonPro) return plannedNonProEdit(report, finding, decision);
  if (!finding.recommendation || !isEligible(report, finding)) return null;
  const moveDecision = decision?.nonProEditType ? undefined : decision;
  const order = orderFor(report, finding.recommendation.orderId);
  const tech = techFor(report, finding.techId);
  if (!order || !tech) return null;

  const nonProChange = resolvedNonProChange(finding.recommendation, moveDecision);
  const moveFields = {
    ...(nonProChange ? { nonProChange } : {}),
    ...(finding.followUp ? { followUp: true } : {}),
  };
  if (!moveDecision) {
    return {
      findingId: finding.id,
      day: report.day,
      shopId: report.shopId,
      techName: tech.name,
      orderId: order.id,
      work: finding.recommendation.work,
      orderStatus: order.status,
      decision: "undecided" as const,
      start: finding.recommendation.start,
      end: finding.recommendation.end,
      minutes: 0,
      error: null,
      ...moveFields,
    };
  }

  const window = appliedWindow(finding.recommendation, moveDecision);
  return {
    findingId: finding.id,
    day: report.day,
    shopId: report.shopId,
    techName: tech.name,
    orderId: order.id,
    work: finding.recommendation.work,
    orderStatus: order.status,
    decision: moveDecision.kind,
    start: window.start,
    end: window.end,
    minutes: moveDecision.kind === "reject" || !window.valid ? 0 : addedMinutes(report, finding, moveDecision),
    error: window.error,
    ...moveFields,
  };
}

function plannedForgotEdit(
  report: DayReport,
  finding: Finding,
  info: ForgotClockOut,
  decision: Decision | undefined,
): PlannedEdit | null {
  const tech = techFor(report, finding.techId);
  if (!tech) return null;
  const orderId = info.order?.orderId ?? "Clock-out";
  const work = info.order?.work || "Clock-out";
  const order = orderFor(report, orderId);
  const base = {
    findingId: finding.id,
    day: report.day,
    shopId: report.shopId,
    techName: tech.name,
    orderId,
    work,
    orderStatus: order?.status ?? ("priorities" as const),
    start: info.order?.clockIn ?? info.shift?.clockIn ?? finding.start,
    end: info.order?.clockOut ?? info.shift?.clockOut ?? finding.end,
    forgotClockOut: true as const,
  };
  if (!decision) return { ...base, decision: "undecided" as const, minutes: 0, error: null };
  if (decision.kind === "reject") return { ...base, decision: "reject" as const, minutes: 0, error: null };

  const shiftOut = decision.shiftClockOut ?? "";
  const soOut = decision.soClockOut ?? "";
  const error = forgotTimeError(info, shiftOut, soOut);
  if (error) return { ...base, decision: "undecided" as const, minutes: 0, error };
  const corrections = buildClockCorrections(info, tech.name, shiftOut, soOut);
  const soCorrection = corrections.find((correction) => correction.type === "so_out");
  return {
    ...base,
    decision: decision.kind === "accept" ? "accept" : "override",
    end: soCorrection?.newTime ?? shiftOut,
    minutes: 0,
    error: null,
    corrections,
  };
}

function plannedNonProEdit(report: DayReport, finding: Finding, decision: Decision | undefined): PlannedEdit | null {
  const tech = techFor(report, finding.techId);
  if (!tech || !finding.nonPro) return null;
  const built = decision ? buildNonProEdit(finding, decision) : null;
  const editType = nonProEditType(decision);
  const row = built?.ok ? built.payload.rows[0] : undefined;
  const orderId = row?.orderId ?? "Non-Pro";
  const work = row?.work ?? "Attendance";
  const order = orderFor(report, orderId);
  const base = {
    findingId: finding.id,
    day: report.day,
    shopId: report.shopId,
    techName: tech.name,
    orderId,
    work,
    orderStatus: order?.status ?? "priorities",
    start: row?.newClockIn ?? finding.start,
    end: row?.newClockOut ?? finding.end,
  };

  if (!decision || !editType) {
    return { ...base, decision: "undecided", minutes: 0, error: null };
  }
  if (!built || !built.ok) {
    return {
      ...base,
      decision: decision.kind === "reject" ? "reject" : "accept",
      minutes: 0,
      error: built && !built.ok ? built.error : "Choose what to do with this Non-Pro row.",
    };
  }
  if (editType === "keep") {
    return { ...base, orderId: "Non-Pro", work: "Attendance", decision: "reject", start: finding.start, end: finding.end, minutes: 0, error: null, nonPro: built.payload };
  }
  return { ...base, decision: "accept", minutes: built.minutes, error: null, nonPro: built.payload };
}

export interface ReviewPlan {
  edits: PlannedEdit[];
  rejected: PlannedEdit[];
  undecided: PlannedEdit[];
  invalid: PlannedEdit[];
  skipped: SkippedOrder[];
}

export function buildPlan(reports: DayReport[], decisions: Record<string, Decision>): ReviewPlan {
  const plan: ReviewPlan = { edits: [], rejected: [], undecided: [], invalid: [], skipped: [] };

  for (const report of reports) {
    for (const finding of report.findings) {
      const edit = plannedEdit(report, finding, decisions[finding.id]);
      if (!edit) continue;
      if (edit.decision === "undecided") plan.undecided.push(edit);
      else if (edit.error) plan.invalid.push(edit);
      else if (edit.decision === "reject") plan.rejected.push(edit);
      else plan.edits.push(edit);
    }

    for (const order of report.orders) {
      if (order.status !== "invoiced") continue;
      plan.skipped.push({
        day: report.day,
        shopId: report.shopId,
        orderId: order.id,
        title: order.title,
        reason: "Invoiced / closed",
      });
    }
  }

  return plan;
}

/** Button and error copy while suggestions on this shop and day still have no decision. */
export function suggestionsNeedDecisionLabel(count: number): string {
  return count === 1 ? "1 suggestion needs a decision" : `${count} suggestions need a decision`;
}

/**
 * Submit stays closed until every suggestion has a decision.
 * `stillOpen` is the count that still needs one after earlier applied, failed, and rejected lines are treated as decided.
 */
/** Server-side check. Returns the first over-100% message, or null when every tech stays within clocked time. */
export function overUtilizationSubmitError(reports: DayReport[], decisions: Record<string, Decision>): string | null {
  return overUtilizationIssues(reports, decisions)[0]?.message ?? null;
}

export function submitBlockers(
  plan: ReviewPlan,
  stillOpen = plan.undecided.length,
  reports: DayReport[] = [],
  decisions: Record<string, Decision> = {},
): string[] {
  if (plan.invalid.length > 0) {
    return plan.invalid.map((edit) => `${edit.techName} ${edit.orderId}: ${edit.error}`);
  }
  if (stillOpen > 0) return [`${suggestionsNeedDecisionLabel(stillOpen)}.`];
  const over = overUtilizationIssues(reports, decisions).map((issue) => issue.message);
  if (over.length > 0) return over;
  if (plan.edits.length + plan.rejected.length + plan.undecided.length === 0) {
    return ["No recommendations to decide for this selection."];
  }
  return [];
}

export function buildSubmission(
  reports: DayReport[],
  decisions: Record<string, Decision>,
  shopId: ShopFilter,
  days: string[],
  submittedAt: string,
): Submission {
  const plan = buildPlan(reports, decisions);
  return {
    submittedAt,
    shopId,
    days: [...days].sort(),
    edits: plan.edits,
    rejected: plan.rejected,
    undecided: plan.undecided,
    skipped: plan.skipped,
  };
}

export function submissionFingerprint(submission: Pick<Submission, "shopId" | "days" | "edits" | "rejected" | "undecided" | "skipped">): string {
  return JSON.stringify({
    shopId: submission.shopId,
    days: [...submission.days].sort(),
    edits: submission.edits,
    rejected: submission.rejected,
    undecided: submission.undecided,
    skipped: submission.skipped,
  });
}
