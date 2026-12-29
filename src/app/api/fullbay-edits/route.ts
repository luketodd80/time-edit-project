import { AUTO_SIGNOFF_NOTE, parseQueueRequest, shopDaysCovered, shopDaysToAutoSignOff, submitRefusal, undecidedSubmitFindingIds } from "@/lib/fullbay-edit-queue";
import { enqueueIfAllowed, queueAuthorized, readQueue } from "@/lib/fullbay-edit-queue-store";
import { applyMoveTimeLeftovers, withoutStaleMoveTimeEdits } from "@/lib/move-time";
import { readMoveTimeLeftovers } from "@/lib/move-time-store";
import { decisionsFromQueueRequest, withRecordedDecisions } from "@/lib/recorded-decisions";
import { overUtilizationSubmitError, requiredDecisionFindingIds, requiredFindingsForSubmit, suggestionsNeedDecisionLabel } from "@/lib/review";
import { SEED } from "@/lib/seed";
import { readSignoffs, recordAutoSignoffs } from "@/lib/signoff-store";
import { notifySubmitWebhook } from "@/lib/submit-webhook";
import type { ShopFilter } from "@/lib/types";
import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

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
  const parsed = parseQueueRequest(body);
  if (!parsed.ok) return NextResponse.json({ ok: false, error: parsed.error }, { status: 400 });
  if (parsed.value.edits.some((edit) => edit.managerDecision)) {
    return NextResponse.json(
      { ok: false, error: "Send a manager decision to /api/fullbay-edits/manager-decision." },
      { status: 400 },
    );
  }
  const leftovers = await readMoveTimeLeftovers();
  const leftoversOpen = leftovers.length > 0;
  const queued = withoutStaleMoveTimeEdits(await readQueue(), leftoversOpen);
  const reports = applyMoveTimeLeftovers(SEED, leftovers);
  const signoffs = await readSignoffs();
  const missing = undecidedSubmitFindingIds(queued, parsed.value, (pair) => requiredFindingsForSubmit(reports, pair, signoffs, leftoversOpen));
  if (missing.length > 0) {
    return NextResponse.json(
      { ok: false, error: `${suggestionsNeedDecisionLabel(missing.length)}: ${missing.join(", ")}`, findingIds: missing },
      { status: 400 },
    );
  }
  const refusal = submitRefusal(queued, signoffs, parsed.value);
  if (refusal) return NextResponse.json({ ok: false, error: refusal }, { status: 409 });
  const scoped = reports.filter((report) => parsed.value.days.includes(report.day) && (parsed.value.shopId === "all" || report.shopId === parsed.value.shopId));
  const preview = withRecordedDecisions(decisionsFromQueueRequest(parsed.value, scoped), queued, scoped);
  const over = overUtilizationSubmitError(scoped, preview);
  if (over) return NextResponse.json({ ok: false, error: over }, { status: 400 });
  const stored = await enqueueIfAllowed(parsed.value);
  if (!stored.ok) return NextResponse.json({ ok: false, error: stored.error }, { status: 409 });
  const autoSignedOff = await signOffReadyShopDays(stored.batch.shopId, stored.batch.days);
  await notifySubmitWebhook(stored.batch);
  return NextResponse.json({ ok: true, id: stored.batch.id, editCount: stored.batch.edits.length, autoSignedOff });
}

async function signOffReadyShopDays(shopId: ShopFilter, days: string[]) {
  const batches = await readQueue();
  const reports = applyMoveTimeLeftovers(SEED, await readMoveTimeLeftovers());
  const ready = shopDaysToAutoSignOff(batches, shopDaysCovered(shopId, days), (pair) => requiredDecisionFindingIds(reports, pair));
  return recordAutoSignoffs(ready, new Date().toISOString(), AUTO_SIGNOFF_NOTE);
}
