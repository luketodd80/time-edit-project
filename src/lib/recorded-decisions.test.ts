import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, it } from "node:test";
import { dayPunches } from "@/lib/day-punches";
import { submissionToQueueRequest, suggestionsNeedingDecision, type FullbayEditBatch, type FullbayQueueEdit } from "@/lib/fullbay-edit-queue";
import { timesheetToDayReports, type FullbayTimesheetRow } from "@/lib/fullbay-timesheet";
import { withRecordedDecisions } from "@/lib/recorded-decisions";
import { buildNonProEdit } from "@/lib/nonpro";
import { buildPlan, buildSubmission, techTotals } from "@/lib/review";
import { SEED } from "@/lib/seed";
import { utilizationDisplay } from "@/lib/time";
import { snapshotFromReports } from "@/lib/utilization-history";
import type { DayReport, Decision, Finding } from "@/lib/types";

const day = "2026-10-06";
const findingId = `${day}-mobile-chris-clark-21`;
const otherId = `${day}-mobile-chris-clark-22`;

function report(): DayReport {
  return {
    day,
    shopId: "mobile",
    technicians: [
      { id: "chris-clark", shopId: "mobile", name: "Chris Clark", clockedHours: 8, soHours: 7 },
    ],
    orders: [
      { id: "M-90534", shopId: "mobile", title: "Rear brakes", status: "priorities" },
      { id: "M-90535", shopId: "mobile", title: "Front brakes", status: "priorities" },
    ],
    findings: [
      {
        id: `${day}-mobile-chris-clark-as`,
        day,
        shopId: "mobile",
        techId: "chris-clark",
        kind: "as_is",
        start: "13:19",
        end: "14:09",
        minutes: 50,
        detail: "M-90534 / Rear brakes.",
        recommendation: null,
      },
      gap(findingId, "14:09", "14:17", 8, "M-90534", "Rear brakes", "Keep M-90534 until 2:17 PM."),
      gap(otherId, "15:00", "15:10", 10, "M-90535", "Front brakes", "Keep M-90535 until 3:10 PM."),
    ],
  };
}

function gap(id: string, start: string, end: string, minutes: number, orderId: string, work: string, summary: string): Finding {
  return {
    id,
    day,
    shopId: "mobile",
    techId: "chris-clark",
    kind: "gap",
    start,
    end,
    minutes,
    detail: "Gap before the next punch.",
    recommendation: { orderId, work, start, end, minutes, summary },
  };
}

function queued(partial: Partial<FullbayQueueEdit> & Pick<FullbayQueueEdit, "findingId" | "minutes" | "newClockIn" | "newClockOut">): FullbayQueueEdit {
  return {
    day,
    shopId: "mobile",
    shopName: "Mobile",
    techName: "Chris Clark",
    orderId: "M-90534",
    work: "Rear brakes",
    decision: "accept",
    status: "applied",
    appliedAt: "2026-10-07T13:00:00.000Z",
    applyNote: null,
    ...partial,
  };
}

function batch(id: string, submittedAt: string, edits: FullbayQueueEdit[], decided: string[] = edits.map((edit) => edit.findingId)): FullbayEditBatch {
  return {
    id,
    submittedAt,
    shopId: "mobile",
    days: [day],
    edits,
    decided: decided.map((id) => ({ findingId: id, day, shopId: "mobile" as const })),
  };
}

function added(decisions: Record<string, Decision>, source: DayReport = report()): number {
  return techTotals([source], decisions).find((tech) => tech.techId === "chris-clark")?.addedMinutes ?? 0;
}

describe("recorded queue decisions", () => {
  it("counts added minutes from an applied batch when the browser has no local decisions", () => {
    const fresh = withRecordedDecisions({}, [batch("batch-1", "2026-10-07T12:00:00.000Z", [
      queued({ findingId, minutes: 8, newClockIn: "14:09", newClockOut: "14:17" }),
      queued({ findingId: otherId, minutes: 10, newClockIn: "15:00", newClockOut: "15:10", orderId: "M-90535", work: "Front brakes" }),
    ])], [report()]);
    assert.equal(added({}), 0);
    assert.equal(added(fresh), 18);
    const plan = buildPlan([report()], fresh);
    assert.deepEqual(plan.edits.map((edit) => edit.findingId).sort(), [findingId, otherId].sort());
    assert.equal(plan.edits.reduce((sum, edit) => sum + edit.minutes, 0), 18);
    assert.equal(plan.rejected.length, 0);

    const punches = dayPunches(report(), "chris-clark", fresh, [batch("batch-1", "2026-10-07T12:00:00.000Z", [
      queued({ findingId, minutes: 8, newClockIn: "14:09", newClockOut: "14:17" }),
    ])]);
    const moved = punches.find((punch) => punch.orderId === "M-90534");
    assert.equal(moved?.clockOut, "14:17");
    assert.equal(moved?.originalClockOut, "14:09");
    assert.equal(moved?.editStatus, "applied");
    assert.equal(suggestionsNeedingDecision([report()], fresh, [batch("batch-1", "2026-10-07T12:00:00.000Z", [
      queued({ findingId, minutes: 8, newClockIn: "14:09", newClockOut: "14:17" }),
      queued({ findingId: otherId, minutes: 10, newClockIn: "15:00", newClockOut: "15:10", orderId: "M-90535", work: "Front brakes" }),
    ])]).length, 0);
  });

  it("lets a local unsaved decision preview on top and ignores a rejected line", () => {
    const applied = batch("batch-1", "2026-10-07T12:00:00.000Z", [
      queued({ findingId, minutes: 8, newClockIn: "14:09", newClockOut: "14:17" }),
      queued({ findingId: otherId, minutes: 10, newClockIn: "15:00", newClockOut: "15:10", orderId: "M-90535", work: "Front brakes", status: "rejected" }),
    ]);
    const local: Record<string, Decision> = { [findingId]: { kind: "override", start: "14:09", end: "14:12" } };
    const mixed = withRecordedDecisions(local, [applied], [report()]);
    assert.equal(mixed[findingId]?.kind, "override");
    assert.equal(added(mixed), 3);
    assert.equal(buildPlan([report()], mixed).rejected.some((edit) => edit.findingId === otherId), true);
    assert.equal(buildPlan([report()], mixed).edits.some((edit) => edit.findingId === otherId), false);

    const decidedOnly = batch("batch-reject", "2026-10-07T12:00:00.000Z", [], [findingId]);
    const rejected = withRecordedDecisions({}, [decidedOnly], [report()]);
    assert.equal(rejected[findingId]?.kind, "reject");
    assert.equal(added(rejected), 0);
    assert.equal(suggestionsNeedingDecision([report()], rejected, [decidedOnly]).some((edit) => edit.findingId === findingId), false);
  });

  it("uses the latest batch for a finding", () => {
    const older = batch("batch-a", "2026-10-07T12:00:00.000Z", [
      queued({ findingId, minutes: 8, newClockIn: "14:09", newClockOut: "14:17" }),
    ]);
    const newer = batch("batch-b", "2026-10-08T12:00:00.000Z", [
      queued({ findingId, decision: "override", minutes: 3, newClockIn: "14:09", newClockOut: "14:12" }),
    ]);
    const decisions = withRecordedDecisions({}, [older, newer], [report()]);
    assert.equal(decisions[findingId]?.kind, "override");
    assert.equal(added(decisions), 3);

    const replaced = batch("batch-c", "2026-10-09T12:00:00.000Z", [
      queued({ findingId, minutes: 8, newClockIn: "14:09", newClockOut: "14:17", status: "rejected" }),
    ]);
    assert.equal(added(withRecordedDecisions({}, [older, replaced], [report()])), 0);
  });

  it("does not add minutes for a not-a-gap line", () => {
    const none = batch("batch-gap", "2026-10-07T12:00:00.000Z", [
      queued({ findingId, minutes: 8, newClockIn: "14:09", newClockOut: "14:17", status: "not_a_gap", applyNote: "False gap." }),
    ]);
    assert.equal(added(withRecordedDecisions({}, [none], [report()])), 0);
  });

  it("rebuilds a Non-Pro choice and a keep from the queue", () => {
    const { report: shopDay, finding } = nonProDay();
    const extend: Decision = { kind: "accept", start: "", end: "", nonProEditType: "extend_prev_out" };
    const request = submissionToQueueRequest(buildSubmission([shopDay], { [finding.id]: extend }, "dayton", ["2026-10-08"], "2026-10-09T12:00:00.000Z"));
    const applied: FullbayEditBatch = {
      id: "nonpro",
      submittedAt: request.submittedAt,
      shopId: request.shopId,
      days: request.days,
      edits: request.edits.map((edit) => ({ ...edit, status: "applied" as const, appliedAt: "2026-10-09T13:00:00.000Z" })),
      decided: request.decided,
    };
    const fresh = withRecordedDecisions({}, [applied], [shopDay]);
    const expected = techTotals([shopDay], { [finding.id]: extend })[0]?.addedMinutes;
    assert.equal(techTotals([shopDay], fresh)[0]?.addedMinutes, expected);
    assert.equal(expected, 60);
    const punches = dayPunches(shopDay, shopDay.technicians[0]!.id, fresh, [applied]);
    assert.equal(punches.find((punch) => punch.orderId === "D-10")?.clockOut, "09:00");

    const keep: Decision = { kind: "reject", start: "", end: "", nonProEditType: "keep" };
    const keptRequest = submissionToQueueRequest(buildSubmission([shopDay], { [finding.id]: keep }, "dayton", ["2026-10-08"], "2026-10-09T15:00:00.000Z"));
    const keptBatch: FullbayEditBatch = {
      id: "keep",
      submittedAt: keptRequest.submittedAt,
      shopId: keptRequest.shopId,
      days: keptRequest.days,
      edits: [],
      decided: keptRequest.decided,
    };
    const kept = withRecordedDecisions({}, [keptBatch], [shopDay]);
    assert.equal(techTotals([shopDay], kept)[0]?.addedMinutes ?? 0, 0);
    assert.equal(buildPlan([shopDay], kept).rejected[0]?.nonPro?.editType, "keep");
    assert.equal(suggestionsNeedingDecision([shopDay], kept, [keptBatch]).length, 0);
  });
});

describe("Columbus 2026-12-11 fresh browser", () => {
  const queue = JSON.parse(readFileSync(join(process.cwd(), "data", "fullbay-edit-queue.seed.json"), "utf8")) as { batches: FullbayEditBatch[] };

  it("counts Derek +20 and Griffin +7 from the applied batch with no local decisions", () => {
    const columbus = SEED.find((item) => item.day === "2026-12-11" && item.shopId === "columbus");
    assert.ok(columbus);
    const blank = techTotals([columbus], {});
    assert.equal(blank.find((tech) => tech.name === "Derek Roby")?.addedMinutes, 0);
    assert.equal(blank.find((tech) => tech.name === "Griffin Davis")?.addedMinutes, 0);

    const decisions = withRecordedDecisions({}, queue.batches, [columbus]);
    const totals = techTotals([columbus], decisions);
    assert.equal(totals.find((tech) => tech.name === "Derek Roby")?.addedMinutes, 20);
    assert.equal(totals.find((tech) => tech.name === "Griffin Davis")?.addedMinutes, 7);

    const plan = buildPlan([columbus], decisions);
    const edits = plan.edits.filter((edit) => edit.techName === "Derek Roby" || edit.techName === "Griffin Davis");
    assert.deepEqual(
      edits.map((edit) => `${edit.techName} ${edit.orderId} ${edit.minutes}`).sort(),
      ["Derek Roby CL-92451 20", "Griffin Davis CL-92196 2", "Griffin Davis CL-92572 5"].sort(),
    );

    const derek = columbus.technicians.find((tech) => tech.name === "Derek Roby");
    const griffin = columbus.technicians.find((tech) => tech.name === "Griffin Davis");
    assert.ok(derek && griffin);
    const derekPunches = dayPunches(columbus, derek.id, decisions, queue.batches);
    const griffinPunches = dayPunches(columbus, griffin.id, decisions, queue.batches);
    assert.equal(derekPunches.some((punch) => punch.orderId === "CL-92451" && punch.editStatus === "applied"), true);
    assert.equal(griffinPunches.filter((punch) => punch.editStatus === "applied").length >= 1, true);

    const local: Record<string, Decision> = {
      "2026-12-11-columbus-derek-roby-12": { kind: "reject", start: "", end: "" },
    };
    const preview = withRecordedDecisions(local, queue.batches, [columbus]);
    const previewTotals = techTotals([columbus], preview);
    assert.equal(previewTotals.find((tech) => tech.name === "Derek Roby")?.addedMinutes, 0);
    assert.equal(previewTotals.find((tech) => tech.name === "Griffin Davis")?.addedMinutes, 7);
  });

  it("leaves the Springfield false gap out of added minutes", () => {
    const springfield = SEED.find((item) => item.day === "2026-10-06" && item.shopId === "springfield");
    assert.ok(springfield);
    const decisions = withRecordedDecisions({}, queue.batches, [springfield]);
    const plan = buildPlan([springfield], decisions);
    assert.equal(plan.edits.some((edit) => edit.findingId === "2026-10-06-springfield-mike-wooten-17"), false);
    const mike = techTotals([springfield], decisions).find((tech) => tech.name === "Mike Wooten");
    assert.ok(mike);
    assert.ok(mike.addedMinutes < 339);
  });
});

describe("over-100 utilization credits", () => {
  const queue = JSON.parse(readFileSync(join(process.cwd(), "data", "fullbay-edit-queue.seed.json"), "utf8")) as { batches: FullbayEditBatch[] };

  it("credits Clark’s extend-Out gap minutes instead of the whole previous row", () => {
    const dayton = SEED.find((item) => item.day === "2026-12-28" && item.shopId === "dayton");
    assert.ok(dayton);
    const clark = dayton.technicians.find((tech) => tech.name === "Chris Clark");
    assert.ok(clark);
    const finding = dayton.findings.find((item) => item.id === "2026-12-28-dayton-chris-clark-13");
    assert.ok(finding?.recommendation);
    const batch: FullbayEditBatch = {
      id: "f164de59-clark-extend",
      submittedAt: "2026-12-29T12:00:00.000Z",
      shopId: "dayton",
      days: ["2026-12-28"],
      edits: [
        {
          findingId: finding.id,
          day: "2026-12-28",
          shopId: "dayton",
          shopName: "Dayton",
          techName: "Chris Clark",
          orderId: finding.recommendation.orderId,
          work: finding.recommendation.work,
          decision: "override",
          newClockIn: "11:56",
          newClockOut: "14:39",
          minutes: 16,
          status: "applied",
          appliedAt: "2026-12-29T12:05:00.000Z",
          applyNote: "Extended previous Out.",
          managerDecision: true,
          managerCall: { type: "extend_prev_out", time: "14:39" },
        },
      ],
      decided: [{ findingId: finding.id, day: "2026-12-28", shopId: "dayton" }],
    };
    const decisions = withRecordedDecisions({}, [batch], [dayton]);
    assert.equal(decisions[finding.id]?.creditedMinutes, 16);
    const total = techTotals([dayton], decisions).find((tech) => tech.name === "Chris Clark");
    assert.ok(total);
    assert.equal(total.addedMinutes, 16);
    assert.ok(total.addedMinutes < 163);
  });

  it("shows Clark 12/28 at 44 added minutes", () => {
    const dayton = SEED.find((item) => item.day === "2026-12-28" && item.shopId === "dayton");
    assert.ok(dayton);
    const edits: FullbayQueueEdit[] = [
      queuedClark("2026-12-28-dayton-chris-clark-05", 28, "08:50", "09:09", "D-92979"),
      queuedClark("2026-12-28-dayton-chris-clark-13", 16, "11:56", "14:39", "D-93010", "override"),
    ];
    const batch: FullbayEditBatch = {
      id: "clark-44",
      submittedAt: "2026-12-29T12:00:00.000Z",
      shopId: "dayton",
      days: ["2026-12-28"],
      edits,
      decided: edits.map((edit) => ({ findingId: edit.findingId, day: edit.day, shopId: edit.shopId })),
    };
    const decisions = withRecordedDecisions({}, [batch], [dayton]);
    const total = techTotals([dayton], decisions).find((tech) => tech.name === "Chris Clark");
    assert.ok(total);
    assert.equal(total.addedMinutes, 44);
    const soAfter = total.baselineSoHours + total.addedMinutes / 60;
    const shown = utilizationDisplay(soAfter, total.clockedHours);
    assert.equal(shown.overLimit, false);
    assert.ok((shown.displayRatio ?? 0) <= 1);
    const currentHours = utilizationDisplay(clarkHours(dayton).soHours + 44 / 60, clarkHours(dayton).clockedHours);
    assert.equal(shown.text, currentHours.text);
  });

  it("leaves failed Stoner 12/28 minutes out, matching 123 added minutes", () => {
    const dayton = SEED.find((item) => item.day === "2026-12-28" && item.shopId === "dayton");
    assert.ok(dayton);
    const applied = [
      queuedStoner("2026-12-28-dayton-andrew-stoner-04", 10, "08:19", "08:29", "D-92990", "applied"),
      queuedStoner("2026-12-28-dayton-andrew-stoner-06", 33, "10:13", "10:46", "D-92277", "applied"),
    ];
    const nonPro02 = dayton.findings.find((item) => item.id === "2026-12-28-dayton-andrew-stoner-02");
    const nonPro09 = dayton.findings.find((item) => item.id === "2026-12-28-dayton-andrew-stoner-09");
    const nonPro11 = dayton.findings.find((item) => item.id === "2026-12-28-dayton-andrew-stoner-11");
    assert.ok(nonPro02?.nonPro && nonPro09?.nonPro && nonPro11?.nonPro);
    const built02 = buildNonProEdit(nonPro02, { kind: "accept", start: "", end: "", nonProEditType: "move_next_in" });
    const built09 = buildNonProEdit(nonPro09, { kind: "accept", start: "", end: "", nonProEditType: nonPro09.nonPro.previous ? "extend_prev_out" : "move_next_in" });
    assert.equal(built02.ok, true);
    assert.equal(built09.ok, true);
    if (!built02.ok || !built09.ok) return;
    const edits: FullbayQueueEdit[] = [
      ...applied,
      {
        findingId: nonPro02.id,
        day: "2026-12-28",
        shopId: "dayton",
        shopName: "Dayton",
        techName: "Andrew Stoner",
        orderId: built02.payload.rows[0]?.orderId ?? "D-92277",
        work: built02.payload.rows[0]?.work ?? "Non-Pro",
        decision: "accept",
        newClockIn: built02.payload.rows[0]?.newClockIn ?? nonPro02.start,
        newClockOut: built02.payload.rows[0]?.newClockOut ?? nonPro02.end,
        minutes: built02.minutes,
        status: "applied",
        appliedAt: "2026-12-29T12:05:00.000Z",
        applyNote: null,
        nonPro: built02.payload,
      },
      {
        findingId: nonPro09.id,
        day: "2026-12-28",
        shopId: "dayton",
        shopName: "Dayton",
        techName: "Andrew Stoner",
        orderId: built09.payload.rows[0]?.orderId ?? "D-92277",
        work: built09.payload.rows[0]?.work ?? "Non-Pro",
        decision: "accept",
        newClockIn: built09.payload.rows[0]?.newClockIn ?? nonPro09.start,
        newClockOut: built09.payload.rows[0]?.newClockOut ?? nonPro09.end,
        minutes: built09.minutes,
        status: "applied",
        appliedAt: "2026-12-29T12:05:00.000Z",
        applyNote: null,
        nonPro: built09.payload,
      },
      {
        findingId: nonPro11.id,
        day: "2026-12-28",
        shopId: "dayton",
        shopName: "Dayton",
        techName: "Andrew Stoner",
        orderId: "Non-Pro",
        work: "Attendance",
        decision: "accept",
        newClockIn: nonPro11.start,
        newClockOut: nonPro11.end,
        minutes: 25,
        status: "failed",
        appliedAt: null,
        applyNote: "Clock out overlaps the next punch",
        failedAt: "2026-12-29T12:06:00.000Z",
      },
    ];
    const batch: FullbayEditBatch = {
      id: "stoner-123",
      submittedAt: "2026-12-29T12:00:00.000Z",
      shopId: "dayton",
      days: ["2026-12-28"],
      edits,
      decided: edits.map((edit) => ({ findingId: edit.findingId, day: edit.day, shopId: edit.shopId })),
    };
    const decisions = withRecordedDecisions({}, [batch], [dayton]);
    const total = techTotals([dayton], decisions).find((tech) => tech.name === "Andrew Stoner");
    assert.ok(total);
    assert.equal(total.addedMinutes, 123);
    assert.equal(decisions[nonPro11.id]?.kind, "reject");
  });

  it("matches admin added minutes for earlier extend-Out days", () => {
    const cases = [
      ["2026-12-17", "greenville", "Seth Wogoman"],
      ["2026-12-18", "covington", "Oliver Todd"],
      ["2026-12-18", "springfield", "Mike Wooten"],
    ] as const;
    const snap = snapshotFromReports(SEED, queue.batches);
    for (const [day, shopId, name] of cases) {
      const report = SEED.find((item) => item.day === day && item.shopId === shopId);
      assert.ok(report);
      const decisions = withRecordedDecisions({}, queue.batches, [report]);
      const board = techTotals([report], decisions).find((tech) => tech.name === name);
      const admin = snap.find((row) => row.day === day && row.shopId === shopId)?.techs.find((tech) => tech.name === name);
      assert.ok(board && admin);
      assert.equal(board.addedMinutes, admin.addedMinutes);
    }
  });

  it("does not display utilization above 100.0% on loaded days", () => {
    const decisions = withRecordedDecisions({}, queue.batches, SEED);
    for (const report of SEED) {
      for (const total of techTotals([report], decisions)) {
        const shown = utilizationDisplay(total.baselineSoHours + total.addedMinutes / 60, total.clockedHours);
        if (shown.overLimit) {
          assert.equal(shown.text, "Over 100%: data error");
          continue;
        }
        if (shown.displayRatio != null) assert.ok(shown.displayRatio <= 1);
        if (shown.text.endsWith("%")) assert.ok(Number(shown.text.replace("%", "")) <= 100);
      }
    }
  });
});

function clarkHours(report: DayReport) {
  const tech = report.technicians.find((item) => item.name === "Chris Clark");
  assert.ok(tech);
  return tech;
}

function queuedClark(
  findingId: string,
  minutes: number,
  newClockIn: string,
  newClockOut: string,
  orderId: string,
  decision: "accept" | "override" = "accept",
): FullbayQueueEdit {
  return {
    findingId,
    day: "2026-12-28",
    shopId: "dayton",
    shopName: "Dayton",
    techName: "Chris Clark",
    orderId,
    work: "Work",
    decision,
    newClockIn,
    newClockOut,
    minutes,
    status: "applied",
    appliedAt: "2026-12-29T12:05:00.000Z",
    applyNote: null,
  };
}

function queuedStoner(
  findingId: string,
  minutes: number,
  newClockIn: string,
  newClockOut: string,
  orderId: string,
  status: FullbayQueueEdit["status"],
): FullbayQueueEdit {
  return {
    findingId,
    day: "2026-12-28",
    shopId: "dayton",
    shopName: "Dayton",
    techName: "Andrew Stoner",
    orderId,
    work: "Work",
    decision: "accept",
    newClockIn,
    newClockOut,
    minutes,
    status,
    appliedAt: status === "applied" ? "2026-12-29T12:05:00.000Z" : null,
    applyNote: null,
  };
}

function sampleRow(overrides: Partial<FullbayTimesheetRow> & Pick<FullbayTimesheetRow, "employee">): FullbayTimesheetRow {
  return {
    shop: "The Service Company - Dayton (D)",
    clock_in: "8:00:00AM 10/8/2026",
    clock_in_activity: "Inactive",
    clock_out: "9:00:00AM 10/8/2026",
    hours: 1,
    so_complaint: "",
    comment: "",
    open_punch: false,
    ...overrides,
  };
}

function nonProDay(): { report: DayReport; finding: Finding } {
  const reports = timesheetToDayReports({
    date: "2026-10-08",
    rows: [
      sampleRow({
        employee: "Review Tech",
        clock_in: "7:00:00AM 10/8/2026",
        clock_out: "8:00:00AM 10/8/2026",
        hours: 1,
        so_complaint: "D-10 / Brakes",
      }),
      sampleRow({
        employee: "Review Tech",
        clock_in: "8:00:00AM 10/8/2026",
        clock_out: "9:00:00AM 10/8/2026",
        clock_in_activity: "Shop Meeting",
        hours: 1,
      }),
      sampleRow({
        employee: "Review Tech",
        shop: "The Service Company-Mobile Units (M)",
        clock_in: "9:00:00AM 10/8/2026",
        clock_out: "10:00:00AM 10/8/2026",
        hours: 1,
        so_complaint: "M-20 / Onsite",
      }),
    ],
  });
  const shopDay = reports.find((item) => item.shopId === "dayton");
  const finding = shopDay?.findings.find((item) => item.detail.includes("Shop Meeting"));
  assert.ok(shopDay && finding);
  return { report: shopDay, finding };
}
