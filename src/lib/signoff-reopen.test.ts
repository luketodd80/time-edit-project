import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, it } from "node:test";
import { buildAdminPayload } from "@/lib/admin";
import { defaultPendingDays } from "@/lib/dates";
import { shopDayLock, submitRefusal, type RecordedSignoff } from "@/lib/fullbay-edit-queue";
import { dayChipState, mergeServerSignoffs, signoffKey } from "@/lib/review";
import { readSignoffs, recordAutoSignoffs, recordSignoff } from "@/lib/signoff-store";
import { SEED } from "@/lib/seed";
import type { Signoff } from "@/lib/types";

const DAY = "2026-12-05";
const TODAY = "2026-12-07";
const SEEDED_AT = "2026-12-06T18:00:00.000Z";
const REOPENED_AT = "2026-12-07T15:04:00.000Z";

describe("reopen a shop-day sign-off", { concurrency: false }, () => {
  it("rejects a bad delete the same way as a bad sign-off", async () => {
    const directory = mkdtempSync(join(tmpdir(), "signoff-delete-auth-"));
    const previousSignoff = process.env.SHOP_DAY_SIGNOFF_PATH;
    const previousSeed = process.env.SHOP_DAY_SIGNOFF_SEED_PATH;
    const previousToken = process.env.FULLBAY_EDIT_QUEUE_TOKEN;
    process.env.SHOP_DAY_SIGNOFF_PATH = join(directory, "signoffs.json");
    process.env.SHOP_DAY_SIGNOFF_SEED_PATH = join(directory, "signoffs.seed.json");
    process.env.FULLBAY_EDIT_QUEUE_TOKEN = "queue-secret";
    writeFileSync(
      process.env.SHOP_DAY_SIGNOFF_SEED_PATH,
      `${JSON.stringify({ signoffs: [{ day: DAY, shopId: "dayton", doneAt: SEEDED_AT }] })}\n`,
    );
    try {
      const { DELETE } = await import("@/app/api/signoffs/route");
      const denied = await DELETE(deleteRequest({ day: DAY, shopId: "dayton" }));
      assert.equal(denied.status, 401);
      assert.deepEqual(await denied.json(), { ok: false, error: "Unauthorized" });
      assert.equal((await readSignoffs()).some((signoff) => signoff.shopId === "dayton"), true);

      const headers = { "content-type": "application/json", "x-fullbay-edit-token": "queue-secret" };
      const invalid = await DELETE(new Request("http://127.0.0.1/api/signoffs", { method: "DELETE", headers, body: "{" }));
      assert.equal(invalid.status, 400);
      assert.deepEqual(await invalid.json(), { ok: false, error: "Invalid JSON" });

      const missing = await DELETE(new Request("http://127.0.0.1/api/signoffs", { method: "DELETE", headers, body: "null" }));
      assert.equal(missing.status, 400);
      assert.deepEqual(await missing.json(), { ok: false, error: "Expected a JSON object." });

      const badDay = await DELETE(deleteRequest({ day: "12/05/2026", shopId: "dayton" }, headers));
      assert.equal(badDay.status, 400);
      assert.deepEqual(await badDay.json(), { ok: false, error: "day must be YYYY-MM-DD." });

      const badShop = await DELETE(deleteRequest({ day: DAY, shopId: "akron" }, headers));
      assert.equal(badShop.status, 400);
      assert.deepEqual(await badShop.json(), { ok: false, error: "shopId must be a known shop." });
      assert.equal((await readSignoffs()).length, 1);
    } finally {
      restoreEnv("SHOP_DAY_SIGNOFF_PATH", previousSignoff);
      restoreEnv("SHOP_DAY_SIGNOFF_SEED_PATH", previousSeed);
      restoreEnv("FULLBAY_EDIT_QUEUE_TOKEN", previousToken);
      rmSync(directory, { recursive: true, force: true });
    }
  });

  it("reopens Dayton 2026-12-05, keeps the seed from restoring it, and lets a later sign-off stick", async () => {
    const directory = mkdtempSync(join(tmpdir(), "signoff-reopen-"));
    const livePath = join(directory, "signoffs.json");
    const seedPath = join(directory, "signoffs.seed.json");
    const previousSignoff = process.env.SHOP_DAY_SIGNOFF_PATH;
    const previousSeed = process.env.SHOP_DAY_SIGNOFF_SEED_PATH;
    const previousToken = process.env.FULLBAY_EDIT_QUEUE_TOKEN;
    process.env.SHOP_DAY_SIGNOFF_PATH = livePath;
    process.env.SHOP_DAY_SIGNOFF_SEED_PATH = seedPath;
    delete process.env.FULLBAY_EDIT_QUEUE_TOKEN;
    const seedSignoffs = [
      { day: DAY, shopId: "dayton", doneAt: SEEDED_AT, note: "Marked done" },
      { day: DAY, shopId: "covington", doneAt: "2026-12-06T19:00:00.000Z", note: "Covington stays" },
    ];
    writeFileSync(seedPath, `${JSON.stringify({ signoffs: seedSignoffs })}\n`);
    writeFileSync(livePath, `${JSON.stringify({ signoffs: seedSignoffs }, null, 2)}\n`);
    try {
      const { DELETE, GET, POST } = await import("@/app/api/signoffs/route");
      const keptEarly = await recordSignoff(DAY, "dayton", "2026-12-06T20:00:00.000Z");
      assert.equal(keptEarly.doneAt, SEEDED_AT);
      const signed = await readSignoffs();
      assert.equal(signed.find((signoff) => signoff.shopId === "dayton")?.doneAt, SEEDED_AT);
      const adminBefore = adminCell(signed);
      assert.equal(adminBefore?.tone, "green");
      assert.equal(adminBefore?.signedOffAt, SEEDED_AT);
      assert.equal(shopDayLock([], signed, DAY, "dayton"), "signed-off");
      assert.match(submitRefusal([], signed, { shopId: "dayton", days: [DAY] }) ?? "", /Already signed off: Dayton 2026-12-05/);

      const removed = await DELETE(deleteRequest({ day: DAY, shopId: "dayton" }));
      assert.equal(removed.status, 200);
      assert.deepEqual(await removed.json(), { ok: true, removed: true });

      const open = await readSignoffs();
      assert.equal(open.some((signoff) => signoff.day === DAY && signoff.shopId === "dayton"), false);
      assert.equal(open.find((signoff) => signoff.shopId === "covington")?.note, "Covington stays");
      assertOpenForManager(open);

      const listed = await GET(new Request("http://127.0.0.1/api/signoffs"));
      const listedBody = (await listed.json()) as { ok: boolean; signoffs: { shopId: string }[] };
      assert.equal(listedBody.ok, true);
      assert.equal(listedBody.signoffs.some((signoff) => signoff.shopId === "dayton"), false);

      const seedAfter = JSON.parse(readFileSync(seedPath, "utf8")) as {
        signoffs: { day: string; shopId: string; doneAt: string }[];
        removed?: { day: string; shopId: string }[];
      };
      assert.equal(seedAfter.signoffs.some((signoff) => signoff.shopId === "dayton" && signoff.doneAt === SEEDED_AT), true);
      assert.deepEqual(seedAfter.removed, [{ day: DAY, shopId: "dayton" }]);

      rmSync(livePath);
      const afterDeploy = await readSignoffs();
      assert.equal(afterDeploy.some((signoff) => signoff.shopId === "dayton"), false);
      assert.equal(afterDeploy.some((signoff) => signoff.shopId === "covington"), true);
      assertOpenForManager(afterDeploy);

      const again = await DELETE(deleteRequest({ day: DAY, shopId: "dayton" }));
      assert.deepEqual(await again.json(), { ok: true, removed: false });

      const resigned = await POST(
        new Request("http://127.0.0.1/api/signoffs", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ day: DAY, shopId: "dayton", doneAt: REOPENED_AT }),
        }),
      );
      assert.equal(resigned.status, 200);
      const resignedBody = (await resigned.json()) as { ok: boolean; signoff: { doneAt: string; shopId: string } };
      assert.equal(resignedBody.ok, true);
      assert.equal(resignedBody.signoff.shopId, "dayton");
      assert.equal(resignedBody.signoff.doneAt, REOPENED_AT);
      const afterPost = await readSignoffs();
      assert.equal(afterPost.find((signoff) => signoff.shopId === "dayton")?.doneAt, REOPENED_AT);
      const kept = await recordSignoff(DAY, "dayton", "2026-12-07T18:00:00.000Z");
      assert.equal(kept.doneAt, REOPENED_AT);

      const seedCleared = JSON.parse(readFileSync(seedPath, "utf8")) as { removed?: { shopId: string }[] };
      assert.equal(seedCleared.removed?.some((item) => item.shopId === "dayton") ?? false, false);

      await DELETE(deleteRequest({ day: DAY, shopId: "dayton" }));
      rmSync(livePath, { force: true });
      assert.equal((await readSignoffs()).some((signoff) => signoff.shopId === "dayton"), false);
      const auto = await recordAutoSignoffs([{ day: DAY, shopId: "dayton" }], "2026-12-07T21:00:00.000Z", "Auto-approved after all edits applied");
      assert.equal(auto.length, 1);
      assert.equal((await readSignoffs()).find((signoff) => signoff.shopId === "dayton")?.doneAt, "2026-12-07T21:00:00.000Z");
    } finally {
      restoreEnv("SHOP_DAY_SIGNOFF_PATH", previousSignoff);
      restoreEnv("SHOP_DAY_SIGNOFF_SEED_PATH", previousSeed);
      restoreEnv("FULLBAY_EDIT_QUEUE_TOKEN", previousToken);
      rmSync(directory, { recursive: true, force: true });
    }
  });

  it("removes a live sign-off that is not in the seed without writing a seed tombstone", async () => {
    const directory = mkdtempSync(join(tmpdir(), "signoff-live-only-"));
    const previousSignoff = process.env.SHOP_DAY_SIGNOFF_PATH;
    const previousSeed = process.env.SHOP_DAY_SIGNOFF_SEED_PATH;
    const previousToken = process.env.FULLBAY_EDIT_QUEUE_TOKEN;
    process.env.SHOP_DAY_SIGNOFF_PATH = join(directory, "signoffs.json");
    process.env.SHOP_DAY_SIGNOFF_SEED_PATH = join(directory, "signoffs.seed.json");
    delete process.env.FULLBAY_EDIT_QUEUE_TOKEN;
    writeFileSync(process.env.SHOP_DAY_SIGNOFF_SEED_PATH, `${JSON.stringify({ signoffs: [] })}\n`);
    try {
      const { DELETE } = await import("@/app/api/signoffs/route");
      await recordSignoff(DAY, "dayton", SEEDED_AT, "Marked done");
      const removed = await DELETE(deleteRequest({ day: DAY, shopId: "dayton" }));
      assert.deepEqual(await removed.json(), { ok: true, removed: true });
      assert.equal((await readSignoffs()).length, 0);
      const seed = JSON.parse(readFileSync(process.env.SHOP_DAY_SIGNOFF_SEED_PATH, "utf8")) as { removed?: unknown };
      assert.equal(seed.removed, undefined);
    } finally {
      restoreEnv("SHOP_DAY_SIGNOFF_PATH", previousSignoff);
      restoreEnv("SHOP_DAY_SIGNOFF_SEED_PATH", previousSeed);
      restoreEnv("FULLBAY_EDIT_QUEUE_TOKEN", previousToken);
      rmSync(directory, { recursive: true, force: true });
    }
  });
});

function deleteRequest(body: { day: string; shopId: string }, headers: Record<string, string> = { "content-type": "application/json" }): Request {
  return new Request("http://127.0.0.1/api/signoffs", {
    method: "DELETE",
    headers,
    body: JSON.stringify(body),
  });
}

function adminCell(signoffs: RecordedSignoff[]) {
  return buildAdminPayload({
    today: TODAY,
    start: DAY,
    end: DAY,
    reports: SEED,
    batches: [],
    signoffs,
    history: [],
  }).grid.shops.find((shop) => shop.id === "dayton")?.cells.find((cell) => cell.day === DAY);
}

function assertOpenForManager(signoffs: RecordedSignoff[]) {
  const cell = adminCell(signoffs);
  assert.equal(cell?.signedOffAt, null);
  assert.notEqual(cell?.tone, "green");
  assert.equal(shopDayLock([], signoffs, DAY, "dayton"), "open");
  assert.equal(submitRefusal([], signoffs, { shopId: "dayton", days: [DAY] }), null);

  const local: Record<string, Signoff> = {
    [signoffKey(DAY, "dayton")]: { attested: true, doneAt: SEEDED_AT, note: "Marked done" },
    [signoffKey(DAY, "covington")]: { attested: true, doneAt: "2026-12-06T19:00:00.000Z", note: "Covington stays" },
  };
  const merged = mergeServerSignoffs(local, signoffs);
  assert.equal(merged[signoffKey(DAY, "dayton")], undefined);
  assert.equal(merged[signoffKey(DAY, "covington")]?.doneAt, "2026-12-06T19:00:00.000Z");
  const due = defaultPendingDays(TODAY);
  assert.deepEqual(dayChipState(DAY, ["dayton"], merged, due), { tone: "due", doneAt: null, note: null });
  assert.equal(dayChipState(DAY, ["covington"], merged, due).tone, "done");
  assert.equal(mergeServerSignoffs(merged, signoffs), merged);
}

function restoreEnv(name: string, value: string | undefined) {
  if (value === undefined) delete process.env[name];
  else process.env[name] = value;
}
