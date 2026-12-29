"use client";

import { useEffect, useState } from "react";
import { OrderStatusBadge } from "@/components/order-status";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ManagerCallPanel } from "@/components/manager-call-panel";
import { formatDay } from "@/lib/dates";
import { FORGOT_CLOCK_OUT_LABEL, forgotTimeError } from "@/lib/forgot-clock-out";
import { latestQueueEdit, reviewApplyText, suggestionsNeedingDecision, type FullbayEditBatch, type RecordedSignoff } from "@/lib/fullbay-edit-queue";
import { moveTimeLines, shiftClockOutNote } from "@/lib/move-time";
import { buildNonProEdit, clampSplitTime, defaultKeptWindow, defaultPartialChoice, describeNonProEdit, splitMidpoint } from "@/lib/nonpro";
import {
  buildPlan,
  isEligible,
  ordersWithoutEdit,
  shopName,
  statusLabel,
  suggestionsNeedDecisionLabel,
  techOutlook,
  techsWithFindings,
  techsWithoutFindings,
  overUtilizationIssues,
  utilization,
  type TechOutlook,
} from "@/lib/review";
import type { ManagerCall } from "@/lib/fullbay-edit-queue";
import type { DayReport, Decision, DecisionKind, Finding, NonProEditType, NonProRemainder, Technician } from "@/lib/types";
import { appliedWindow, formatClock, formatDuration, utilizationDisplay } from "@/lib/time";
import { UtilizationValue } from "@/components/utilization-value";

export function ReviewView({
  days,
  reports,
  decisions,
  submitError,
  submitLock,
  isLocked,
  batches,
  signoffs = [],
  onDecision,
  onRejectFailure,
  onManagerDecision,
  rejectingId,
  rejectError,
  decidingId,
  decisionError,
  reveal,
  highlightedFindingId,
  onRevealLine,
  onSubmit,
}: {
  days: string[];
  reports: DayReport[];
  decisions: Record<string, Decision>;
  submitError: string | null;
  submitLock: string | null;
  isLocked: (day: string, shopId: DayReport["shopId"]) => boolean;
  batches: FullbayEditBatch[];
  signoffs?: RecordedSignoff[];
  onDecision: (findingId: string, decision: Decision | null) => void;
  onRejectFailure: (findingId: string) => void;
  onManagerDecision: (findingId: string, call: ManagerCall) => void;
  rejectingId: string | null;
  rejectError: { findingId: string; message: string } | null;
  decidingId: string | null;
  decisionError: { findingId: string; message: string } | null;
  reveal: { findingId: string; focusId: string } | null;
  highlightedFindingId: string | null;
  onRevealLine: (findingId: string) => void;
  onSubmit: () => void;
}) {
  const plan = buildPlan(reports, decisions);
  const needingDecision = suggestionsNeedingDecision(reports, decisions, batches, signoffs);
  const nothingToDecide = plan.edits.length + plan.rejected.length + plan.undecided.length + plan.invalid.length === 0;
  const overIssues = overUtilizationIssues(reports, decisions);
  const waitingOnDecisions = needingDecision.length > 0 && submitLock == null && !nothingToDecide;
  const submitBlocked = waitingOnDecisions || overIssues.length > 0;

  useEffect(() => {
    if (!reveal) return;
    let cancelled = false;
    let attempts = 0;
    let timer = 0;
    function tryReveal() {
      if (cancelled || !reveal) return;
      const row = document.getElementById(`finding-${reveal.findingId}`);
      if (!(row instanceof HTMLElement)) {
        attempts += 1;
        if (attempts < 10) timer = window.setTimeout(tryReveal, 40);
        return;
      }
      openCollapsedAncestors(row);
      const focusTarget = document.getElementById(reveal.focusId);
      const target = focusTarget instanceof HTMLElement ? focusTarget : row;
      target.scrollIntoView({ behavior: "smooth", block: "center" });
      if (focusTarget instanceof HTMLElement) focusTarget.focus({ preventScroll: true, focusVisible: true } as FocusOptions);
      else row.focus({ preventScroll: true });
    }
    timer = window.setTimeout(tryReveal, 0);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [reveal]);

  return (
    <div className="flex flex-col gap-8">
      {[...days].sort().map((day) => {
        const dayReports = reports.filter((report) => report.day === day);
        return (
          <section key={day} className="flex flex-col gap-4">
            <h2 className="text-xl font-medium">{formatDay(day)}</h2>
            {dayReports.length === 0 ? (
              <p className="rounded-xl bg-muted/50 p-4 text-sm leading-6">
                No findings for this selection. The day stays on the audit trail until it is signed off.
              </p>
            ) : (
              dayReports.map((report) => (
                <ShopDay key={report.shopId} report={report} decisions={decisions} isLocked={isLocked} batches={batches} onDecision={onDecision} onRejectFailure={onRejectFailure} onManagerDecision={onManagerDecision} rejectingId={rejectingId} rejectError={rejectError} decidingId={decidingId} decisionError={decisionError} highlightedFindingId={highlightedFindingId} />
              ))
            )}
          </section>
        );
      })}

      <div className="flex flex-col items-start gap-3 border-t pt-6">
        <Button
          type="button"
          size="lg"
          disabled={nothingToDecide || submitLock != null || overIssues.length > 0}
          aria-disabled={submitBlocked || nothingToDecide || submitLock != null}
          className={submitBlocked ? "opacity-50" : undefined}
          onClick={() => {
            const first = needingDecision[0];
            if (first) {
              onRevealLine(first.findingId);
              return;
            }
            if (overIssues.length > 0) {
              const findingId = overIssues[0]?.findingIds[0];
              if (findingId) onRevealLine(findingId);
              return;
            }
            onSubmit();
          }}
        >
          {needingDecision.length > 0 ? suggestionsNeedDecisionLabel(needingDecision.length) : "Submit decisions"}
        </Button>
        {submitLock ? <p className="max-w-2xl text-sm text-destructive">{submitLock}</p> : null}
        <p className="max-w-2xl text-sm text-muted-foreground">
          Saves this confirmation in the browser and queues accepted and overridden edits for Fullbay Time Stamp apply. Rejected edits are not queued.
        </p>
        {plan.invalid.length > 0 ? (
          <ul className="flex flex-col gap-1 text-sm text-destructive">
            {plan.invalid.map((edit) => (
              <li key={edit.findingId}>
                <button type="button" className="text-left underline decoration-destructive/50 underline-offset-2 hover:decoration-destructive" onClick={() => onRevealLine(edit.findingId)}>
                  {edit.techName} {edit.orderId}: {edit.error}
                </button>
              </li>
            ))}
          </ul>
        ) : overIssues.length > 0 ? (
          <ul className="flex flex-col gap-1 text-sm text-destructive">
            {overIssues.map((issue) => (
              <li key={`${issue.day}|${issue.shopId}|${issue.techId}`}>
                <button
                  type="button"
                  className="text-left underline decoration-destructive/50 underline-offset-2 hover:decoration-destructive"
                  onClick={() => {
                    const findingId = issue.findingIds[0];
                    if (findingId) onRevealLine(findingId);
                  }}
                >
                  {issue.message}
                </button>
              </li>
            ))}
          </ul>
        ) : submitError ? (
          <p role="alert" className="text-sm text-destructive">
            {submitError}
          </p>
        ) : null}
      </div>
    </div>
  );
}

function ShopDay({
  report,
  decisions,
  isLocked,
  batches,
  onDecision,
  onRejectFailure,
  onManagerDecision,
  rejectingId,
  rejectError,
  decidingId,
  decisionError,
  highlightedFindingId,
}: {
  report: DayReport;
  decisions: Record<string, Decision>;
  isLocked: (day: string, shopId: DayReport["shopId"]) => boolean;
  batches: FullbayEditBatch[];
  onDecision: (findingId: string, decision: Decision | null) => void;
  onRejectFailure: (findingId: string) => void;
  onManagerDecision: (findingId: string, call: ManagerCall) => void;
  rejectingId: string | null;
  rejectError: { findingId: string; message: string } | null;
  decidingId: string | null;
  decisionError: { findingId: string; message: string } | null;
  highlightedFindingId: string | null;
}) {
  const active = techsWithFindings(report);
  const quiet = techsWithoutFindings(report).filter((tech) => {
    const ratio = utilization(tech.soHours, tech.clockedHours);
    return ratio != null && ratio >= 0.98;
  });
  const otherOrders = ordersWithoutEdit(report);
  const needsCall = report.findings.some((finding) => latestQueueEdit(batches, finding.id)?.status === "failed");

  return (
    <div className="flex flex-col gap-8">
      <div>
        <p className="text-sm font-medium text-muted-foreground">{shopName(report.shopId)} shop — missed time and suggested edits</p>
        {needsCall ? (
          <p className="mt-2 w-fit rounded-full bg-red-700 px-2 py-0.5 text-xs font-semibold text-white">Needs your call</p>
        ) : null}
        <p className="mt-1 max-w-3xl text-sm leading-6 text-muted-foreground">
          Only time inside a clocked window counts. Off-the-clock stretches are in the table so the day reads straight through, and they are not gaps. Times are Eastern. Yellow is missed time. Orange is billable work with no service order.
        </p>
        <p className="mt-1 max-w-3xl text-sm leading-6 text-muted-foreground">
          These rows come from the Fullbay timesheet. A gap with no Clock In Comment is aimed at the nearest service order for that tech. A Clock In Comment that names a coworker, such as “Help Nick”, is aimed at that person’s overlapping service order on the same shop day. Time on another shop’s service order is covered: it is labeled with that shop, it is not a gap, and it is not an edit. A Non-Pro attendance row is marked Review. Keep it, keep part of it and give the rest to the service order before or after it, give the span to either neighbor, split it, or move it onto another service order. Each of those choices has editable times. A shift or service order that runs to 11:55 PM or later is flagged as a likely forgotten clock-out. Set the real shift clock-out and the real SO end, or reject the flag. Orders are marked open on priorities.
        </p>
      </div>

      {active.map((tech) => (
        <TechDay key={tech.id} report={report} tech={tech} decisions={decisions} locked={isLocked(report.day, report.shopId)} batches={batches} onDecision={onDecision} onRejectFailure={onRejectFailure} onManagerDecision={onManagerDecision} rejectingId={rejectingId} rejectError={rejectError} decidingId={decidingId} decisionError={decisionError} highlightedFindingId={highlightedFindingId} />
      ))}

      {quiet.length > 0 ? (
        <div className="flex flex-col gap-2">
          <NoChangeTable technicians={quiet} />
        </div>
      ) : null}

      {otherOrders.length > 0 ? (
        <div className="rounded-xl bg-card p-4 ring-1 ring-foreground/10">
          <h3 className="font-medium">Orders with no recommended edit</h3>
          <ul className="mt-3 flex flex-col gap-3 text-sm">
            {otherOrders.map((order) => (
              <li key={order.id} className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                <span>
                  {order.id}
                  {order.title ? ` ${order.title}` : ""}
                </span>
                <span className="flex flex-wrap items-center gap-2">
                  <OrderStatusBadge status={order.status} />
                  <span className="text-muted-foreground">
                    {order.status === "invoiced" ? "Submit skips this order." : "No recommended edit."}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}

function TechDay({
  report,
  tech,
  decisions,
  locked,
  batches,
  onDecision,
  onRejectFailure,
  onManagerDecision,
  rejectingId,
  rejectError,
  decidingId,
  decisionError,
  highlightedFindingId,
}: {
  report: DayReport;
  tech: Technician;
  decisions: Record<string, Decision>;
  locked: boolean;
  batches: FullbayEditBatch[];
  onDecision: (findingId: string, decision: Decision | null) => void;
  onRejectFailure: (findingId: string) => void;
  onManagerDecision: (findingId: string, call: ManagerCall) => void;
  rejectingId: string | null;
  rejectError: { findingId: string; message: string } | null;
  decidingId: string | null;
  decisionError: { findingId: string; message: string } | null;
  highlightedFindingId: string | null;
}) {
  const outlook = techOutlook(report, tech, decisions);
  const overMessage = overUtilizationIssues([report], decisions).find((issue) => issue.techId === tech.id)?.message ?? null;
  const forgot = report.findings.some((finding) => finding.techId === tech.id && finding.forgotClockOut);
  const findings = report.findings
    .filter((finding) => finding.techId === tech.id)
    .slice()
    .sort((a, b) => a.start.localeCompare(b.start));

  return (
    <article className="flex flex-col gap-3">
      <header>
        <h3 className="text-lg font-medium leading-7">
          {outcomeHeading(tech, outlook)}
          {forgot ? (
            <Badge variant="outline" className="ml-2 align-middle">
              {FORGOT_CLOCK_OUT_LABEL}
            </Badge>
          ) : null}
        </h3>
        <p className="mt-1 text-sm leading-6 text-muted-foreground">{outcomeDetail(tech, outlook)}</p>
      </header>
      <div className="overflow-x-auto rounded-xl ring-1 ring-foreground/10">
        <table className="w-full min-w-[52rem] border-collapse text-left text-sm">
          <caption className="sr-only">{tech.name} day, Eastern</caption>
          <thead className="bg-slate-800 text-white">
            <tr>
              <th className="px-3 py-2 font-medium">Time</th>
              <th className="px-3 py-2 font-medium">What the report shows</th>
              <th className="px-3 py-2 font-medium">Missed</th>
              <th className="px-3 py-2 font-medium">Suggested edit</th>
            </tr>
          </thead>
          <tbody>
            {findings.map((finding) => (
              <DayRows
                key={finding.id}
                report={report}
                tech={tech}
                finding={finding}
                decision={decisions[finding.id]}
                locked={locked && !finding.followUp}
                queued={latestQueueEdit(batches, finding.id)}
                onDecision={onDecision}
                onRejectFailure={onRejectFailure}
                onManagerDecision={onManagerDecision}
                rejecting={rejectingId === finding.id}
                rejectError={rejectError?.findingId === finding.id ? rejectError.message : null}
                deciding={decidingId === finding.id}
                decisionError={decisionError?.findingId === finding.id ? decisionError.message : null}
                highlighted={highlightedFindingId === finding.id}
                overMessage={overMessage}
              />
            ))}
          </tbody>
        </table>
      </div>
    </article>
  );
}

function NoChangeTable({ technicians }: { technicians: Technician[] }) {
  return (
    <div className="overflow-x-auto rounded-xl ring-1 ring-foreground/10">
      <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
        <caption className="bg-slate-800 px-3 py-2 text-left font-medium text-white">Already at or above 98% — no change</caption>
        <thead className="border-b bg-slate-100 text-slate-700">
          <tr>
            <th className="px-3 py-2 font-medium">Tech</th>
            <th className="px-3 py-2 font-medium">SO hours</th>
            <th className="px-3 py-2 font-medium">Clocked hours</th>
            <th className="px-3 py-2 font-medium">Utilization</th>
          </tr>
        </thead>
        <tbody>
          {technicians.map((tech) => {
            return (
              <tr key={tech.id} className="border-b last:border-b-0">
                <td className="px-3 py-2">{tech.name}</td>
                <td className="px-3 py-2">{tech.soHours.toFixed(2)}</td>
                <td className="px-3 py-2">{tech.clockedHours.toFixed(2)}</td>
                <td className="px-3 py-2"><UtilizationValue soHours={tech.soHours} clockedHours={tech.clockedHours} /></td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function outcomeHeading(tech: Technician, outlook: TechOutlook): string {
  if (tech.sheetLine) return `${tech.name} — ${tech.sheetLine}`;
  const ratio = utilization(outlook.countedSoHours, outlook.countedClockedHours);
  const now = ratio == null ? "No clocked hours" : utilizationDisplay(outlook.countedSoHours, outlook.countedClockedHours).text;
  const scope = tech.foreignCoveredHours ? " on this shop" : "";
  const pending =
    outlook.pendingClockedHours > 0 || outlook.pendingSoHours > 0
      ? ` ${tech.clockedHours.toFixed(2)} h clocked on the timesheet; ${outlook.pendingClockedHours.toFixed(2)} clocked h not counted yet`
      : "";
  const hours = `${outlook.countedSoHours.toFixed(2)} SO / ${outlook.countedClockedHours.toFixed(2)} clocked${scope}${pending}`;
  const choice = outlook.choiceMinutes > 0 ? ", including Non-Pro time assigned to a service order" : "";
  if (outlook.optionalMinutes > 0 && outlook.requiredMinutes > 0 && outlook.ifRequired != null && outlook.ifAll != null) {
    return `${tech.name} — ${now} now (${hours}). About ${utilizationDisplay(outlook.countedSoHours + (outlook.requiredMinutes + outlook.choiceMinutes) / 60, outlook.countedClockedHours).text} if the required edits are made${choice}; about ${utilizationDisplay(outlook.countedSoHours + (outlook.requiredMinutes + outlook.optionalMinutes + outlook.choiceMinutes) / 60, outlook.countedClockedHours).text} if the optional ${formatDuration(outlook.optionalMinutes)} is closed too.`;
  }
  if (outlook.choiceMinutes > 0 && outlook.recommendedMinutes === 0 && outlook.ifAll != null) {
    return `${tech.name} — ${now} now (${hours}). About ${utilizationDisplay(outlook.countedSoHours + outlook.choiceMinutes / 60, outlook.countedClockedHours).text} with the Non-Pro time assigned to a service order.`;
  }
  if (outlook.ifAll != null && outlook.recommendedMinutes > 0) {
    return `${tech.name} — ${now} now (${hours}). About ${utilizationDisplay(outlook.countedSoHours + (outlook.recommendedMinutes + outlook.choiceMinutes) / 60, outlook.countedClockedHours).text} if the recommended edits are made${choice}.`;
  }
  return `${tech.name} — ${now} now (${hours}).`;
}

function outcomeDetail(tech: Technician, outlook: TechOutlook): string {
  if (tech.sheetNote) return tech.sheetNote;
  const scope = tech.foreignCoveredHours
    ? ` ${tech.foreignCoveredHours.toFixed(2)} h on other shops’ service orders is outside this shop’s clocked time.`
    : "";
  const pending =
    outlook.pendingClockedHours > 0 || outlook.pendingSoHours > 0
      ? ` Likely forgot to clock out. ${outlook.pendingClockedHours.toFixed(2)} clocked hours and ${outlook.pendingSoHours.toFixed(2)} SO hours run to midnight and stay out of this percentage until both end times are set.`
      : "";
  if (outlook.minutesToGoal === 0) {
    const base = scope.length > 0 ? `Already at the 98% goal on this shop’s hours.${scope}` : "Already at the 98% goal on the loaded hours.";
    return `${base}${pending}`;
  }
  return `Needs about ${formatDuration(outlook.minutesToGoal)} more SO time to reach 98%.${scope} Rejected edits add none. A row with no service order is not an edit until an order exists.${pending}`;
}

function DayRows({
  report,
  tech,
  finding,
  decision,
  locked,
  queued,
  onDecision,
  onRejectFailure,
  onManagerDecision,
  rejecting,
  rejectError,
  deciding,
  decisionError,
  highlighted,
  overMessage,
}: {
  report: DayReport;
  tech: Technician;
  finding: Finding;
  decision: Decision | undefined;
  locked: boolean;
  queued: ReturnType<typeof latestQueueEdit>;
  onDecision: (findingId: string, decision: Decision | null) => void;
  onRejectFailure: (findingId: string) => void;
  onManagerDecision: (findingId: string, call: ManagerCall) => void;
  rejecting: boolean;
  rejectError: string | null;
  deciding: boolean;
  decisionError: string | null;
  highlighted: boolean;
  overMessage: string | null;
}) {
  const recommendation = finding.recommendation;
  const moveLines = recommendation?.nonProChange ? moveTimeLines(recommendation.orderId, recommendation, decision) : null;
  const clockNote = recommendation?.nonProChange ? shiftClockOutNote(recommendation.shiftClockOut, decision) : null;
  const order = recommendation ? report.orders.find((item) => item.id === recommendation.orderId) : undefined;
  const eligible = isEligible(report, finding);
  const preview = recommendation && decision ? appliedWindow(recommendation, decision) : null;
  const openFailure = queued?.status === "failed";
  const canDecide = !locked && (queued == null || openFailure);

  useEffect(() => {
    if (!highlighted || !openFailure) return;
    const button = document.getElementById(`${finding.id}-reject-failure`);
    if (!(button instanceof HTMLElement)) return;
    button.focus({ preventScroll: true, focusVisible: true } as FocusOptions);
  }, [highlighted, openFailure, finding.id]);
  const tone =
    queued?.status === "applied" || queued?.status === "already_done" || queued?.status === "not_a_gap"
      ? "bg-green-50"
      : openFailure
        ? "bg-red-50"
        : finding.forgotClockOut
          ? "bg-rose-100"
          : finding.kind === "flag"
            ? "bg-orange-200"
            : finding.kind === "gap"
            ? "bg-yellow-100"
            : "bg-card";

  function choose(kind: DecisionKind) {
    if (!recommendation) return;
    if (decision?.kind === kind) {
      onDecision(finding.id, null);
      return;
    }
    if (kind === "override") {
      const change = recommendation.nonProChange;
      const nonProIn = (change?.new?.in ?? change?.original?.in ?? "").slice(0, 5);
      const nonProOut = (change?.new?.out ?? change?.original?.out ?? "").slice(0, 5);
      onDecision(finding.id, {
        kind,
        start: recommendation.start,
        end: recommendation.end,
        ...(change && nonProIn && nonProOut ? { nonProIn, nonProOut } : {}),
      });
      return;
    }
    onDecision(finding.id, { kind, start: "", end: "" });
  }

  return (
    <>
      <tr id={`finding-${finding.id}`} tabIndex={-1} className={`scroll-mt-8 border-b align-top outline-none ${tone}${highlighted ? " shadow-[inset_0_0_0_3px_#d97706]" : ""}`}>
        <td className="px-3 py-3 whitespace-nowrap font-medium">
          {formatClock(finding.start)}–{formatClock(finding.end)}
        </td>
        <td className="px-3 py-3 leading-6">{reportText(finding)}</td>
        <td className="px-3 py-3 whitespace-nowrap">{missedText(finding)}</td>
        <td className="px-3 py-3 leading-6">
          <p>{suggestedText(finding)}</p>
          {moveLines ? (
            <div className="mt-2 flex flex-col gap-1">
              <p>{moveLines.so}</p>
              <p>{moveLines.nonPro}</p>
              <Badge variant="outline" className="mt-1 w-fit">Moves Non-Pro time</Badge>
              {finding.followUp ? <p className="text-muted-foreground">Follow-up. The shop day stays signed off. This line can be submitted on its own.</p> : null}
              {clockNote ? <p className="text-muted-foreground">{clockNote}</p> : null}
            </div>
          ) : null}
          {queued ? (
            <p className={`mt-3 ${openFailure ? "text-destructive" : queued.status === "already_done" || queued.status === "rejected" ? "font-medium text-green-950" : "font-medium"}`}>{reviewApplyText(queued)}</p>
          ) : null}
          {openFailure && queued ? (
            <ManagerCallPanel
              report={report}
              finding={finding}
              failed={queued}
              rejecting={rejecting}
              rejectError={rejectError}
              deciding={deciding}
              decisionError={decisionError}
              rejectButtonId={canDecide ? undefined : `${finding.id}-reject-failure`}
              onReject={() => onRejectFailure(finding.id)}
              onDecide={(call) => onManagerDecision(finding.id, call)}
            />
          ) : null}
          {openFailure ? (
            <p className="mt-2 text-muted-foreground">
              This failure is still open on the server. Retry or change the times, then submit this line again, or use the choices above. Reject leaves Fullbay as it is. Until the line is resolved, Mark day done stays blocked.
            </p>
          ) : null}
          {recommendation?.optional && canDecide ? <Badge variant="outline" className="mt-2">Optional</Badge> : null}
          {order && canDecide ? (
            <p className="mt-2 flex flex-wrap items-center gap-2">
              <OrderStatusBadge status={order.status} />
              <span className="text-muted-foreground">{eligible ? "Eligible for a time edit." : `${statusLabel(order.status)}. Not eligible.`}</span>
            </p>
          ) : null}
          {locked && recommendation && !queued ? <p className="mt-3 text-muted-foreground">{lockedDecisionText(decision, recommendation.minutes, preview)}</p> : null}
          {finding.forgotClockOut ? (
            <ForgotClockOutChoices finding={finding} decision={decision} canDecide={canDecide} onDecision={onDecision} />
          ) : null}
          {finding.nonPro ? (
            <NonProChoices
              finding={finding}
              decision={decision}
              canDecide={canDecide}
              failedOpen={openFailure}
              onDecision={onDecision}
              onRejectFailure={() => onRejectFailure(finding.id)}
              rejecting={rejecting}
              rejectError={rejectError}
            />
          ) : null}
          {(eligible || openFailure) && recommendation && canDecide && !finding.nonPro ? (
            <div className="mt-3 flex flex-col gap-2">
              <div className="flex flex-wrap gap-2" role="group" aria-label={`Decision for ${tech.name} ${recommendation.orderId}`}>
                <Button type="button" size="sm" variant={decision?.kind === "accept" ? "default" : "outline"} aria-pressed={decision?.kind === "accept"} onClick={() => choose("accept")}>
                  {openFailure ? "Retry suggested times" : "Accept"}
                </Button>
                {openFailure ? (
                  <Button id={`${finding.id}-reject-failure`} type="button" size="sm" variant="outline" disabled={rejecting} className="focus:border-amber-700 focus:ring-2 focus:ring-amber-700 focus:ring-offset-2" onClick={() => onRejectFailure(finding.id)}>
                    {rejecting ? "Saving rejection…" : "Reject (leave Fullbay as is)"}
                  </Button>
                ) : (
                  <Button type="button" size="sm" variant={decision?.kind === "reject" ? "destructive" : "outline"} aria-pressed={decision?.kind === "reject"} onClick={() => choose("reject")}>
                    Reject
                  </Button>
                )}
                <Button type="button" size="sm" variant={decision?.kind === "override" ? "default" : "outline"} aria-pressed={decision?.kind === "override"} onClick={() => choose("override")}>
                  {openFailure ? "Change the times" : "Override"}
                </Button>
              </div>
              {openFailure && rejectError ? <p role="alert" className="text-destructive">{rejectError}</p> : null}
              {!openFailure && decision?.kind === "accept" ? <p>Accepted. Adds {formatDuration(recommendation.minutes)} to SO hours.</p> : null}
              {!openFailure && decision?.kind === "reject" ? <p>Rejected. Adds no SO hours.</p> : null}
              {openFailure && decision?.kind === "accept" ? <p>Retry queued locally. Submit sends this line again.</p> : null}
              {openFailure && decision?.kind === "override" ? <p>Edit the times, then submit this line again.</p> : null}
            </div>
          ) : null}
          {overMessage && decision && decision.kind !== "reject" ? (
            <p role="alert" className="mt-2 text-sm text-destructive">
              {overMessage}
            </p>
          ) : null}
        </td>
      </tr>
      {(eligible || openFailure) && recommendation && canDecide && decision?.kind === "override" && preview ? (
        <tr className={`border-b ${tone}`}>
          <td colSpan={4} className="px-3 py-3">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <Label htmlFor={`${finding.id}-start`}>Start</Label>
                <div className="flex items-center gap-2">
                  <Input
                    id={`${finding.id}-start`}
                    type="time"
                    step={60}
                    value={decision.start}
                    onChange={(event) => onDecision(finding.id, { ...decision, kind: "override", start: event.target.value })}
                    className="h-10 bg-white text-base md:text-base"
                  />
                  <Button type="button" variant="ghost" onClick={() => onDecision(finding.id, { ...decision, kind: "override", start: "" })}>
                    Clear
                  </Button>
                </div>
                <p className="text-muted-foreground">Recommended {formatClock(recommendation.start)}</p>
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor={`${finding.id}-end`}>End</Label>
                <div className="flex items-center gap-2">
                  <Input
                    id={`${finding.id}-end`}
                    type="time"
                    step={60}
                    value={decision.end}
                    onChange={(event) => onDecision(finding.id, { ...decision, kind: "override", end: event.target.value })}
                    className="h-10 bg-white text-base md:text-base"
                  />
                  <Button type="button" variant="ghost" onClick={() => onDecision(finding.id, { ...decision, kind: "override", end: "" })}>
                    Clear
                  </Button>
                </div>
                <p className="text-muted-foreground">Recommended {formatClock(recommendation.end)}</p>
              </div>
              {recommendation.nonProChange ? (
                <>
                  <div className="flex flex-col gap-2">
                    <Label htmlFor={`${finding.id}-nonpro-start`}>Non-Pro start</Label>
                    <Input
                      id={`${finding.id}-nonpro-start`}
                      type="time"
                      step={60}
                      value={decision.nonProIn ?? ""}
                      onChange={(event) => onDecision(finding.id, { ...decision, kind: "override", nonProIn: event.target.value })}
                      className="h-10 bg-white text-base md:text-base"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <Label htmlFor={`${finding.id}-nonpro-end`}>Non-Pro end</Label>
                    <Input
                      id={`${finding.id}-nonpro-end`}
                      type="time"
                      step={60}
                      value={decision.nonProOut ?? ""}
                      onChange={(event) => onDecision(finding.id, { ...decision, kind: "override", nonProOut: event.target.value })}
                      className="h-10 bg-white text-base md:text-base"
                    />
                  </div>
                </>
              ) : null}
              <p className="text-muted-foreground sm:col-span-2">
                Change the start, the end, or both. A blank or unchanged field keeps that side as recommended.
                {recommendation.nonProChange ? " Non-Pro start and end edit the Non-Pro row. Leave them blank to keep the suggested shorten or removal." : ""}
              </p>
              {preview.valid ? (
                <p className="sm:col-span-2">
                  Would apply {formatClock(preview.start)}–{formatClock(preview.end)} · {formatDuration(preview.minutes)} added to SO hours.
                </p>
              ) : (
                <p role="alert" className="text-destructive sm:col-span-2">
                  {preview.error}
                </p>
              )}
            </div>
          </td>
        </tr>
      ) : null}
    </>
  );
}

function lockedDecisionText(decision: Decision | undefined, minutes: number, preview: ReturnType<typeof appliedWindow> | null): string {
  const locked = "Signed off. This decision is locked.";
  if (decision?.kind === "reject") return `Rejected. Adds no SO hours. ${locked}`;
  if (decision?.kind === "accept") return `Accepted. Adds ${formatDuration(minutes)} to SO hours. ${locked}`;
  if (decision?.kind === "override" && preview?.valid) return `Overridden. Adds ${formatDuration(preview.minutes)} to SO hours. ${locked}`;
  return locked;
}

/** Open a closed disclosure or dialog that contains the line before scrolling to it. */
function openCollapsedAncestors(node: HTMLElement) {
  let current: HTMLElement | null = node.parentElement;
  while (current) {
    if (current instanceof HTMLDetailsElement) current.open = true;
    if (current.getAttribute("role") === "dialog") current.hidden = false;
    current = current.parentElement;
  }
}

function reportText(finding: Finding): string {
  return finding.detail;
}

function missedText(finding: Finding): string {
  if (finding.forgotClockOut) return "Forgot clock-out";
  if (finding.nonPro) return "Review";
  if (finding.kind === "off_clock" || finding.notAGap) return "Not a gap";
  if (finding.kind === "gap" || finding.kind === "flag") return formatDuration(finding.minutes);
  return "";
}

function ForgotClockOutChoices({
  finding,
  decision,
  canDecide,
  onDecision,
}: {
  finding: Finding;
  decision: Decision | undefined;
  canDecide: boolean;
  onDecision: (findingId: string, decision: Decision | null) => void;
}) {
  const info = finding.forgotClockOut;
  const [shiftDraft, setShiftDraft] = useState("");
  const [soDraft, setSoDraft] = useState("");
  const [editing, setEditing] = useState(false);
  if (!info) return null;
  const clockOut = info;
  const orderLabel = clockOut.order ? `${clockOut.order.orderId} end` : "SO end";
  const savedShift = decision && decision.kind !== "reject" ? (decision.shiftClockOut ?? "") : "";
  const savedSo = decision && decision.kind !== "reject" ? (decision.soClockOut ?? "") : "";
  const savedReady = decision != null && decision.kind !== "reject" && forgotTimeError(clockOut, savedShift, savedSo) == null;
  const reason = forgotTimeError(clockOut, shiftDraft, soDraft);
  const reasonId = `${finding.id}-forgot-reason`;

  function save(kind: "accept" | "override") {
    if (forgotTimeError(clockOut, shiftDraft, soDraft)) return;
    onDecision(finding.id, { kind, start: "", end: "", shiftClockOut: shiftDraft, soClockOut: soDraft });
    setEditing(false);
  }

  function undo() {
    onDecision(finding.id, null);
    setShiftDraft("");
    setSoDraft("");
    setEditing(false);
  }

  function editTimes() {
    setShiftDraft(savedShift);
    setSoDraft(savedSo);
    setEditing(true);
  }

  return (
    <div className="mt-3 flex flex-col gap-3">
      <Badge variant="outline" className="w-fit">
        {FORGOT_CLOCK_OUT_LABEL}
      </Badge>
      {canDecide ? (
        decision?.kind === "reject" ? (
          <div className="flex flex-col items-start gap-2">
            <p>Rejected. The midnight times stay, and those hours stay in utilization.</p>
            <Button type="button" size="sm" variant="outline" onClick={undo}>
              Undo
            </Button>
          </div>
        ) : savedReady && !editing ? (
          <div className="flex flex-col items-start gap-2 rounded-lg bg-green-50 px-3 py-2 text-green-950">
            <p className="font-medium">
              Set: clock-out {formatClock(savedShift)}, {orderLabel} {formatClock(savedSo)}.
            </p>
            <div className="flex flex-wrap gap-2">
              <Button type="button" size="sm" variant="outline" onClick={undo}>
                Undo
              </Button>
              <Button type="button" size="sm" variant="outline" onClick={editTimes}>
                Edit
              </Button>
            </div>
          </div>
        ) : (
          <>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <Label htmlFor={`${finding.id}-shift-out`}>Shift clock-out</Label>
                <Input
                  id={`${finding.id}-shift-out`}
                  type="time"
                  step={60}
                  value={shiftDraft}
                  onChange={(event) => setShiftDraft(event.target.value)}
                  className="h-10 bg-white text-base md:text-base"
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor={`${finding.id}-so-out`}>{orderLabel}</Label>
                <Input
                  id={`${finding.id}-so-out`}
                  type="time"
                  step={60}
                  value={soDraft}
                  onChange={(event) => setSoDraft(event.target.value)}
                  className="h-10 bg-white text-base md:text-base"
                />
              </div>
            </div>
            <p className="text-muted-foreground">
              {clockOut.suggestedEnd
                ? `Last other punch ended at ${formatClock(clockOut.suggestedEnd)}.`
                : "No other punch ended earlier on this day."}
            </p>
            {reason ? (
              <p id={reasonId} role="alert" className={shiftDraft || soDraft ? "text-destructive" : "text-muted-foreground"}>
                {reason}
              </p>
            ) : null}
            <div className="flex flex-wrap gap-2" role="group" aria-label={`Forgotten clock-out for ${finding.id}`}>
              <Button
                type="button"
                size="sm"
                variant={decision?.kind === "accept" && !editing ? "default" : "outline"}
                aria-pressed={decision?.kind === "accept" && savedReady}
                aria-describedby={reason ? reasonId : undefined}
                disabled={reason != null}
                onClick={() => save("accept")}
              >
                Accept
              </Button>
              <Button
                type="button"
                size="sm"
                variant={decision?.kind === "override" && !editing ? "default" : "outline"}
                aria-pressed={decision?.kind === "override" && savedReady}
                disabled={reason != null}
                onClick={() => save("override")}
              >
                Override
              </Button>
              <Button type="button" size="sm" variant="outline" onClick={() => onDecision(finding.id, { kind: "reject", start: "", end: "" })}>
                Reject
              </Button>
            </div>
          </>
        )
      ) : (
        <p className="text-muted-foreground">
          {decision?.kind === "reject"
            ? "Rejected. The midnight times stay."
            : savedReady
              ? `Set: clock-out ${formatClock(savedShift)}, ${orderLabel} ${formatClock(savedSo)}.`
              : "This clock-out still needs both end times, or a rejection."}
        </p>
      )}
    </div>
  );
}

function NonProChoices({
  finding,
  decision,
  canDecide,
  failedOpen,
  onDecision,
  onRejectFailure,
  rejecting,
  rejectError,
}: {
  finding: Finding;
  decision: Decision | undefined;
  canDecide: boolean;
  failedOpen: boolean;
  onDecision: (findingId: string, decision: Decision | null) => void;
  onRejectFailure: () => void;
  rejecting: boolean;
  rejectError: string | null;
}) {
  const review = finding.nonPro;
  if (!review) return null;
  const selected = decision?.nonProEditType;
  const built = decision ? buildNonProEdit(finding, decision) : null;
  const described = built?.ok ? describeNonProEdit(built.payload) : null;
  const partialDefault = defaultPartialChoice(finding.start, finding.end, review);
  const spanLabel = `${formatClock(finding.start)}–${formatClock(finding.end)}`;

  function choose(editType: NonProEditType) {
    if (selected === editType && editType !== "split" && editType !== "move_to_so" && editType !== "partial") {
      onDecision(finding.id, null);
      return;
    }
    if (editType === "keep") {
      onDecision(finding.id, { kind: "reject", start: "", end: "", nonProEditType: "keep" });
      return;
    }
    if (editType === "extend_prev_out") {
      onDecision(finding.id, { kind: "accept", start: "", end: finding.end, nonProEditType: "extend_prev_out" });
      return;
    }
    if (editType === "move_next_in") {
      onDecision(finding.id, { kind: "accept", start: finding.start, end: "", nonProEditType: "move_next_in" });
      return;
    }
    if (editType === "split") {
      const staying = selected === "split";
      const mid = staying ? decision?.split || splitMidpoint(finding.start, finding.end) || "" : splitMidpoint(finding.start, finding.end) || "";
      onDecision(finding.id, { kind: "accept", start: "", end: staying ? decision?.end || mid : mid, nonProEditType: "split", split: mid });
      return;
    }
    if (editType === "partial" && partialDefault) {
      if (selected === "partial") return;
      onDecision(finding.id, {
        kind: "accept",
        start: partialDefault.start,
        end: partialDefault.end,
        nonProEditType: "partial",
        nonProRemainder: partialDefault.remainder,
      });
      return;
    }
    if (editType === "move_to_so") {
      const staying = selected === "move_to_so";
      onDecision(finding.id, {
        kind: "accept",
        start: staying ? decision?.start || finding.start : finding.start,
        end: staying ? decision?.end || finding.end : finding.end,
        nonProEditType: "move_to_so",
        targetOrderId: decision?.targetOrderId ?? "",
      });
    }
  }

  function patch(next: Partial<Decision>) {
    if (!decision) return;
    onDecision(finding.id, { ...decision, ...next });
  }

  return (
    <div className="mt-3 flex flex-col gap-2">
      {canDecide ? (
        <div className="flex flex-col items-start gap-2" role="group" aria-label={`Non-Pro review for ${formatClock(finding.start)}`}>
          {failedOpen ? (
            <Button id={`${finding.id}-reject-failure`} type="button" size="sm" className="h-auto whitespace-normal py-1.5 text-left focus:border-amber-700 focus:ring-2 focus:ring-amber-700 focus:ring-offset-2" variant="outline" disabled={rejecting} onClick={onRejectFailure}>
              {rejecting ? "Saving rejection…" : "Reject (leave Fullbay as is)"}
            </Button>
          ) : (
            <Button type="button" size="sm" className="h-auto whitespace-normal py-1.5 text-left" variant={selected === "keep" ? "destructive" : "outline"} aria-pressed={selected === "keep"} onClick={() => choose("keep")}>
              Keep as Non-Pro
            </Button>
          )}
          {partialDefault ? (
            <Button type="button" size="sm" className="h-auto max-w-xl whitespace-normal py-1.5 text-left" variant={selected === "partial" ? "default" : "outline"} aria-pressed={selected === "partial"} onClick={() => choose("partial")}>
              Keep part as Non-Pro and give the rest to a service order
            </Button>
          ) : null}
          {review.previous ? (
            <Button type="button" size="sm" className="h-auto max-w-xl whitespace-normal py-1.5 text-left" variant={selected === "extend_prev_out" ? "default" : "outline"} aria-pressed={selected === "extend_prev_out"} onClick={() => choose("extend_prev_out")}>
              Give the whole span to {neighborLabel(review.previous)} — extend its clock-out
            </Button>
          ) : null}
          {review.next ? (
            <Button type="button" size="sm" className="h-auto max-w-xl whitespace-normal py-1.5 text-left" variant={selected === "move_next_in" ? "default" : "outline"} aria-pressed={selected === "move_next_in"} onClick={() => choose("move_next_in")}>
              Give the whole span to {neighborLabel(review.next)} — move its clock-in back
            </Button>
          ) : null}
          {review.canSplit && review.previous && review.next ? (
            <Button type="button" size="sm" className="h-auto max-w-xl whitespace-normal py-1.5 text-left" variant={selected === "split" ? "default" : "outline"} aria-pressed={selected === "split"} onClick={() => choose("split")}>
              Split: earlier part to {neighborLabel(review.previous)}, later part to {neighborLabel(review.next)}
            </Button>
          ) : null}
          <Button type="button" size="sm" className="h-auto max-w-xl whitespace-normal py-1.5 text-left" variant={selected === "move_to_so" ? "default" : "outline"} aria-pressed={selected === "move_to_so"} onClick={() => choose("move_to_so")}>
            Move onto another service order
          </Button>
        </div>
      ) : null}
      {failedOpen && rejectError ? <p role="alert" className="text-destructive">{rejectError}</p> : null}
      {failedOpen && selected && selected !== "keep" ? <p>Submit sends this line again.</p> : null}
      {canDecide && selected === "partial" && decision ? (
        <PartialTimes finding={finding} decision={decision} onDecision={onDecision} />
      ) : null}
      {canDecide && selected === "extend_prev_out" && decision && review.previous ? (
        <ClockField
          id={`${finding.id}-extend`}
          label={`New clock-out for ${review.previous.orderId}`}
          value={decision.end || finding.end}
          onChange={(end) => patch({ end })}
          hint={`Inside ${spanLabel}. An earlier time leaves the rest as Non-Pro, starting one minute later.`}
        />
      ) : null}
      {canDecide && selected === "move_next_in" && decision && review.next ? (
        <ClockField
          id={`${finding.id}-move`}
          label={`New clock-in for ${review.next.orderId}`}
          value={decision.start || finding.start}
          onChange={(start) => patch({ start })}
          hint={`Inside ${spanLabel}. A later time leaves the beginning as Non-Pro, ending one minute earlier.`}
        />
      ) : null}
      {canDecide && selected === "split" && decision ? (
        <div className="flex flex-col gap-2">
          <ClockField
            id={`${finding.id}-split`}
            label={`Clock-out for ${review.previous?.orderId ?? "the previous service order"}`}
            value={decision.split ?? ""}
            onChange={(split) =>
              patch({ split: clampSplitTime(split, finding.start, finding.end) ?? split, end: decision.end || split })
            }
            hint={`Inside ${spanLabel}. The earlier part goes to ${neighborLabel(review.previous)}.`}
          />
          <ClockField
            id={`${finding.id}-split-next`}
            label={`Clock-in for ${review.next?.orderId ?? "the next service order"}`}
            value={decision.end || decision.split || ""}
            onChange={(end) => patch({ end })}
            hint="Use the same minute to hand the span straight across. Set this one minute later so the punches do not share a minute. A wider gap stays Non-Pro."
          />
        </div>
      ) : null}
      {canDecide && selected === "move_to_so" && decision ? (
        <MoveToOrder finding={finding} decision={decision} onDecision={onDecision} />
      ) : null}
      {described && !(failedOpen && selected === "keep") ? <p>{described} {built?.ok && built.minutes > 0 ? `Adds ${formatDuration(built.minutes)} to SO hours.` : "Adds no SO hours."}</p> : null}
      {built && !built.ok ? (
        <p role="alert" className="text-destructive">
          {built.error}
        </p>
      ) : null}
    </div>
  );
}

function PartialTimes({
  finding,
  decision,
  onDecision,
}: {
  finding: Finding;
  decision: Decision;
  onDecision: (findingId: string, decision: Decision | null) => void;
}) {
  const review = finding.nonPro;
  if (!review) return null;
  const remainder = decision.nonProRemainder;
  function setRemainder(nextRemainder: NonProRemainder) {
    if (nextRemainder === decision.nonProRemainder) return;
    const window = defaultKeptWindow(finding.start, finding.end, nextRemainder);
    onDecision(finding.id, {
      ...decision,
      nonProRemainder: nextRemainder,
      start: window?.start ?? decision.start,
      end: window?.end ?? decision.end,
    });
  }
  const nextStarts = decision.end ? clockPlusOne(decision.end) : "";
  const prevEnds = decision.start ? clockMinusOne(decision.start) : "";
  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap gap-3">
        <ClockField
          id={`${finding.id}-kept-start`}
          label="Non-Pro stays from"
          value={decision.start}
          onChange={(start) => onDecision(finding.id, { ...decision, start })}
        />
        <ClockField
          id={`${finding.id}-kept-end`}
          label="until"
          value={decision.end}
          onChange={(end) => onDecision(finding.id, { ...decision, end })}
        />
      </div>
      <p className="text-muted-foreground">Inside {formatClock(finding.start)}–{formatClock(finding.end)}. The service order starts or ends one minute away so the punches do not overlap.</p>
      {review.previous && review.next ? (
        <div className="flex flex-col items-start gap-2" role="group" aria-label="Where the rest of the span goes">
          <Button type="button" size="sm" className="h-auto max-w-xl whitespace-normal py-1.5 text-left" variant={remainder === "previous" ? "default" : "outline"} aria-pressed={remainder === "previous"} onClick={() => setRemainder("previous")}>
            Give the earlier rest to {neighborLabel(review.previous)}
            {remainder === "previous" && prevEnds ? ` — clock-out ${prevEnds}` : ""}
          </Button>
          <Button type="button" size="sm" className="h-auto max-w-xl whitespace-normal py-1.5 text-left" variant={remainder === "next" ? "default" : "outline"} aria-pressed={remainder === "next"} onClick={() => setRemainder("next")}>
            Give the later rest to {neighborLabel(review.next)}
            {remainder === "next" && nextStarts ? ` — clock-in ${nextStarts}` : ""}
          </Button>
          <Button type="button" size="sm" className="h-auto max-w-xl whitespace-normal py-1.5 text-left" variant={remainder === "both" ? "default" : "outline"} aria-pressed={remainder === "both"} onClick={() => setRemainder("both")}>
            Give the earlier rest to {neighborLabel(review.previous)} and the later rest to {neighborLabel(review.next)}
          </Button>
        </div>
      ) : (
        <p>
          {review.next
            ? `The rest goes to ${neighborLabel(review.next)}. Its clock-in moves back to ${nextStarts || "one minute after the Non-Pro end"}.`
            : `The rest goes to ${neighborLabel(review.previous)}. Its clock-out moves to ${prevEnds || "one minute before the Non-Pro start"}.`}
        </p>
      )}
    </div>
  );
}

function ClockField({
  id,
  label,
  value,
  onChange,
  hint,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  hint?: string;
}) {
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} type="time" step={60} value={value} onChange={(event) => onChange(event.target.value)} className="h-10 max-w-40 bg-white text-base md:text-base" />
      {hint ? <p className="text-muted-foreground">{hint}</p> : null}
    </div>
  );
}

function clockPlusOne(value: string): string {
  const match = /^(\d{2}):(\d{2})$/.exec(value);
  if (!match) return "";
  const total = Number(match[1]) * 60 + Number(match[2]) + 1;
  if (total >= 24 * 60) return "";
  return formatClock(`${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`);
}

function clockMinusOne(value: string): string {
  const match = /^(\d{2}):(\d{2})$/.exec(value);
  if (!match) return "";
  const total = Number(match[1]) * 60 + Number(match[2]) - 1;
  if (total < 0) return "";
  return formatClock(`${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`);
}

function MoveToOrder({
  finding,
  decision,
  onDecision,
}: {
  finding: Finding;
  decision: Decision;
  onDecision: (findingId: string, decision: Decision | null) => void;
}) {
  const orders = finding.nonPro?.orders ?? [];
  function setOrder(targetOrderId: string) {
    onDecision(finding.id, { ...decision, kind: "accept", nonProEditType: "move_to_so", targetOrderId });
  }
  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap gap-3">
        <ClockField
          id={`${finding.id}-move-start`}
          label="Clock-in"
          value={decision.start || finding.start}
          onChange={(start) => onDecision(finding.id, { ...decision, start })}
        />
        <ClockField
          id={`${finding.id}-move-end`}
          label="Clock-out"
          value={decision.end || finding.end}
          onChange={(end) => onDecision(finding.id, { ...decision, end })}
        />
      </div>
      <p className="text-muted-foreground">
        Inside {formatClock(finding.start)}–{formatClock(finding.end)}. Time left off this window stays Non-Pro, one minute away from the moved block.
      </p>
      {orders.length > 0 ? (
        <div className="flex flex-col gap-2">
          <Label htmlFor={`${finding.id}-order`}>Service order</Label>
          <select
            id={`${finding.id}-order`}
            value={orders.some((order) => order.orderId === decision.targetOrderId) ? decision.targetOrderId : ""}
            onChange={(event) => setOrder(event.target.value)}
            className="h-10 max-w-xl rounded-lg border bg-white px-3 text-base"
          >
            <option value="">Choose a service order</option>
            {orders.map((order) => (
              <option key={order.orderId} value={order.orderId}>
                {shopName(order.shopId)} · {order.orderId}
                {order.work ? ` / ${order.work}` : ""}
              </option>
            ))}
          </select>
        </div>
      ) : null}
      <div className="flex flex-col gap-2">
        <Label htmlFor={`${finding.id}-typed`}>Or type an SO number</Label>
        <Input
          id={`${finding.id}-typed`}
          value={decision.targetOrderId ?? ""}
          onChange={(event) => setOrder(event.target.value)}
          placeholder="D-90273"
          className="h-10 max-w-48 bg-white text-base md:text-base"
        />
      </div>
    </div>
  );
}

function neighborLabel(neighbor: { shopId: DayReport["shopId"]; orderId: string; work: string } | null): string {
  if (!neighbor) return "the neighboring service order";
  const work = neighbor.work ? ` / ${neighbor.work}` : "";
  return `${shopName(neighbor.shopId)} ${neighbor.orderId}${work}`;
}

function suggestedText(finding: Finding): string {
  if (finding.recommendation) return finding.recommendation.summary;
  if (finding.suggested) return finding.suggested;
  return "No edit.";
}
