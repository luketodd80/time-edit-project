import { SHOPS, type ShopId } from "@/lib/types";
import { queueAuthorized } from "@/lib/fullbay-edit-queue-store";
import { readSignoffs, recordSignoff, removeSignoff } from "@/lib/signoff-store";
import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const DAY = /^\d{4}-\d{2}-\d{2}$/;

export async function GET(request: Request) {
  if (!queueAuthorized(request)) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  const signoffs = await readSignoffs();
  return NextResponse.json({ ok: true, signoffs });
}

export async function POST(request: Request) {
  if (!queueAuthorized(request)) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  const parsed = await parseShopDayBody(request);
  if (!parsed.ok) return parsed.response;
  const doneAt = parseDoneAt(parsed.doneAt);
  if (!doneAt.ok) return NextResponse.json({ ok: false, error: doneAt.error }, { status: 400 });
  const signoff = await recordSignoff(parsed.day, parsed.shopId, doneAt.value);
  return NextResponse.json({ ok: true, signoff });
}

/** Reopens a shop day. Body is `{ day: "YYYY-MM-DD", shopId }`. `removed` is false when that pair was not signed off. */
export async function DELETE(request: Request) {
  if (!queueAuthorized(request)) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  const parsed = await parseShopDayBody(request);
  if (!parsed.ok) return parsed.response;
  const removed = await removeSignoff(parsed.day, parsed.shopId);
  return NextResponse.json({ ok: true, removed });
}

async function parseShopDayBody(
  request: Request,
): Promise<{ ok: true; day: string; shopId: ShopId; doneAt: unknown } | { ok: false; response: NextResponse }> {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return { ok: false, response: NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 }) };
  }
  if (!body || typeof body !== "object") {
    return { ok: false, response: NextResponse.json({ ok: false, error: "Expected a JSON object." }, { status: 400 }) };
  }
  const record = body as Record<string, unknown>;
  if (typeof record.day !== "string" || !DAY.test(record.day)) {
    return { ok: false, response: NextResponse.json({ ok: false, error: "day must be YYYY-MM-DD." }, { status: 400 }) };
  }
  if (typeof record.shopId !== "string" || !SHOPS.some((shop) => shop.id === record.shopId)) {
    return { ok: false, response: NextResponse.json({ ok: false, error: "shopId must be a known shop." }, { status: 400 }) };
  }
  return { ok: true, day: record.day, shopId: record.shopId as ShopId, doneAt: record.doneAt };
}

/** Optional restore timestamp. Omitted means now. The store keeps the earliest time for that shop and day. */
function parseDoneAt(value: unknown): { ok: true; value: string } | { ok: false; error: string } {
  if (value == null || value === "") return { ok: true, value: new Date().toISOString() };
  if (typeof value !== "string" || Number.isNaN(Date.parse(value))) {
    return { ok: false, error: "doneAt must be an ISO timestamp." };
  }
  return { ok: true, value: new Date(value).toISOString() };
}
