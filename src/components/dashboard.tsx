"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ConfirmView } from "@/components/confirm-view";
import { DayBar } from "@/components/day-bar";
import { ReviewView } from "@/components/review-view";
import { SubmitConfirmDialog } from "@/components/submit-confirm-dialog";
import { SummaryView } from "@/components/summary-view";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { editsForSubmit, findingCanBeDecided, latestQueueEdit, lineRevealFocusId, queueRequestForSubmit, shopDayLock, signoffApplyBlock, signoffLineBlocks, submitRefusal, suggestionsNeedingDecision, type FullbayEditBatch, type ManagerCall, type RecordedSignoff } from "@/lib/fullbay-edit-queue";
import { shopDayNeedsCall } from "@/lib/manager-decision";
import { applyMoveTimeLeftovers, decisionsWithoutStaleMoveTime, isReopenedMoveTimeFinding, withoutStaleMoveTimeEdits } from "@/lib/move-time";
import { withRecordedDecisions } from "@/lib/recorded-decisions";
import { attest, buildPlan, buildSubmission, filterReports, markDone, mergeServerSignoffs, shopsInScope, signoffKey, submissionFingerprint, submitBlockers } from "@/lib/review";
import { updateReview, useReviewSnapshot } from "@/lib/review-store";
import { SEED } from "@/lib/seed";
import type { Decision, Finding, ShopFilter, ShopId, Signoff, ViewId } from "@/lib/types";

function recordedSignoffs(signoffs: Record<string, Signoff>): RecordedSignoff[] {
  const list: RecordedSignoff[] = [];
  for (const [key, value] of Object.entries(signoffs)) {
    if (!value.doneAt) continue;
    const [day, shopId] = key.split("|");
    if (!day || !shopId) continue;
    list.push({ day, shopId: shopId as ShopId, doneAt: value.doneAt });
  }
  return list;
}

export function Dashboard() {
  const { state, loadError } = useReviewSnapshot();
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitConfirmCount, setSubmitConfirmCount] = useState<number | null>(null);
  const [queueError, setQueueError] = useState<string | null>(null);
  const [awaitingQueue, setAwaitingQueue] = useState(false);
  const [signoffError, setSignoffError] = useState<string | null>(null);
  const [queueBatches, setQueueBatches] = useState<FullbayEditBatch[] | null>(null);
  const [serverSignoffs, setServerSignoffs] = useState<RecordedSignoff[] | null>(null);
  const [rejectingId, setRejectingId] = useState<string | null>(null);
  const [rejectError, setRejectError] = useState<{ findingId: string; message: string } | null>(null);
  const [decidingId, setDecidingId] = useState<string | null>(null);
  const [decisionError, setDecisionError] = useState<{ findingId: string; message: string } | null>(null);
  const [reveal, setReveal] = useState<{ findingId: string; focusId: string } | null>(null);
  const [highlightedFindingId, setHighlightedFindingId] = useState<string | null>(null);
  const [moveTimeFindings, setMoveTimeFindings] = useState<Finding[]>([]);
  const highlightTimer = useRef<number | null>(null);

  const leftoversOpen = moveTimeFindings.length > 0;
  const loadedReports = applyMoveTimeLeftovers(SEED, moveTimeFindings);
  const reports = filterReports(loadedReports, state.shopId, state.days);
  const reviewBatches = withoutStaleMoveTimeEdits(queueBatches ?? [], leftoversOpen);
  const liveSubmission = buildSubmission(reports, state.decisions, state.shopId, state.days, state.submission?.submittedAt ?? "");
  const stale = state.submission != null && submissionFingerprint(state.submission) !== submissionFingerprint(liveSubmission);

  useEffect(() => {
    let cancelled = false;
    async function loadQueue() {
      try {
        const [queueResponse, signoffResponse, moveTimeResponse] = await Promise.all([
          fetch("/api/fullbay-edits/latest"),
          fetch("/api/signoffs"),
          fetch("/api/admin/reopen-move-time"),
        ]);
        if (cancelled) return;
        if (queueResponse.ok) {
          const body = (await queueResponse.json()) as { batches?: FullbayEditBatch[] };
          setQueueBatches(body.batches ?? []);
        }
        if (signoffResponse.ok) {
          const body = (await signoffResponse.json()) as { signoffs?: RecordedSignoff[] };
          setServerSignoffs(body.signoffs ?? []);
        }
        if (moveTimeResponse.ok) {
          const body = (await moveTimeResponse.json()) as { findings?: Finding[] };
          setMoveTimeFindings(body.findings ?? []);
        }
      } catch {
        // The next poll retries. Mark-done fetches again before it writes a sign-off.
      }
    }
    void loadQueue();
    const timer = window.setInterval(() => void loadQueue(), 4000);
    return () => {
      cancelled = true;
      window.clearInterval(timer);
    };
  }, []);

  useEffect(() => {
    if (!serverSignoffs) return;
    updateReview((current) => {
      const signoffs = mergeServerSignoffs(current.signoffs, serverSignoffs);
      return signoffs === current.signoffs ? current : { ...current, signoffs };
    });
  }, [serverSignoffs]);

  useEffect(() => {
    if (!queueBatches) return;
    updateReview((current) => {
      let changed = false;
      const decisions = { ...current.decisions };
      for (const batch of queueBatches) {
        for (const edit of batch.edits) {
          if (leftoversOpen && isReopenedMoveTimeFinding(edit.findingId)) continue;
          if (latestQueueEdit(queueBatches, edit.findingId)?.status !== "rejected") continue;
          if (decisions[edit.findingId]?.kind === "reject") continue;
          decisions[edit.findingId] = { kind: "reject", start: "", end: "" };
          changed = true;
        }
      }
      return changed ? { ...current, decisions } : current;
    });
  }, [queueBatches, leftoversOpen]);

  useEffect(() => {
    if (!leftoversOpen) return;
    updateReview((current) => {
      const decisions = decisionsWithoutStaleMoveTime(current.decisions, true);
      return decisions === current.decisions ? current : { ...current, decisions };
    });
  }, [leftoversOpen, moveTimeFindings]);

  function setShop(shopId: ShopFilter) {
    setSubmitError(null);
    updateReview((current) => ({ ...current, shopId }));
  }

  function selectDay(day: string) {
    setSubmitError(null);
    updateReview((current) => ({ ...current, days: [day], view: "review" }));
  }

  function openSummary(day: string) {
    setSubmitError(null);
    updateReview((current) => ({ ...current, days: [day], view: "summary" }));
  }

  function setDecision(findingId: string, decision: Decision | null) {
    const finding = reports.flatMap((report) => report.findings).find((item) => item.id === findingId);
    if (finding && !findingCanBeDecided(reviewBatches, finding.id)) return;
    if (finding && !finding.followUp && shopDayLock(queueBatches ?? [], recordedSignoffs(state.signoffs), finding.day, finding.shopId) === "signed-off") return;
    setSubmitError(null);
    updateReview((current) => {
      const decisions = { ...current.decisions };
      if (decision == null) delete decisions[findingId];
      else decisions[findingId] = leftoversOpen && isReopenedMoveTimeFinding(findingId) ? { ...decision, moveTime: true } : decision;
      return { ...current, decisions };
    });
  }

  function revealLine(findingId: string) {
    const report = loadedReports.find((item) => item.findings.some((finding) => finding.id === findingId));
    if (!report) return;
    setSubmitConfirmCount(null);
    updateReview((current) => ({
      ...current,
      view: "review",
      shopId: current.shopId === "all" || current.shopId === report.shopId ? current.shopId : report.shopId,
      days: current.days.includes(report.day) ? current.days : [report.day],
    }));
    setReveal({ findingId, focusId: lineRevealFocusId(findingId, latestQueueEdit(reviewBatches, findingId)?.status ?? null) });
    setHighlightedFindingId(findingId);
    if (highlightTimer.current != null) window.clearTimeout(highlightTimer.current);
    highlightTimer.current = window.setTimeout(() => setHighlightedFindingId(null), 4000);
  }

  function setView(view: ViewId) {
    updateReview((current) => ({ ...current, view }));
  }

  function attestDay(day: string, shopId: ShopId, attestedValue: boolean) {
    if (state.signoffs[signoffKey(day, shopId)]?.doneAt) return;
    setSignoffError(null);
    updateReview((current) => {
      if (current.signoffs[signoffKey(day, shopId)]?.doneAt) return current;
      const key = signoffKey(day, shopId);
      return {
        ...current,
        signoffs: { ...current.signoffs, [key]: attest(current.signoffs[key], attestedValue) },
      };
    });
  }

  async function rejectFailure(findingId: string) {
    setRejectError(null);
    setRejectingId(findingId);
    try {
      const response = await fetch("/api/fullbay-edits/reject-failure", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ findingId }),
      });
      const body = (await response.json()) as { error?: string; autoSignedOff?: RecordedSignoff[] };
      if (!response.ok) {
        setRejectError({ findingId, message: body.error ?? "Could not record the rejection." });
        return;
      }
      updateReview((current) => ({
        ...current,
        decisions: { ...current.decisions, [findingId]: { kind: "reject", start: "", end: "" } },
      }));
      if (body.autoSignedOff && body.autoSignedOff.length > 0) {
        setServerSignoffs((current) => {
          const list = current ?? [];
          const additions = body.autoSignedOff!.filter(
            (item) => !list.some((existing) => existing.day === item.day && existing.shopId === item.shopId),
          );
          return additions.length > 0 ? [...list, ...additions] : list;
        });
      }
      await refreshQueue();
    } catch {
      setRejectError({ findingId, message: "Could not record the rejection." });
    } finally {
      setRejectingId(null);
    }
  }

  async function sendManagerDecision(findingId: string, call: ManagerCall) {
    setDecisionError(null);
    setDecidingId(findingId);
    try {
      const response = await fetch("/api/fullbay-edits/manager-decision", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ findingId, ...call }),
      });
      const body = (await response.json()) as { error?: string; autoSignedOff?: RecordedSignoff[] };
      if (!response.ok) {
        setDecisionError({ findingId, message: body.error ?? "Could not send that decision." });
        return;
      }
      if (body.autoSignedOff && body.autoSignedOff.length > 0) {
        setServerSignoffs((current) => {
          const list = current ?? [];
          const additions = body.autoSignedOff!.filter(
            (item) => !list.some((existing) => existing.day === item.day && existing.shopId === item.shopId),
          );
          return additions.length > 0 ? [...list, ...additions] : list;
        });
      }
      await refreshQueue();
    } catch {
      setDecisionError({ findingId, message: "Could not send that decision." });
    } finally {
      setDecidingId(null);
    }
  }

  async function refreshQueue(): Promise<FullbayEditBatch[] | null> {
    const response = await fetch("/api/fullbay-edits/latest");
    if (!response.ok) return null;
    const body = (await response.json()) as { batches?: FullbayEditBatch[] };
    const batches = body.batches ?? [];
    setQueueBatches(batches);
    return batches;
  }

  async function markDayDone(day: string, shopId: ShopId) {
    const key = signoffKey(day, shopId);
    let batches = queueBatches;
    try {
      batches = await refreshQueue();
    } catch {
      batches = null;
    }
    if (!batches) {
      setSignoffError("Could not check the Fullbay apply queue. The day was not marked done.");
      return;
    }
    const applyBlock = signoffApplyBlock(batches, day, shopId);
    if (applyBlock) {
      setSignoffError(applyBlock);
      return;
    }
    if (!state.signoffs[key]?.attested) {
      setSignoffError("Check off the utilization numbers before marking the day done.");
      return;
    }
    let recorded: RecordedSignoff;
    try {
      const response = await fetch("/api/signoffs", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ day, shopId }),
      });
      const body = (await response.json()) as { error?: string; signoff?: RecordedSignoff };
      if (!response.ok || !body.signoff) {
        setSignoffError(body.error ?? "Could not record the sign-off. The day was not marked done.");
        return;
      }
      recorded = body.signoff;
    } catch {
      setSignoffError("Could not record the sign-off. The day was not marked done.");
      return;
    }
    const next = markDone(state.signoffs[key], recorded.doneAt);
    if (!next) {
      setSignoffError("Check off the utilization numbers before marking the day done.");
      return;
    }
    setSignoffError(null);
    setServerSignoffs((current) => {
      const list = current ?? [];
      if (list.some((item) => item.day === recorded.day && item.shopId === recorded.shopId)) return list;
      return [...list, recorded];
    });
    updateReview((current) => ({
      ...current,
      signoffs: { ...current.signoffs, [key]: next },
    }));
  }

  function buildQueuedSubmit() {
    const plan = buildPlan(reports, state.decisions);
    const blockers = submitBlockers(
      plan,
      suggestionsNeedingDecision(reports, state.decisions, reviewBatches, recordedSignoffs(state.signoffs)).length,
      reports,
      displayDecisions,
    );
    if (blockers.length > 0) {
      setSubmitError(blockers.join(" "));
      return null;
    }
    const submission = buildSubmission(reports, state.decisions, state.shopId, state.days, new Date().toISOString());
    const queuedRequest = queueRequestForSubmit(reviewBatches, submission);
    const queuedSubmission = { ...submission, edits: submission.edits.filter((edit) => queuedRequest.edits.some((queued) => queued.findingId === edit.findingId)) };
    const refusal = submitRefusal(reviewBatches, recordedSignoffs(state.signoffs), queuedRequest);
    if (refusal) {
      setSubmitError(refusal);
      return null;
    }
    return { queuedRequest, queuedSubmission };
  }

  function openSubmitConfirm() {
    const queued = buildQueuedSubmit();
    if (!queued) return;
    setSubmitError(null);
    setSubmitConfirmCount(queued.queuedRequest.edits.length);
  }

  function cancelSubmitConfirm() {
    setSubmitConfirmCount(null);
  }

  async function submit() {
    const queued = buildQueuedSubmit();
    if (!queued) {
      setSubmitConfirmCount(null);
      return;
    }
    const { queuedRequest, queuedSubmission } = queued;
    setSubmitConfirmCount(null);
    setSubmitError(null);
    setAwaitingQueue(true);
    try {
      const response = await fetch("/api/fullbay-edits", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(queuedRequest),
      });
      const body = (await response.json()) as { error?: string; autoSignedOff?: RecordedSignoff[]; findingIds?: string[] };
      if (response.status === 400 && body.findingIds && body.findingIds.length > 0) {
        setSubmitError(body.error ?? "Every suggestion needs a decision before submit.");
        const first = body.findingIds[0];
        if (first) revealLine(first);
        return;
      }
      if (response.status === 409) {
        setSubmitError(body.error ?? "Submit is closed for this shop and day.");
        return;
      }
      if (!response.ok) {
        setSubmitError("The Fullbay apply queue did not accept the edits, so nothing was submitted.");
        return;
      }
      if (body.autoSignedOff && body.autoSignedOff.length > 0) {
        setServerSignoffs((current) => {
          const list = current ?? [];
          const additions = body.autoSignedOff!.filter((item) => !list.some((existing) => existing.day === item.day && existing.shopId === item.shopId));
          return additions.length > 0 ? [...list, ...additions] : list;
        });
      }
      setQueueError(null);
      updateReview((current) => ({ ...current, submission: queuedSubmission, view: "confirm" }));
      await refreshQueue();
    } catch {
      setSubmitError("The Fullbay apply queue could not be reached, so nothing was submitted.");
    } finally {
      setAwaitingQueue(false);
    }
  }

  const signoffRecords = recordedSignoffs(state.signoffs);
  // Queue decisions fill a fresh browser. This browser's unsaved decisions stay on top.
  // Submit still reads only state.decisions, so a preview is not sent until the manager submits it.
  const displayDecisions = withRecordedDecisions(state.decisions, queueBatches ?? [], loadedReports);
  const needingDecision = suggestionsNeedingDecision(reports, displayDecisions, reviewBatches, signoffRecords);
  const submitEdits = editsForSubmit(reviewBatches, buildPlan(reports, state.decisions).edits);
  const openFollowUps = needingDecision.filter((edit) => edit.followUp).map((edit) => ({ day: edit.day, shopId: edit.shopId }));
  const submitLock =
    needingDecision.length > 0
      ? null
      : submitRefusal(reviewBatches, signoffRecords, { shopId: state.shopId, days: state.days, edits: submitEdits }, openFollowUps);

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-8 sm:px-6">
      <header className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-4">
          <p className="text-sm font-medium text-muted-foreground">The Service Company</p>
          <Link href="/admin" className="text-sm font-medium underline-offset-4 hover:underline">
            Admin
          </Link>
        </div>
        <h1 className="text-3xl font-medium tracking-tight">Time gap review</h1>
        <p className="max-w-3xl leading-6 text-muted-foreground">
          Review missed time inside a clocked window, off-the-clock stretches, and the edit suggested for each gap. Accept, reject, or type a different start or end, then submit. The confirmation stays in this browser, and accepted edits are queued for Fullbay Time Stamp apply. This screen does not log into Fullbay.
        </p>
      </header>

      {loadError ? (
        <p role="alert" className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
          {loadError}
        </p>
      ) : null}

      <DayBar
        shopId={state.shopId}
        days={state.days}
        signoffs={state.signoffs}
        decisions={displayDecisions}
        signoffError={signoffError}
        needsCall={(day) => shopDayNeedsCall(reviewBatches, day, shopsInScope(state.shopId, SEED))}
        applyBlocks={(day, shopId) => (queueBatches ? signoffLineBlocks(queueBatches, day, shopId) : [])}
        onRevealLine={revealLine}
        onShop={setShop}
        onSelectDay={selectDay}
        onOpenSummary={openSummary}
        onAttest={attestDay}
        onMarkDone={markDayDone}
      />

      <Tabs
        value={state.view}
        onValueChange={(value) => {
          if (value === "review" || value === "confirm" || value === "summary") setView(value);
        }}
      >
        <TabsList className="h-11">
          <TabsTrigger value="review" className="px-4 text-base">
            Review
          </TabsTrigger>
          <TabsTrigger value="confirm" className="px-4 text-base">
            Confirm
          </TabsTrigger>
          <TabsTrigger value="summary" className="px-4 text-base">
            Summary
          </TabsTrigger>
        </TabsList>
        <TabsContent value="review" className="pt-4 text-base">
          <ReviewView
            days={state.days}
            reports={reports}
            decisions={displayDecisions}
            submitError={submitError ?? queueError}
            submitLock={submitLock}
            isLocked={(day, shopId) => shopDayLock(queueBatches ?? [], signoffRecords, day, shopId) === "signed-off"}
            batches={reviewBatches}
            signoffs={signoffRecords}
            onDecision={setDecision}
            onRejectFailure={(findingId) => void rejectFailure(findingId)}
            onManagerDecision={(findingId, call) => void sendManagerDecision(findingId, call)}
            rejectingId={rejectingId}
            rejectError={rejectError}
            decidingId={decidingId}
            decisionError={decisionError}
            reveal={reveal}
            highlightedFindingId={highlightedFindingId}
            onRevealLine={revealLine}
            onSubmit={openSubmitConfirm}
          />
        </TabsContent>
        <TabsContent value="confirm" className="pt-4 text-base">
          <ConfirmView
            submission={state.submission}
            stale={stale}
            batches={queueBatches ?? []}
            queueLoaded={queueBatches !== null}
            awaitingQueue={awaitingQueue}
            queueError={queueError}
          />
        </TabsContent>
        <TabsContent value="summary" className="pt-4 text-base">
          <SummaryView
            shopId={state.shopId}
            days={state.days}
            reports={reports}
            decisions={displayDecisions}
            submission={state.submission}
            stale={stale}
            batches={queueBatches ?? []}
          />
        </TabsContent>
      </Tabs>
      {submitConfirmCount != null ? (
        <SubmitConfirmDialog acceptedCount={submitConfirmCount} onConfirm={() => void submit()} onCancel={cancelSubmitConfirm} />
      ) : null}
    </main>
  );
}
