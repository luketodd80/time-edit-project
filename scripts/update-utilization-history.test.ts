import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, it } from "node:test";
import { historyDaysWithData, parseUtilizationHistory, serializeUtilizationHistory, type UtilShopDay } from "@/lib/utilization-history";
import { COMMITTED_HISTORY_PATH, updateUtilizationHistory } from "./update-utilization-history";

describe("history update", () => {
  it("keeps a previously committed day the loaded seed no longer has", () => {
    const directory = mkdtempSync(join(tmpdir(), "history-update-"));
    const historyPath = join(directory, "utilization-history.json");
    try {
      const committed = parseUtilizationHistory(JSON.parse(readFileSync(COMMITTED_HISTORY_PATH, "utf8")));
      const older: UtilShopDay = {
        day: "2026-09-15",
        shopId: "dayton",
        queueCovered: true,
        techs: [{ id: "tech-1", name: "Tech One", clockedHours: 10, soHours: 9, addedMinutes: 40 }],
      };
      writeFileSync(historyPath, serializeUtilizationHistory([...committed, older]));
      const before = historyDaysWithData(parseUtilizationHistory(JSON.parse(readFileSync(historyPath, "utf8"))));
      assert.ok(before.includes("2026-09-15"));

      updateUtilizationHistory({ historyPath });

      const after = parseUtilizationHistory(JSON.parse(readFileSync(historyPath, "utf8")));
      const afterDays = historyDaysWithData(after);
      const dropped = before.filter((day) => !afterDays.includes(day));
      assert.deepEqual(dropped, [], `history update dropped ${dropped.join(", ")}`);
      assert.equal(after.find((row) => row.day === "2026-09-15" && row.shopId === "dayton")?.techs[0]?.addedMinutes, 40);
      assert.ok(afterDays.includes("2026-10-02"));
      assert.ok(afterDays.includes("2026-10-08"));
      assert.ok(afterDays.includes("2026-10-09"));
      assert.ok(afterDays.includes("2026-10-10"));
      assert.ok(afterDays.includes("2026-10-12"));
      assert.ok(afterDays.includes("2026-10-13"));
      assert.ok(afterDays.includes("2026-10-14"));
      assert.ok(afterDays.includes("2026-10-15"));
      assert.ok(afterDays.includes("2026-10-16"));
      assert.ok(afterDays.includes("2026-10-17"));
      assert.ok(afterDays.includes("2026-10-19"));
      assert.ok(afterDays.includes("2026-10-20"));
      assert.ok(afterDays.includes("2026-10-21"));
      assert.ok(afterDays.includes("2026-10-22"));
      assert.ok(afterDays.includes("2026-10-23"));
      assert.ok(afterDays.includes("2026-10-24"));
      assert.ok(afterDays.includes("2026-10-26"));
      assert.ok(afterDays.includes("2026-10-27"));
      assert.ok(afterDays.includes("2026-10-28"));
      assert.ok(afterDays.includes("2026-10-29"));
      assert.ok(afterDays.includes("2026-10-30"));
      assert.ok(afterDays.includes("2026-10-31"));
      assert.ok(afterDays.includes("2026-11-02"));
      assert.ok(afterDays.includes("2026-11-03"));
      assert.ok(afterDays.includes("2026-11-04"));
      assert.ok(afterDays.includes("2026-11-05"));
      assert.ok(afterDays.includes("2026-11-06"));
      assert.ok(afterDays.includes("2026-11-07"));
      assert.ok(afterDays.includes("2026-11-09"));
      assert.ok(afterDays.includes("2026-11-10"));
      assert.ok(afterDays.includes("2026-11-11"));
      assert.ok(afterDays.includes("2026-11-12"));
      assert.ok(afterDays.includes("2026-11-13"));
      assert.ok(afterDays.includes("2026-11-14"));
      assert.ok(afterDays.includes("2026-11-16"));
      assert.ok(afterDays.includes("2026-11-17"));
      assert.ok(afterDays.includes("2026-11-18"));
      assert.ok(afterDays.includes("2026-11-19"));
      assert.ok(afterDays.includes("2026-11-20"));
      assert.ok(afterDays.includes("2026-11-21"));
      assert.ok(afterDays.includes("2026-11-23"));
      assert.ok(afterDays.includes("2026-11-24"));
      assert.ok(afterDays.includes("2026-11-25"));
      assert.ok(afterDays.includes("2026-11-30"));
      assert.ok(afterDays.includes("2026-12-01"));
      assert.ok(afterDays.includes("2026-12-02"));
      assert.ok(afterDays.includes("2026-12-03"));
      assert.ok(afterDays.includes("2026-12-04"));
      assert.ok(afterDays.includes("2026-12-05"));
      assert.ok(afterDays.includes("2026-12-07"));
      assert.ok(afterDays.includes("2026-12-08"));
      assert.ok(afterDays.includes("2026-12-09"));
      assert.ok(afterDays.includes("2026-12-10"));
      assert.ok(afterDays.includes("2026-12-11"));
      assert.ok(afterDays.includes("2026-12-12"));
      assert.ok(afterDays.includes("2026-12-14"));
      assert.ok(afterDays.includes("2026-12-15"));
      assert.ok(afterDays.includes("2026-12-16"));
      assert.ok(afterDays.includes("2026-12-17"));
      assert.ok(afterDays.includes("2026-12-18"));
      assert.ok(afterDays.includes("2026-12-19"));
      assert.ok(afterDays.includes("2026-12-21"));
      assert.ok(afterDays.includes("2026-12-22"));
      assert.ok(afterDays.includes("2026-12-23"));
      assert.ok(afterDays.includes("2026-12-24"));
      assert.ok(afterDays.includes("2026-12-28"));
      assert.ok(afterDays.includes("2026-12-29"));
      assert.ok(afterDays.includes("2026-12-30"));
      assert.ok(afterDays.includes("2026-12-31"));
    } finally {
      rmSync(directory, { recursive: true, force: true });
    }
  });
});
