import { needsDecisionFindings } from "@/lib/manager-decision";
import { supersedeMoveTimePending } from "@/lib/fullbay-edit-queue-store";
import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Open failures a manager still has to call. The owner's bot tags managers from this list and escalates stale rows. */
export async function GET() {
  const findings = needsDecisionFindings(await supersedeMoveTimePending());
  return NextResponse.json({ findings });
}
