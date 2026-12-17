import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { readFileSync } from "node:fs";
import { FRIDAY_DETAILS_CSV } from "@/lib/friday-details-csv";
import { SATURDAY_DETAILS_CSV } from "@/lib/saturday-details-csv";
import { MONDAY_DETAILS_CSV } from "@/lib/monday-details-csv";
import { TUESDAY_DETAILS_CSV } from "@/lib/tuesday-details-csv";
import { WEDNESDAY_DETAILS_CSV } from "@/lib/wednesday-details-csv";
import { THURSDAY_DETAILS_CSV } from "@/lib/thursday-details-csv";
import { FRIDAY_OCTOBER_9_DETAILS_CSV } from "@/lib/friday-october-9-details-csv";
import { SATURDAY_OCTOBER_10_DETAILS_CSV } from "@/lib/saturday-october-10-details-csv";
import { MONDAY_OCTOBER_12_DETAILS_CSV } from "@/lib/monday-october-12-details-csv";
import { TUESDAY_OCTOBER_13_DETAILS_CSV } from "@/lib/tuesday-october-13-details-csv";
import { WEDNESDAY_OCTOBER_14_DETAILS_CSV } from "@/lib/wednesday-october-14-details-csv";
import { THURSDAY_OCTOBER_15_DETAILS_CSV } from "@/lib/thursday-october-15-details-csv";
import { FRIDAY_OCTOBER_16_DETAILS_CSV } from "@/lib/friday-october-16-details-csv";
import { SATURDAY_OCTOBER_17_DETAILS_CSV } from "@/lib/saturday-october-17-details-csv";
import { MONDAY_OCTOBER_19_DETAILS_CSV } from "@/lib/monday-october-19-details-csv";
import { TUESDAY_OCTOBER_20_DETAILS_CSV } from "@/lib/tuesday-october-20-details-csv";
import { WEDNESDAY_OCTOBER_21_DETAILS_CSV } from "@/lib/wednesday-october-21-details-csv";
import { THURSDAY_OCTOBER_22_DETAILS_CSV } from "@/lib/thursday-october-22-details-csv";
import { FRIDAY_OCTOBER_23_DETAILS_CSV } from "@/lib/friday-october-23-details-csv";
import { SATURDAY_OCTOBER_24_DETAILS_CSV } from "@/lib/saturday-october-24-details-csv";
import { MONDAY_OCTOBER_26_DETAILS_CSV } from "@/lib/monday-october-26-details-csv";
import { TUESDAY_OCTOBER_27_DETAILS_CSV } from "@/lib/tuesday-october-27-details-csv";
import { WEDNESDAY_OCTOBER_28_DETAILS_CSV } from "@/lib/wednesday-october-28-details-csv";
import { THURSDAY_OCTOBER_29_DETAILS_CSV } from "@/lib/thursday-october-29-details-csv";
import { FRIDAY_OCTOBER_30_DETAILS_CSV } from "@/lib/friday-october-30-details-csv";
import { SATURDAY_OCTOBER_31_DETAILS_CSV } from "@/lib/saturday-october-31-details-csv";
import { MONDAY_NOVEMBER_2_DETAILS_CSV } from "@/lib/monday-november-2-details-csv";
import { TUESDAY_NOVEMBER_3_DETAILS_CSV } from "@/lib/tuesday-november-3-details-csv";
import { WEDNESDAY_NOVEMBER_4_DETAILS_CSV } from "@/lib/wednesday-november-4-details-csv";
import { THURSDAY_NOVEMBER_5_DETAILS_CSV } from "@/lib/thursday-november-5-details-csv";
import { FRIDAY_NOVEMBER_6_DETAILS_CSV } from "@/lib/friday-november-6-details-csv";
import { SATURDAY_NOVEMBER_7_DETAILS_CSV } from "@/lib/saturday-november-7-details-csv";
import { MONDAY_NOVEMBER_9_DETAILS_CSV } from "@/lib/monday-november-9-details-csv";
import { TUESDAY_NOVEMBER_10_DETAILS_CSV } from "@/lib/tuesday-november-10-details-csv";
import { WEDNESDAY_NOVEMBER_11_DETAILS_CSV } from "@/lib/wednesday-november-11-details-csv";
import { THURSDAY_NOVEMBER_12_DETAILS_CSV } from "@/lib/thursday-november-12-details-csv";
import { FRIDAY_NOVEMBER_13_DETAILS_CSV } from "@/lib/friday-november-13-details-csv";
import { SATURDAY_NOVEMBER_14_DETAILS_CSV } from "@/lib/saturday-november-14-details-csv";
import { MONDAY_NOVEMBER_16_DETAILS_CSV } from "@/lib/monday-november-16-details-csv";
import { TUESDAY_NOVEMBER_17_DETAILS_CSV } from "@/lib/tuesday-november-17-details-csv";
import { WEDNESDAY_NOVEMBER_18_DETAILS_CSV } from "@/lib/wednesday-november-18-details-csv";
import { THURSDAY_NOVEMBER_19_DETAILS_CSV } from "@/lib/thursday-november-19-details-csv";
import { FRIDAY_NOVEMBER_20_DETAILS_CSV } from "@/lib/friday-november-20-details-csv";
import { SATURDAY_NOVEMBER_21_DETAILS_CSV } from "@/lib/saturday-november-21-details-csv";
import { MONDAY_NOVEMBER_23_DETAILS_CSV } from "@/lib/monday-november-23-details-csv";
import { TUESDAY_NOVEMBER_24_DETAILS_CSV } from "@/lib/tuesday-november-24-details-csv";
import { WEDNESDAY_NOVEMBER_25_DETAILS_CSV } from "@/lib/wednesday-november-25-details-csv";
import { MONDAY_NOVEMBER_30_DETAILS_CSV } from "@/lib/monday-november-30-details-csv";
import { TUESDAY_DECEMBER_1_DETAILS_CSV } from "@/lib/tuesday-december-1-details-csv";
import { WEDNESDAY_DECEMBER_2_DETAILS_CSV } from "@/lib/wednesday-december-2-details-csv";
import { THURSDAY_DECEMBER_3_DETAILS_CSV } from "@/lib/thursday-december-3-details-csv";
import { FRIDAY_DECEMBER_4_DETAILS_CSV } from "@/lib/friday-december-4-details-csv";
import { SATURDAY_DECEMBER_5_DETAILS_CSV } from "@/lib/saturday-december-5-details-csv";
import { MONDAY_DECEMBER_7_DETAILS_CSV } from "@/lib/monday-december-7-details-csv";
import { TUESDAY_DECEMBER_8_DETAILS_CSV } from "@/lib/tuesday-december-8-details-csv";
import { WEDNESDAY_DECEMBER_9_DETAILS_CSV } from "@/lib/wednesday-december-9-details-csv";
import { THURSDAY_DECEMBER_10_DETAILS_CSV } from "@/lib/thursday-december-10-details-csv";
import { FRIDAY_DECEMBER_11_DETAILS_CSV } from "@/lib/friday-december-11-details-csv";
import { SATURDAY_DECEMBER_12_DETAILS_CSV } from "@/lib/saturday-december-12-details-csv";
import { MONDAY_DECEMBER_14_DETAILS_CSV } from "@/lib/monday-december-14-details-csv";
import { TUESDAY_DECEMBER_15_DETAILS_CSV } from "@/lib/tuesday-december-15-details-csv";
import { WEDNESDAY_DECEMBER_16_DETAILS_CSV } from "@/lib/wednesday-december-16-details-csv";
import {
  FOREMEN,
  OCTOBER_2_REPORTS,
  OCTOBER_3_REPORTS,
  OCTOBER_5_REPORTS,
  OCTOBER_6_REPORTS,
  OCTOBER_7_REPORTS,
  OCTOBER_8_REPORTS,
  OCTOBER_9_REPORTS,
  OCTOBER_10_REPORTS,
  OCTOBER_12_REPORTS,
  OCTOBER_13_REPORTS,
  OCTOBER_14_REPORTS,
  OCTOBER_15_REPORTS,
  OCTOBER_16_REPORTS,
  OCTOBER_17_REPORTS,
  OCTOBER_19_REPORTS,
  OCTOBER_20_REPORTS,
  OCTOBER_21_REPORTS,
  OCTOBER_22_REPORTS,
  OCTOBER_23_REPORTS,
  OCTOBER_24_REPORTS,
  OCTOBER_26_REPORTS,
  OCTOBER_27_REPORTS,
  OCTOBER_28_REPORTS,
  OCTOBER_29_REPORTS,
  OCTOBER_30_REPORTS,
  OCTOBER_31_REPORTS,
  NOVEMBER_2_REPORTS,
  NOVEMBER_3_REPORTS,
  NOVEMBER_4_REPORTS,
  NOVEMBER_5_REPORTS,
  NOVEMBER_6_REPORTS,
  NOVEMBER_7_REPORTS,
  NOVEMBER_9_REPORTS,
  NOVEMBER_10_REPORTS,
  NOVEMBER_11_REPORTS,
  NOVEMBER_12_REPORTS,
  NOVEMBER_13_REPORTS,
  NOVEMBER_14_REPORTS,
  NOVEMBER_16_REPORTS,
  NOVEMBER_17_REPORTS,
  NOVEMBER_18_REPORTS,
  NOVEMBER_19_REPORTS,
  NOVEMBER_20_REPORTS,
  NOVEMBER_21_REPORTS,
  NOVEMBER_23_REPORTS,
  NOVEMBER_24_REPORTS,
  NOVEMBER_25_REPORTS,
  NOVEMBER_30_REPORTS,
  DECEMBER_1_REPORTS,
  DECEMBER_2_REPORTS,
  DECEMBER_3_REPORTS,
  DECEMBER_4_REPORTS,
  DECEMBER_5_REPORTS,
  DECEMBER_7_REPORTS,
  DECEMBER_8_REPORTS,
  DECEMBER_9_REPORTS,
  DECEMBER_10_REPORTS,
  DECEMBER_11_REPORTS,
  DECEMBER_12_REPORTS,
  DECEMBER_14_REPORTS,
  DECEMBER_15_REPORTS,
  DECEMBER_16_REPORTS,
  OPEN_PUNCH_NOTE,
  isForeman,
  parseDetailsListCsv,
  shopIdForOrderId,
  shopIdForTimesheetShop,
  timesheetToDayReports,
  type FullbayTimesheetRow,
} from "@/lib/fullbay-timesheet";
import { countedHoursForTech, requiredDecisionFindingIds } from "@/lib/review";
import { SEED } from "@/lib/seed";
import { formatPercent } from "@/lib/time";
import type { DayReport } from "@/lib/types";

const monday = "2026-10-05";
const tuesday = "2026-10-06";
const wednesday = "2026-10-07";
const thursday = "2026-10-08";
const fridayOctober9 = "2026-10-09";
const saturdayOctober10 = "2026-10-10";
const mondayOctober12 = "2026-10-12";
const tuesdayOctober13 = "2026-10-13";
const wednesdayOctober14 = "2026-10-14";
const thursdayOctober15 = "2026-10-15";
const fridayOctober16 = "2026-10-16";
const saturdayOctober17 = "2026-10-17";
const mondayOctober19 = "2026-10-19";
const tuesdayOctober20 = "2026-10-20";
const wednesdayOctober21 = "2026-10-21";
const thursdayOctober22 = "2026-10-22";
const fridayOctober23 = "2026-10-23";
const saturdayOctober24 = "2026-10-24";
const mondayOctober26 = "2026-10-26";
const tuesdayOctober27 = "2026-10-27";
const wednesdayOctober28 = "2026-10-28";
const thursdayOctober29 = "2026-10-29";
const fridayOctober30 = "2026-10-30";
const saturdayOctober31 = "2026-10-31";
const mondayNovember2 = "2026-11-02";
const tuesdayNovember3 = "2026-11-03";
const wednesdayNovember4 = "2026-11-04";
const thursdayNovember5 = "2026-11-05";
const fridayNovember6 = "2026-11-06";
const saturdayNovember7 = "2026-11-07";
const mondayNovember9 = "2026-11-09";
const tuesdayNovember10 = "2026-11-10";
const wednesdayNovember11 = "2026-11-11";
const thursdayNovember12 = "2026-11-12";
const fridayNovember13 = "2026-11-13";
const saturdayNovember14 = "2026-11-14";
const mondayNovember16 = "2026-11-16";
const tuesdayNovember17 = "2026-11-17";
const wednesdayNovember18 = "2026-11-18";
const thursdayNovember19 = "2026-11-19";
const fridayNovember20 = "2026-11-20";
const saturdayNovember21 = "2026-11-21";
const mondayNovember23 = "2026-11-23";
const tuesdayNovember24 = "2026-11-24";
const wednesdayNovember25 = "2026-11-25";
const mondayNovember30 = "2026-11-30";
const tuesdayDecember1 = "2026-12-01";
const wednesdayDecember2 = "2026-12-02";
const thursdayDecember3 = "2026-12-03";
const fridayDecember4 = "2026-12-04";
const saturdayDecember5 = "2026-12-05";
const mondayDecember7 = "2026-12-07";
const tuesdayDecember8 = "2026-12-08";
const wednesdayDecember9 = "2026-12-09";
const thursdayDecember10 = "2026-12-10";
const fridayDecember11 = "2026-12-11";
const saturdayDecember12 = "2026-12-12";
const mondayDecember14 = "2026-12-14";
const tuesdayDecember15 = "2026-12-15";
const wednesdayDecember16 = "2026-12-16";

function row(overrides: Partial<FullbayTimesheetRow> & Pick<FullbayTimesheetRow, "employee">): FullbayTimesheetRow {
  return {
    shop: "The Service Company - Dayton (D)",
    clock_in: "8:00:00AM 10/5/2026",
    clock_in_activity: "Inactive",
    clock_out: "9:00:00AM 10/5/2026",
    hours: 1,
    so_complaint: "",
    comment: "",
    open_punch: false,
    ...overrides,
  };
}

function names(shopId: string): string[] {
  return (OCTOBER_5_REPORTS.find((report) => report.shopId === shopId)?.technicians ?? []).map((tech) => tech.name).sort();
}

describe("foreman filter", () => {
  it("matches the named foremen case-insensitively and ignores extra whitespace", () => {
    assert.deepEqual([...FOREMEN], ["Thomas Flora", "James Benedict", "Isaac Stockslager", "Kevin Neal", "Jimmy Shinkle", "Jimmy Shinkle (Full User)"]);
    assert.equal(isForeman("  kevin   neal "), true);
    assert.equal(isForeman("THOMAS FLORA"), true);
    assert.equal(isForeman("Isaac  Stockslager"), true);
    assert.equal(isForeman("james benedict"), true);
    assert.equal(isForeman("Jimmy Shinkle"), true);
    assert.equal(isForeman("  jimmy   shinkle "), true);
    assert.equal(isForeman("Jimmy Shinkle (Full User)"), true);
    assert.equal(isForeman("JIMMY SHINKLE (FULL USER)"), true);
    assert.equal(isForeman("Jimmy  Shinkle ( full   user )"), true);
    assert.equal(isForeman("Cole Lozan"), false);
    assert.equal(isForeman("Cole Lozan (Full User)"), false);
  });

  it("drops every named foreman even when that person has service-order time", () => {
    const reports = timesheetToDayReports({
      date: monday,
      rows: [
        row({ employee: " Thomas Flora ", so_complaint: "D-1 / Replace turbo" }),
        row({ employee: "JAMES BENEDICT", shop: "The Service Company - Columbus (CL)", so_complaint: "CL-2 / Replace hood" }),
        row({ employee: "Isaac  Stockslager", shop: "The Service Company - Greenville (G)", so_complaint: "G-3 / QC" }),
        row({ employee: "Kevin Neal", shop: "The Service Company - Covington (C)", so_complaint: "C-4 / Diagnose" }),
        row({ employee: "Jimmy Shinkle", so_complaint: "D-9 / QC" }),
        row({ employee: "Jimmy Shinkle (Full User)", shop: "The Service Company - Dayton (D)", so_complaint: "D-10 / Foreman check" }),
        row({ employee: "Ada Lovelace", so_complaint: "D-100 / Replace hose" }),
      ],
    });
    const techs = reports.flatMap((report) => report.technicians.map((tech) => tech.name));
    assert.deepEqual(techs, ["Ada Lovelace"]);
    assert.equal(reports.flatMap((report) => report.findings).some((finding) => finding.techId.includes("jimmy")), false);
  });
});

describe("timesheet conversion rules", () => {
  it("drops techs with no service-order time and skips unknown shops", () => {
    const reports = timesheetToDayReports({
      date: monday,
      rows: [
        row({ employee: "Only Clock" }),
        row({ employee: "Lima Person", shop: "The Service Company - Lima (L)", so_complaint: "L-1 / Something" }),
        row({ employee: "Ada Lovelace", clock_in: "8:00:00AM 10/5/2026", clock_out: "9:00:00AM 10/5/2026", hours: 1 }),
        row({
          employee: "Ada Lovelace",
          clock_in: "8:20:00AM 10/5/2026",
          clock_out: "9:00:00AM 10/5/2026",
          hours: 0.67,
          so_complaint: "D-100 / Replace hose",
        }),
      ],
    });
    assert.equal(shopIdForTimesheetShop("The Service Company - Lima (L)"), null);
    assert.equal(shopIdForTimesheetShop("The Service Company-Mobile Units (M)"), "mobile");
    assert.equal(shopIdForOrderId("D-100"), "dayton");
    assert.equal(shopIdForOrderId("M-10"), "mobile");
    assert.equal(shopIdForOrderId("S-1"), "springfield");
    assert.equal(shopIdForOrderId("C-4"), "covington");
    assert.equal(shopIdForOrderId("G-3"), "greenville");
    assert.equal(shopIdForOrderId("CL-2"), "columbus");
    assert.equal(reports.length, 1);
    assert.equal(reports[0]?.technicians.length, 1);
    assert.equal(reports[0]?.technicians[0]?.name, "Ada Lovelace");
    assert.equal(reports[0]?.technicians[0]?.soHours, 0.67);
    const gap = reports[0]?.findings.find((finding) => finding.kind === "gap");
    assert.equal(gap?.recommendation?.orderId, "D-100");
    assert.equal(gap?.recommendation?.work, "Replace hose");
    assert.match(gap?.recommendation?.summary ?? "", /no service order/i);
  });

  it("flags a billable note with no service order and does not attach it to another order", () => {
    const reports = timesheetToDayReports({
      date: monday,
      rows: [
        row({
          employee: "Grace Hopper",
          shop: "The Service Company - Springfield (S)",
          clock_in: "9:00:00AM 10/5/2026",
          clock_out: "9:45:00AM 10/5/2026",
          clock_in_activity: "Normal Non Pro",
          hours: 0.75,
          comment: "plugging tire for mansfield",
        }),
        row({
          employee: "Grace Hopper",
          shop: "The Service Company - Springfield (S)",
          clock_in: "9:45:00AM 10/5/2026",
          clock_out: "11:00:00AM 10/5/2026",
          hours: 1.25,
        }),
        row({
          employee: "Grace Hopper",
          shop: "The Service Company - Springfield (S)",
          clock_in: "9:45:00AM 10/5/2026",
          clock_out: "11:00:00AM 10/5/2026",
          hours: 1.25,
          so_complaint: "S-200 / Replace turbo",
        }),
      ],
    });
    const flag = reports[0]?.findings.find((finding) => finding.kind === "flag");
    assert.equal(flag?.recommendation, null);
    assert.match(flag?.suggested ?? "", /plugging tire/);
    assert.match(flag?.detail ?? "", /Normal Non Pro/);
    const work = reports[0]?.findings.find((finding) => finding.kind === "as_is");
    assert.match(work?.detail ?? "", /S-200 \/ Replace turbo/);
  });

  it("keeps an open service-order segment without calling the elapsed end a clock-out", () => {
    const reports = timesheetToDayReports({
      date: monday,
      rows: [
        row({
          employee: "Open Tech",
          shop: "The Service Company - Covington (C)",
          clock_in: "10:00:00AM 10/5/2026",
          clock_out: "",
          hours: 1,
          open_punch: true,
        }),
        row({
          employee: "Open Tech",
          shop: "The Service Company - Covington (C)",
          clock_in: "10:00:00AM 10/5/2026",
          clock_out: "10:30:00AM 10/5/2026",
          hours: 0.5,
          so_complaint: "C-300 / Check brakes",
        }),
        row({
          employee: "Open Tech",
          shop: "The Service Company - Covington (C)",
          clock_in: "10:30:00AM 10/5/2026",
          clock_out: "",
          hours: 0.5,
          so_complaint: "C-300 / Check brakes",
          open_punch: true,
        }),
      ],
    });
    const open = reports[0]?.findings.find((finding) => finding.detail.includes(OPEN_PUNCH_NOTE));
    assert.equal(open?.kind, "as_is");
    assert.equal(open?.recommendation, null);
    assert.match(open?.suggested ?? "", /Still clocked/);
    assert.doesNotMatch(open?.detail ?? "", /clocked out/i);
    assert.equal(reports[0]?.technicians[0]?.clockedHours, 1);
    assert.equal(reports[0]?.technicians[0]?.soHours, 1);
  });

  it("does not recommend a gap where an earlier service order already covers the next punch", () => {
    const reports = timesheetToDayReports({
      date: monday,
      rows: [
        row({
          employee: "Span Tech",
          shop: "The Service Company - Springfield (S)",
          clock_in: "8:00:00AM 10/5/2026",
          clock_out: "8:30:00AM 10/5/2026",
          hours: 0.5,
        }),
        row({
          employee: "Span Tech",
          shop: "The Service Company - Springfield (S)",
          clock_in: "8:10:00AM 10/5/2026",
          clock_out: "9:30:00AM 10/5/2026",
          hours: 1.33,
          so_complaint: "S-12 / Diagnose",
        }),
        row({
          employee: "Span Tech",
          shop: "The Service Company - Springfield (S)",
          clock_in: "8:30:00AM 10/5/2026",
          clock_out: "10:00:00AM 10/5/2026",
          hours: 1.5,
        }),
        row({
          employee: "Span Tech",
          shop: "The Service Company - Springfield (S)",
          clock_in: "9:30:00AM 10/5/2026",
          clock_out: "10:00:00AM 10/5/2026",
          hours: 0.5,
          so_complaint: "S-13 / Replace hose",
        }),
      ],
    });
    const findings = reports[0]?.findings ?? [];
    assert.equal(
      findings.some((finding) => finding.kind === "gap" && finding.start === "08:30"),
      false,
    );
    assert.ok(findings.some((finding) => finding.kind === "as_is" && finding.detail.includes("S-12 / Diagnose") && finding.end === "09:30"));
    assert.ok(findings.some((finding) => finding.kind === "as_is" && finding.detail.includes("S-13 / Replace hose")));
  });

  it("treats a shop meeting as a gap toward the nearest order, not a billable flag", () => {
    const reports = timesheetToDayReports({
      date: monday,
      rows: [
        row({
          employee: "Meet Tech",
          shop: "The Service Company - Greenville (G)",
          clock_in: "8:00:00AM 10/5/2026",
          clock_out: "8:40:00AM 10/5/2026",
          clock_in_activity: "Shop Meeting",
          hours: 0.67,
        }),
        row({
          employee: "Meet Tech",
          shop: "The Service Company - Greenville (G)",
          clock_in: "8:40:00AM 10/5/2026",
          clock_out: "10:00:00AM 10/5/2026",
          hours: 1.33,
        }),
        row({
          employee: "Meet Tech",
          shop: "The Service Company - Greenville (G)",
          clock_in: "8:40:00AM 10/5/2026",
          clock_out: "10:00:00AM 10/5/2026",
          hours: 1.33,
          so_complaint: "G-400 / QC",
        }),
      ],
    });
    const meeting = reports[0]?.findings.find((finding) => finding.detail.includes("Shop Meeting"));
    assert.equal(meeting?.kind, "gap");
    assert.equal(meeting?.recommendation?.orderId, "G-400");
  });
});

describe("October 5 download", () => {
  it("keeps the Monday Details List download", () => {
    const csv = readFileSync("data/fullbay-timesheets/timesheets-download-2026-10-05.csv", "utf8");
    assert.equal(csv, MONDAY_DETAILS_CSV);
    const file = parseDetailsListCsv(csv, monday);
    assert.equal(file.date, monday);
    assert.equal(file.rows.length, 343);
    const byShop = new Map<string, number>();
    for (const record of file.rows) byShop.set(record.shop, (byShop.get(record.shop) ?? 0) + 1);
    assert.equal(byShop.get("The Service Company - Greenville (G)"), 106);
    assert.equal(byShop.get("The Service Company - Dayton (D)"), 67);
    assert.equal(byShop.get("The Service Company - Covington (C)"), 64);
    assert.equal(byShop.get("The Service Company - Columbus (CL)"), 52);
    assert.equal(byShop.get("The Service Company - Springfield (S)"), 37);
    assert.equal(byShop.get("The Service Company-Mobile Units (M)"), 17);
    const coleOut = file.rows.find(
      (record) => record.employee === "Cole Lozan" && record.clock_in.startsWith("8:41:13AM") && !record.so_complaint,
    );
    assert.equal(coleOut?.clock_out, "5:00:49PM 10/5/2026");
    assert.equal(coleOut?.open_punch, false);
    const jacob = file.rows.find((record) => record.employee === "Jacob Griffith" && record.hours === 24);
    assert.equal(jacob?.clock_in, "12:00:00AM 10/5/2026");
    assert.equal(jacob?.clock_out, "12:00:00AM 10/6/2026");
    assert.equal(jacob?.clock_in_activity, "Inactive");
    assert.equal(jacob?.so_complaint, "");
    assert.equal(jacob?.open_punch, false);
    assert.equal(
      file.rows.some((record) => record.clock_out.length === 0),
      false,
    );
  });

  it("builds one Monday report per shop in the file, without foremen or zero-SO techs", () => {
    assert.deepEqual(
      OCTOBER_5_REPORTS.map((report) => report.shopId),
      ["dayton", "covington", "greenville", "springfield", "mobile", "columbus"],
    );
    assert.ok(OCTOBER_5_REPORTS.every((report) => report.day === monday));
    assert.deepEqual(names("dayton"), ["Brayden Mapp", "Colby Purvis", "Cole Lozan", "Dakota Stone", "Tanveer Dhaliwal", "Zach Spencer"]);
    assert.deepEqual(names("covington"), ["Anthony Montgomery", "Cline Wirick", "Dane Shelton", "Joe Hueber", "Oliver Todd"]);
    assert.deepEqual(names("greenville"), ["Cody Kester", "David Johnson", "Gage Wills", "Jack Eversole", "Kyle Hickman", "Paul Henry"]);
    assert.deepEqual(names("springfield"), ["Gary Evans", "John Spichty", "Mike Wooten"]);
    assert.deepEqual(names("mobile"), ["Chris Clark"]);
    assert.deepEqual(names("columbus"), ["Derek Roby", "Griffin Davis", "Justin Winner", "Stephen Hill"]);

    const techs = OCTOBER_5_REPORTS.flatMap((report) => report.technicians);
    assert.equal(techs.length, 25);
    for (const tech of techs) {
      assert.equal(isForeman(tech.name), false);
      assert.ok(tech.soHours > 0);
      assert.ok(tech.clockedHours + 0.05 >= tech.soHours);
    }
    const dropped = ["Thomas Flora", "James Benedict", "Isaac Stockslager", "Kevin Neal", "Jimmy Shinkle", "Jacob Griffith", "Josh Silva-holley", "Travis Hess"];
    assert.equal(
      techs.some((tech) => dropped.includes(tech.name)),
      false,
    );
    assert.deepEqual(
      Object.fromEntries(
        OCTOBER_5_REPORTS.map((report) => [
          report.shopId,
          {
            techs: report.technicians.length,
            findings: report.findings.length,
            gaps: report.findings.filter((finding) => finding.kind === "gap").length,
          },
        ]),
      ),
      {
        dayton: { techs: 6, findings: 61, gaps: 4 },
        covington: { techs: 5, findings: 62, gaps: 10 },
        greenville: { techs: 6, findings: 89, gaps: 10 },
        springfield: { techs: 3, findings: 33, gaps: 9 },
        mobile: { techs: 1, findings: 14, gaps: 2 },
        columbus: { techs: 4, findings: 41, gaps: 2 },
      },
    );
  });

  it("reviews Cole from the Monday download and drops the 24-hour placeholders", () => {
    const dayton = OCTOBER_5_REPORTS.find((report) => report.shopId === "dayton");
    assert.ok(dayton);
    const cole = dayton.technicians.find((tech) => tech.id === "cole-lozan");
    assert.equal(cole?.clockedHours, 10.19);
    assert.equal(cole?.soHours, 9.98);
    const gap = dayton.findings.find((finding) => finding.techId === "cole-lozan" && finding.kind === "gap");
    assert.equal(gap?.start, "08:14");
    assert.equal(gap?.end, "08:26");
    assert.equal(gap?.minutes, 12);
    assert.equal(gap?.recommendation?.orderId, "D-90228");
    assert.match(gap?.detail ?? "", /Clock In Comment: “Move Garber farm off trailer”/);

    const zach = dayton.findings.filter((finding) => finding.techId === "zach-spencer");
    assert.ok(zach.some((finding) => finding.kind === "as_is" && finding.detail.includes("D-90148")));
    assert.equal(
      zach.some((finding) => finding.kind === "gap" || finding.kind === "flag"),
      false,
    );

    const mike = OCTOBER_5_REPORTS.find((report) => report.shopId === "springfield")?.findings.find(
      (finding) => finding.techId === "mike-wooten" && finding.kind === "gap",
    );
    assert.equal(mike?.start, "12:03");
    assert.equal(mike?.end, "13:32");
    assert.match(mike?.detail ?? "", /Clock In Comment: “pick up unit”/);
    assert.equal(mike?.detail.includes(OPEN_PUNCH_NOTE), false);
    assert.equal(
      OCTOBER_5_REPORTS.some((report) => report.findings.some((finding) => finding.detail.includes(OPEN_PUNCH_NOTE))),
      false,
    );
  });

  it("keeps Monday orders on priorities and points every edit at an order on that shop", () => {
    assertReportShape(OCTOBER_5_REPORTS);
  });
});

describe("October 6 download", () => {
  it("keeps the Tuesday Details List download", () => {
    const csv = readFileSync("data/fullbay-timesheets/timesheets-download-2026-10-06.csv", "utf8");
    assert.equal(csv, TUESDAY_DETAILS_CSV);
    const file = parseDetailsListCsv(csv, tuesday);
    assert.equal(file.date, tuesday);
    assert.equal(file.rows.length, 399);
    const byShop = new Map<string, number>();
    for (const record of file.rows) byShop.set(record.shop, (byShop.get(record.shop) ?? 0) + 1);
    assert.equal(byShop.get("The Service Company - Dayton (D)"), 96);
    assert.equal(byShop.get("The Service Company - Covington (C)"), 89);
    assert.equal(byShop.get("The Service Company - Greenville (G)"), 73);
    assert.equal(byShop.get("The Service Company - Springfield (S)"), 59);
    assert.equal(byShop.get("The Service Company - Columbus (CL)"), 48);
    assert.equal(byShop.get("The Service Company-Mobile Units (M)"), 34);
    const josh = file.rows.find((record) => record.employee === "Josh Silva-holley" && record.hours === 24);
    assert.equal(josh?.clock_in, "12:00:00AM 10/6/2026");
    assert.equal(josh?.clock_out, "12:00:00AM 10/7/2026");
    assert.equal(josh?.clock_in_activity, "Inactive");
    const travis = file.rows.find((record) => record.employee === "Travis Hess" && record.hours === 24);
    assert.equal(travis?.clock_in, "12:00:00AM 10/6/2026");
    assert.equal(travis?.clock_out, "12:00:00AM 10/7/2026");
    assert.equal(
      file.rows.some((record) => record.clock_out.length === 0),
      false,
    );
  });

  it("adds Tuesday without replacing Friday, Saturday, or Monday", () => {
    assert.equal(SEED.filter((report) => report.day === "2026-10-02").length, OCTOBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === "2026-10-03").length, OCTOBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === monday).length, OCTOBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesday).length, OCTOBER_6_REPORTS.length);
    assert.equal(OCTOBER_2_REPORTS.reduce((sum, report) => sum + report.findings.length, 0), 287);
    assert.equal(OCTOBER_5_REPORTS.reduce((sum, report) => sum + report.technicians.length, 0), 25);
    assert.equal(OCTOBER_5_REPORTS.reduce((sum, report) => sum + report.findings.length, 0), 300);
    assert.equal(
      OCTOBER_5_REPORTS.reduce((sum, report) => sum + report.findings.filter((finding) => finding.kind === "gap").length, 0),
      37,
    );
  });

  it("builds one Tuesday report per shop, without foremen, placeholders, or zero-SO techs", () => {
    assert.deepEqual(
      OCTOBER_6_REPORTS.map((report) => report.shopId),
      ["dayton", "covington", "greenville", "springfield", "mobile", "columbus"],
    );
    assert.ok(OCTOBER_6_REPORTS.every((report) => report.day === tuesday));
    assert.deepEqual(namesOn(OCTOBER_6_REPORTS, "dayton"), [
      "Brayden Mapp",
      "Chris Clark",
      "Colby Purvis",
      "Cole Lozan",
      "Dakota Stone",
      "Mike Wooten",
      "Tanveer Dhaliwal",
      "Zach Spencer",
    ]);
    assert.deepEqual(namesOn(OCTOBER_6_REPORTS, "covington"), [
      "Anthony Montgomery",
      "Cline Wirick",
      "Dane Shelton",
      "Joe Hueber",
      "Kody Peters",
      "Oliver Todd",
    ]);
    assert.deepEqual(namesOn(OCTOBER_6_REPORTS, "greenville"), [
      "Cody Kester",
      "David Johnson",
      "Gage Wills",
      "Jack Eversole",
      "Kyle Hickman",
      "Paul Henry",
    ]);
    assert.deepEqual(namesOn(OCTOBER_6_REPORTS, "springfield"), ["Chris Queary", "Gary Evans", "John Spichty", "Mike Wooten"]);
    assert.deepEqual(namesOn(OCTOBER_6_REPORTS, "mobile"), ["Chris Clark", "Jeff Haney"]);
    assert.deepEqual(namesOn(OCTOBER_6_REPORTS, "columbus"), ["Derek Roby", "Griffin Davis", "Justin Winner", "Stephen Hill"]);
    const techs = OCTOBER_6_REPORTS.flatMap((report) => report.technicians);
    assert.equal(techs.length, 30);
    const dropped = ["Thomas Flora", "James Benedict", "Isaac Stockslager", "Kevin Neal", "Jimmy Shinkle", "Josh Silva-holley", "Travis Hess"];
    assert.equal(
      techs.some((tech) => dropped.includes(tech.name)),
      false,
    );
    assert.deepEqual(
      Object.fromEntries(
        OCTOBER_6_REPORTS.map((report) => [
          report.shopId,
          {
            techs: report.technicians.length,
            findings: report.findings.length,
            gaps: report.findings.filter((finding) => finding.kind === "gap").length,
          },
        ]),
      ),
      {
        dayton: { techs: 8, findings: 125, gaps: 10 },
        covington: { techs: 6, findings: 90, gaps: 11 },
        greenville: { techs: 6, findings: 67, gaps: 9 },
        springfield: { techs: 4, findings: 64, gaps: 15 },
        mobile: { techs: 2, findings: 38, gaps: 8 },
        columbus: { techs: 4, findings: 30, gaps: 0 },
      },
    );
    assertReportShape(OCTOBER_6_REPORTS);
  });

  it("does not fill waiting or move a clock-in onto a Non-Pro row", () => {
    const paul = OCTOBER_6_REPORTS.find((report) => report.shopId === "greenville")?.findings.find(
      (finding) => finding.techId === "paul-henry" && finding.detail.includes("Waiting on job"),
    );
    assert.equal(paul?.start, "14:17");
    assert.equal(paul?.end, "14:29");
    assert.equal(paul?.recommendation, null);
    assert.match(paul?.suggested ?? "", /stays off billable/);

    const mike = OCTOBER_6_REPORTS.find((report) => report.shopId === "springfield")?.findings.filter(
      (finding) => finding.techId === "mike-wooten",
    );
    const beforeClean = mike?.find((finding) => finding.start === "07:49" && finding.end === "08:04");
    assert.equal(beforeClean?.recommendation?.orderId, "S-90512");
    assert.match(beforeClean?.recommendation?.summary ?? "", /^Keep /);
    assert.match(beforeClean?.recommendation?.summary ?? "", /8:04 AM/);
    const clean = mike?.find((finding) => finding.detail.includes("clean, pick up shop"));
    assert.equal(clean?.recommendation, null);
    assert.equal(clean?.nonPro != null, true);
    assert.match(clean?.suggested ?? "", /Review/);

    const meeting = OCTOBER_6_REPORTS.find((report) => report.shopId === "mobile")?.findings.find(
      (finding) => finding.techId === "jeff-haney" && finding.detail.includes("Shop Meeting"),
    );
    assert.equal(meeting?.recommendation, null);
    assert.equal(meeting?.nonPro != null, true);
    assert.equal((meeting?.suggested ?? "").includes("Start "), false);

    const help = OCTOBER_6_REPORTS.find((report) => report.shopId === "dayton")?.findings.find(
      (finding) => finding.techId === "tanveer-dhaliwal" && finding.detail.includes("helping cole"),
    );
    assert.equal(help?.id, "2026-10-06-dayton-tanveer-dhaliwal-17");
    assert.equal(help?.recommendation, null);
    assert.equal(help?.nonPro != null, true);
  });

  it("extends the earlier service order up to a following Non-Pro punch", () => {
    const reports = timesheetToDayReports({
      date: tuesday,
      rows: [
        row({
          employee: "Gap Tech",
          shop: "The Service Company - Springfield (S)",
          clock_in: "7:00:00AM 10/6/2026",
          clock_out: "8:00:00AM 10/6/2026",
          hours: 1,
        }),
        row({
          employee: "Gap Tech",
          shop: "The Service Company - Springfield (S)",
          clock_in: "7:00:00AM 10/6/2026",
          clock_out: "7:10:00AM 10/6/2026",
          hours: 0.17,
          so_complaint: "S-1 / Brakes",
        }),
        row({
          employee: "Gap Tech",
          shop: "The Service Company - Springfield (S)",
          clock_in: "8:00:00AM 10/6/2026",
          clock_out: "9:00:00AM 10/6/2026",
          hours: 1,
        }),
        row({
          employee: "Gap Tech",
          shop: "The Service Company - Springfield (S)",
          clock_in: "9:00:00AM 10/6/2026",
          clock_out: "9:15:00AM 10/6/2026",
          clock_in_activity: "Shop Meeting",
          hours: 0.25,
        }),
        row({
          employee: "Gap Tech",
          shop: "The Service Company - Springfield (S)",
          clock_in: "9:15:00AM 10/6/2026",
          clock_out: "10:00:00AM 10/6/2026",
          hours: 0.75,
        }),
        row({
          employee: "Gap Tech",
          shop: "The Service Company - Springfield (S)",
          clock_in: "9:15:00AM 10/6/2026",
          clock_out: "10:00:00AM 10/6/2026",
          hours: 0.75,
          so_complaint: "S-2 / QC",
        }),
      ],
    });
    const gap = reports[0]?.findings.find((finding) => finding.start === "08:00" && finding.end === "09:00");
    assert.equal(gap?.recommendation?.orderId, "S-1");
    assert.match(gap?.recommendation?.summary ?? "", /^Keep /);
    assert.match(gap?.recommendation?.summary ?? "", /9:00 AM/);
    assert.equal((gap?.recommendation?.summary ?? "").startsWith("Start "), false);
    const meeting = reports[0]?.findings.find((finding) => finding.detail.includes("Shop Meeting"));
    assert.equal(meeting?.recommendation, null);
    assert.equal(meeting?.nonPro?.previous?.orderId, "S-1");
    assert.equal(meeting?.nonPro?.previous?.work, "Brakes");
    assert.equal(meeting?.nonPro?.next?.orderId, "S-2");
    assert.equal(meeting?.nonPro?.canSplit, true);
    assert.equal(gap?.nonPro, undefined);
  });
});

describe("October 7 download", () => {
  it("keeps the Wednesday Details List download", () => {
    const csv = readFileSync("data/fullbay-timesheets/timesheets-download-2026-10-07.csv", "utf8");
    assert.equal(csv, WEDNESDAY_DETAILS_CSV);
    const file = parseDetailsListCsv(csv, wednesday);
    assert.equal(file.date, wednesday);
    assert.equal(file.rows.length, 357);
    const byShop = new Map<string, number>();
    for (const record of file.rows) byShop.set(record.shop, (byShop.get(record.shop) ?? 0) + 1);
    assert.equal(byShop.get("The Service Company - Dayton (D)"), 58);
    assert.equal(byShop.get("The Service Company - Covington (C)"), 64);
    assert.equal(byShop.get("The Service Company - Greenville (G)"), 81);
    assert.equal(byShop.get("The Service Company - Springfield (S)"), 57);
    assert.equal(byShop.get("The Service Company - Columbus (CL)"), 60);
    assert.equal(byShop.get("The Service Company-Mobile Units (M)"), 37);
    const josh = file.rows.find((record) => record.employee === "Josh Silva-holley" && record.hours === 24);
    assert.equal(josh?.clock_in, "12:00:00AM 10/7/2026");
    assert.equal(josh?.clock_out, "12:00:00AM 10/8/2026");
    assert.equal(josh?.clock_in_activity, "Inactive");
    const travis = file.rows.find((record) => record.employee === "Travis Hess" && record.hours === 24);
    assert.equal(travis?.clock_in, "12:00:00AM 10/7/2026");
    assert.equal(travis?.clock_out, "12:00:00AM 10/8/2026");
    assert.equal(
      file.rows.some((record) => record.clock_out.length === 0),
      false,
    );
  });

  it("adds Wednesday without replacing Friday, Saturday, Monday, or Tuesday", () => {
    assert.equal(SEED.filter((report) => report.day === "2026-10-02").length, OCTOBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === "2026-10-03").length, OCTOBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === monday).length, OCTOBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesday).length, OCTOBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesday).length, OCTOBER_7_REPORTS.length);
    assert.equal(OCTOBER_2_REPORTS.reduce((sum, report) => sum + report.findings.length, 0), 287);
    assert.equal(OCTOBER_5_REPORTS.reduce((sum, report) => sum + report.technicians.length, 0), 25);
    assert.equal(OCTOBER_5_REPORTS.reduce((sum, report) => sum + report.findings.length, 0), 300);
    assert.equal(
      OCTOBER_5_REPORTS.reduce((sum, report) => sum + report.findings.filter((finding) => finding.kind === "gap").length, 0),
      37,
    );
    assert.equal(OCTOBER_6_REPORTS.reduce((sum, report) => sum + report.technicians.length, 0), 30);
    assert.equal(OCTOBER_6_REPORTS.reduce((sum, report) => sum + report.findings.length, 0), 414);
    assert.equal(
      OCTOBER_6_REPORTS.reduce((sum, report) => sum + report.findings.filter((finding) => finding.kind === "gap").length, 0),
      53,
    );
  });

  it("builds one Wednesday report per shop, without foremen, placeholders, or zero-SO techs", () => {
    assert.deepEqual(
      OCTOBER_7_REPORTS.map((report) => report.shopId),
      ["dayton", "covington", "greenville", "springfield", "mobile", "columbus"],
    );
    assert.ok(OCTOBER_7_REPORTS.every((report) => report.day === wednesday));
    assert.deepEqual(namesOn(OCTOBER_7_REPORTS, "dayton"), [
      "Brayden Mapp",
      "Chris Clark",
      "Colby Purvis",
      "Cole Lozan",
      "Mike Wooten",
      "Tanveer Dhaliwal",
      "Zach Spencer",
    ]);
    assert.deepEqual(namesOn(OCTOBER_7_REPORTS, "covington"), [
      "Anthony Montgomery",
      "Cline Wirick",
      "Dane Shelton",
      "Joe Hueber",
      "Kody Peters",
      "Oliver Todd",
    ]);
    assert.deepEqual(namesOn(OCTOBER_7_REPORTS, "greenville"), [
      "Cody Kester",
      "David Johnson",
      "Gage Wills",
      "Jack Eversole",
      "Kyle Hickman",
      "Paul Henry",
    ]);
    assert.deepEqual(namesOn(OCTOBER_7_REPORTS, "springfield"), ["Chris Queary", "Gary Evans", "John Spichty", "Mike Wooten"]);
    assert.deepEqual(namesOn(OCTOBER_7_REPORTS, "mobile"), ["Chris Clark", "Jeff Haney"]);
    assert.deepEqual(namesOn(OCTOBER_7_REPORTS, "columbus"), ["Derek Roby", "Griffin Davis", "Justin Winner"]);
    const techs = OCTOBER_7_REPORTS.flatMap((report) => report.technicians);
    assert.equal(techs.length, 28);
    const dropped = ["Thomas Flora", "James Benedict", "Isaac Stockslager", "Kevin Neal", "Jimmy Shinkle", "Josh Silva-holley", "Travis Hess"];
    assert.equal(
      techs.some((tech) => dropped.includes(tech.name)),
      false,
    );
    assert.deepEqual(
      Object.fromEntries(
        OCTOBER_7_REPORTS.map((report) => [
          report.shopId,
          {
            techs: report.technicians.length,
            findings: report.findings.length,
            gaps: report.findings.filter((finding) => finding.kind === "gap").length,
            suggestions: report.findings.filter((finding) => finding.recommendation != null).length,
          },
        ]),
      ),
      {
        dayton: { techs: 7, findings: 66, gaps: 2, suggestions: 2 },
        covington: { techs: 6, findings: 56, gaps: 6, suggestions: 6 },
        greenville: { techs: 6, findings: 71, gaps: 5, suggestions: 4 },
        springfield: { techs: 4, findings: 64, gaps: 17, suggestions: 14 },
        mobile: { techs: 2, findings: 37, gaps: 9, suggestions: 4 },
        columbus: { techs: 3, findings: 34, gaps: 0, suggestions: 0 },
      },
    );
    assertReportShape(OCTOBER_7_REPORTS);
  });

  it("extends the earlier service order up to a following Non-Pro punch and leaves that row alone", () => {
    const john = OCTOBER_7_REPORTS.find((report) => report.shopId === "springfield")?.findings.filter(
      (finding) => finding.techId === "john-spichty",
    );
    const beforeTrash = john?.find((finding) => finding.start === "16:28" && finding.end === "16:29");
    assert.equal(beforeTrash?.recommendation?.orderId, "S-90708");
    assert.match(beforeTrash?.recommendation?.summary ?? "", /^Keep /);
    assert.match(beforeTrash?.recommendation?.summary ?? "", /4:29 PM/);
    const trash = john?.find((finding) => finding.detail.includes("taking out trash putting brass away"));
    assert.equal(trash?.recommendation, null);
    assert.equal(trash?.nonPro != null, true);
    assert.match(trash?.suggested ?? "", /Review/);

    const jeff = OCTOBER_7_REPORTS.find((report) => report.shopId === "mobile")?.findings.filter(
      (finding) => finding.techId === "jeff-haney",
    );
    const beforeMeeting = jeff?.find((finding) => finding.start === "07:13" && finding.end === "07:22");
    assert.equal(beforeMeeting?.recommendation?.orderId, "M-90630");
    assert.match(beforeMeeting?.recommendation?.summary ?? "", /7:22 AM/);
    const meeting = jeff?.find((finding) => finding.detail.includes("Shop Meeting") && finding.start === "07:22");
    assert.equal(meeting?.recommendation, null);
    assert.equal(meeting?.nonPro != null, true);
    assert.match(meeting?.suggested ?? "", /Review/);
  });
});

describe("October 8 download", () => {
  it("keeps the Thursday Details List download, including the two overnight clock-outs", () => {
    const csv = readFileSync("data/fullbay-timesheets/timesheets-download-2026-10-08.csv", "utf8");
    assert.equal(csv, THURSDAY_DETAILS_CSV);
    const file = parseDetailsListCsv(csv, thursday);
    assert.equal(file.date, thursday);
    assert.equal(file.rows.length, 287);
    const byShop = new Map<string, number>();
    for (const record of file.rows) byShop.set(record.shop, (byShop.get(record.shop) ?? 0) + 1);
    assert.equal(byShop.get("The Service Company - Dayton (D)"), 52);
    assert.equal(byShop.get("The Service Company - Covington (C)"), 64);
    assert.equal(byShop.get("The Service Company - Greenville (G)"), 74);
    assert.equal(byShop.get("The Service Company - Springfield (S)"), 56);
    assert.equal(byShop.get("The Service Company - Columbus (CL)"), 35);
    assert.equal(byShop.get("The Service Company-Mobile Units (M)"), 6);
    const josh = file.rows.find((record) => record.employee === "Josh Silva-holley" && record.hours === 24);
    assert.equal(josh?.clock_in, "12:00:00AM 10/8/2026");
    assert.equal(josh?.clock_out, "12:00:00AM 10/9/2026");
    assert.equal(josh?.clock_in_activity, "Inactive");
    const travis = file.rows.find((record) => record.employee === "Travis Hess" && record.hours === 24);
    assert.equal(travis?.clock_in, "12:00:00AM 10/8/2026");
    assert.equal(travis?.clock_out, "12:00:00AM 10/9/2026");
    const overnight = file.rows.filter((record) => record.clock_out.includes("10/9/2026"));
    assert.deepEqual(
      overnight.map((record) => record.employee),
      ["Josh Silva-holley", "Travis Hess"],
    );
    assert.equal(
      file.rows.some((record) => record.clock_out.length === 0),
      false,
    );
  });

  it("adds Thursday without replacing Friday, Saturday, Monday, Tuesday, or Wednesday", () => {
    assert.equal(SEED.filter((report) => report.day === "2026-10-02").length, OCTOBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === "2026-10-03").length, OCTOBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === monday).length, OCTOBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesday).length, OCTOBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesday).length, OCTOBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursday).length, OCTOBER_8_REPORTS.length);
    assert.equal(OCTOBER_2_REPORTS.reduce((sum, report) => sum + report.findings.length, 0), 287);
    assert.equal(OCTOBER_7_REPORTS.reduce((sum, report) => sum + report.technicians.length, 0), 28);
    assert.equal(OCTOBER_7_REPORTS.reduce((sum, report) => sum + report.findings.length, 0), 328);
    assert.equal(
      OCTOBER_7_REPORTS.reduce((sum, report) => sum + report.findings.filter((finding) => finding.kind === "gap").length, 0),
      39,
    );
    assert.equal(OCTOBER_6_REPORTS.reduce((sum, report) => sum + report.technicians.length, 0), 30);
    assert.equal(OCTOBER_6_REPORTS.reduce((sum, report) => sum + report.findings.length, 0), 414);
    assert.equal(OCTOBER_5_REPORTS.reduce((sum, report) => sum + report.technicians.length, 0), 25);
    assert.equal(OCTOBER_5_REPORTS.reduce((sum, report) => sum + report.findings.length, 0), 300);
  });

  it("builds one Thursday report per shop, without foremen, placeholders, or zero-SO techs", () => {
    assert.deepEqual(
      OCTOBER_8_REPORTS.map((report) => report.shopId),
      ["dayton", "covington", "greenville", "springfield", "mobile", "columbus"],
    );
    assert.ok(OCTOBER_8_REPORTS.every((report) => report.day === thursday));
    assert.deepEqual(namesOn(OCTOBER_8_REPORTS, "dayton"), [
      "Brayden Mapp",
      "Chris Clark",
      "Colby Purvis",
      "Cole Lozan",
      "Mike Wooten",
      "Tanveer Dhaliwal",
      "Zach Spencer",
    ]);
    assert.deepEqual(namesOn(OCTOBER_8_REPORTS, "covington"), [
      "Anthony Montgomery",
      "Cline Wirick",
      "Dane Shelton",
      "Joe Hueber",
      "Kody Peters",
      "Oliver Todd",
    ]);
    assert.deepEqual(namesOn(OCTOBER_8_REPORTS, "greenville"), [
      "Cody Kester",
      "David Johnson",
      "Gage Wills",
      "Jack Eversole",
      "Kyle Hickman",
      "Paul Henry",
    ]);
    assert.deepEqual(namesOn(OCTOBER_8_REPORTS, "springfield"), ["Chris Queary", "Gary Evans", "John Spichty", "Mike Wooten"]);
    assert.deepEqual(namesOn(OCTOBER_8_REPORTS, "mobile"), ["Chris Clark"]);
    assert.deepEqual(namesOn(OCTOBER_8_REPORTS, "columbus"), ["Derek Roby", "Griffin Davis", "Justin Winner"]);
    const techs = OCTOBER_8_REPORTS.flatMap((report) => report.technicians);
    assert.equal(techs.length, 27);
    const dropped = ["Thomas Flora", "James Benedict", "Isaac Stockslager", "Kevin Neal", "Jimmy Shinkle", "Josh Silva-holley", "Travis Hess"];
    assert.equal(
      techs.some((tech) => dropped.includes(tech.name)),
      false,
    );
    assert.deepEqual(
      Object.fromEntries(
        OCTOBER_8_REPORTS.map((report) => [
          report.shopId,
          {
            techs: report.technicians.length,
            findings: report.findings.length,
            gaps: report.findings.filter((finding) => finding.kind === "gap").length,
            suggestions: report.findings.filter((finding) => finding.recommendation != null).length,
          },
        ]),
      ),
      {
        dayton: { techs: 7, findings: 64, gaps: 11, suggestions: 10 },
        covington: { techs: 6, findings: 58, gaps: 5, suggestions: 5 },
        greenville: { techs: 6, findings: 68, gaps: 8, suggestions: 5 },
        springfield: { techs: 4, findings: 64, gaps: 26, suggestions: 17 },
        mobile: { techs: 1, findings: 8, gaps: 1, suggestions: 0 },
        columbus: { techs: 3, findings: 25, gaps: 1, suggestions: 1 },
      },
    );
    assertReportShape(OCTOBER_8_REPORTS);
  });

  it("keeps a foreign-shop punch covered and extends the earlier order up to a following Non-Pro row", () => {
    const john = OCTOBER_8_REPORTS.find((report) => report.shopId === "springfield")?.findings.filter(
      (finding) => finding.techId === "john-spichty",
    );
    const beforeCleanup = john?.find((finding) => finding.start === "10:20" && finding.end === "10:21");
    assert.equal(beforeCleanup?.recommendation?.orderId, "S-90695");
    assert.match(beforeCleanup?.recommendation?.summary ?? "", /^Keep /);
    assert.match(beforeCleanup?.recommendation?.summary ?? "", /10:21 AM/);
    const cleanup = john?.find((finding) => finding.detail.includes("cleaning up moving parts"));
    assert.equal(cleanup?.recommendation, null);
    assert.equal(cleanup?.nonPro != null, true);
    assert.match(cleanup?.suggested ?? "", /Review/);
    const beforeFirstNonPro = john?.find((finding) => finding.start === "07:01" && finding.end === "07:23");
    assert.equal(beforeFirstNonPro?.recommendation, null);
    assert.match(beforeFirstNonPro?.suggested ?? "", /no earlier service order/);

    const clark = OCTOBER_8_REPORTS.find((report) => report.shopId === "dayton")?.findings.find(
      (finding) => finding.techId === "chris-clark" && finding.start === "07:18",
    );
    assert.equal(clark?.notAGap, true);
    assert.match(clark?.detail ?? "", /^Mobile /);
    assert.equal(clark?.recommendation, null);
  });
});

describe("October 9 download", () => {
  it("keeps the Friday October 9 Details List download, including the two overnight clock-outs", () => {
    const csv = readFileSync("data/fullbay-timesheets/timesheets-download-2026-10-09.csv", "utf8");
    assert.equal(csv, FRIDAY_OCTOBER_9_DETAILS_CSV);
    const file = parseDetailsListCsv(csv, fridayOctober9);
    assert.equal(file.date, fridayOctober9);
    assert.equal(file.rows.length, 383);
    const byShop = new Map<string, number>();
    for (const record of file.rows) byShop.set(record.shop, (byShop.get(record.shop) ?? 0) + 1);
    assert.equal(byShop.get("The Service Company - Dayton (D)"), 86);
    assert.equal(byShop.get("The Service Company - Covington (C)"), 103);
    assert.equal(byShop.get("The Service Company - Greenville (G)"), 52);
    assert.equal(byShop.get("The Service Company - Springfield (S)"), 62);
    assert.equal(byShop.get("The Service Company - Columbus (CL)"), 53);
    assert.equal(byShop.get("The Service Company-Mobile Units (M)"), 27);
    const josh = file.rows.find((record) => record.employee === "Josh Silva-holley" && record.hours === 24);
    assert.equal(josh?.clock_in, "12:00:00AM 10/9/2026");
    assert.equal(josh?.clock_out, "12:00:00AM 10/10/2026");
    assert.equal(josh?.clock_in_activity, "Inactive");
    const travis = file.rows.find((record) => record.employee === "Travis Hess" && record.hours === 24);
    assert.equal(travis?.clock_in, "12:00:00AM 10/9/2026");
    assert.equal(travis?.clock_out, "12:00:00AM 10/10/2026");
    const overnight = file.rows.filter((record) => record.clock_out.includes("10/10/2026"));
    assert.deepEqual(
      overnight.map((record) => record.employee),
      ["Josh Silva-holley", "Travis Hess"],
    );
    assert.equal(
      file.rows.some((record) => record.clock_out.length === 0),
      false,
    );
  });

  it("adds Friday October 9 without replacing the earlier loaded days", () => {
    assert.equal(SEED.filter((report) => report.day === "2026-10-02").length, OCTOBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === "2026-10-03").length, OCTOBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === monday).length, OCTOBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesday).length, OCTOBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesday).length, OCTOBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursday).length, OCTOBER_8_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober9).length, OCTOBER_9_REPORTS.length);
    assert.equal(OCTOBER_8_REPORTS.reduce((sum, report) => sum + report.technicians.length, 0), 27);
    assert.equal(OCTOBER_8_REPORTS.reduce((sum, report) => sum + report.findings.length, 0), 287);
    assert.equal(OCTOBER_2_REPORTS.reduce((sum, report) => sum + report.findings.length, 0), 287);
    assert.equal(OCTOBER_5_REPORTS.reduce((sum, report) => sum + report.technicians.length, 0), 25);
    assert.equal(OCTOBER_5_REPORTS.reduce((sum, report) => sum + report.findings.length, 0), 300);
  });

  it("builds one Friday October 9 report per shop, without foremen, placeholders, or zero-SO techs", () => {
    assert.deepEqual(
      OCTOBER_9_REPORTS.map((report) => report.shopId),
      ["dayton", "covington", "greenville", "springfield", "mobile", "columbus"],
    );
    assert.ok(OCTOBER_9_REPORTS.every((report) => report.day === fridayOctober9));
    assert.deepEqual(namesOn(OCTOBER_9_REPORTS, "dayton"), [
      "Brayden Mapp",
      "Chris Clark",
      "Colby Purvis",
      "Cole Lozan",
      "Gage Wills",
      "Kyle Hickman",
      "Tanveer Dhaliwal",
      "Zach Spencer",
    ]);
    assert.deepEqual(namesOn(OCTOBER_9_REPORTS, "covington"), [
      "Anthony Montgomery",
      "Cline Wirick",
      "Dane Shelton",
      "Joe Hueber",
      "Kody Peters",
      "Oliver Todd",
      "Paul Henry",
    ]);
    assert.deepEqual(namesOn(OCTOBER_9_REPORTS, "greenville"), ["Cody Kester", "David Johnson", "Jack Eversole", "Kyle Hickman"]);
    assert.deepEqual(namesOn(OCTOBER_9_REPORTS, "springfield"), ["Chris Queary", "Gary Evans", "John Spichty", "Mike Wooten"]);
    assert.deepEqual(namesOn(OCTOBER_9_REPORTS, "mobile"), ["Chris Clark", "Jeff Haney"]);
    assert.deepEqual(namesOn(OCTOBER_9_REPORTS, "columbus"), ["Derek Roby", "Griffin Davis", "Justin Winner", "Stephen Hill"]);
    const techs = OCTOBER_9_REPORTS.flatMap((report) => report.technicians);
    assert.equal(techs.length, 29);
    const dropped = ["Thomas Flora", "James Benedict", "Isaac Stockslager", "Kevin Neal", "Jimmy Shinkle", "Josh Silva-holley", "Travis Hess"];
    assert.equal(
      techs.some((tech) => dropped.includes(tech.name)),
      false,
    );
    assert.deepEqual(
      Object.fromEntries(
        OCTOBER_9_REPORTS.map((report) => [
          report.shopId,
          {
            techs: report.technicians.length,
            findings: report.findings.length,
            gaps: report.findings.filter((finding) => finding.kind === "gap").length,
            suggestions: report.findings.filter((finding) => finding.recommendation != null).length,
          },
        ]),
      ),
      {
        dayton: { techs: 8, findings: 96, gaps: 13, suggestions: 7 },
        covington: { techs: 7, findings: 97, gaps: 15, suggestions: 8 },
        greenville: { techs: 4, findings: 47, gaps: 5, suggestions: 4 },
        springfield: { techs: 4, findings: 65, gaps: 19, suggestions: 12 },
        mobile: { techs: 2, findings: 37, gaps: 5, suggestions: 3 },
        columbus: { techs: 4, findings: 41, gaps: 0, suggestions: 0 },
      },
    );
    assertReportShape(OCTOBER_9_REPORTS);
  });

  it("leaves Waiting on job off billable time and does not invent a clock-in before the first Non-Pro", () => {
    const paul = OCTOBER_9_REPORTS.find((report) => report.shopId === "covington")?.findings.find(
      (finding) => finding.techId === "paul-henry" && finding.detail.includes("Waiting on job"),
    );
    assert.equal(paul?.start, "14:02");
    assert.equal(paul?.end, "14:07");
    assert.equal(paul?.recommendation, null);
    assert.match(paul?.suggested ?? "", /stays off billable/);

    const queary = OCTOBER_9_REPORTS.find((report) => report.shopId === "springfield")?.findings.find(
      (finding) => finding.techId === "chris-queary" && finding.start === "07:02" && finding.end === "07:04",
    );
    assert.equal(queary?.recommendation, null);
    assert.match(queary?.suggested ?? "", /no earlier service order/);
    const gettingWork = OCTOBER_9_REPORTS.find((report) => report.shopId === "springfield")?.findings.find(
      (finding) => finding.techId === "chris-queary" && finding.detail.includes("getting work"),
    );
    assert.equal(gettingWork?.recommendation, null);
    assert.equal(gettingWork?.nonPro != null, true);
    assert.match(gettingWork?.suggested ?? "", /Review/);
  });
});

describe("October 10 download", () => {
  it("keeps the Saturday October 10 Details List download, including the two overnight clock-outs", () => {
    const csv = readFileSync("data/fullbay-timesheets/timesheets-download-2026-10-10.csv", "utf8");
    assert.equal(csv, SATURDAY_OCTOBER_10_DETAILS_CSV);
    const file = parseDetailsListCsv(csv, saturdayOctober10);
    assert.equal(file.date, saturdayOctober10);
    assert.equal(file.rows.length, 30);
    const byShop = new Map<string, number>();
    for (const record of file.rows) byShop.set(record.shop, (byShop.get(record.shop) ?? 0) + 1);
    assert.equal(byShop.get("The Service Company - Covington (C)"), 17);
    assert.equal(byShop.get("The Service Company - Greenville (G)"), 12);
    assert.equal(byShop.get("The Service Company - Springfield (S)"), 1);
    const josh = file.rows.find((record) => record.employee === "Josh Silva-holley" && record.hours === 24);
    assert.equal(josh?.clock_in, "12:00:00AM 10/10/2026");
    assert.equal(josh?.clock_out, "12:00:00AM 10/11/2026");
    assert.equal(josh?.clock_in_activity, "Inactive");
    assert.equal(josh?.so_complaint, "");
    const travis = file.rows.find((record) => record.employee === "Travis Hess" && record.hours === 24);
    assert.equal(travis?.clock_in, "12:00:00AM 10/10/2026");
    assert.equal(travis?.clock_out, "12:00:00AM 10/11/2026");
    assert.equal(travis?.so_complaint, "");
    const overnight = file.rows.filter((record) => record.clock_out.includes("10/11/2026"));
    assert.deepEqual(
      overnight.map((record) => record.employee),
      ["Josh Silva-holley", "Travis Hess"],
    );
  });

  it("adds Saturday October 10 without replacing the earlier loaded days", () => {
    assert.equal(SEED.filter((report) => report.day === "2026-10-02").length, OCTOBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === "2026-10-03").length, OCTOBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === monday).length, OCTOBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesday).length, OCTOBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesday).length, OCTOBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursday).length, OCTOBER_8_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober9).length, OCTOBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober10).length, OCTOBER_10_REPORTS.length);
    assert.equal(OCTOBER_9_REPORTS.reduce((sum, report) => sum + report.technicians.length, 0), 29);
    assert.equal(OCTOBER_9_REPORTS.reduce((sum, report) => sum + report.findings.length, 0), 383);
    assert.equal(OCTOBER_2_REPORTS.reduce((sum, report) => sum + report.findings.length, 0), 287);
  });

  it("builds Saturday October 10 for the shops with service-order time, without foremen or 24-hour placeholders", () => {
    assert.deepEqual(
      OCTOBER_10_REPORTS.map((report) => report.shopId),
      ["covington", "greenville"],
    );
    assert.ok(OCTOBER_10_REPORTS.every((report) => report.day === saturdayOctober10));
    assert.deepEqual(namesOn(OCTOBER_10_REPORTS, "covington"), ["Kody Peters", "Oliver Todd"]);
    assert.deepEqual(namesOn(OCTOBER_10_REPORTS, "greenville"), ["Gage Wills"]);
    const techs = OCTOBER_10_REPORTS.flatMap((report) => report.technicians);
    assert.equal(techs.length, 3);
    const dropped = ["Thomas Flora", "James Benedict", "Isaac Stockslager", "Kevin Neal", "Jimmy Shinkle", "Josh Silva-holley", "Travis Hess"];
    assert.equal(
      techs.some((tech) => dropped.includes(tech.name)),
      false,
    );
    assert.equal(
      techs.some((tech) => tech.clockedHours >= 24),
      false,
    );
    assert.deepEqual(
      Object.fromEntries(
        OCTOBER_10_REPORTS.map((report) => [
          report.shopId,
          {
            techs: report.technicians.length,
            suggestions: requiredDecisionFindingIds(OCTOBER_10_REPORTS, { day: report.day, shopId: report.shopId }).length,
          },
        ]),
      ),
      {
        covington: { techs: 2, suggestions: 0 },
        greenville: { techs: 1, suggestions: 0 },
      },
    );
    assert.equal(
      OCTOBER_10_REPORTS.some((report) => report.findings.some((finding) => finding.minutes >= 24 * 60)),
      false,
    );
    assertReportShape(OCTOBER_10_REPORTS);
  });

  it("excludes a 24-hour clock-in even when that person also has service-order time", () => {
    const reports = timesheetToDayReports({
      date: saturdayOctober10,
      rows: [
        row({
          employee: "Travis Hess",
          shop: "The Service Company - Covington (C)",
          clock_in: "12:00:00AM 10/10/2026",
          clock_out: "12:00:00AM 10/11/2026",
          hours: 24,
          clock_in_activity: "Inactive",
        }),
        row({
          employee: "Travis Hess",
          shop: "The Service Company - Covington (C)",
          clock_in: "8:00:00AM 10/10/2026",
          clock_out: "9:00:00AM 10/10/2026",
          hours: 1,
          so_complaint: "C-1 / Brake job",
        }),
        row({
          employee: "Travis Hess",
          shop: "The Service Company - Covington (C)",
          clock_in: "9:30:00AM 10/10/2026",
          clock_out: "10:00:00AM 10/10/2026",
          hours: 0.5,
          so_complaint: "C-2 / Inspect",
        }),
      ],
    });
    const tech = reports.flatMap((report) => report.technicians).find((item) => item.name === "Travis Hess");
    assert.equal(tech?.clockedHours, 1.5);
    assert.equal(tech?.soHours, 1.5);
    const findings = reports.flatMap((report) => report.findings);
    assert.equal(findings.some((finding) => finding.kind === "gap"), false);
    assert.equal(requiredDecisionFindingIds(reports, { day: saturdayOctober10, shopId: "covington" }).length, 0);
    assert.equal(findings.some((finding) => finding.minutes >= 24 * 60), false);
  });
});

describe("October 12 download", () => {
  it("keeps the Monday October 12 Details List download, including Travis Hess’s overnight clock-out", () => {
    const csv = readFileSync("data/fullbay-timesheets/timesheets-download-2026-10-12.csv", "utf8");
    assert.equal(csv, MONDAY_OCTOBER_12_DETAILS_CSV);
    const file = parseDetailsListCsv(csv, mondayOctober12);
    assert.equal(file.date, mondayOctober12);
    assert.equal(file.rows.length, 365);
    const byShop = new Map<string, number>();
    for (const record of file.rows) byShop.set(record.shop, (byShop.get(record.shop) ?? 0) + 1);
    assert.equal(byShop.get("The Service Company - Dayton (D)"), 105);
    assert.equal(byShop.get("The Service Company - Greenville (G)"), 89);
    assert.equal(byShop.get("The Service Company - Covington (C)"), 62);
    assert.equal(byShop.get("The Service Company - Springfield (S)"), 49);
    assert.equal(byShop.get("The Service Company - Columbus (CL)"), 47);
    assert.equal(byShop.get("The Service Company-Mobile Units (M)"), 13);
    const travis = file.rows.find((record) => record.employee === "Travis Hess");
    assert.equal(travis?.clock_in, "12:00:00AM 10/12/2026");
    assert.equal(travis?.clock_out, "12:00:00AM 10/13/2026");
    assert.equal(travis?.hours, 24);
    assert.equal(travis?.clock_in_activity, "Inactive");
    assert.equal(travis?.so_complaint, "");
    assert.equal(
      file.rows.filter((record) => record.employee === "Travis Hess").length,
      1,
    );
  });

  it("adds Monday October 12 without replacing the earlier loaded days", () => {
    assert.equal(SEED.filter((report) => report.day === "2026-10-02").length, OCTOBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === "2026-10-03").length, OCTOBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === monday).length, OCTOBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesday).length, OCTOBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesday).length, OCTOBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursday).length, OCTOBER_8_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober9).length, OCTOBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober10).length, OCTOBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober12).length, OCTOBER_12_REPORTS.length);
    assert.equal(SEED.some((report) => report.day === "2026-10-11"), false);
    assert.equal(OCTOBER_10_REPORTS.reduce((sum, report) => sum + report.technicians.length, 0), 3);
    assert.equal(OCTOBER_9_REPORTS.reduce((sum, report) => sum + report.technicians.length, 0), 29);
    assert.equal(OCTOBER_9_REPORTS.reduce((sum, report) => sum + report.findings.length, 0), 383);
  });

  it("builds one Monday October 12 report per shop, without foremen, the 24-hour placeholder, or zero-SO techs", () => {
    assert.deepEqual(
      OCTOBER_12_REPORTS.map((report) => report.shopId),
      ["dayton", "covington", "greenville", "springfield", "mobile", "columbus"],
    );
    assert.ok(OCTOBER_12_REPORTS.every((report) => report.day === mondayOctober12));
    assert.deepEqual(namesOn(OCTOBER_12_REPORTS, "dayton"), [
      "Brayden Mapp",
      "Chris Clark",
      "Colby Purvis",
      "Cole Lozan",
      "Jeff Haney",
      "Kyle Hickman",
      "Nick Sontag",
      "Tanveer Dhaliwal",
      "Zach Spencer",
    ]);
    assert.deepEqual(namesOn(OCTOBER_12_REPORTS, "covington"), [
      "Anthony Montgomery",
      "Cline Wirick",
      "Dane Shelton",
      "Joe Hueber",
      "Oliver Todd",
    ]);
    assert.deepEqual(namesOn(OCTOBER_12_REPORTS, "greenville"), [
      "Cody Kester",
      "David Johnson",
      "Gage Wills",
      "Jack Eversole",
      "Kyle Hickman",
      "Paul Henry",
    ]);
    assert.deepEqual(namesOn(OCTOBER_12_REPORTS, "springfield"), ["Chris Queary", "Gary Evans", "John Spichty", "Mike Wooten"]);
    assert.deepEqual(namesOn(OCTOBER_12_REPORTS, "mobile"), ["Chris Clark", "Jeff Haney"]);
    assert.deepEqual(namesOn(OCTOBER_12_REPORTS, "columbus"), ["Derek Roby", "Griffin Davis", "Justin Winner", "Stephen Hill"]);
    const techs = OCTOBER_12_REPORTS.flatMap((report) => report.technicians);
    assert.equal(techs.length, 30);
    const dropped = ["Thomas Flora", "James Benedict", "Isaac Stockslager", "Kevin Neal", "Jimmy Shinkle", "Travis Hess"];
    assert.equal(
      techs.some((tech) => dropped.includes(tech.name)),
      false,
    );
    assert.equal(
      techs.some((tech) => tech.clockedHours >= 24),
      false,
    );
    assert.deepEqual(
      Object.fromEntries(
        OCTOBER_12_REPORTS.map((report) => [
          report.shopId,
          {
            techs: report.technicians.length,
            suggestions: requiredDecisionFindingIds(OCTOBER_12_REPORTS, { day: report.day, shopId: report.shopId }).length,
          },
        ]),
      ),
      {
        dayton: { techs: 9, suggestions: 11 },
        covington: { techs: 5, suggestions: 5 },
        greenville: { techs: 6, suggestions: 2 },
        springfield: { techs: 4, suggestions: 14 },
        mobile: { techs: 2, suggestions: 2 },
        columbus: { techs: 4, suggestions: 0 },
      },
    );
    assertReportShape(OCTOBER_12_REPORTS);
  });

  it("counts another shop’s service-order punches as covered and leaves them out of this shop’s clocked hours", () => {
    const dayton = OCTOBER_12_REPORTS.find((report) => report.shopId === "dayton");
    const mobile = OCTOBER_12_REPORTS.find((report) => report.shopId === "mobile");
    const greenville = OCTOBER_12_REPORTS.find((report) => report.shopId === "greenville");
    const clarkDayton = dayton?.technicians.find((tech) => tech.id === "chris-clark");
    const clarkMobile = mobile?.technicians.find((tech) => tech.id === "chris-clark");
    assert.equal(clarkDayton?.soHours, 7.17);
    assert.equal(clarkDayton?.clockedHours, 8.16);
    assert.equal(clarkDayton?.foreignCoveredHours, 1.99);
    assert.equal(clarkMobile?.soHours, 1.99);
    assert.equal(clarkMobile?.clockedHours, 1.99);
    const hickmanDayton = dayton?.technicians.find((tech) => tech.id === "kyle-hickman");
    const hickmanGreenville = greenville?.technicians.find((tech) => tech.id === "kyle-hickman");
    assert.equal(hickmanDayton?.foreignCoveredHours, 2);
    assert.equal(hickmanGreenville?.soHours, 2);
    assert.equal(hickmanGreenville?.clockedHours, 2);
  });
});

describe("October 13 download", () => {
  it("keeps the Tuesday October 13 Details List download, including Travis Hess’s overnight clock-out", () => {
    const csv = readFileSync("data/fullbay-timesheets/timesheets-download-2026-10-13.csv", "utf8");
    assert.equal(csv, TUESDAY_OCTOBER_13_DETAILS_CSV);
    const file = parseDetailsListCsv(csv, tuesdayOctober13);
    assert.equal(file.date, tuesdayOctober13);
    assert.equal(file.rows.length, 352);
    const byShop = new Map<string, number>();
    for (const record of file.rows) byShop.set(record.shop, (byShop.get(record.shop) ?? 0) + 1);
    assert.equal(byShop.get("The Service Company - Greenville (G)"), 89);
    assert.equal(byShop.get("The Service Company - Dayton (D)"), 82);
    assert.equal(byShop.get("The Service Company - Covington (C)"), 56);
    assert.equal(byShop.get("The Service Company - Springfield (S)"), 55);
    assert.equal(byShop.get("The Service Company - Columbus (CL)"), 45);
    assert.equal(byShop.get("The Service Company-Mobile Units (M)"), 25);
    const travis = file.rows.filter((record) => record.employee === "Travis Hess");
    assert.equal(travis.length, 1);
    assert.equal(travis[0]?.clock_in, "12:00:00AM 10/13/2026");
    assert.equal(travis[0]?.clock_out, "12:00:00AM 10/14/2026");
    assert.equal(travis[0]?.hours, 24);
    assert.equal(travis[0]?.clock_in_activity, "Inactive");
    assert.equal(travis[0]?.so_complaint, "");
  });

  it("adds Tuesday October 13 without replacing the earlier loaded days", () => {
    assert.equal(SEED.filter((report) => report.day === "2026-10-02").length, OCTOBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === "2026-10-03").length, OCTOBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === monday).length, OCTOBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesday).length, OCTOBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesday).length, OCTOBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursday).length, OCTOBER_8_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober9).length, OCTOBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober10).length, OCTOBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober12).length, OCTOBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober13).length, OCTOBER_13_REPORTS.length);
    assert.equal(SEED.some((report) => report.day === "2026-10-11"), false);
    assert.equal(OCTOBER_12_REPORTS.reduce((sum, report) => sum + report.technicians.length, 0), 30);
    assert.equal(
      OCTOBER_12_REPORTS.reduce(
        (sum, report) => sum + requiredDecisionFindingIds(OCTOBER_12_REPORTS, { day: report.day, shopId: report.shopId }).length,
        0,
      ),
      34,
    );
  });

  it("builds one Tuesday October 13 report per shop, without foremen, the 24-hour placeholder, or zero-SO techs", () => {
    assert.deepEqual(
      OCTOBER_13_REPORTS.map((report) => report.shopId),
      ["dayton", "covington", "greenville", "springfield", "mobile", "columbus"],
    );
    assert.ok(OCTOBER_13_REPORTS.every((report) => report.day === tuesdayOctober13));
    assert.deepEqual(namesOn(OCTOBER_13_REPORTS, "dayton"), [
      "Brayden Mapp",
      "Colby Purvis",
      "Cole Lozan",
      "Kyle Hickman",
      "Nick Sontag",
      "Tanveer Dhaliwal",
      "Zach Spencer",
    ]);
    assert.deepEqual(namesOn(OCTOBER_13_REPORTS, "covington"), [
      "Cline Wirick",
      "Dane Shelton",
      "Joe Hueber",
      "Kody Peters",
      "Oliver Todd",
    ]);
    assert.deepEqual(namesOn(OCTOBER_13_REPORTS, "greenville"), [
      "Cody Kester",
      "David Johnson",
      "Gage Wills",
      "Jack Eversole",
      "Kyle Hickman",
      "Paul Henry",
    ]);
    assert.deepEqual(namesOn(OCTOBER_13_REPORTS, "springfield"), ["Chris Queary", "Gary Evans", "John Spichty", "Mike Wooten"]);
    assert.deepEqual(namesOn(OCTOBER_13_REPORTS, "mobile"), ["Chris Clark", "Jeff Haney"]);
    assert.deepEqual(namesOn(OCTOBER_13_REPORTS, "columbus"), ["Derek Roby", "Griffin Davis", "Justin Winner", "Stephen Hill"]);
    const techs = OCTOBER_13_REPORTS.flatMap((report) => report.technicians);
    assert.equal(techs.length, 28);
    const dropped = ["Thomas Flora", "James Benedict", "Isaac Stockslager", "Kevin Neal", "Jimmy Shinkle", "Travis Hess"];
    assert.equal(
      techs.some((tech) => dropped.includes(tech.name)),
      false,
    );
    assert.equal(
      techs.some((tech) => tech.clockedHours >= 24),
      false,
    );
    assert.deepEqual(
      Object.fromEntries(
        OCTOBER_13_REPORTS.map((report) => [
          report.shopId,
          {
            techs: report.technicians.length,
            suggestions: requiredDecisionFindingIds(OCTOBER_13_REPORTS, { day: report.day, shopId: report.shopId }).length,
          },
        ]),
      ),
      {
        dayton: { techs: 7, suggestions: 5 },
        covington: { techs: 5, suggestions: 4 },
        greenville: { techs: 6, suggestions: 4 },
        springfield: { techs: 4, suggestions: 14 },
        mobile: { techs: 2, suggestions: 3 },
        columbus: { techs: 4, suggestions: 0 },
      },
    );
    assertReportShape(OCTOBER_13_REPORTS);
  });

  it("keeps a next-day midnight clock-out on the shift and leaves another shop’s order out of these clocked hours", () => {
    const gary = OCTOBER_13_REPORTS.find((report) => report.shopId === "springfield")?.technicians.find((tech) => tech.id === "gary-evans");
    assert.equal(gary?.clockedHours, 16.27);
    assert.equal(gary?.soHours, 16.27);
    const overnight = OCTOBER_13_REPORTS.find((report) => report.shopId === "springfield")?.findings.find(
      (finding) => finding.techId === "gary-evans" && finding.start === "12:32",
    );
    assert.equal(overnight?.kind, "as_is");
    assert.equal(overnight?.end, "23:59");
    assert.equal(overnight?.recommendation, null);

    const dayton = OCTOBER_13_REPORTS.find((report) => report.shopId === "dayton");
    const greenville = OCTOBER_13_REPORTS.find((report) => report.shopId === "greenville");
    const hickmanDayton = dayton?.technicians.find((tech) => tech.id === "kyle-hickman");
    const hickmanGreenville = greenville?.technicians.find((tech) => tech.id === "kyle-hickman");
    assert.equal(hickmanDayton?.soHours, 2.91);
    assert.equal(hickmanDayton?.clockedHours, 2.94);
    assert.equal(hickmanDayton?.foreignCoveredHours, 1.47);
    assert.equal(hickmanGreenville?.soHours, 6.1);
    assert.equal(hickmanGreenville?.clockedHours, 6.12);
  });
});

describe("October 14 download", () => {
  it("keeps the Wednesday October 14 Details List download, including Travis Hess’s overnight clock-out", () => {
    const csv = readFileSync("data/fullbay-timesheets/timesheets-download-2026-10-14.csv", "utf8");
    assert.equal(csv, WEDNESDAY_OCTOBER_14_DETAILS_CSV);
    const file = parseDetailsListCsv(csv, wednesdayOctober14);
    assert.equal(file.date, wednesdayOctober14);
    assert.equal(file.rows.length, 382);
    const byShop = new Map<string, number>();
    for (const record of file.rows) byShop.set(record.shop, (byShop.get(record.shop) ?? 0) + 1);
    assert.equal(byShop.get("The Service Company - Covington (C)"), 92);
    assert.equal(byShop.get("The Service Company - Greenville (G)"), 85);
    assert.equal(byShop.get("The Service Company - Dayton (D)"), 80);
    assert.equal(byShop.get("The Service Company - Columbus (CL)"), 77);
    assert.equal(byShop.get("The Service Company - Springfield (S)"), 33);
    assert.equal(byShop.get("The Service Company-Mobile Units (M)"), 15);
    const travis = file.rows.filter((record) => record.employee === "Travis Hess");
    assert.equal(travis.length, 1);
    assert.equal(travis[0]?.clock_in, "12:00:00AM 10/14/2026");
    assert.equal(travis[0]?.clock_out, "12:00:00AM 10/15/2026");
    assert.equal(travis[0]?.hours, 24);
    assert.equal(travis[0]?.clock_in_activity, "Inactive");
    assert.equal(travis[0]?.so_complaint, "");
  });

  it("adds Wednesday October 14 without replacing the earlier loaded days", () => {
    assert.equal(SEED.filter((report) => report.day === "2026-10-02").length, OCTOBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === "2026-10-03").length, OCTOBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === monday).length, OCTOBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesday).length, OCTOBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesday).length, OCTOBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursday).length, OCTOBER_8_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober9).length, OCTOBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober10).length, OCTOBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober12).length, OCTOBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober13).length, OCTOBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober14).length, OCTOBER_14_REPORTS.length);
    assert.equal(SEED.some((report) => report.day === "2026-10-11"), false);
    assert.equal(OCTOBER_13_REPORTS.reduce((sum, report) => sum + report.technicians.length, 0), 28);
    assert.equal(
      OCTOBER_13_REPORTS.reduce(
        (sum, report) => sum + requiredDecisionFindingIds(OCTOBER_13_REPORTS, { day: report.day, shopId: report.shopId }).length,
        0,
      ),
      30,
    );
  });

  it("builds one Wednesday October 14 report per shop, without foremen, the 24-hour placeholder, or zero-SO techs", () => {
    assert.deepEqual(
      OCTOBER_14_REPORTS.map((report) => report.shopId),
      ["dayton", "covington", "greenville", "springfield", "mobile", "columbus"],
    );
    assert.ok(OCTOBER_14_REPORTS.every((report) => report.day === wednesdayOctober14));
    assert.deepEqual(namesOn(OCTOBER_14_REPORTS, "dayton"), [
      "Brayden Mapp",
      "Chris Clark",
      "Colby Purvis",
      "Cole Lozan",
      "Jeff Haney",
      "Nick Sontag",
      "Tanveer Dhaliwal",
      "Zach Spencer",
    ]);
    assert.deepEqual(namesOn(OCTOBER_14_REPORTS, "covington"), [
      "Anthony Montgomery",
      "Cline Wirick",
      "Dane Shelton",
      "Joe Hueber",
      "Kody Peters",
      "Kyle Hickman",
      "Oliver Todd",
    ]);
    assert.deepEqual(namesOn(OCTOBER_14_REPORTS, "greenville"), [
      "Cody Kester",
      "David Johnson",
      "Gage Wills",
      "Jack Eversole",
      "Kyle Hickman",
      "Paul Henry",
    ]);
    assert.deepEqual(namesOn(OCTOBER_14_REPORTS, "springfield"), ["Chris Queary", "Gary Evans", "John Spichty", "Mike Wooten"]);
    assert.deepEqual(namesOn(OCTOBER_14_REPORTS, "mobile"), ["Chris Clark", "Jeff Haney"]);
    assert.deepEqual(namesOn(OCTOBER_14_REPORTS, "columbus"), ["Derek Roby", "Griffin Davis", "Justin Winner", "Stephen Hill"]);
    const techs = OCTOBER_14_REPORTS.flatMap((report) => report.technicians);
    assert.equal(techs.length, 31);
    const dropped = ["Thomas Flora", "James Benedict", "Isaac Stockslager", "Kevin Neal", "Jimmy Shinkle", "Travis Hess"];
    assert.equal(
      techs.some((tech) => dropped.includes(tech.name)),
      false,
    );
    assert.equal(
      techs.some((tech) => tech.clockedHours >= 24),
      false,
    );
    assert.deepEqual(
      Object.fromEntries(
        OCTOBER_14_REPORTS.map((report) => [
          report.shopId,
          {
            techs: report.technicians.length,
            findings: report.findings.length,
            suggestions: requiredDecisionFindingIds(OCTOBER_14_REPORTS, { day: report.day, shopId: report.shopId }).length,
          },
        ]),
      ),
      {
        dayton: { techs: 8, findings: 88, suggestions: 7 },
        covington: { techs: 7, findings: 88, suggestions: 7 },
        greenville: { techs: 6, findings: 87, suggestions: 2 },
        springfield: { techs: 4, findings: 34, suggestions: 5 },
        mobile: { techs: 2, findings: 22, suggestions: 2 },
        columbus: { techs: 4, findings: 55, suggestions: 2 },
      },
    );
    assertReportShape(OCTOBER_14_REPORTS);
  });

  it("keeps Zach Spencer’s next-day midnight clock-out on the shift and leaves the 24-hour placeholder out", () => {
    const zach = OCTOBER_14_REPORTS.find((report) => report.shopId === "dayton")?.technicians.find((tech) => tech.id === "zach-spencer");
    assert.equal(zach?.clockedHours, 15.92);
    assert.equal(zach?.soHours, 15.83);
    const overnight = OCTOBER_14_REPORTS.find((report) => report.shopId === "dayton")?.findings.find(
      (finding) => finding.techId === "zach-spencer" && finding.start === "12:34",
    );
    assert.equal(overnight?.kind, "as_is");
    assert.equal(overnight?.end, "23:59");
    assert.equal(overnight?.recommendation, null);
    assert.equal(
      OCTOBER_14_REPORTS.some((report) => report.technicians.some((tech) => tech.id === "travis-hess")),
      false,
    );

    const covington = OCTOBER_14_REPORTS.find((report) => report.shopId === "covington");
    const greenville = OCTOBER_14_REPORTS.find((report) => report.shopId === "greenville");
    const hickmanCovington = covington?.technicians.find((tech) => tech.id === "kyle-hickman");
    const hickmanGreenville = greenville?.technicians.find((tech) => tech.id === "kyle-hickman");
    assert.equal(hickmanCovington?.soHours, 6.9);
    assert.equal(hickmanCovington?.clockedHours, 7.35);
    assert.equal(hickmanGreenville?.soHours, 1.26);
    assert.equal(hickmanGreenville?.clockedHours, 1.91);
  });
});

describe("October 15 download", () => {
  it("keeps the Thursday October 15 Details List download, including Travis Hess’s 24-hour placeholder", () => {
    const csv = readFileSync("data/fullbay-timesheets/timesheets-download-2026-10-15.csv", "utf8");
    assert.equal(csv, THURSDAY_OCTOBER_15_DETAILS_CSV);
    const file = parseDetailsListCsv(csv, thursdayOctober15);
    assert.equal(file.date, thursdayOctober15);
    assert.equal(file.rows.length, 334);
    const byShop = new Map<string, number>();
    for (const record of file.rows) byShop.set(record.shop, (byShop.get(record.shop) ?? 0) + 1);
    assert.equal(byShop.get("The Service Company - Covington (C)"), 91);
    assert.equal(byShop.get("The Service Company - Dayton (D)"), 71);
    assert.equal(byShop.get("The Service Company - Springfield (S)"), 50);
    assert.equal(byShop.get("The Service Company - Columbus (CL)"), 50);
    assert.equal(byShop.get("The Service Company - Greenville (G)"), 49);
    assert.equal(byShop.get("The Service Company-Mobile Units (M)"), 23);
    const travis = file.rows.filter((record) => record.employee === "Travis Hess");
    assert.equal(travis.length, 1);
    assert.equal(travis[0]?.clock_in, "12:00:00AM 10/15/2026");
    assert.equal(travis[0]?.clock_out, "12:00:00AM 10/16/2026");
    assert.equal(travis[0]?.hours, 24);
    assert.equal(travis[0]?.clock_in_activity, "Inactive");
    assert.equal(travis[0]?.so_complaint, "");
  });

  it("adds Thursday October 15 without replacing the earlier loaded days", () => {
    assert.equal(SEED.filter((report) => report.day === "2026-10-02").length, OCTOBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === "2026-10-03").length, OCTOBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === monday).length, OCTOBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesday).length, OCTOBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesday).length, OCTOBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursday).length, OCTOBER_8_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober9).length, OCTOBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober10).length, OCTOBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober12).length, OCTOBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober13).length, OCTOBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober14).length, OCTOBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober15).length, OCTOBER_15_REPORTS.length);
    assert.equal(SEED.some((report) => report.day === "2026-10-11"), false);
    assert.equal(OCTOBER_14_REPORTS.reduce((sum, report) => sum + report.technicians.length, 0), 31);
    assert.equal(
      OCTOBER_14_REPORTS.reduce(
        (sum, report) => sum + requiredDecisionFindingIds(OCTOBER_14_REPORTS, { day: report.day, shopId: report.shopId }).length,
        0,
      ),
      25,
    );
  });

  it("builds one Thursday October 15 report per shop, without foremen, the 24-hour placeholder, or zero-SO techs", () => {
    assert.deepEqual(
      OCTOBER_15_REPORTS.map((report) => report.shopId),
      ["dayton", "covington", "greenville", "springfield", "mobile", "columbus"],
    );
    assert.ok(OCTOBER_15_REPORTS.every((report) => report.day === thursdayOctober15));
    assert.deepEqual(namesOn(OCTOBER_15_REPORTS, "dayton"), [
      "Brayden Mapp",
      "Chris Clark",
      "Colby Purvis",
      "Cole Lozan",
      "Nick Sontag",
      "Tanveer Dhaliwal",
      "Zach Spencer",
    ]);
    assert.deepEqual(namesOn(OCTOBER_15_REPORTS, "covington"), [
      "Anthony Montgomery",
      "Cline Wirick",
      "Dane Shelton",
      "Joe Hueber",
      "Kody Peters",
      "Oliver Todd",
    ]);
    assert.deepEqual(namesOn(OCTOBER_15_REPORTS, "greenville"), [
      "Cody Kester",
      "David Johnson",
      "Gage Wills",
      "Jack Eversole",
      "Paul Henry",
    ]);
    assert.deepEqual(namesOn(OCTOBER_15_REPORTS, "springfield"), [
      "Chris Queary",
      "Gage Wills",
      "Gary Evans",
      "John Spichty",
      "Mike Wooten",
    ]);
    assert.deepEqual(namesOn(OCTOBER_15_REPORTS, "mobile"), ["Chris Clark", "Jeff Haney"]);
    assert.deepEqual(namesOn(OCTOBER_15_REPORTS, "columbus"), ["Derek Roby", "Griffin Davis", "Justin Winner", "Stephen Hill"]);
    const techs = OCTOBER_15_REPORTS.flatMap((report) => report.technicians);
    assert.equal(techs.length, 29);
    const dropped = ["Thomas Flora", "James Benedict", "Isaac Stockslager", "Kevin Neal", "Jimmy Shinkle", "Travis Hess"];
    assert.equal(
      techs.some((tech) => dropped.includes(tech.name)),
      false,
    );
    assert.equal(
      techs.some((tech) => tech.clockedHours >= 14),
      false,
    );
    assert.deepEqual(
      Object.fromEntries(
        OCTOBER_15_REPORTS.map((report) => [
          report.shopId,
          {
            techs: report.technicians.length,
            findings: report.findings.length,
            suggestions: requiredDecisionFindingIds(OCTOBER_15_REPORTS, { day: report.day, shopId: report.shopId }).length,
          },
        ]),
      ),
      {
        dayton: { techs: 7, findings: 73, suggestions: 2 },
        covington: { techs: 6, findings: 87, suggestions: 8 },
        greenville: { techs: 5, findings: 42, suggestions: 2 },
        springfield: { techs: 5, findings: 54, suggestions: 6 },
        mobile: { techs: 2, findings: 30, suggestions: 6 },
        columbus: { techs: 4, findings: 42, suggestions: 4 },
      },
    );
    assertReportShape(OCTOBER_15_REPORTS);
  });

  it("counts cross-shop punches as covered and leaves the 24-hour placeholder out", () => {
    assert.equal(
      OCTOBER_15_REPORTS.some((report) => report.technicians.some((tech) => tech.id === "travis-hess")),
      false,
    );
    const springfield = OCTOBER_15_REPORTS.find((report) => report.shopId === "springfield");
    const greenville = OCTOBER_15_REPORTS.find((report) => report.shopId === "greenville");
    const dayton = OCTOBER_15_REPORTS.find((report) => report.shopId === "dayton");
    const mobile = OCTOBER_15_REPORTS.find((report) => report.shopId === "mobile");
    const willsSpringfield = springfield?.technicians.find((tech) => tech.id === "gage-wills");
    const willsGreenville = greenville?.technicians.find((tech) => tech.id === "gage-wills");
    assert.equal(willsSpringfield?.soHours, 4.9);
    assert.equal(willsSpringfield?.clockedHours, 5.54);
    assert.equal(willsSpringfield?.foreignCoveredHours, 0.77);
    assert.equal(willsGreenville?.soHours, 4.16);
    assert.equal(willsGreenville?.clockedHours, 4.17);
    const clarkDayton = dayton?.technicians.find((tech) => tech.id === "chris-clark");
    const clarkMobile = mobile?.technicians.find((tech) => tech.id === "chris-clark");
    assert.equal(clarkDayton?.soHours, 6.39);
    assert.equal(clarkDayton?.clockedHours, 6.39);
    assert.equal(clarkMobile?.soHours, 4.07);
    assert.equal(clarkMobile?.clockedHours, 5.04);
    assert.equal(clarkMobile?.foreignCoveredHours, 6.38);
    const sump = springfield?.findings.find((finding) => finding.techId === "gage-wills" && finding.start === "08:32");
    assert.equal(sump?.notAGap, true);
    assert.equal(sump?.recommendation, null);
    assert.equal(sump?.suggested, "Covered by Non-Pro. No edit.");
  });
});

describe("October 16 download", () => {
  it("keeps the Friday October 16 Details List download, including Travis Hess’s 24-hour placeholder", () => {
    const csv = readFileSync("data/fullbay-timesheets/timesheets-download-2026-10-16.csv", "utf8");
    assert.equal(csv, FRIDAY_OCTOBER_16_DETAILS_CSV);
    const file = parseDetailsListCsv(csv, fridayOctober16);
    assert.equal(file.date, fridayOctober16);
    assert.equal(file.rows.length, 268);
    const byShop = new Map<string, number>();
    for (const record of file.rows) byShop.set(record.shop, (byShop.get(record.shop) ?? 0) + 1);
    assert.equal(byShop.get("The Service Company - Greenville (G)"), 75);
    assert.equal(byShop.get("The Service Company - Dayton (D)"), 61);
    assert.equal(byShop.get("The Service Company - Covington (C)"), 53);
    assert.equal(byShop.get("The Service Company - Springfield (S)"), 40);
    assert.equal(byShop.get("The Service Company - Columbus (CL)"), 36);
    assert.equal(byShop.get("The Service Company-Mobile Units (M)"), 3);
    const travis = file.rows.filter((record) => record.employee === "Travis Hess");
    assert.equal(travis.length, 1);
    assert.equal(travis[0]?.clock_in, "12:00:00AM 10/16/2026");
    assert.equal(travis[0]?.clock_out, "12:00:00AM 10/17/2026");
    assert.equal(travis[0]?.hours, 24);
    assert.equal(travis[0]?.clock_in_activity, "Inactive");
    assert.equal(travis[0]?.so_complaint, "");
  });

  it("adds Friday October 16 without replacing the earlier loaded days", () => {
    assert.equal(SEED.filter((report) => report.day === "2026-10-02").length, OCTOBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === "2026-10-03").length, OCTOBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === monday).length, OCTOBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesday).length, OCTOBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesday).length, OCTOBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursday).length, OCTOBER_8_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober9).length, OCTOBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober10).length, OCTOBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober12).length, OCTOBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober13).length, OCTOBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober14).length, OCTOBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober15).length, OCTOBER_15_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober16).length, OCTOBER_16_REPORTS.length);
    assert.equal(SEED.some((report) => report.day === "2026-10-11"), false);
    assert.equal(OCTOBER_15_REPORTS.reduce((sum, report) => sum + report.technicians.length, 0), 29);
    assert.equal(
      OCTOBER_15_REPORTS.reduce(
        (sum, report) => sum + requiredDecisionFindingIds(OCTOBER_15_REPORTS, { day: report.day, shopId: report.shopId }).length,
        0,
      ),
      28,
    );
  });

  it("builds Friday October 16 reports for shops with service-order time, without foremen, the 24-hour placeholder, or zero-SO techs", () => {
    assert.deepEqual(
      OCTOBER_16_REPORTS.map((report) => report.shopId),
      ["dayton", "covington", "greenville", "springfield", "columbus"],
    );
    assert.ok(OCTOBER_16_REPORTS.every((report) => report.day === fridayOctober16));
    assert.deepEqual(namesOn(OCTOBER_16_REPORTS, "dayton"), [
      "Brayden Mapp",
      "Chris Clark",
      "Cole Lozan",
      "Jeff Haney",
      "Nick Sontag",
      "Tanveer Dhaliwal",
      "Zach Spencer",
    ]);
    assert.deepEqual(namesOn(OCTOBER_16_REPORTS, "covington"), [
      "Anthony Montgomery",
      "Dane Shelton",
      "Joe Hueber",
      "Kody Peters",
      "Oliver Todd",
    ]);
    assert.deepEqual(namesOn(OCTOBER_16_REPORTS, "greenville"), [
      "Cody Kester",
      "David Johnson",
      "Gage Wills",
      "Jack Eversole",
      "Kyle Hickman",
      "Paul Henry",
    ]);
    assert.deepEqual(namesOn(OCTOBER_16_REPORTS, "springfield"), ["Chris Queary", "Gary Evans", "John Spichty", "Mike Wooten"]);
    assert.deepEqual(namesOn(OCTOBER_16_REPORTS, "columbus"), ["Derek Roby", "Griffin Davis", "Justin Winner", "Stephen Hill"]);
    assert.equal(OCTOBER_16_REPORTS.some((report) => report.shopId === "mobile"), false);
    const techs = OCTOBER_16_REPORTS.flatMap((report) => report.technicians);
    assert.equal(techs.length, 26);
    const dropped = ["Thomas Flora", "James Benedict", "Isaac Stockslager", "Kevin Neal", "Jimmy Shinkle", "Travis Hess"];
    assert.equal(
      techs.some((tech) => dropped.includes(tech.name)),
      false,
    );
    assert.equal(
      techs.some((tech) => tech.clockedHours >= 14),
      false,
    );
    assert.deepEqual(
      Object.fromEntries(
        OCTOBER_16_REPORTS.map((report) => [
          report.shopId,
          {
            techs: report.technicians.length,
            findings: report.findings.length,
            suggestions: requiredDecisionFindingIds(OCTOBER_16_REPORTS, { day: report.day, shopId: report.shopId }).length,
          },
        ]),
      ),
      {
        dayton: { techs: 7, findings: 56, suggestions: 6 },
        covington: { techs: 5, findings: 44, suggestions: 5 },
        greenville: { techs: 6, findings: 75, suggestions: 6 },
        springfield: { techs: 4, findings: 44, suggestions: 13 },
        columbus: { techs: 4, findings: 25, suggestions: 0 },
      },
    );
    assertReportShape(OCTOBER_16_REPORTS);
  });

  it("keeps Dayton service-order time for techs who also punched Mobile, and leaves the 24-hour placeholder out", () => {
    assert.equal(
      OCTOBER_16_REPORTS.some((report) => report.technicians.some((tech) => tech.id === "travis-hess")),
      false,
    );
    const dayton = OCTOBER_16_REPORTS.find((report) => report.shopId === "dayton");
    const springfield = OCTOBER_16_REPORTS.find((report) => report.shopId === "springfield");
    const clark = dayton?.technicians.find((tech) => tech.id === "chris-clark");
    const haney = dayton?.technicians.find((tech) => tech.id === "jeff-haney");
    assert.equal(clark?.soHours, 6.41);
    assert.equal(clark?.clockedHours, 7.57);
    assert.equal(clark?.foreignCoveredHours, undefined);
    assert.equal(haney?.soHours, 5.9);
    assert.equal(haney?.clockedHours, 6.52);
    assert.equal(haney?.foreignCoveredHours, undefined);
    assert.equal(
      OCTOBER_16_REPORTS.some((report) => report.technicians.some((tech) => tech.id === "chris-clark" && tech.shopId !== "dayton")),
      false,
    );
    assert.equal(
      OCTOBER_16_REPORTS.some((report) => report.technicians.some((tech) => tech.id === "jeff-haney" && tech.shopId !== "dayton")),
      false,
    );
    const meeting = dayton?.findings.find((finding) => finding.techId === "jeff-haney" && finding.start === "15:24");
    assert.ok(meeting?.nonPro);
    assert.equal(meeting?.recommendation, null);
    const cleanup = springfield?.findings.find((finding) => finding.techId === "mike-wooten" && finding.start === "11:53");
    assert.ok(cleanup?.nonPro);
    assert.equal(cleanup?.end, "15:22");
    assert.equal(cleanup?.recommendation, null);
  });
});

describe("October 17 download", () => {
  it("keeps the Saturday October 17 Details List download, including the two midnight placeholders", () => {
    const csv = readFileSync("data/fullbay-timesheets/timesheets-download-2026-10-17.csv", "utf8");
    assert.equal(csv, SATURDAY_OCTOBER_17_DETAILS_CSV);
    const file = parseDetailsListCsv(csv, saturdayOctober17);
    assert.equal(file.date, saturdayOctober17);
    assert.equal(file.rows.length, 16);
    const byShop = new Map<string, number>();
    for (const record of file.rows) byShop.set(record.shop, (byShop.get(record.shop) ?? 0) + 1);
    assert.equal(byShop.get("The Service Company - Covington (C)"), 12);
    assert.equal(byShop.get("The Service Company - Greenville (G)"), 3);
    assert.equal(byShop.get("The Service Company - Dayton (D)"), 1);
    const travis = file.rows.filter((record) => record.employee === "Travis Hess");
    assert.equal(travis.length, 1);
    assert.equal(travis[0]?.clock_in, "12:00:00AM 10/17/2026");
    assert.equal(travis[0]?.clock_out, "12:00:00AM 10/18/2026");
    assert.equal(travis[0]?.hours, 24);
    assert.equal(travis[0]?.clock_in_activity, "Inactive");
    assert.equal(travis[0]?.so_complaint, "");
    const jacob = file.rows.filter((record) => record.employee === "Jacob Griffith");
    assert.equal(jacob.length, 1);
    assert.equal(jacob[0]?.shop, "The Service Company - Dayton (D)");
    assert.equal(jacob[0]?.clock_in, "12:00:00AM 10/17/2026");
    assert.equal(jacob[0]?.clock_out, "12:00:00AM 10/18/2026");
    assert.equal(jacob[0]?.hours, 24);
    assert.equal(jacob[0]?.clock_in_activity, "Inactive");
    assert.equal(jacob[0]?.so_complaint, "");
    const overnight = file.rows.filter((record) => record.clock_out.includes("10/18/2026"));
    assert.deepEqual(
      overnight.map((record) => record.employee),
      ["Travis Hess", "Jacob Griffith"],
    );
  });

  it("adds Saturday October 17 without replacing the earlier loaded days", () => {
    assert.equal(SEED.filter((report) => report.day === "2026-10-02").length, OCTOBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === "2026-10-03").length, OCTOBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === monday).length, OCTOBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesday).length, OCTOBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesday).length, OCTOBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursday).length, OCTOBER_8_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober9).length, OCTOBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober10).length, OCTOBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober12).length, OCTOBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober13).length, OCTOBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober14).length, OCTOBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober15).length, OCTOBER_15_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober16).length, OCTOBER_16_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober17).length, OCTOBER_17_REPORTS.length);
    assert.equal(SEED.some((report) => report.day === "2026-10-11"), false);
    assert.equal(OCTOBER_16_REPORTS.reduce((sum, report) => sum + report.technicians.length, 0), 26);
    assert.equal(
      OCTOBER_16_REPORTS.reduce(
        (sum, report) => sum + requiredDecisionFindingIds(OCTOBER_16_REPORTS, { day: report.day, shopId: report.shopId }).length,
        0,
      ),
      30,
    );
  });

  it("builds Saturday October 17 for the shops with service-order time, without foremen, placeholders, or zero-SO techs", () => {
    assert.deepEqual(
      OCTOBER_17_REPORTS.map((report) => report.shopId),
      ["covington", "greenville"],
    );
    assert.ok(OCTOBER_17_REPORTS.every((report) => report.day === saturdayOctober17));
    assert.deepEqual(namesOn(OCTOBER_17_REPORTS, "covington"), ["Joe Hueber", "Kody Peters"]);
    assert.deepEqual(namesOn(OCTOBER_17_REPORTS, "greenville"), ["Kyle Hickman"]);
    assert.equal(OCTOBER_17_REPORTS.some((report) => report.shopId === "dayton"), false);
    assert.equal(OCTOBER_17_REPORTS.some((report) => report.shopId === "springfield"), false);
    assert.equal(OCTOBER_17_REPORTS.some((report) => report.shopId === "columbus"), false);
    assert.equal(OCTOBER_17_REPORTS.some((report) => report.shopId === "mobile"), false);
    const techs = OCTOBER_17_REPORTS.flatMap((report) => report.technicians);
    assert.equal(techs.length, 3);
    const dropped = ["Thomas Flora", "James Benedict", "Isaac Stockslager", "Kevin Neal", "Jimmy Shinkle", "Travis Hess", "Jacob Griffith"];
    assert.equal(
      techs.some((tech) => dropped.includes(tech.name)),
      false,
    );
    assert.equal(
      techs.some((tech) => tech.clockedHours >= 14),
      false,
    );
    assert.deepEqual(
      Object.fromEntries(
        OCTOBER_17_REPORTS.map((report) => [
          report.shopId,
          {
            techs: report.technicians.length,
            findings: report.findings.length,
            suggestions: requiredDecisionFindingIds(OCTOBER_17_REPORTS, { day: report.day, shopId: report.shopId }).length,
          },
        ]),
      ),
      {
        covington: { techs: 2, findings: 9, suggestions: 0 },
        greenville: { techs: 1, findings: 2, suggestions: 0 },
      },
    );
    const kody = techs.find((tech) => tech.id === "kody-peters");
    const joe = techs.find((tech) => tech.id === "joe-hueber");
    const kyle = techs.find((tech) => tech.id === "kyle-hickman");
    assert.equal(kody?.clockedHours, 5.72);
    assert.equal(kody?.soHours, 5.67);
    assert.equal(joe?.clockedHours, 3.69);
    assert.equal(joe?.soHours, 3.68);
    assert.equal(kyle?.clockedHours, 1.33);
    assert.equal(kyle?.soHours, 1.32);
    assert.equal(
      OCTOBER_17_REPORTS.some((report) => report.findings.some((finding) => finding.minutes >= 24 * 60)),
      false,
    );
    assert.equal(
      OCTOBER_17_REPORTS.some((report) => report.findings.some((finding) => finding.forgotClockOut)),
      false,
    );
    assertReportShape(OCTOBER_17_REPORTS);
  });
});

describe("October 19 download", () => {
  it("keeps the Monday October 19 Details List download, including Travis Hess’s 24-hour placeholder", () => {
    const csv = readFileSync("data/fullbay-timesheets/timesheets-download-2026-10-19.csv", "utf8");
    assert.equal(csv, MONDAY_OCTOBER_19_DETAILS_CSV);
    const file = parseDetailsListCsv(csv, mondayOctober19);
    assert.equal(file.date, mondayOctober19);
    assert.equal(file.rows.length, 339);
    const byShop = new Map<string, number>();
    for (const record of file.rows) byShop.set(record.shop, (byShop.get(record.shop) ?? 0) + 1);
    assert.equal(byShop.get("The Service Company - Dayton (D)"), 107);
    assert.equal(byShop.get("The Service Company - Greenville (G)"), 66);
    assert.equal(byShop.get("The Service Company - Springfield (S)"), 59);
    assert.equal(byShop.get("The Service Company - Covington (C)"), 57);
    assert.equal(byShop.get("The Service Company - Columbus (CL)"), 49);
    assert.equal(byShop.get("The Service Company-Mobile Units (M)"), 1);
    const travis = file.rows.filter((record) => record.employee === "Travis Hess");
    assert.equal(travis.length, 1);
    assert.equal(travis[0]?.clock_in, "12:00:00AM 10/19/2026");
    assert.equal(travis[0]?.clock_out, "12:00:00AM 10/20/2026");
    assert.equal(travis[0]?.hours, 24);
    assert.equal(travis[0]?.clock_in_activity, "Inactive");
    assert.equal(travis[0]?.so_complaint, "");
    const overnight = file.rows.filter((record) => record.clock_out.includes("10/20/2026"));
    assert.deepEqual(
      overnight.map((record) => record.employee),
      ["Travis Hess", "Nick Sontag", "Nick Sontag"],
    );
    const mobile = file.rows.filter((record) => record.shop === "The Service Company-Mobile Units (M)");
    assert.equal(mobile.length, 1);
    assert.equal(mobile[0]?.employee, "Jeff Haney");
    assert.equal(mobile[0]?.clock_in_activity, "Shop Meeting");
    assert.equal(mobile[0]?.so_complaint, "");
  });

  it("adds Monday October 19 without replacing the earlier loaded days", () => {
    assert.equal(SEED.filter((report) => report.day === "2026-10-02").length, OCTOBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === "2026-10-03").length, OCTOBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === monday).length, OCTOBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesday).length, OCTOBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesday).length, OCTOBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursday).length, OCTOBER_8_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober9).length, OCTOBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober10).length, OCTOBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober12).length, OCTOBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober13).length, OCTOBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober14).length, OCTOBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober15).length, OCTOBER_15_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober16).length, OCTOBER_16_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober17).length, OCTOBER_17_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober19).length, OCTOBER_19_REPORTS.length);
    assert.equal(SEED.some((report) => report.day === "2026-10-11"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-18"), false);
    assert.equal(OCTOBER_17_REPORTS.reduce((sum, report) => sum + report.technicians.length, 0), 3);
    assert.equal(
      OCTOBER_17_REPORTS.reduce(
        (sum, report) => sum + requiredDecisionFindingIds(OCTOBER_17_REPORTS, { day: report.day, shopId: report.shopId }).length,
        0,
      ),
      0,
    );
  });

  it("builds Monday October 19 for the shops with service-order time, without foremen, the placeholder, or zero-SO techs", () => {
    assert.deepEqual(
      OCTOBER_19_REPORTS.map((report) => report.shopId),
      ["dayton", "covington", "greenville", "springfield", "columbus"],
    );
    assert.ok(OCTOBER_19_REPORTS.every((report) => report.day === mondayOctober19));
    assert.deepEqual(namesOn(OCTOBER_19_REPORTS, "dayton"), [
      "Brayden Mapp",
      "Chris Clark",
      "Colby Purvis",
      "Cole Lozan",
      "Jeff Haney",
      "Nick Sontag",
      "Tanveer Dhaliwal",
      "Zach Spencer",
    ]);
    assert.deepEqual(namesOn(OCTOBER_19_REPORTS, "covington"), ["Anthony Montgomery", "Dane Shelton", "Joe Hueber", "Oliver Todd"]);
    assert.deepEqual(namesOn(OCTOBER_19_REPORTS, "greenville"), ["Cody Kester", "Gage Wills", "Jack Eversole", "Kyle Hickman", "Paul Henry"]);
    assert.deepEqual(namesOn(OCTOBER_19_REPORTS, "springfield"), ["Chris Queary", "Gary Evans", "John Spichty", "Mike Wooten"]);
    assert.deepEqual(namesOn(OCTOBER_19_REPORTS, "columbus"), ["Derek Roby", "Griffin Davis", "Justin Winner", "Stephen Hill"]);
    assert.equal(OCTOBER_19_REPORTS.some((report) => report.shopId === "mobile"), false);
    const techs = OCTOBER_19_REPORTS.flatMap((report) => report.technicians);
    assert.equal(techs.length, 25);
    const dropped = ["Thomas Flora", "James Benedict", "Isaac Stockslager", "Kevin Neal", "Jimmy Shinkle", "Travis Hess"];
    assert.equal(
      techs.some((tech) => dropped.includes(tech.name)),
      false,
    );
    assert.deepEqual(
      techs.filter((tech) => tech.clockedHours >= 14).map((tech) => tech.id),
      ["nick-sontag"],
    );
    assert.deepEqual(
      Object.fromEntries(
        OCTOBER_19_REPORTS.map((report) => [
          report.shopId,
          {
            techs: report.technicians.length,
            findings: report.findings.length,
            suggestions: requiredDecisionFindingIds(OCTOBER_19_REPORTS, { day: report.day, shopId: report.shopId }).length,
          },
        ]),
      ),
      {
        dayton: { techs: 8, findings: 105, suggestions: 14 },
        covington: { techs: 4, findings: 56, suggestions: 7 },
        greenville: { techs: 5, findings: 66, suggestions: 5 },
        springfield: { techs: 4, findings: 66, suggestions: 12 },
        columbus: { techs: 4, findings: 36, suggestions: 2 },
      },
    );
    assert.equal(
      OCTOBER_19_REPORTS.some((report) => report.findings.some((finding) => finding.minutes >= 24 * 60)),
      false,
    );
    assertReportShape(OCTOBER_19_REPORTS);
  });

  it("flags Nick Sontag’s midnight clock-out and leaves the Mobile shop meeting off the Dayton board", () => {
    assert.equal(
      OCTOBER_19_REPORTS.some((report) => report.technicians.some((tech) => tech.id === "travis-hess")),
      false,
    );
    const dayton = OCTOBER_19_REPORTS.find((report) => report.shopId === "dayton");
    const nick = dayton?.technicians.find((tech) => tech.id === "nick-sontag");
    assert.equal(nick?.clockedHours, 15.94);
    assert.equal(nick?.soHours, 15.92);
    const forgot = dayton?.findings.find((finding) => finding.techId === "nick-sontag" && finding.forgotClockOut);
    assert.equal(forgot?.start, "12:40");
    assert.equal(forgot?.end, "23:59");
    assert.equal(forgot?.forgotClockOut?.suggestedEnd, "11:33");
    assert.equal(forgot?.forgotClockOut?.shift?.late, true);
    assert.equal(forgot?.forgotClockOut?.shift?.hours, 11.34);
    assert.equal(forgot?.forgotClockOut?.order?.orderId, "D-89709");
    assert.equal(forgot?.forgotClockOut?.order?.late, true);
    assert.equal(forgot?.forgotClockOut?.order?.hours, 11.33);
    assert.equal(
      OCTOBER_19_REPORTS.flatMap((report) => report.findings).filter((finding) => finding.forgotClockOut).length,
      1,
    );
    const haney = dayton?.technicians.find((tech) => tech.id === "jeff-haney");
    assert.equal(haney?.soHours, 7.67);
    assert.equal(haney?.clockedHours, 8.4);
    assert.equal(haney?.foreignCoveredHours, undefined);
    assert.equal(
      OCTOBER_19_REPORTS.some((report) => report.technicians.some((tech) => tech.id === "jeff-haney" && tech.shopId !== "dayton")),
      false,
    );
    assert.equal(
      dayton?.findings.some((finding) => finding.techId === "jeff-haney" && finding.start === "07:12"),
      false,
    );
    const coveredMeeting = dayton?.findings.find((finding) => finding.techId === "cole-lozan" && finding.start === "09:21");
    assert.equal(coveredMeeting?.notAGap, true);
    assert.equal(coveredMeeting?.recommendation, null);
    assert.equal(coveredMeeting?.suggested, "Covered by Non-Pro. No edit.");
    const coveredTire = dayton?.findings.find((finding) => finding.techId === "chris-clark" && finding.start === "15:26");
    assert.equal(coveredTire?.notAGap, true);
    assert.equal(coveredTire?.recommendation, null);
    assert.equal(coveredTire?.suggested, "Covered by Non-Pro. No edit.");
    const helpMove = dayton?.findings.find((finding) => finding.techId === "cole-lozan" && finding.start === "11:26");
    assert.ok(helpMove?.nonPro);
    assert.equal(helpMove?.recommendation, null);
    const clarkMeeting = dayton?.findings.find((finding) => finding.techId === "chris-clark" && finding.start === "06:59");
    assert.ok(clarkMeeting?.nonPro);
    assert.equal(clarkMeeting?.end, "07:33");
    assert.equal(clarkMeeting?.recommendation, null);
  });
});

describe("October 20 download", () => {
  it("keeps the Tuesday October 20 Details List download, including Travis Hess’s 24-hour placeholder", () => {
    const csv = readFileSync("data/fullbay-timesheets/timesheets-download-2026-10-20.csv", "utf8");
    assert.equal(csv, TUESDAY_OCTOBER_20_DETAILS_CSV);
    const file = parseDetailsListCsv(csv, tuesdayOctober20);
    assert.equal(file.date, tuesdayOctober20);
    assert.equal(file.rows.length, 333);
    const byShop = new Map<string, number>();
    for (const record of file.rows) byShop.set(record.shop, (byShop.get(record.shop) ?? 0) + 1);
    assert.equal(byShop.get("The Service Company - Dayton (D)"), 100);
    assert.equal(byShop.get("The Service Company - Greenville (G)"), 84);
    assert.equal(byShop.get("The Service Company - Covington (C)"), 56);
    assert.equal(byShop.get("The Service Company - Springfield (S)"), 50);
    assert.equal(byShop.get("The Service Company - Columbus (CL)"), 42);
    assert.equal(byShop.get("The Service Company-Mobile Units (M)"), 1);
    const travis = file.rows.filter((record) => record.employee === "Travis Hess");
    assert.equal(travis.length, 1);
    assert.equal(travis[0]?.clock_in, "12:00:00AM 10/20/2026");
    assert.equal(travis[0]?.clock_out, "12:00:00AM 10/21/2026");
    assert.equal(travis[0]?.hours, 24);
    assert.equal(travis[0]?.clock_in_activity, "Inactive");
    assert.equal(travis[0]?.so_complaint, "");
    const overnight = file.rows.filter((record) => record.clock_out.includes("10/21/2026"));
    assert.deepEqual(
      overnight.map((record) => record.employee),
      ["Travis Hess"],
    );
    const mobile = file.rows.filter((record) => record.shop === "The Service Company-Mobile Units (M)");
    assert.equal(mobile.length, 1);
    assert.equal(mobile[0]?.employee, "Jeff Haney");
    assert.equal(mobile[0]?.clock_in_activity, "Shop Meeting");
    assert.equal(mobile[0]?.so_complaint, "");
    assert.equal(mobile[0]?.hours, 0.02);
  });

  it("adds Tuesday October 20 without replacing the earlier loaded days", () => {
    assert.equal(SEED.filter((report) => report.day === "2026-10-02").length, OCTOBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === "2026-10-03").length, OCTOBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === monday).length, OCTOBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesday).length, OCTOBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesday).length, OCTOBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursday).length, OCTOBER_8_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober9).length, OCTOBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober10).length, OCTOBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober12).length, OCTOBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober13).length, OCTOBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober14).length, OCTOBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober15).length, OCTOBER_15_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober16).length, OCTOBER_16_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober17).length, OCTOBER_17_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober19).length, OCTOBER_19_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober20).length, OCTOBER_20_REPORTS.length);
    assert.equal(SEED.some((report) => report.day === "2026-10-11"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-18"), false);
  });

  it("builds Tuesday October 20 for the shops with service-order time, without foremen, the placeholder, or zero-SO techs", () => {
    assert.deepEqual(
      OCTOBER_20_REPORTS.map((report) => report.shopId),
      ["dayton", "covington", "greenville", "springfield", "columbus"],
    );
    assert.ok(OCTOBER_20_REPORTS.every((report) => report.day === tuesdayOctober20));
    assert.deepEqual(namesOn(OCTOBER_20_REPORTS, "dayton"), [
      "Brayden Mapp",
      "Chris Clark",
      "Colby Purvis",
      "Cole Lozan",
      "Jeff Haney",
      "Nick Sontag",
      "Tanveer Dhaliwal",
      "Zach Spencer",
    ]);
    assert.deepEqual(namesOn(OCTOBER_20_REPORTS, "covington"), ["Anthony Montgomery", "Dane Shelton", "Joe Hueber", "Kody Peters", "Oliver Todd"]);
    assert.deepEqual(namesOn(OCTOBER_20_REPORTS, "greenville"), ["Cody Kester", "David Johnson", "Gage Wills", "Jack Eversole", "Kyle Hickman", "Paul Henry"]);
    assert.deepEqual(namesOn(OCTOBER_20_REPORTS, "springfield"), ["Chris Queary", "Gary Evans", "John Spichty", "Mike Wooten"]);
    assert.deepEqual(namesOn(OCTOBER_20_REPORTS, "columbus"), ["Derek Roby", "Griffin Davis", "Justin Winner", "Stephen Hill"]);
    assert.equal(OCTOBER_20_REPORTS.some((report) => report.shopId === "mobile"), false);
    const techs = OCTOBER_20_REPORTS.flatMap((report) => report.technicians);
    assert.equal(techs.length, 27);
    const dropped = ["Thomas Flora", "James Benedict", "Isaac Stockslager", "Kevin Neal", "Jimmy Shinkle", "Travis Hess"];
    assert.equal(
      techs.some((tech) => dropped.includes(tech.name)),
      false,
    );
    assert.deepEqual(
      techs.filter((tech) => tech.clockedHours >= 14).map((tech) => tech.id),
      [],
    );
    assert.deepEqual(
      Object.fromEntries(
        OCTOBER_20_REPORTS.map((report) => [
          report.shopId,
          {
            techs: report.technicians.length,
            findings: report.findings.length,
            suggestions: requiredDecisionFindingIds(OCTOBER_20_REPORTS, { day: report.day, shopId: report.shopId }).length,
          },
        ]),
      ),
      {
        dayton: { techs: 8, findings: 87, suggestions: 10 },
        covington: { techs: 5, findings: 50, suggestions: 6 },
        greenville: { techs: 6, findings: 82, suggestions: 7 },
        springfield: { techs: 4, findings: 57, suggestions: 16 },
        columbus: { techs: 4, findings: 34, suggestions: 0 },
      },
    );
    assert.equal(
      OCTOBER_20_REPORTS.some((report) => report.findings.some((finding) => finding.minutes >= 24 * 60)),
      false,
    );
    assert.equal(
      OCTOBER_20_REPORTS.flatMap((report) => report.findings).filter((finding) => finding.forgotClockOut).length,
      0,
    );
    assertReportShape(OCTOBER_20_REPORTS);
  });

  it("leaves the Mobile shop meeting off the Dayton board and keeps between-order Non-Pro off the suggestion list", () => {
    assert.equal(
      OCTOBER_20_REPORTS.some((report) => report.technicians.some((tech) => tech.id === "travis-hess")),
      false,
    );
    const dayton = OCTOBER_20_REPORTS.find((report) => report.shopId === "dayton");
    const haney = dayton?.technicians.find((tech) => tech.id === "jeff-haney");
    assert.equal(haney?.soHours, 8.48);
    assert.equal(haney?.clockedHours, 9.95);
    assert.equal(
      OCTOBER_20_REPORTS.some((report) => report.technicians.some((tech) => tech.id === "jeff-haney" && tech.shopId !== "dayton")),
      false,
    );
    assert.equal(
      dayton?.findings.some((finding) => finding.techId === "jeff-haney" && finding.start === "06:56"),
      false,
    );
    const haneyMeeting = dayton?.findings.find((finding) => finding.techId === "jeff-haney" && finding.start === "07:03");
    assert.ok(haneyMeeting?.nonPro);
    assert.equal(haneyMeeting?.recommendation, null);
    const shopClean = dayton?.findings.find((finding) => finding.techId === "tanveer-dhaliwal" && finding.start === "07:01");
    assert.ok(shopClean?.nonPro);
    assert.equal(shopClean?.recommendation, null);
    const coveredTire = dayton?.findings.find((finding) => finding.techId === "nick-sontag" && finding.start === "08:20");
    assert.equal(coveredTire?.notAGap, true);
    assert.equal(coveredTire?.recommendation, null);
    assert.equal(coveredTire?.suggested, "Covered by Non-Pro. No edit.");
    const coveredAfternoon = dayton?.findings.find((finding) => finding.techId === "tanveer-dhaliwal" && finding.start === "13:15");
    assert.equal(coveredAfternoon?.notAGap, true);
    assert.equal(coveredAfternoon?.recommendation, null);
    const coveredMeeting = dayton?.findings.find((finding) => finding.techId === "chris-clark" && finding.start === "07:13");
    assert.equal(coveredMeeting?.notAGap, true);
    assert.equal(coveredMeeting?.recommendation, null);
    const springfield = OCTOBER_20_REPORTS.find((report) => report.shopId === "springfield");
    const customerCalls = springfield?.findings.filter((finding) => finding.techId === "mike-wooten" && finding.nonPro) ?? [];
    assert.deepEqual(
      customerCalls.map((finding) => finding.start),
      ["11:23", "11:36"],
    );
    const training = springfield?.findings.find((finding) => finding.techId === "chris-queary" && finding.nonPro);
    assert.equal(training?.start, "16:16");
    assert.equal(training?.end, "17:00");
    assert.equal(training?.recommendation, null);
  });
});

describe("October 21 download", () => {
  it("keeps the Wednesday October 21 Details List download, including Travis Hess’s 24-hour placeholder", () => {
    const csv = readFileSync("data/fullbay-timesheets/timesheets-download-2026-10-21.csv", "utf8");
    assert.equal(csv, WEDNESDAY_OCTOBER_21_DETAILS_CSV);
    const file = parseDetailsListCsv(csv, wednesdayOctober21);
    assert.equal(file.date, wednesdayOctober21);
    assert.equal(file.rows.length, 302);
    const byShop = new Map<string, number>();
    for (const record of file.rows) byShop.set(record.shop, (byShop.get(record.shop) ?? 0) + 1);
    assert.equal(byShop.get("The Service Company - Dayton (D)"), 86);
    assert.equal(byShop.get("The Service Company - Greenville (G)"), 86);
    assert.equal(byShop.get("The Service Company - Springfield (S)"), 48);
    assert.equal(byShop.get("The Service Company - Covington (C)"), 43);
    assert.equal(byShop.get("The Service Company - Columbus (CL)"), 29);
    assert.equal(byShop.get("The Service Company-Mobile Units (M)"), 10);
    const travis = file.rows.filter((record) => record.employee === "Travis Hess");
    assert.equal(travis.length, 1);
    assert.equal(travis[0]?.clock_in, "12:00:00AM 10/21/2026");
    assert.equal(travis[0]?.clock_out, "12:00:00AM 10/22/2026");
    assert.equal(travis[0]?.hours, 24);
    assert.equal(travis[0]?.clock_in_activity, "Inactive");
    assert.equal(travis[0]?.so_complaint, "");
    const overnight = file.rows.filter((record) => record.clock_out.includes("10/22/2026"));
    assert.deepEqual(
      overnight.map((record) => record.employee),
      ["Travis Hess"],
    );
    const kevin = file.rows.filter((record) => record.employee === "Kevin Neal");
    assert.equal(kevin.length, 1);
    assert.equal(kevin[0]?.so_complaint, "");
    assert.equal(kevin[0]?.hours, 10.52);
    const flora = file.rows.filter((record) => record.employee === "Thomas Flora" && record.so_complaint.trim());
    assert.ok(flora.length > 0);
    const mobile = file.rows.filter((record) => record.shop === "The Service Company-Mobile Units (M)");
    assert.equal(mobile.length, 10);
    assert.ok(mobile.some((record) => record.employee === "Jeff Haney" && record.clock_in_activity === "Shop Meeting" && record.so_complaint === ""));
    assert.ok(mobile.some((record) => record.so_complaint.startsWith("M-90671")));
  });

  it("adds Wednesday October 21 without replacing the earlier loaded days", () => {
    assert.equal(SEED.filter((report) => report.day === "2026-10-02").length, OCTOBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === "2026-10-03").length, OCTOBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === monday).length, OCTOBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesday).length, OCTOBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesday).length, OCTOBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursday).length, OCTOBER_8_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober9).length, OCTOBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober10).length, OCTOBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober12).length, OCTOBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober13).length, OCTOBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober14).length, OCTOBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober15).length, OCTOBER_15_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober16).length, OCTOBER_16_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober17).length, OCTOBER_17_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober19).length, OCTOBER_19_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober20).length, OCTOBER_20_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober21).length, OCTOBER_21_REPORTS.length);
    assert.equal(SEED.some((report) => report.day === "2026-10-11"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-18"), false);
  });

  it("builds Wednesday October 21 for the shops with service-order time, without foremen, the placeholder, or zero-SO techs", () => {
    assert.deepEqual(
      OCTOBER_21_REPORTS.map((report) => report.shopId),
      ["dayton", "covington", "greenville", "springfield", "mobile", "columbus"],
    );
    assert.ok(OCTOBER_21_REPORTS.every((report) => report.day === wednesdayOctober21));
    assert.deepEqual(namesOn(OCTOBER_21_REPORTS, "dayton"), [
      "Brayden Mapp",
      "Chris Clark",
      "Colby Purvis",
      "Cole Lozan",
      "Jeff Haney",
      "Nick Sontag",
      "Tanveer Dhaliwal",
      "Zach Spencer",
    ]);
    assert.deepEqual(namesOn(OCTOBER_21_REPORTS, "covington"), ["Anthony Montgomery", "Dane Shelton", "Kody Peters", "Oliver Todd"]);
    assert.deepEqual(namesOn(OCTOBER_21_REPORTS, "greenville"), ["Cody Kester", "David Johnson", "Gage Wills", "Jack Eversole", "Kyle Hickman", "Paul Henry"]);
    assert.deepEqual(namesOn(OCTOBER_21_REPORTS, "springfield"), ["Chris Queary", "Gary Evans", "John Spichty", "Mike Wooten"]);
    assert.deepEqual(namesOn(OCTOBER_21_REPORTS, "mobile"), ["Chris Clark", "Jeff Haney"]);
    assert.deepEqual(namesOn(OCTOBER_21_REPORTS, "columbus"), ["Derek Roby", "Griffin Davis", "Justin Winner", "Stephen Hill"]);
    const techs = OCTOBER_21_REPORTS.flatMap((report) => report.technicians);
    assert.equal(techs.length, 28);
    const dropped = ["Thomas Flora", "James Benedict", "Isaac Stockslager", "Kevin Neal", "Jimmy Shinkle", "Travis Hess"];
    assert.equal(
      techs.some((tech) => dropped.includes(tech.name)),
      false,
    );
    assert.deepEqual(
      techs.filter((tech) => tech.clockedHours >= 14).map((tech) => tech.id),
      [],
    );
    assert.deepEqual(
      Object.fromEntries(
        OCTOBER_21_REPORTS.map((report) => [
          report.shopId,
          {
            techs: report.technicians.length,
            findings: report.findings.length,
            suggestions: requiredDecisionFindingIds(OCTOBER_21_REPORTS, { day: report.day, shopId: report.shopId }).length,
          },
        ]),
      ),
      {
        dayton: { techs: 8, findings: 83, suggestions: 2 },
        covington: { techs: 4, findings: 42, suggestions: 5 },
        greenville: { techs: 6, findings: 78, suggestions: 7 },
        springfield: { techs: 4, findings: 62, suggestions: 21 },
        mobile: { techs: 2, findings: 31, suggestions: 9 },
        columbus: { techs: 4, findings: 26, suggestions: 1 },
      },
    );
    assert.equal(
      OCTOBER_21_REPORTS.some((report) => report.findings.some((finding) => finding.minutes >= 24 * 60)),
      false,
    );
    assert.equal(
      OCTOBER_21_REPORTS.flatMap((report) => report.findings).filter((finding) => finding.forgotClockOut).length,
      0,
    );
    assertReportShape(OCTOBER_21_REPORTS);
  });

  it("lists Chris Clark and Jeff Haney on Dayton and Mobile and keeps covered Non-Pro off the suggestion list", () => {
    assert.equal(
      OCTOBER_21_REPORTS.some((report) => report.technicians.some((tech) => tech.id === "travis-hess")),
      false,
    );
    const dayton = OCTOBER_21_REPORTS.find((report) => report.shopId === "dayton");
    const mobile = OCTOBER_21_REPORTS.find((report) => report.shopId === "mobile");
    const daytonClark = dayton?.technicians.find((tech) => tech.id === "chris-clark");
    const mobileClark = mobile?.technicians.find((tech) => tech.id === "chris-clark");
    assert.equal(daytonClark?.soHours, 4.69);
    assert.equal(daytonClark?.clockedHours, 5.51);
    assert.equal(mobileClark?.soHours, 2.5);
    assert.equal(mobileClark?.clockedHours, 3.19);
    assert.equal(mobileClark?.foreignCoveredHours, 4.7);
    const daytonHaney = dayton?.technicians.find((tech) => tech.id === "jeff-haney");
    const mobileHaney = mobile?.technicians.find((tech) => tech.id === "jeff-haney");
    assert.equal(daytonHaney?.soHours, 7.99);
    assert.equal(daytonHaney?.clockedHours, 8.81);
    assert.equal(mobileHaney?.soHours, 0.01);
    assert.equal(mobileHaney?.clockedHours, 0.89);
    const clarkMeeting = dayton?.findings.find((finding) => finding.techId === "chris-clark" && finding.start === "07:06");
    assert.ok(clarkMeeting?.nonPro);
    assert.equal(clarkMeeting?.recommendation, null);
    const haneyMeeting = dayton?.findings.find((finding) => finding.techId === "jeff-haney" && finding.start === "07:58");
    assert.ok(haneyMeeting?.nonPro);
    assert.equal(haneyMeeting?.recommendation, null);
    const coveredAfternoon = dayton?.findings.find((finding) => finding.techId === "jeff-haney" && finding.start === "13:23");
    assert.equal(coveredAfternoon?.notAGap, true);
    assert.equal(coveredAfternoon?.recommendation, null);
    assert.equal(coveredAfternoon?.suggested, "Covered by Non-Pro. No edit.");
    const mobileMeeting = mobile?.findings.find((finding) => finding.techId === "jeff-haney" && finding.start === "07:05");
    assert.ok(mobileMeeting?.nonPro);
    assert.equal(mobileMeeting?.recommendation, null);
    const coveredOnMobile = dayton?.findings.find((finding) => finding.techId === "chris-clark" && finding.start === "07:55");
    assert.equal(coveredOnMobile?.notAGap, true);
    assert.equal(coveredOnMobile?.suggested, "No edit. Covered on the Mobile shop.");
    const greenville = OCTOBER_21_REPORTS.find((report) => report.shopId === "greenville");
    const waitingForJob = greenville?.findings.find((finding) => finding.techId === "gage-wills" && finding.start === "15:17");
    assert.equal(waitingForJob?.notAGap, true);
    assert.equal(waitingForJob?.recommendation, null);
    const gladHand = greenville?.findings.find((finding) => finding.techId === "cody-kester" && finding.start === "13:43");
    assert.equal(gladHand?.notAGap, true);
    assert.equal(gladHand?.recommendation, null);
    const waitingOnJob = greenville?.findings.find((finding) => finding.techId === "paul-henry" && finding.start === "15:54");
    assert.equal(waitingOnJob?.recommendation, null);
    assert.equal(waitingOnJob?.nonPro, undefined);
    assert.equal(waitingOnJob?.suggested, "Non-Pro “Waiting on job”. That stretch stays off billable service-order time.");
    const typo = greenville?.findings.find((finding) => finding.techId === "paul-henry" && finding.nonPro);
    assert.equal(typo?.start, "16:44");
    assert.equal(typo?.end, "16:45");
    assert.equal(typo?.recommendation, null);
    assert.match(typo?.detail ?? "", /Waitib\\ng on job/);
    const springfield = OCTOBER_21_REPORTS.find((report) => report.shopId === "springfield");
    const cleaning = springfield?.findings.find((finding) => finding.techId === "john-spichty" && finding.nonPro);
    assert.equal(cleaning?.start, "09:08");
    assert.equal(cleaning?.end, "10:45");
    assert.equal(cleaning?.recommendation, null);
    const training = springfield?.findings.find((finding) => finding.techId === "chris-queary" && finding.nonPro);
    assert.equal(training?.start, "16:19");
    assert.equal(training?.end, "17:00");
    assert.equal(training?.recommendation, null);
  });
});

describe("October 22 download", () => {
  it("keeps the Thursday October 22 Details List download, including Travis Hess’s 24-hour placeholder", () => {
    const csv = readFileSync("data/fullbay-timesheets/timesheets-download-2026-10-22.csv", "utf8");
    assert.equal(csv, THURSDAY_OCTOBER_22_DETAILS_CSV);
    const file = parseDetailsListCsv(csv, thursdayOctober22);
    assert.equal(file.date, thursdayOctober22);
    assert.equal(file.rows.length, 335);
    const byShop = new Map<string, number>();
    for (const record of file.rows) byShop.set(record.shop, (byShop.get(record.shop) ?? 0) + 1);
    assert.equal(byShop.get("The Service Company - Dayton (D)"), 119);
    assert.equal(byShop.get("The Service Company - Greenville (G)"), 84);
    assert.equal(byShop.get("The Service Company - Covington (C)"), 63);
    assert.equal(byShop.get("The Service Company - Springfield (S)"), 40);
    assert.equal(byShop.get("The Service Company - Columbus (CL)"), 26);
    assert.equal(byShop.get("The Service Company-Mobile Units (M)"), 3);
    const travis = file.rows.filter((record) => record.employee === "Travis Hess");
    assert.equal(travis.length, 1);
    assert.equal(travis[0]?.clock_in, "12:00:00AM 10/22/2026");
    assert.equal(travis[0]?.clock_out, "12:00:00AM 10/23/2026");
    assert.equal(travis[0]?.hours, 24);
    assert.equal(travis[0]?.clock_in_activity, "Inactive");
    assert.equal(travis[0]?.so_complaint, "");
    const overnight = file.rows.filter((record) => record.clock_out.includes("10/23/2026"));
    assert.deepEqual(
      overnight.map((record) => record.employee),
      ["Travis Hess"],
    );
    const kevin = file.rows.filter((record) => record.employee === "Kevin Neal");
    assert.equal(kevin.length, 2);
    assert.ok(kevin.every((record) => record.so_complaint === ""));
    assert.equal(
      kevin.reduce((sum, record) => sum + record.hours, 0),
      10.23,
    );
    const flora = file.rows.filter((record) => record.employee === "Thomas Flora" && record.so_complaint.trim());
    assert.ok(flora.length > 0);
    const mobile = file.rows.filter((record) => record.shop === "The Service Company-Mobile Units (M)");
    assert.equal(mobile.length, 3);
    assert.ok(mobile.every((record) => record.so_complaint === ""));
    assert.ok(mobile.some((record) => record.employee === "Chris Clark" && record.clock_in_activity === "Shop Meeting"));
    assert.ok(mobile.some((record) => record.employee === "Jeff Haney" && record.clock_in_activity === "Shop Meeting"));
  });

  it("adds Thursday October 22 without replacing the earlier loaded days", () => {
    assert.equal(SEED.filter((report) => report.day === "2026-10-02").length, OCTOBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === "2026-10-03").length, OCTOBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === monday).length, OCTOBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesday).length, OCTOBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesday).length, OCTOBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursday).length, OCTOBER_8_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober9).length, OCTOBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober10).length, OCTOBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober12).length, OCTOBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober13).length, OCTOBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober14).length, OCTOBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober15).length, OCTOBER_15_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober16).length, OCTOBER_16_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober17).length, OCTOBER_17_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober19).length, OCTOBER_19_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober20).length, OCTOBER_20_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober21).length, OCTOBER_21_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober22).length, OCTOBER_22_REPORTS.length);
    assert.equal(SEED.some((report) => report.day === "2026-10-11"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-18"), false);
  });

  it("builds Thursday October 22 for the shops with service-order time, without foremen, the placeholder, or zero-SO techs", () => {
    assert.deepEqual(
      OCTOBER_22_REPORTS.map((report) => report.shopId),
      ["dayton", "covington", "greenville", "springfield", "columbus"],
    );
    assert.ok(OCTOBER_22_REPORTS.every((report) => report.day === thursdayOctober22));
    assert.deepEqual(namesOn(OCTOBER_22_REPORTS, "dayton"), [
      "Brayden Mapp",
      "Chris Clark",
      "Colby Purvis",
      "Cole Lozan",
      "Jeff Haney",
      "Nick Sontag",
      "Tanveer Dhaliwal",
      "Zach Spencer",
    ]);
    assert.deepEqual(namesOn(OCTOBER_22_REPORTS, "covington"), ["Anthony Montgomery", "Dane Shelton", "Kody Peters", "Oliver Todd", "Paul Henry"]);
    assert.deepEqual(namesOn(OCTOBER_22_REPORTS, "greenville"), ["Cody Kester", "David Johnson", "Gage Wills", "Jack Eversole", "Kyle Hickman"]);
    assert.deepEqual(namesOn(OCTOBER_22_REPORTS, "springfield"), ["Chris Queary", "Gary Evans", "John Spichty", "Mike Wooten"]);
    assert.deepEqual(namesOn(OCTOBER_22_REPORTS, "columbus"), ["Derek Roby", "Griffin Davis", "Justin Winner", "Stephen Hill"]);
    assert.equal(namesOn(OCTOBER_22_REPORTS, "mobile").length, 0);
    const techs = OCTOBER_22_REPORTS.flatMap((report) => report.technicians);
    assert.equal(techs.length, 26);
    const dropped = ["Thomas Flora", "James Benedict", "Isaac Stockslager", "Kevin Neal", "Jimmy Shinkle", "Travis Hess"];
    assert.equal(
      techs.some((tech) => dropped.includes(tech.name)),
      false,
    );
    assert.deepEqual(
      techs.filter((tech) => tech.clockedHours >= 14).map((tech) => tech.id),
      [],
    );
    assert.deepEqual(
      Object.fromEntries(
        OCTOBER_22_REPORTS.map((report) => [
          report.shopId,
          {
            techs: report.technicians.length,
            findings: report.findings.length,
            suggestions: requiredDecisionFindingIds(OCTOBER_22_REPORTS, { day: report.day, shopId: report.shopId }).length,
          },
        ]),
      ),
      {
        dayton: { techs: 8, findings: 120, suggestions: 12 },
        covington: { techs: 5, findings: 60, suggestions: 7 },
        greenville: { techs: 5, findings: 76, suggestions: 2 },
        springfield: { techs: 4, findings: 46, suggestions: 15 },
        columbus: { techs: 4, findings: 24, suggestions: 2 },
      },
    );
    assert.equal(
      OCTOBER_22_REPORTS.some((report) => report.findings.some((finding) => finding.minutes >= 24 * 60)),
      false,
    );
    assert.equal(
      OCTOBER_22_REPORTS.flatMap((report) => report.findings).filter((finding) => finding.forgotClockOut).length,
      0,
    );
    assertReportShape(OCTOBER_22_REPORTS);
  });

  it("keeps Chris Clark and Jeff Haney on Dayton and leaves covered Non-Pro off the suggestion list", () => {
    assert.equal(
      OCTOBER_22_REPORTS.some((report) => report.technicians.some((tech) => tech.id === "travis-hess")),
      false,
    );
    assert.equal(
      OCTOBER_22_REPORTS.some((report) => report.shopId === "mobile"),
      false,
    );
    const dayton = OCTOBER_22_REPORTS.find((report) => report.shopId === "dayton");
    const haney = dayton?.technicians.find((tech) => tech.id === "jeff-haney");
    const clark = dayton?.technicians.find((tech) => tech.id === "chris-clark");
    assert.equal(haney?.soHours, 6.97);
    assert.equal(haney?.clockedHours, 9.03);
    assert.equal(clark?.soHours, 7.65);
    assert.equal(clark?.clockedHours, 8.25);
    assert.equal(
      OCTOBER_22_REPORTS.some((report) => report.technicians.some((tech) => tech.id === "jeff-haney" && tech.shopId !== "dayton")),
      false,
    );
    assert.equal(
      OCTOBER_22_REPORTS.some((report) => report.technicians.some((tech) => tech.id === "chris-clark" && tech.shopId !== "dayton")),
      false,
    );
    assert.equal(
      dayton?.findings.some((finding) => finding.techId === "jeff-haney" && finding.start === "07:06"),
      false,
    );
    assert.equal(
      dayton?.findings.some((finding) => finding.techId === "chris-clark" && finding.start === "07:02"),
      false,
    );
    const haneyMeeting = dayton?.findings.find((finding) => finding.techId === "jeff-haney" && finding.start === "07:21");
    assert.ok(haneyMeeting?.nonPro);
    assert.equal(haneyMeeting?.recommendation, null);
    const coveredMeeting = dayton?.findings.find((finding) => finding.techId === "jeff-haney" && finding.start === "11:38");
    assert.equal(coveredMeeting?.notAGap, true);
    assert.equal(coveredMeeting?.recommendation, null);
    assert.equal(coveredMeeting?.suggested, "Covered by Non-Pro. No edit.");
    const covington = OCTOBER_22_REPORTS.find((report) => report.shopId === "covington");
    const henry = covington?.technicians.find((tech) => tech.id === "paul-henry");
    assert.equal(henry?.soHours, 6.04);
    assert.equal(henry?.clockedHours, 6.42);
    assert.equal(
      OCTOBER_22_REPORTS.some((report) => report.technicians.some((tech) => tech.id === "paul-henry" && tech.shopId !== "covington")),
      false,
    );
    const waiting = covington?.findings.find((finding) => finding.techId === "paul-henry" && finding.start === "15:40");
    assert.equal(waiting?.recommendation, null);
    assert.equal(waiting?.nonPro, undefined);
    assert.equal(waiting?.suggested, "Non-Pro “Waiting on job”. That stretch stays off billable service-order time.");
    const waitingLater = covington?.findings.find((finding) => finding.techId === "paul-henry" && finding.start === "16:21");
    assert.equal(waitingLater?.recommendation, null);
    assert.equal(waitingLater?.nonPro, undefined);
    assert.equal(waitingLater?.suggested, "Non-Pro “Waiting on job”. That stretch stays off billable service-order time.");
    const greenville = OCTOBER_22_REPORTS.find((report) => report.shopId === "greenville");
    const waitingOnJob = greenville?.findings.find((finding) => finding.techId === "jack-eversole" && finding.start === "07:01");
    assert.equal(waitingOnJob?.recommendation, null);
    assert.equal(waitingOnJob?.nonPro, undefined);
    assert.equal(waitingOnJob?.suggested, "Non-Pro “Waiting on job/cleaning up”. That stretch stays off billable service-order time.");
    const cleanup = greenville?.findings.find((finding) => finding.techId === "kyle-hickman" && finding.start === "16:46");
    assert.equal(cleanup?.notAGap, true);
    assert.equal(cleanup?.recommendation, null);
    assert.equal(cleanup?.suggested, "Covered by Non-Pro. No edit.");
    const springfield = OCTOBER_22_REPORTS.find((report) => report.shopId === "springfield");
    const peak = springfield?.findings.filter((finding) => finding.techId === "gary-evans" && finding.nonPro) ?? [];
    assert.deepEqual(
      peak.map((finding) => finding.start),
      ["08:49", "13:17", "13:36"],
    );
    assert.ok(peak.every((finding) => finding.recommendation == null));
  });
});

describe("October 23 download", () => {
  it("keeps the Friday October 23 Details List download, including Travis Hess’s 24-hour placeholder", () => {
    const csv = readFileSync("data/fullbay-timesheets/timesheets-download-2026-10-23.csv", "utf8");
    assert.equal(csv, FRIDAY_OCTOBER_23_DETAILS_CSV);
    const file = parseDetailsListCsv(csv, fridayOctober23);
    assert.equal(file.date, fridayOctober23);
    assert.equal(file.rows.length, 330);
    const byShop = new Map<string, number>();
    for (const record of file.rows) byShop.set(record.shop, (byShop.get(record.shop) ?? 0) + 1);
    assert.equal(byShop.get("The Service Company - Dayton (D)"), 118);
    assert.equal(byShop.get("The Service Company - Covington (C)"), 75);
    assert.equal(byShop.get("The Service Company - Greenville (G)"), 63);
    assert.equal(byShop.get("The Service Company - Columbus (CL)"), 38);
    assert.equal(byShop.get("The Service Company - Springfield (S)"), 33);
    assert.equal(byShop.get("The Service Company-Mobile Units (M)"), 3);
    const travis = file.rows.filter((record) => record.employee === "Travis Hess");
    assert.equal(travis.length, 1);
    assert.equal(travis[0]?.clock_in, "12:00:00AM 10/23/2026");
    assert.equal(travis[0]?.clock_out, "12:00:00AM 10/24/2026");
    assert.equal(travis[0]?.hours, 24);
    assert.equal(travis[0]?.clock_in_activity, "Inactive");
    assert.equal(travis[0]?.so_complaint, "");
    const overnight = file.rows.filter((record) => record.clock_out.includes("10/24/2026"));
    assert.deepEqual(
      overnight.map((record) => record.employee),
      ["Travis Hess"],
    );
    const kevin = file.rows.filter((record) => record.employee === "Kevin Neal");
    assert.equal(kevin.length, 2);
    assert.ok(kevin.every((record) => record.so_complaint === ""));
    assert.equal(
      kevin.reduce((sum, record) => sum + record.hours, 0),
      9.73,
    );
    const flora = file.rows.filter((record) => record.employee === "Thomas Flora" && record.so_complaint.trim());
    assert.equal(flora.length, 2);
    assert.equal(
      flora.reduce((sum, record) => sum + record.hours, 0),
      1.08,
    );
    const mobile = file.rows.filter((record) => record.shop === "The Service Company-Mobile Units (M)");
    assert.equal(mobile.length, 3);
    assert.ok(mobile.every((record) => record.so_complaint === ""));
    assert.ok(mobile.some((record) => record.employee === "Chris Clark" && record.clock_in_activity === "Shop Meeting"));
    assert.ok(mobile.some((record) => record.employee === "Chris Clark" && record.hours === 0));
    assert.ok(mobile.some((record) => record.employee === "Jeff Haney" && record.clock_in_activity === "Shop Meeting"));
    const mike = file.rows.filter((record) => record.employee === "Mike Wooten");
    assert.equal(mike.length, 3);
    assert.equal(mike.filter((record) => record.shop.includes("Springfield") && record.so_complaint === "").length, 1);
    assert.ok(mike.filter((record) => record.so_complaint.trim()).every((record) => record.so_complaint.startsWith("D-89709")));
  });

  it("adds Friday October 23 without replacing the earlier loaded days", () => {
    assert.equal(SEED.filter((report) => report.day === "2026-10-02").length, OCTOBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === "2026-10-03").length, OCTOBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === monday).length, OCTOBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesday).length, OCTOBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesday).length, OCTOBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursday).length, OCTOBER_8_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober9).length, OCTOBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober10).length, OCTOBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober12).length, OCTOBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober13).length, OCTOBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober14).length, OCTOBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober15).length, OCTOBER_15_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober16).length, OCTOBER_16_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober17).length, OCTOBER_17_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober19).length, OCTOBER_19_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober20).length, OCTOBER_20_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober21).length, OCTOBER_21_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober22).length, OCTOBER_22_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober23).length, OCTOBER_23_REPORTS.length);
    assert.equal(SEED.some((report) => report.day === "2026-10-11"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-18"), false);
  });

  it("builds Friday October 23 for the shops with service-order time, without foremen, the placeholder, or zero-SO techs", () => {
    assert.deepEqual(
      OCTOBER_23_REPORTS.map((report) => report.shopId),
      ["dayton", "covington", "greenville", "springfield", "columbus"],
    );
    assert.ok(OCTOBER_23_REPORTS.every((report) => report.day === fridayOctober23));
    assert.deepEqual(namesOn(OCTOBER_23_REPORTS, "dayton"), [
      "Brayden Mapp",
      "Chris Clark",
      "Colby Purvis",
      "Cole Lozan",
      "Jeff Haney",
      "Mike Wooten",
      "Nick Sontag",
      "Tanveer Dhaliwal",
      "Zach Spencer",
    ]);
    assert.deepEqual(namesOn(OCTOBER_23_REPORTS, "covington"), ["Anthony Montgomery", "Dane Shelton", "Kody Peters", "Oliver Todd", "Paul Henry"]);
    assert.deepEqual(namesOn(OCTOBER_23_REPORTS, "greenville"), ["Cody Kester", "David Johnson", "Gage Wills", "Jack Eversole", "Kyle Hickman"]);
    assert.deepEqual(namesOn(OCTOBER_23_REPORTS, "springfield"), ["Chris Queary", "Gary Evans", "John Spichty"]);
    assert.deepEqual(namesOn(OCTOBER_23_REPORTS, "columbus"), ["Derek Roby", "Griffin Davis", "Justin Winner", "Stephen Hill"]);
    assert.equal(namesOn(OCTOBER_23_REPORTS, "mobile").length, 0);
    const techs = OCTOBER_23_REPORTS.flatMap((report) => report.technicians);
    assert.equal(techs.length, 26);
    const dropped = ["Thomas Flora", "James Benedict", "Isaac Stockslager", "Kevin Neal", "Jimmy Shinkle", "Travis Hess"];
    assert.equal(
      techs.some((tech) => dropped.includes(tech.name)),
      false,
    );
    assert.deepEqual(
      techs.filter((tech) => tech.clockedHours >= 14).map((tech) => tech.id),
      [],
    );
    assert.deepEqual(
      Object.fromEntries(
        OCTOBER_23_REPORTS.map((report) => [
          report.shopId,
          {
            techs: report.technicians.length,
            findings: report.findings.length,
            suggestions: requiredDecisionFindingIds(OCTOBER_23_REPORTS, { day: report.day, shopId: report.shopId }).length,
          },
        ]),
      ),
      {
        dayton: { techs: 9, findings: 119, suggestions: 10 },
        covington: { techs: 5, findings: 64, suggestions: 8 },
        greenville: { techs: 5, findings: 55, suggestions: 7 },
        springfield: { techs: 3, findings: 32, suggestions: 7 },
        columbus: { techs: 4, findings: 39, suggestions: 5 },
      },
    );
    assert.equal(
      OCTOBER_23_REPORTS.some((report) => report.findings.some((finding) => finding.minutes >= 24 * 60)),
      false,
    );
    assert.equal(
      OCTOBER_23_REPORTS.flatMap((report) => report.findings).filter((finding) => finding.forgotClockOut).length,
      0,
    );
    assertReportShape(OCTOBER_23_REPORTS);
  });

  it("keeps cross-shop punches on the service-order shop and leaves covered Non-Pro off the suggestion list", () => {
    assert.equal(
      OCTOBER_23_REPORTS.some((report) => report.technicians.some((tech) => tech.id === "travis-hess")),
      false,
    );
    assert.equal(
      OCTOBER_23_REPORTS.some((report) => report.shopId === "mobile"),
      false,
    );
    const dayton = OCTOBER_23_REPORTS.find((report) => report.shopId === "dayton");
    const haney = dayton?.technicians.find((tech) => tech.id === "jeff-haney");
    const clark = dayton?.technicians.find((tech) => tech.id === "chris-clark");
    const wooten = dayton?.technicians.find((tech) => tech.id === "mike-wooten");
    assert.equal(haney?.soHours, 8.02);
    assert.equal(haney?.clockedHours, 8.54);
    assert.equal(clark?.soHours, 9.12);
    assert.equal(clark?.clockedHours, 9.28);
    assert.equal(wooten?.soHours, 8.41);
    assert.equal(wooten?.clockedHours, 8.41);
    assert.equal(
      OCTOBER_23_REPORTS.some((report) => report.technicians.some((tech) => tech.id === "jeff-haney" && tech.shopId !== "dayton")),
      false,
    );
    assert.equal(
      OCTOBER_23_REPORTS.some((report) => report.technicians.some((tech) => tech.id === "chris-clark" && tech.shopId !== "dayton")),
      false,
    );
    assert.equal(
      OCTOBER_23_REPORTS.some((report) => report.technicians.some((tech) => tech.id === "mike-wooten" && tech.shopId !== "dayton")),
      false,
    );
    assert.equal(
      dayton?.findings.some((finding) => finding.techId === "jeff-haney" && finding.start === "06:56"),
      false,
    );
    assert.equal(
      dayton?.findings.some((finding) => finding.techId === "chris-clark" && finding.start === "07:01"),
      false,
    );
    const lookAtRpr = dayton?.findings.find((finding) => finding.techId === "cole-lozan" && finding.start === "16:11");
    assert.equal(lookAtRpr?.notAGap, true);
    assert.equal(lookAtRpr?.recommendation, null);
    assert.equal(lookAtRpr?.suggested, "Covered by Non-Pro. No edit.");
    const covington = OCTOBER_23_REPORTS.find((report) => report.shopId === "covington");
    const henry = covington?.technicians.find((tech) => tech.id === "paul-henry");
    assert.equal(henry?.soHours, 7.51);
    assert.equal(henry?.clockedHours, 8.94);
    const henryMeeting = covington?.findings.find((finding) => finding.techId === "paul-henry" && finding.start === "06:57");
    assert.ok(henryMeeting?.nonPro);
    assert.equal(henryMeeting?.recommendation, null);
    const waiting = covington?.findings.find((finding) => finding.techId === "paul-henry" && finding.start === "14:40");
    assert.equal(waiting?.recommendation, null);
    assert.equal(waiting?.nonPro, undefined);
    assert.equal(waiting?.suggested, "Non-Pro “waiting on job”. That stretch stays off billable service-order time.");
    const waitingLater = covington?.findings.find((finding) => finding.techId === "paul-henry" && finding.start === "16:27");
    assert.equal(waitingLater?.recommendation, null);
    assert.equal(waitingLater?.nonPro, undefined);
    assert.equal(waitingLater?.suggested, "Non-Pro “Waiting on job”. That stretch stays off billable service-order time.");
    const springfield = OCTOBER_23_REPORTS.find((report) => report.shopId === "springfield");
    const parts = springfield?.findings.find((finding) => finding.techId === "john-spichty" && finding.start === "09:10");
    assert.equal(parts?.notAGap, true);
    assert.equal(parts?.recommendation, null);
    assert.equal(parts?.suggested, "Covered by Non-Pro. No edit.");
    const stock = springfield?.findings.find((finding) => finding.techId === "john-spichty" && finding.start === "12:41");
    assert.ok(stock?.nonPro);
    assert.equal(stock?.recommendation, null);
    const trash = springfield?.findings.find((finding) => finding.techId === "john-spichty" && finding.start === "16:40");
    assert.ok(trash?.nonPro);
    assert.equal(trash?.end, "16:55");
    assert.equal(trash?.recommendation, null);
    const greenville = OCTOBER_23_REPORTS.find((report) => report.shopId === "greenville");
    const jackMeeting = greenville?.findings.find((finding) => finding.techId === "jack-eversole" && finding.start === "07:01");
    assert.ok(jackMeeting?.nonPro);
    assert.equal(jackMeeting?.recommendation, null);
  });
});

describe("October 24 download", () => {
  it("keeps the Saturday October 24 Details List download, including Travis Hess’s 24-hour placeholder", () => {
    const csv = readFileSync("data/fullbay-timesheets/timesheets-download-2026-10-24.csv", "utf8");
    assert.equal(csv, SATURDAY_OCTOBER_24_DETAILS_CSV);
    const file = parseDetailsListCsv(csv, saturdayOctober24);
    assert.equal(file.date, saturdayOctober24);
    assert.equal(file.rows.length, 44);
    const byShop = new Map<string, number>();
    for (const record of file.rows) byShop.set(record.shop, (byShop.get(record.shop) ?? 0) + 1);
    assert.equal(byShop.get("The Service Company - Covington (C)"), 25);
    assert.equal(byShop.get("The Service Company - Greenville (G)"), 19);
    assert.equal(byShop.get("The Service Company - Dayton (D)"), undefined);
    assert.equal(byShop.get("The Service Company - Springfield (S)"), undefined);
    assert.equal(byShop.get("The Service Company - Columbus (CL)"), undefined);
    assert.equal(byShop.get("The Service Company-Mobile Units (M)"), undefined);
    const travis = file.rows.filter((record) => record.employee === "Travis Hess");
    assert.equal(travis.length, 1);
    assert.equal(travis[0]?.clock_in, "12:00:00AM 10/24/2026");
    assert.equal(travis[0]?.clock_out, "12:00:00AM 10/25/2026");
    assert.equal(travis[0]?.hours, 24);
    assert.equal(travis[0]?.clock_in_activity, "Inactive");
    assert.equal(travis[0]?.so_complaint, "");
    const overnight = file.rows.filter((record) => record.clock_out.includes("10/25/2026"));
    assert.deepEqual(
      overnight.map((record) => record.employee),
      ["Travis Hess"],
    );
    const flora = file.rows.filter((record) => record.employee === "Thomas Flora");
    assert.equal(flora.length, 10);
    const floraOrders = flora.filter((record) => record.so_complaint.trim());
    assert.equal(floraOrders.length, 9);
    assert.equal(
      floraOrders.reduce((sum, record) => sum + record.hours, 0),
      3.85,
    );
    assert.equal(
      flora.filter((record) => record.so_complaint === "").reduce((sum, record) => sum + record.hours, 0),
      5.14,
    );
    assert.ok(flora.every((record) => record.shop.includes("Greenville")));
    const absent = ["James Benedict", "Isaac Stockslager", "Kevin Neal"];
    assert.equal(
      file.rows.some((record) => absent.includes(record.employee)),
      false,
    );
    const zero = file.rows.filter((record) => record.employee === "Paul Henry" && record.hours === 0);
    assert.equal(zero.length, 1);
    assert.equal(zero[0]?.clock_in, "8:23:22AM 10/24/2026");
    assert.equal(zero[0]?.clock_out, "8:23:28AM 10/24/2026");
    assert.ok(zero[0]?.so_complaint.startsWith("G-91027"));
    const waiting = file.rows.filter((record) => record.employee === "Paul Henry" && record.clock_in_activity === "Normal Non Pro");
    assert.equal(waiting.length, 1);
    assert.equal(waiting[0]?.clock_in_comment, "waiting on job");
    assert.equal(waiting[0]?.clock_in, "10:21:33AM 10/24/2026");
    assert.equal(waiting[0]?.clock_out, "10:22:16AM 10/24/2026");
    assert.equal(waiting[0]?.hours, 0.01);
    assert.equal(waiting[0]?.so_complaint, "");
  });

  it("adds Saturday October 24 without replacing the earlier loaded days", () => {
    assert.equal(SEED.filter((report) => report.day === "2026-10-02").length, OCTOBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === "2026-10-03").length, OCTOBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === monday).length, OCTOBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesday).length, OCTOBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesday).length, OCTOBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursday).length, OCTOBER_8_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober9).length, OCTOBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober10).length, OCTOBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober12).length, OCTOBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober13).length, OCTOBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober14).length, OCTOBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober15).length, OCTOBER_15_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober16).length, OCTOBER_16_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober17).length, OCTOBER_17_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober19).length, OCTOBER_19_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober20).length, OCTOBER_20_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober21).length, OCTOBER_21_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober22).length, OCTOBER_22_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober23).length, OCTOBER_23_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober24).length, OCTOBER_24_REPORTS.length);
    assert.equal(SEED.some((report) => report.day === "2026-10-11"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-18"), false);
  });

  it("builds Saturday October 24 for the shops with service-order time, without foremen, the placeholder, or zero-SO techs", () => {
    assert.deepEqual(
      OCTOBER_24_REPORTS.map((report) => report.shopId),
      ["covington", "greenville"],
    );
    assert.ok(OCTOBER_24_REPORTS.every((report) => report.day === saturdayOctober24));
    assert.deepEqual(namesOn(OCTOBER_24_REPORTS, "covington"), ["Dane Shelton", "Kody Peters"]);
    assert.deepEqual(namesOn(OCTOBER_24_REPORTS, "greenville"), ["Paul Henry"]);
    assert.equal(namesOn(OCTOBER_24_REPORTS, "dayton").length, 0);
    assert.equal(namesOn(OCTOBER_24_REPORTS, "springfield").length, 0);
    assert.equal(namesOn(OCTOBER_24_REPORTS, "columbus").length, 0);
    assert.equal(namesOn(OCTOBER_24_REPORTS, "mobile").length, 0);
    const techs = OCTOBER_24_REPORTS.flatMap((report) => report.technicians);
    assert.equal(techs.length, 3);
    const dropped = ["Thomas Flora", "James Benedict", "Isaac Stockslager", "Kevin Neal", "Jimmy Shinkle", "Travis Hess"];
    assert.equal(
      techs.some((tech) => dropped.includes(tech.name)),
      false,
    );
    assert.deepEqual(
      techs.filter((tech) => tech.clockedHours >= 14).map((tech) => tech.id),
      [],
    );
    assert.deepEqual(
      Object.fromEntries(
        OCTOBER_24_REPORTS.map((report) => [
          report.shopId,
          {
            techs: report.technicians.length,
            findings: report.findings.length,
            suggestions: requiredDecisionFindingIds(OCTOBER_24_REPORTS, { day: report.day, shopId: report.shopId }).length,
          },
        ]),
      ),
      {
        covington: { techs: 2, findings: 24, suggestions: 2 },
        greenville: { techs: 1, findings: 6, suggestions: 0 },
      },
    );
    const kody = techs.find((tech) => tech.id === "kody-peters");
    const dane = techs.find((tech) => tech.id === "dane-shelton");
    const paul = techs.find((tech) => tech.id === "paul-henry");
    assert.equal(kody?.clockedHours, 4.93);
    assert.equal(kody?.soHours, 4.91);
    assert.equal(dane?.clockedHours, 4.48);
    assert.equal(dane?.soHours, 4.2);
    assert.equal(paul?.clockedHours, 4.11);
    assert.equal(paul?.soHours, 4.08);
    assert.equal(kody?.shopId, "covington");
    assert.equal(dane?.shopId, "covington");
    assert.equal(paul?.shopId, "greenville");
    assert.equal(
      OCTOBER_24_REPORTS.some((report) => report.findings.some((finding) => finding.minutes >= 24 * 60)),
      false,
    );
    assert.equal(
      OCTOBER_24_REPORTS.flatMap((report) => report.findings).filter((finding) => finding.forgotClockOut).length,
      0,
    );
    assertReportShape(OCTOBER_24_REPORTS);
  });

  it("suggests Dane Shelton’s two Covington gaps and leaves Paul Henry’s short waiting note off the list", () => {
    const covington = OCTOBER_24_REPORTS.find((report) => report.shopId === "covington");
    const key = covington?.findings.find((finding) => finding.techId === "dane-shelton" && finding.start === "09:39");
    assert.equal(key?.end, "09:41");
    assert.equal(key?.minutes, 2);
    assert.equal(key?.recommendation?.orderId, "C-90592");
    assert.equal(key?.recommendation?.summary, "Start C-90592 Remove broken off key fro ... at 9:39 AM instead of 9:41 AM. The timesheet has no service order on this stretch.");
    const tail = covington?.findings.find((finding) => finding.techId === "dane-shelton" && finding.start === "11:30");
    assert.equal(tail?.end, "11:42");
    assert.equal(tail?.minutes, 12);
    assert.equal(tail?.recommendation?.orderId, "C-91051");
    assert.equal(tail?.recommendation?.summary, "Keep C-91051 10/24 Federal Inspection  ... until 11:42 AM. The timesheet has no service order on this stretch.");
    assert.deepEqual(
      requiredDecisionFindingIds(OCTOBER_24_REPORTS, { day: saturdayOctober24, shopId: "covington" }),
      ["2026-10-24-covington-dane-shelton-06", "2026-10-24-covington-dane-shelton-11"],
    );
    const greenville = OCTOBER_24_REPORTS.find((report) => report.shopId === "greenville");
    assert.equal(
      greenville?.findings.some((finding) => finding.techId === "paul-henry" && (finding.nonPro || finding.recommendation)),
      false,
    );
    assert.equal(
      greenville?.findings.some((finding) => finding.start === "10:21"),
      false,
    );
    assert.deepEqual(requiredDecisionFindingIds(OCTOBER_24_REPORTS, { day: saturdayOctober24, shopId: "greenville" }), []);
  });
});

describe("October 26 download", () => {
  it("keeps the Monday October 26 Details List download, including Travis Hess’s 24-hour placeholder", () => {
    const csv = readFileSync("data/fullbay-timesheets/timesheets-download-2026-10-26.csv", "utf8");
    assert.equal(csv, MONDAY_OCTOBER_26_DETAILS_CSV);
    const file = parseDetailsListCsv(csv, mondayOctober26);
    assert.equal(file.date, mondayOctober26);
    assert.equal(file.rows.length, 317);
    const byShop = new Map<string, number>();
    for (const record of file.rows) byShop.set(record.shop, (byShop.get(record.shop) ?? 0) + 1);
    assert.equal(byShop.get("The Service Company - Dayton (D)"), 113);
    assert.equal(byShop.get("The Service Company - Greenville (G)"), 57);
    assert.equal(byShop.get("The Service Company - Columbus (CL)"), 55);
    assert.equal(byShop.get("The Service Company - Covington (C)"), 50);
    assert.equal(byShop.get("The Service Company - Springfield (S)"), 41);
    assert.equal(byShop.get("The Service Company-Mobile Units (M)"), 1);
    const travis = file.rows.filter((record) => record.employee === "Travis Hess");
    assert.equal(travis.length, 1);
    assert.equal(travis[0]?.clock_in, "12:00:00AM 10/26/2026");
    assert.equal(travis[0]?.clock_out, "12:00:00AM 10/27/2026");
    assert.equal(travis[0]?.hours, 24);
    assert.equal(travis[0]?.clock_in_activity, "Inactive");
    assert.equal(travis[0]?.so_complaint, "");
    assert.ok(travis[0]?.shop.includes("Covington"));
    const overnight = file.rows.filter((record) => record.clock_out.includes("10/27/2026") || record.clock_in.includes("10/27/2026"));
    assert.deepEqual(
      overnight.map((record) => record.employee),
      ["Travis Hess"],
    );
    const flora = file.rows.filter((record) => record.employee === "Thomas Flora");
    assert.equal(flora.length, 2);
    assert.ok(flora.every((record) => record.so_complaint === "" && record.shop.includes("Greenville")));
    assert.deepEqual(
      flora.map((record) => record.hours),
      [5.19, 3.91],
    );
    const kevin = file.rows.filter((record) => record.employee === "Kevin Neal");
    assert.equal(kevin.length, 2);
    assert.ok(kevin.every((record) => record.so_complaint === "" && record.shop.includes("Covington")));
    assert.equal(
      kevin.reduce((sum, record) => sum + record.hours, 0),
      10.08,
    );
    const benedict = file.rows.filter((record) => record.employee === "James Benedict");
    assert.equal(benedict.length, 11);
    assert.ok(benedict.every((record) => record.shop.includes("Columbus")));
    const benedictOrders = benedict.filter((record) => record.so_complaint.trim());
    assert.equal(benedictOrders.length, 6);
    assert.equal(
      benedictOrders.reduce((sum, record) => sum + record.hours, 0),
      1.69,
    );
    assert.equal(
      file.rows.some((record) => record.employee === "Isaac Stockslager"),
      false,
    );
    const mobile = file.rows.filter((record) => record.shop === "The Service Company-Mobile Units (M)");
    assert.equal(mobile.length, 1);
    assert.equal(mobile[0]?.employee, "Jeff Haney");
    assert.equal(mobile[0]?.clock_in_activity, "Shop Meeting");
    assert.equal(mobile[0]?.clock_in, "7:02:14AM 10/26/2026");
    assert.equal(mobile[0]?.clock_out, "8:42:12AM 10/26/2026");
    assert.equal(mobile[0]?.hours, 1.67);
    assert.equal(mobile[0]?.so_complaint, "");
    const open = file.rows.filter((record) => record.open_punch);
    assert.equal(open.length, 0);
  });

  it("adds Monday October 26 without replacing the earlier loaded days", () => {
    assert.equal(SEED.filter((report) => report.day === "2026-10-02").length, OCTOBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === "2026-10-03").length, OCTOBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === monday).length, OCTOBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesday).length, OCTOBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesday).length, OCTOBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursday).length, OCTOBER_8_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober9).length, OCTOBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober10).length, OCTOBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober12).length, OCTOBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober13).length, OCTOBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober14).length, OCTOBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober15).length, OCTOBER_15_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober16).length, OCTOBER_16_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober17).length, OCTOBER_17_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober19).length, OCTOBER_19_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober20).length, OCTOBER_20_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober21).length, OCTOBER_21_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober22).length, OCTOBER_22_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober23).length, OCTOBER_23_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober24).length, OCTOBER_24_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober26).length, OCTOBER_26_REPORTS.length);
    assert.equal(SEED.some((report) => report.day === "2026-10-11"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-18"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-25"), false);
  });

  it("builds Monday October 26 for the shops with service-order time, without foremen, the placeholder, or zero-SO techs", () => {
    assert.deepEqual(
      OCTOBER_26_REPORTS.map((report) => report.shopId),
      ["dayton", "covington", "greenville", "springfield", "columbus"],
    );
    assert.ok(OCTOBER_26_REPORTS.every((report) => report.day === mondayOctober26));
    assert.deepEqual(namesOn(OCTOBER_26_REPORTS, "dayton"), [
      "Brayden Mapp",
      "Chris Clark",
      "Colby Purvis",
      "Cole Lozan",
      "Jeff Haney",
      "Nick Sontag",
      "Zach Spencer",
    ]);
    assert.deepEqual(namesOn(OCTOBER_26_REPORTS, "covington"), ["Anthony Montgomery", "Dane Shelton", "Oliver Todd"]);
    assert.deepEqual(namesOn(OCTOBER_26_REPORTS, "greenville"), ["Cody Kester", "David Johnson", "Gage Wills", "Jack Eversole", "Kyle Hickman", "Paul Henry"]);
    assert.deepEqual(namesOn(OCTOBER_26_REPORTS, "springfield"), ["Chris Queary", "Gary Evans", "John Spichty", "Mike Wooten"]);
    assert.deepEqual(namesOn(OCTOBER_26_REPORTS, "columbus"), ["Derek Roby", "Griffin Davis", "Justin Winner", "Stephen Hill"]);
    assert.equal(namesOn(OCTOBER_26_REPORTS, "mobile").length, 0);
    const techs = OCTOBER_26_REPORTS.flatMap((report) => report.technicians);
    assert.equal(techs.length, 24);
    const dropped = ["Thomas Flora", "James Benedict", "Isaac Stockslager", "Kevin Neal", "Jimmy Shinkle", "Travis Hess"];
    assert.equal(
      techs.some((tech) => dropped.includes(tech.name)),
      false,
    );
    assert.deepEqual(
      techs.filter((tech) => tech.clockedHours >= 14).map((tech) => tech.id),
      [],
    );
    assert.deepEqual(
      Object.fromEntries(
        OCTOBER_26_REPORTS.map((report) => [
          report.shopId,
          {
            techs: report.technicians.length,
            findings: report.findings.length,
            suggestions: requiredDecisionFindingIds(OCTOBER_26_REPORTS, { day: report.day, shopId: report.shopId }).length,
          },
        ]),
      ),
      {
        dayton: { techs: 7, findings: 109, suggestions: 9 },
        covington: { techs: 3, findings: 51, suggestions: 7 },
        greenville: { techs: 6, findings: 53, suggestions: 4 },
        springfield: { techs: 4, findings: 47, suggestions: 13 },
        columbus: { techs: 4, findings: 43, suggestions: 3 },
      },
    );
    const gary = techs.find((tech) => tech.id === "gary-evans");
    assert.equal(gary?.shopId, "springfield");
    assert.equal(gary?.clockedHours, 12.03);
    assert.equal(gary?.soHours, 6.33);
    assert.equal(
      OCTOBER_26_REPORTS.some((report) => report.findings.some((finding) => finding.minutes >= 24 * 60)),
      false,
    );
    assert.equal(
      OCTOBER_26_REPORTS.flatMap((report) => report.findings).filter((finding) => finding.forgotClockOut).length,
      0,
    );
    assertReportShape(OCTOBER_26_REPORTS);
  });

  it("keeps cross-shop punches on the service-order shop and leaves covered Non-Pro off the suggestion list", () => {
    assert.equal(
      OCTOBER_26_REPORTS.some((report) => report.technicians.some((tech) => tech.id === "travis-hess")),
      false,
    );
    assert.equal(
      OCTOBER_26_REPORTS.some((report) => report.shopId === "mobile"),
      false,
    );
    const dayton = OCTOBER_26_REPORTS.find((report) => report.shopId === "dayton");
    const haney = dayton?.technicians.find((tech) => tech.id === "jeff-haney");
    assert.equal(haney?.soHours, 7.03);
    assert.equal(haney?.clockedHours, 7.45);
    assert.equal(
      OCTOBER_26_REPORTS.some((report) => report.technicians.some((tech) => tech.id === "jeff-haney" && tech.shopId !== "dayton")),
      false,
    );
    assert.equal(
      dayton?.findings.some((finding) => finding.techId === "jeff-haney" && finding.start === "07:02"),
      false,
    );
    const haneyMeeting = dayton?.findings.find((finding) => finding.techId === "jeff-haney" && finding.start === "11:57");
    assert.equal(haneyMeeting?.notAGap, true);
    assert.equal(haneyMeeting?.recommendation, null);
    assert.equal(haneyMeeting?.suggested, "Covered by Non-Pro. No edit.");
    const clarkMeeting = dayton?.findings.find((finding) => finding.techId === "chris-clark" && finding.start === "07:06");
    assert.ok(clarkMeeting?.nonPro);
    assert.equal(clarkMeeting?.end, "07:39");
    assert.equal(clarkMeeting?.minutes, 33);
    assert.equal(clarkMeeting?.recommendation, null);
    const clarkCovered = dayton?.findings.find((finding) => finding.techId === "chris-clark" && finding.start === "07:47");
    assert.equal(clarkCovered?.notAGap, true);
    assert.equal(clarkCovered?.recommendation, null);
    assert.equal(clarkCovered?.suggested, "Covered by Non-Pro. No edit.");
    const helping = dayton?.findings.find((finding) => finding.techId === "nick-sontag" && finding.start === "07:06");
    assert.ok(helping?.nonPro);
    assert.equal(helping?.end, "07:28");
    assert.equal(helping?.minutes, 22);
    assert.equal(helping?.recommendation, null);
    assert.equal(helping?.suggested, "Review. Non-Pro attendance may or may not be valid.");
    const springfield = OCTOBER_26_REPORTS.find((report) => report.shopId === "springfield");
    const cleanup = springfield?.findings.find((finding) => finding.techId === "mike-wooten" && finding.start === "11:51");
    assert.ok(cleanup?.nonPro);
    assert.equal(cleanup?.end, "16:26");
    assert.equal(cleanup?.minutes, 275);
    assert.equal(cleanup?.recommendation, null);
    const radiatorGap = springfield?.findings.find((finding) => finding.techId === "gary-evans" && finding.start === "07:54");
    assert.equal(radiatorGap?.minutes, 109);
    assert.equal(radiatorGap?.recommendation?.orderId, "S-91320");
    const radiatorTail = springfield?.findings.find((finding) => finding.techId === "gary-evans" && finding.start === "10:18");
    assert.equal(radiatorTail?.minutes, 111);
    assert.equal(radiatorTail?.end, "12:09");
    assert.equal(radiatorTail?.recommendation?.orderId, "S-91320");
    const turbo = springfield?.findings.find((finding) => finding.techId === "gary-evans" && finding.start === "15:02");
    assert.equal(turbo?.minutes, 76);
    assert.equal(turbo?.recommendation?.orderId, "S-91289");
    const daytonSuggestions = requiredDecisionFindingIds(OCTOBER_26_REPORTS, { day: mondayOctober26, shopId: "dayton" });
    assert.equal(daytonSuggestions.includes(haneyMeeting?.id ?? ""), false);
    assert.equal(daytonSuggestions.includes(clarkCovered?.id ?? ""), false);
    assert.equal(daytonSuggestions.includes(clarkMeeting?.id ?? ""), true);
    assert.equal(daytonSuggestions.includes(helping?.id ?? ""), true);
  });
});

describe("October 27 download", () => {
  it("keeps the Tuesday October 27 Details List download, including Travis Hess’s 24-hour placeholder", () => {
    const csv = readFileSync("data/fullbay-timesheets/timesheets-download-2026-10-27.csv", "utf8");
    assert.equal(csv, TUESDAY_OCTOBER_27_DETAILS_CSV);
    const file = parseDetailsListCsv(csv, tuesdayOctober27);
    assert.equal(file.date, tuesdayOctober27);
    assert.equal(file.rows.length, 372);
    const byShop = new Map<string, number>();
    for (const record of file.rows) byShop.set(record.shop, (byShop.get(record.shop) ?? 0) + 1);
    assert.equal(byShop.get("The Service Company - Dayton (D)"), 123);
    assert.equal(byShop.get("The Service Company - Springfield (S)"), 69);
    assert.equal(byShop.get("The Service Company - Covington (C)"), 66);
    assert.equal(byShop.get("The Service Company - Greenville (G)"), 61);
    assert.equal(byShop.get("The Service Company - Columbus (CL)"), 52);
    assert.equal(byShop.get("The Service Company-Mobile Units (M)"), 1);
    const travis = file.rows.filter((record) => record.employee === "Travis Hess");
    assert.equal(travis.length, 1);
    assert.equal(travis[0]?.clock_in, "12:00:00AM 10/27/2026");
    assert.equal(travis[0]?.clock_out, "12:00:00AM 10/28/2026");
    assert.equal(travis[0]?.hours, 24);
    assert.equal(travis[0]?.clock_in_activity, "Inactive");
    assert.equal(travis[0]?.so_complaint, "");
    assert.ok(travis[0]?.shop.includes("Covington"));
    const overnight = file.rows.filter((record) => record.clock_out.includes("10/28/2026") || record.clock_in.includes("10/28/2026"));
    assert.deepEqual(
      overnight.map((record) => record.employee),
      ["Travis Hess"],
    );
    const flora = file.rows.filter((record) => record.employee === "Thomas Flora");
    assert.equal(flora.length, 2);
    assert.ok(flora.every((record) => record.so_complaint === "" && record.shop.includes("Greenville")));
    assert.deepEqual(
      flora.map((record) => record.hours),
      [5.01, 3.97],
    );
    const kevin = file.rows.filter((record) => record.employee === "Kevin Neal");
    assert.equal(kevin.length, 3);
    assert.ok(kevin.every((record) => record.shop.includes("Covington")));
    const kevinOrders = kevin.filter((record) => record.so_complaint.trim());
    assert.equal(kevinOrders.length, 1);
    assert.equal(kevinOrders[0]?.hours, 0);
    assert.match(kevinOrders[0]?.so_complaint ?? "", /^C-90899 /);
    assert.equal(
      kevin.filter((record) => !record.so_complaint.trim()).reduce((sum, record) => sum + record.hours, 0),
      9.73,
    );
    const benedict = file.rows.filter((record) => record.employee === "James Benedict");
    assert.equal(benedict.length, 4);
    assert.ok(benedict.every((record) => record.shop.includes("Columbus")));
    const benedictOrders = benedict.filter((record) => record.so_complaint.trim());
    assert.equal(benedictOrders.length, 2);
    assert.ok(benedictOrders.every((record) => record.so_complaint.startsWith("CL-91260")));
    assert.equal(
      benedictOrders.reduce((sum, record) => sum + record.hours, 0),
      1.16,
    );
    assert.equal(
      file.rows.some((record) => record.employee === "Isaac Stockslager"),
      false,
    );
    const mobile = file.rows.filter((record) => record.shop === "The Service Company-Mobile Units (M)");
    assert.equal(mobile.length, 1);
    assert.equal(mobile[0]?.employee, "Jeff Haney");
    assert.equal(mobile[0]?.clock_in_activity, "Shop Meeting");
    assert.equal(mobile[0]?.clock_in, "7:05:29AM 10/27/2026");
    assert.equal(mobile[0]?.clock_out, "8:16:41AM 10/27/2026");
    assert.equal(mobile[0]?.hours, 1.19);
    assert.equal(mobile[0]?.so_complaint, "");
    const open = file.rows.filter((record) => record.open_punch);
    assert.equal(open.length, 0);
  });

  it("adds Tuesday October 27 without replacing the earlier loaded days", () => {
    assert.equal(SEED.filter((report) => report.day === "2026-10-02").length, OCTOBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === "2026-10-03").length, OCTOBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === monday).length, OCTOBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesday).length, OCTOBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesday).length, OCTOBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursday).length, OCTOBER_8_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober9).length, OCTOBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober10).length, OCTOBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober12).length, OCTOBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober13).length, OCTOBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober14).length, OCTOBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober15).length, OCTOBER_15_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober16).length, OCTOBER_16_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober17).length, OCTOBER_17_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober19).length, OCTOBER_19_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober20).length, OCTOBER_20_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober21).length, OCTOBER_21_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober22).length, OCTOBER_22_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober23).length, OCTOBER_23_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober24).length, OCTOBER_24_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober26).length, OCTOBER_26_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober27).length, OCTOBER_27_REPORTS.length);
    assert.equal(SEED.some((report) => report.day === "2026-10-11"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-18"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-25"), false);
  });

  it("builds Tuesday October 27 for the shops with service-order time, without foremen, the placeholder, or zero-SO techs", () => {
    assert.deepEqual(
      OCTOBER_27_REPORTS.map((report) => report.shopId),
      ["dayton", "covington", "greenville", "springfield", "columbus"],
    );
    assert.ok(OCTOBER_27_REPORTS.every((report) => report.day === tuesdayOctober27));
    assert.deepEqual(namesOn(OCTOBER_27_REPORTS, "dayton"), [
      "Brayden Mapp",
      "Chris Clark",
      "Colby Purvis",
      "Cole Lozan",
      "Jeff Haney",
      "Nick Sontag",
      "Tanveer Dhaliwal",
      "Zach Spencer",
    ]);
    assert.deepEqual(namesOn(OCTOBER_27_REPORTS, "covington"), ["Anthony Montgomery", "Cline Wirick", "Dane Shelton", "Joe Hueber", "Kody Peters", "Oliver Todd"]);
    assert.deepEqual(namesOn(OCTOBER_27_REPORTS, "greenville"), ["Cody Kester", "David Johnson", "Gage Wills", "Jack Eversole", "Kyle Hickman", "Paul Henry"]);
    assert.deepEqual(namesOn(OCTOBER_27_REPORTS, "springfield"), ["Chris Queary", "Gary Evans", "John Spichty", "Mike Wooten"]);
    assert.deepEqual(namesOn(OCTOBER_27_REPORTS, "columbus"), ["Derek Roby", "Griffin Davis", "Justin Winner", "Stephen Hill"]);
    assert.equal(namesOn(OCTOBER_27_REPORTS, "mobile").length, 0);
    const techs = OCTOBER_27_REPORTS.flatMap((report) => report.technicians);
    assert.equal(techs.length, 28);
    const dropped = ["Thomas Flora", "James Benedict", "Isaac Stockslager", "Kevin Neal", "Jimmy Shinkle", "Travis Hess"];
    assert.equal(
      techs.some((tech) => dropped.includes(tech.name)),
      false,
    );
    assert.deepEqual(
      techs.filter((tech) => tech.clockedHours >= 14).map((tech) => tech.id),
      [],
    );
    assert.deepEqual(
      Object.fromEntries(
        OCTOBER_27_REPORTS.map((report) => [
          report.shopId,
          {
            techs: report.technicians.length,
            findings: report.findings.length,
            suggestions: requiredDecisionFindingIds(OCTOBER_27_REPORTS, { day: report.day, shopId: report.shopId }).length,
          },
        ]),
      ),
      {
        dayton: { techs: 8, findings: 122, suggestions: 12 },
        covington: { techs: 6, findings: 61, suggestions: 5 },
        greenville: { techs: 6, findings: 56, suggestions: 5 },
        springfield: { techs: 4, findings: 77, suggestions: 23 },
        columbus: { techs: 4, findings: 47, suggestions: 3 },
      },
    );
    const queary = techs.find((tech) => tech.id === "chris-queary");
    assert.equal(queary?.shopId, "springfield");
    assert.equal(queary?.clockedHours, 10.02);
    assert.equal(queary?.soHours, 7.98);
    const cody = techs.find((tech) => tech.id === "cody-kester");
    assert.equal(cody?.clockedHours, 8.84);
    assert.equal(cody?.soHours, 8.85);
    assert.equal(
      OCTOBER_27_REPORTS.some((report) => report.findings.some((finding) => finding.minutes >= 24 * 60)),
      false,
    );
    assert.equal(
      OCTOBER_27_REPORTS.flatMap((report) => report.findings).filter((finding) => finding.forgotClockOut).length,
      0,
    );
    assertReportShape(OCTOBER_27_REPORTS);
  });

  it("keeps the Mobile shop meeting off Dayton and leaves covered or waiting punches off the suggestion list", () => {
    assert.equal(
      OCTOBER_27_REPORTS.some((report) => report.technicians.some((tech) => tech.id === "travis-hess")),
      false,
    );
    assert.equal(
      OCTOBER_27_REPORTS.some((report) => report.shopId === "mobile"),
      false,
    );
    const multiShop = OCTOBER_27_REPORTS.flatMap((report) => report.technicians.map((tech) => tech.name));
    assert.equal(new Set(multiShop).size, multiShop.length);
    const dayton = OCTOBER_27_REPORTS.find((report) => report.shopId === "dayton");
    const haney = dayton?.technicians.find((tech) => tech.id === "jeff-haney");
    assert.equal(haney?.soHours, 7.45);
    assert.equal(haney?.clockedHours, 8.68);
    assert.equal(
      OCTOBER_27_REPORTS.some((report) => report.technicians.some((tech) => tech.id === "jeff-haney" && tech.shopId !== "dayton")),
      false,
    );
    assert.equal(
      dayton?.findings.some((finding) => finding.techId === "jeff-haney" && finding.start === "07:05"),
      false,
    );
    const coveredMeetings = ["09:39", "09:49", "11:48"].map((start) =>
      dayton?.findings.find((finding) => finding.techId === "jeff-haney" && finding.start === start && finding.notAGap),
    );
    for (const meeting of coveredMeetings) {
      assert.equal(meeting?.notAGap, true);
      assert.equal(meeting?.recommendation, null);
      assert.equal(meeting?.suggested, "Covered by Non-Pro. No edit.");
    }
    const clarkMeeting = dayton?.findings.find((finding) => finding.techId === "chris-clark" && finding.start === "07:04");
    assert.ok(clarkMeeting?.nonPro);
    assert.equal(clarkMeeting?.end, "07:36");
    assert.equal(clarkMeeting?.minutes, 32);
    assert.equal(clarkMeeting?.recommendation, null);
    const springfield = OCTOBER_27_REPORTS.find((report) => report.shopId === "springfield");
    const cleaning = springfield?.findings.find((finding) => finding.techId === "john-spichty" && finding.start === "08:56");
    assert.ok(cleaning?.nonPro);
    assert.equal(cleaning?.end, "11:23");
    assert.equal(cleaning?.minutes, 147);
    const cleanup = springfield?.findings.find((finding) => finding.techId === "john-spichty" && finding.start === "13:26");
    assert.ok(cleanup?.nonPro);
    assert.equal(cleanup?.minutes, 29);
    const clean = springfield?.findings.find((finding) => finding.techId === "mike-wooten" && finding.start === "09:14");
    assert.ok(clean?.nonPro);
    assert.equal(clean?.minutes, 105);
    const parts = springfield?.findings.find((finding) => finding.techId === "mike-wooten" && finding.start === "11:01");
    assert.ok(parts?.nonPro);
    assert.equal(parts?.minutes, 23);
    const lookOver = springfield?.findings.find((finding) => finding.techId === "mike-wooten" && finding.start === "13:02");
    assert.ok(lookOver?.nonPro);
    assert.equal(lookOver?.end, "14:50");
    assert.equal(lookOver?.minutes, 108);
    const greenville = OCTOBER_27_REPORTS.find((report) => report.shopId === "greenville");
    const shortWait = greenville?.findings.find((finding) => finding.techId === "paul-henry" && finding.start === "13:42");
    assert.equal(shortWait, undefined);
    const waiting = greenville?.findings.find((finding) => finding.techId === "paul-henry" && finding.start === "15:58");
    assert.equal(waiting?.end, "16:23");
    assert.equal(waiting?.minutes, 25);
    assert.equal(waiting?.recommendation, null);
    assert.equal(waiting?.nonPro, undefined);
    assert.match(waiting?.suggested ?? "", /Waiting on job/);
    assert.match(waiting?.suggested ?? "", /stays off billable/);
    const suggestions = requiredDecisionFindingIds(OCTOBER_27_REPORTS, { day: tuesdayOctober27, shopId: "greenville" });
    assert.equal(suggestions.includes(waiting?.id ?? ""), false);
    const daytonSuggestions = requiredDecisionFindingIds(OCTOBER_27_REPORTS, { day: tuesdayOctober27, shopId: "dayton" });
    assert.equal(daytonSuggestions.includes(clarkMeeting?.id ?? ""), true);
    for (const meeting of coveredMeetings) assert.equal(daytonSuggestions.includes(meeting?.id ?? ""), false);
    const springfieldSuggestions = requiredDecisionFindingIds(OCTOBER_27_REPORTS, { day: tuesdayOctober27, shopId: "springfield" });
    assert.equal(springfieldSuggestions.includes(cleaning?.id ?? ""), true);
    assert.equal(springfieldSuggestions.includes(lookOver?.id ?? ""), true);
  });
});

describe("October 28 download", () => {
  it("keeps the Wednesday October 28 Details List download, including Travis Hess’s 24-hour placeholder", () => {
    const csv = readFileSync("data/fullbay-timesheets/timesheets-download-2026-10-28.csv", "utf8");
    assert.equal(csv, WEDNESDAY_OCTOBER_28_DETAILS_CSV);
    const file = parseDetailsListCsv(csv, wednesdayOctober28);
    assert.equal(file.date, wednesdayOctober28);
    assert.equal(file.rows.length, 351);
    const byShop = new Map<string, number>();
    for (const record of file.rows) byShop.set(record.shop, (byShop.get(record.shop) ?? 0) + 1);
    assert.equal(byShop.get("The Service Company - Dayton (D)"), 125);
    assert.equal(byShop.get("The Service Company - Greenville (G)"), 71);
    assert.equal(byShop.get("The Service Company - Covington (C)"), 69);
    assert.equal(byShop.get("The Service Company - Columbus (CL)"), 44);
    assert.equal(byShop.get("The Service Company - Springfield (S)"), 41);
    assert.equal(byShop.get("The Service Company-Mobile Units (M)"), 1);
    const travis = file.rows.filter((record) => record.employee === "Travis Hess");
    assert.equal(travis.length, 1);
    assert.equal(travis[0]?.clock_in, "12:00:00AM 10/28/2026");
    assert.equal(travis[0]?.clock_out, "12:00:00AM 10/29/2026");
    assert.equal(travis[0]?.hours, 24);
    assert.equal(travis[0]?.clock_in_activity, "Inactive");
    assert.equal(travis[0]?.so_complaint, "");
    assert.ok(travis[0]?.shop.includes("Covington"));
    const overnight = file.rows.filter((record) => record.clock_out.includes("10/29/2026") || record.clock_in.includes("10/29/2026"));
    assert.deepEqual(
      overnight.map((record) => record.employee),
      ["Travis Hess"],
    );
    const flora = file.rows.filter((record) => record.employee === "Thomas Flora");
    assert.equal(flora.length, 4);
    assert.ok(flora.every((record) => record.shop.includes("Greenville")));
    assert.equal(
      flora.filter((record) => !record.so_complaint.trim()).reduce((sum, record) => sum + record.hours, 0),
      9.14,
    );
    const floraOrders = flora.filter((record) => record.so_complaint.trim());
    assert.equal(floraOrders.length, 2);
    assert.equal(
      floraOrders.reduce((sum, record) => sum + record.hours, 0),
      1.04,
    );
    assert.match(floraOrders[0]?.so_complaint ?? "", /^G-91301 /);
    assert.match(floraOrders[1]?.so_complaint ?? "", /^G-91318 /);
    const kevin = file.rows.filter((record) => record.employee === "Kevin Neal");
    assert.equal(kevin.length, 3);
    assert.ok(kevin.every((record) => record.shop.includes("Covington")));
    const kevinOrders = kevin.filter((record) => record.so_complaint.trim());
    assert.equal(kevinOrders.length, 1);
    assert.equal(kevinOrders[0]?.hours, 0);
    assert.match(kevinOrders[0]?.so_complaint ?? "", /^C-90899 /);
    assert.equal(
      kevin.filter((record) => !record.so_complaint.trim()).reduce((sum, record) => sum + record.hours, 0),
      10.17,
    );
    const benedict = file.rows.filter((record) => record.employee === "James Benedict");
    assert.equal(benedict.length, 12);
    assert.ok(benedict.every((record) => record.shop.includes("Columbus")));
    const benedictOrders = benedict.filter((record) => record.so_complaint.trim());
    assert.equal(benedictOrders.length, 6);
    assert.equal(
      benedictOrders.reduce((sum, record) => sum + record.hours, 0),
      1.31,
    );
    const isaac = file.rows.filter((record) => record.employee === "Isaac Stockslager");
    assert.equal(isaac.length, 2);
    assert.ok(isaac.every((record) => record.shop.includes("Dayton")));
    assert.match(isaac.find((record) => record.so_complaint.trim())?.so_complaint ?? "", /^D-90101 /);
    assert.equal(
      isaac.filter((record) => record.so_complaint.trim()).reduce((sum, record) => sum + record.hours, 0),
      0.37,
    );
    const mobile = file.rows.filter((record) => record.shop === "The Service Company-Mobile Units (M)");
    assert.equal(mobile.length, 1);
    assert.equal(mobile[0]?.employee, "Jeff Haney");
    assert.equal(mobile[0]?.clock_in_activity, "Shop Meeting");
    assert.equal(mobile[0]?.clock_in, "7:58:55AM 10/28/2026");
    assert.equal(mobile[0]?.clock_out, "8:49:24AM 10/28/2026");
    assert.equal(mobile[0]?.hours, 0.84);
    assert.equal(mobile[0]?.so_complaint, "");
    const open = file.rows.filter((record) => record.open_punch);
    assert.equal(open.length, 0);
  });

  it("adds Wednesday October 28 without replacing the earlier loaded days", () => {
    assert.equal(SEED.filter((report) => report.day === "2026-10-02").length, OCTOBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === "2026-10-03").length, OCTOBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === monday).length, OCTOBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesday).length, OCTOBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesday).length, OCTOBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursday).length, OCTOBER_8_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober9).length, OCTOBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober10).length, OCTOBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober12).length, OCTOBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober13).length, OCTOBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober14).length, OCTOBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober15).length, OCTOBER_15_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober16).length, OCTOBER_16_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober17).length, OCTOBER_17_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober19).length, OCTOBER_19_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober20).length, OCTOBER_20_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober21).length, OCTOBER_21_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober22).length, OCTOBER_22_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober23).length, OCTOBER_23_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober24).length, OCTOBER_24_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober26).length, OCTOBER_26_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober27).length, OCTOBER_27_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober28).length, OCTOBER_28_REPORTS.length);
    assert.equal(SEED.some((report) => report.day === "2026-10-11"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-18"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-25"), false);
  });

  it("builds Wednesday October 28 for the shops with service-order time, without foremen, the placeholder, or zero-SO techs", () => {
    assert.deepEqual(
      OCTOBER_28_REPORTS.map((report) => report.shopId),
      ["dayton", "covington", "greenville", "springfield", "columbus"],
    );
    assert.ok(OCTOBER_28_REPORTS.every((report) => report.day === wednesdayOctober28));
    assert.deepEqual(namesOn(OCTOBER_28_REPORTS, "dayton"), [
      "Brayden Mapp",
      "Chris Clark",
      "Colby Purvis",
      "Cole Lozan",
      "Jeff Haney",
      "Nick Sontag",
      "Tanveer Dhaliwal",
      "Zach Spencer",
    ]);
    assert.deepEqual(namesOn(OCTOBER_28_REPORTS, "covington"), ["Anthony Montgomery", "Cline Wirick", "Dane Shelton", "Joe Hueber", "Kody Peters", "Oliver Todd"]);
    assert.deepEqual(namesOn(OCTOBER_28_REPORTS, "greenville"), ["Cody Kester", "David Johnson", "Gage Wills", "Jack Eversole", "Kyle Hickman", "Paul Henry"]);
    assert.deepEqual(namesOn(OCTOBER_28_REPORTS, "springfield"), ["Chris Queary", "Gary Evans", "John Spichty", "Mike Wooten"]);
    assert.deepEqual(namesOn(OCTOBER_28_REPORTS, "columbus"), ["Derek Roby", "Griffin Davis", "Justin Winner", "Stephen Hill"]);
    assert.equal(namesOn(OCTOBER_28_REPORTS, "mobile").length, 0);
    const techs = OCTOBER_28_REPORTS.flatMap((report) => report.technicians);
    assert.equal(techs.length, 28);
    const dropped = ["Thomas Flora", "James Benedict", "Isaac Stockslager", "Kevin Neal", "Jimmy Shinkle", "Travis Hess"];
    assert.equal(
      techs.some((tech) => dropped.includes(tech.name)),
      false,
    );
    assert.deepEqual(
      techs.filter((tech) => tech.clockedHours >= 14).map((tech) => tech.id),
      [],
    );
    assert.deepEqual(
      Object.fromEntries(
        OCTOBER_28_REPORTS.map((report) => [
          report.shopId,
          {
            techs: report.technicians.length,
            findings: report.findings.length,
            suggestions: requiredDecisionFindingIds(OCTOBER_28_REPORTS, { day: report.day, shopId: report.shopId }).length,
          },
        ]),
      ),
      {
        dayton: { techs: 8, findings: 120, suggestions: 9 },
        covington: { techs: 6, findings: 63, suggestions: 4 },
        greenville: { techs: 6, findings: 63, suggestions: 6 },
        springfield: { techs: 4, findings: 44, suggestions: 9 },
        columbus: { techs: 4, findings: 29, suggestions: 1 },
      },
    );
    const clark = techs.find((tech) => tech.id === "chris-clark");
    assert.equal(clark?.shopId, "dayton");
    assert.equal(clark?.clockedHours, 10.46);
    assert.equal(clark?.soHours, 9.92);
    const cody = techs.find((tech) => tech.id === "cody-kester");
    assert.equal(cody?.clockedHours, 8.84);
    assert.equal(cody?.soHours, 8.84);
    assert.equal(
      OCTOBER_28_REPORTS.some((report) => report.findings.some((finding) => finding.minutes >= 24 * 60)),
      false,
    );
    assert.equal(
      OCTOBER_28_REPORTS.flatMap((report) => report.findings).filter((finding) => finding.forgotClockOut).length,
      0,
    );
    assertReportShape(OCTOBER_28_REPORTS);
  });

  it("keeps the Mobile shop meeting off Dayton and leaves covered or waiting punches off the suggestion list", () => {
    assert.equal(
      OCTOBER_28_REPORTS.some((report) => report.technicians.some((tech) => tech.id === "travis-hess")),
      false,
    );
    assert.equal(
      OCTOBER_28_REPORTS.some((report) => report.shopId === "mobile"),
      false,
    );
    const multiShop = OCTOBER_28_REPORTS.flatMap((report) => report.technicians.map((tech) => tech.name));
    assert.equal(new Set(multiShop).size, multiShop.length);
    const dayton = OCTOBER_28_REPORTS.find((report) => report.shopId === "dayton");
    const haney = dayton?.technicians.find((tech) => tech.id === "jeff-haney");
    assert.equal(haney?.soHours, 5.65);
    assert.equal(haney?.clockedHours, 7.33);
    assert.equal(
      OCTOBER_28_REPORTS.some((report) => report.technicians.some((tech) => tech.id === "jeff-haney" && tech.shopId !== "dayton")),
      false,
    );
    assert.equal(
      dayton?.findings.some((finding) => finding.techId === "jeff-haney" && (finding.start === "07:58" || finding.start === "07:59")),
      false,
    );
    const coveredMeetings = [
      { start: "08:52", end: "09:25", minutes: 33 },
      { start: "10:10", end: "10:29", minutes: 19 },
    ].map((expected) => {
      const meeting = dayton?.findings.find((finding) => finding.techId === "jeff-haney" && finding.start === expected.start && finding.notAGap);
      assert.equal(meeting?.end, expected.end);
      assert.equal(meeting?.minutes, expected.minutes);
      return meeting;
    });
    for (const meeting of coveredMeetings) {
      assert.equal(meeting?.notAGap, true);
      assert.equal(meeting?.recommendation, null);
      assert.equal(meeting?.suggested, "Covered by Non-Pro. No edit.");
    }
    const clarkMeeting = dayton?.findings.find((finding) => finding.techId === "chris-clark" && finding.start === "06:55");
    assert.ok(clarkMeeting?.nonPro);
    assert.equal(clarkMeeting?.end, "07:25");
    assert.equal(clarkMeeting?.minutes, 30);
    assert.equal(clarkMeeting?.recommendation, null);
    const springfield = OCTOBER_28_REPORTS.find((report) => report.shopId === "springfield");
    const training = springfield?.findings.find((finding) => finding.techId === "chris-queary" && finding.start === "10:01");
    assert.equal(training?.notAGap, true);
    assert.equal(training?.end, "10:24");
    assert.equal(training?.minutes, 23);
    assert.equal(training?.recommendation, null);
    assert.equal(training?.suggested, "Covered by Non-Pro. No edit.");
    assert.match(training?.detail ?? "", /training/);
    const parts = springfield?.findings.find((finding) => finding.techId === "john-spichty" && finding.start === "15:19");
    assert.equal(parts?.notAGap, true);
    assert.equal(parts?.end, "15:57");
    assert.equal(parts?.minutes, 38);
    assert.equal(parts?.recommendation, null);
    assert.equal(parts?.suggested, "Covered by Non-Pro. No edit.");
    assert.match(parts?.detail ?? "", /picking up parts/);
    const greenville = OCTOBER_28_REPORTS.find((report) => report.shopId === "greenville");
    const cleanup = greenville?.findings.find((finding) => finding.techId === "jack-eversole" && finding.start === "09:02");
    assert.ok(cleanup?.nonPro);
    assert.equal(cleanup?.end, "09:12");
    assert.equal(cleanup?.minutes, 10);
    assert.match(cleanup?.detail ?? "", /Clean up bay before pulling next truck in/);
    const waiting = greenville?.findings.find((finding) => finding.techId === "paul-henry" && finding.start === "16:35");
    assert.equal(waiting?.end, "16:38");
    assert.equal(waiting?.minutes, 3);
    assert.equal(waiting?.recommendation, null);
    assert.equal(waiting?.nonPro, undefined);
    assert.match(waiting?.suggested ?? "", /Waiting on job/);
    assert.match(waiting?.suggested ?? "", /stays off billable/);
    const waitingLater = greenville?.findings.find(
      (finding) => finding.techId === "paul-henry" && finding.start === "16:38" && finding.minutes === 7,
    );
    assert.equal(waitingLater?.end, "16:45");
    assert.equal(waitingLater?.minutes, 7);
    assert.equal(waitingLater?.recommendation, null);
    assert.match(waitingLater?.suggested ?? "", /WAITING ON JOB/);
    assert.match(waitingLater?.suggested ?? "", /stays off billable/);
    const suggestions = requiredDecisionFindingIds(OCTOBER_28_REPORTS, { day: wednesdayOctober28, shopId: "greenville" });
    assert.equal(suggestions.includes(waiting?.id ?? ""), false);
    assert.equal(suggestions.includes(waitingLater?.id ?? ""), false);
    assert.equal(suggestions.includes(cleanup?.id ?? ""), true);
    const daytonSuggestions = requiredDecisionFindingIds(OCTOBER_28_REPORTS, { day: wednesdayOctober28, shopId: "dayton" });
    assert.equal(daytonSuggestions.includes(clarkMeeting?.id ?? ""), true);
    for (const meeting of coveredMeetings) assert.equal(daytonSuggestions.includes(meeting?.id ?? ""), false);
    const springfieldSuggestions = requiredDecisionFindingIds(OCTOBER_28_REPORTS, { day: wednesdayOctober28, shopId: "springfield" });
    assert.equal(springfieldSuggestions.includes(training?.id ?? ""), false);
    assert.equal(springfieldSuggestions.includes(parts?.id ?? ""), false);
  });
});

describe("October 29 download", () => {
  it("keeps the Thursday October 29 Details List download, including Travis Hess’s 24-hour placeholder", () => {
    const csv = readFileSync("data/fullbay-timesheets/timesheets-download-2026-10-29.csv", "utf8");
    assert.equal(csv, THURSDAY_OCTOBER_29_DETAILS_CSV);
    const file = parseDetailsListCsv(csv, thursdayOctober29);
    assert.equal(file.date, thursdayOctober29);
    assert.equal(file.rows.length, 353);
    const byShop = new Map<string, number>();
    for (const record of file.rows) byShop.set(record.shop, (byShop.get(record.shop) ?? 0) + 1);
    assert.equal(byShop.get("The Service Company - Dayton (D)"), 118);
    assert.equal(byShop.get("The Service Company - Greenville (G)"), 86);
    assert.equal(byShop.get("The Service Company - Covington (C)"), 71);
    assert.equal(byShop.get("The Service Company - Columbus (CL)"), 51);
    assert.equal(byShop.get("The Service Company - Springfield (S)"), 26);
    assert.equal(byShop.get("The Service Company-Mobile Units (M)"), 1);
    const travis = file.rows.filter((record) => record.employee === "Travis Hess");
    assert.equal(travis.length, 1);
    assert.equal(travis[0]?.clock_in, "12:00:00AM 10/29/2026");
    assert.equal(travis[0]?.clock_out, "12:00:00AM 10/30/2026");
    assert.equal(travis[0]?.hours, 24);
    assert.equal(travis[0]?.clock_in_activity, "Inactive");
    assert.equal(travis[0]?.so_complaint, "");
    assert.ok(travis[0]?.shop.includes("Covington"));
    const overnight = file.rows.filter((record) => record.clock_out.includes("10/30/2026") || record.clock_in.includes("10/30/2026"));
    assert.deepEqual(
      overnight.map((record) => record.employee),
      ["Travis Hess"],
    );
    const flora = file.rows.filter((record) => record.employee === "Thomas Flora");
    assert.equal(flora.length, 6);
    assert.ok(flora.every((record) => record.shop.includes("Greenville")));
    assert.equal(
      flora.filter((record) => !record.so_complaint.trim()).reduce((sum, record) => sum + record.hours, 0),
      8.47,
    );
    const floraOrders = flora.filter((record) => record.so_complaint.trim());
    assert.equal(floraOrders.length, 4);
    assert.equal(
      Number(floraOrders.reduce((sum, record) => sum + record.hours, 0).toFixed(2)),
      0.32,
    );
    const kevin = file.rows.filter((record) => record.employee === "Kevin Neal");
    assert.equal(kevin.length, 3);
    assert.ok(kevin.every((record) => record.shop.includes("Covington")));
    const kevinOrders = kevin.filter((record) => record.so_complaint.trim());
    assert.equal(kevinOrders.length, 1);
    assert.equal(kevinOrders[0]?.hours, 1.36);
    assert.match(kevinOrders[0]?.so_complaint ?? "", /^C-91414 /);
    assert.equal(
      kevin.filter((record) => !record.so_complaint.trim()).reduce((sum, record) => sum + record.hours, 0),
      10.09,
    );
    const benedict = file.rows.filter((record) => record.employee === "James Benedict");
    assert.equal(benedict.length, 9);
    assert.ok(benedict.every((record) => record.shop.includes("Columbus")));
    assert.equal(
      Number(benedict.filter((record) => record.so_complaint.trim()).reduce((sum, record) => sum + record.hours, 0).toFixed(2)),
      0.59,
    );
    assert.equal(file.rows.filter((record) => record.employee === "Isaac Stockslager").length, 0);
    const mobile = file.rows.filter((record) => record.shop === "The Service Company-Mobile Units (M)");
    assert.equal(mobile.length, 1);
    assert.equal(mobile[0]?.employee, "Jeff Haney");
    assert.equal(mobile[0]?.clock_in_activity, "Shop Meeting");
    assert.equal(mobile[0]?.clock_in, "7:01:45AM 10/29/2026");
    assert.equal(mobile[0]?.clock_out, "7:46:39AM 10/29/2026");
    assert.equal(mobile[0]?.hours, 0.75);
    assert.equal(mobile[0]?.so_complaint, "");
    const open = file.rows.filter((record) => record.open_punch);
    assert.equal(open.length, 0);
  });

  it("adds Thursday October 29 without replacing the earlier loaded days", () => {
    assert.equal(SEED.filter((report) => report.day === "2026-10-02").length, OCTOBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === "2026-10-03").length, OCTOBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === monday).length, OCTOBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesday).length, OCTOBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesday).length, OCTOBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursday).length, OCTOBER_8_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober9).length, OCTOBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober10).length, OCTOBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober12).length, OCTOBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober13).length, OCTOBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober14).length, OCTOBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober15).length, OCTOBER_15_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober16).length, OCTOBER_16_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober17).length, OCTOBER_17_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober19).length, OCTOBER_19_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober20).length, OCTOBER_20_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober21).length, OCTOBER_21_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober22).length, OCTOBER_22_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober23).length, OCTOBER_23_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober24).length, OCTOBER_24_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober26).length, OCTOBER_26_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober27).length, OCTOBER_27_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober28).length, OCTOBER_28_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober29).length, OCTOBER_29_REPORTS.length);
    assert.equal(SEED.some((report) => report.day === "2026-10-11"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-18"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-25"), false);
  });

  it("builds Thursday October 29 for the shops with service-order time, without foremen, the placeholder, or zero-SO techs", () => {
    assert.deepEqual(
      OCTOBER_29_REPORTS.map((report) => report.shopId),
      ["dayton", "covington", "greenville", "springfield", "columbus"],
    );
    assert.ok(OCTOBER_29_REPORTS.every((report) => report.day === thursdayOctober29));
    assert.deepEqual(namesOn(OCTOBER_29_REPORTS, "dayton"), [
      "Brayden Mapp",
      "Chris Clark",
      "Colby Purvis",
      "Cole Lozan",
      "Jeff Haney",
      "Nick Sontag",
      "Tanveer Dhaliwal",
      "Zach Spencer",
    ]);
    assert.deepEqual(namesOn(OCTOBER_29_REPORTS, "covington"), ["Anthony Montgomery", "Cline Wirick", "Dane Shelton", "Joe Hueber", "Kody Peters", "Oliver Todd"]);
    assert.deepEqual(namesOn(OCTOBER_29_REPORTS, "greenville"), ["Cody Kester", "David Johnson", "Gage Wills", "Jack Eversole", "Kyle Hickman"]);
    assert.deepEqual(namesOn(OCTOBER_29_REPORTS, "springfield"), ["Chris Queary", "Gary Evans", "John Spichty", "Mike Wooten"]);
    assert.deepEqual(namesOn(OCTOBER_29_REPORTS, "columbus"), ["Derek Roby", "Griffin Davis", "Justin Winner", "Stephen Hill"]);
    assert.equal(namesOn(OCTOBER_29_REPORTS, "mobile").length, 0);
    const techs = OCTOBER_29_REPORTS.flatMap((report) => report.technicians);
    assert.equal(techs.length, 27);
    const dropped = ["Thomas Flora", "James Benedict", "Isaac Stockslager", "Kevin Neal", "Jimmy Shinkle", "Travis Hess"];
    assert.equal(
      techs.some((tech) => dropped.includes(tech.name)),
      false,
    );
    assert.deepEqual(
      techs.filter((tech) => tech.clockedHours >= 14).map((tech) => tech.id),
      [],
    );
    assert.deepEqual(
      Object.fromEntries(
        OCTOBER_29_REPORTS.map((report) => [
          report.shopId,
          {
            techs: report.technicians.length,
            findings: report.findings.length,
            suggestions: requiredDecisionFindingIds(OCTOBER_29_REPORTS, { day: report.day, shopId: report.shopId }).length,
          },
        ]),
      ),
      {
        dayton: { techs: 8, findings: 124, suggestions: 18 },
        covington: { techs: 6, findings: 68, suggestions: 7 },
        greenville: { techs: 5, findings: 72, suggestions: 4 },
        springfield: { techs: 4, findings: 24, suggestions: 5 },
        columbus: { techs: 4, findings: 38, suggestions: 0 },
      },
    );
    const brayden = techs.find((tech) => tech.id === "brayden-mapp");
    assert.equal(brayden?.clockedHours, 10.16);
    assert.equal(brayden?.soHours, 9.45);
    const nick = techs.find((tech) => tech.id === "nick-sontag");
    assert.equal(nick?.clockedHours, 8.77);
    assert.equal(nick?.soHours, 8.78);
    const gary = techs.find((tech) => tech.id === "gary-evans");
    assert.equal(gary?.shopId, "springfield");
    assert.equal(gary?.clockedHours, 0.03);
    assert.equal(gary?.soHours, 0.03);
    const oliver = techs.find((tech) => tech.id === "oliver-todd");
    assert.equal(oliver?.clockedHours, 9.24);
    assert.equal(oliver?.soHours, 8.94);
    assert.equal(
      OCTOBER_29_REPORTS.some((report) => report.findings.some((finding) => finding.minutes >= 24 * 60)),
      false,
    );
    assert.equal(
      OCTOBER_29_REPORTS.flatMap((report) => report.findings).filter((finding) => finding.forgotClockOut).length,
      0,
    );
    assertReportShape(OCTOBER_29_REPORTS);
  });

  it("keeps the Mobile shop meeting off Dayton and leaves covered or waiting punches off the suggestion list", () => {
    assert.equal(
      OCTOBER_29_REPORTS.some((report) => report.technicians.some((tech) => tech.id === "travis-hess")),
      false,
    );
    assert.equal(
      OCTOBER_29_REPORTS.some((report) => report.shopId === "mobile"),
      false,
    );
    const multiShop = OCTOBER_29_REPORTS.flatMap((report) => report.technicians.map((tech) => tech.name));
    assert.equal(new Set(multiShop).size, multiShop.length);
    const dayton = OCTOBER_29_REPORTS.find((report) => report.shopId === "dayton");
    const haney = dayton?.technicians.find((tech) => tech.id === "jeff-haney");
    assert.equal(haney?.soHours, 8.68);
    assert.equal(haney?.clockedHours, 8.87);
    assert.equal(
      OCTOBER_29_REPORTS.some((report) => report.technicians.some((tech) => tech.id === "jeff-haney" && tech.shopId !== "dayton")),
      false,
    );
    assert.equal(
      dayton?.findings.some((finding) => finding.techId === "jeff-haney" && (finding.start === "07:01" || finding.start === "07:02")),
      false,
    );
    const coveredMeetings = [
      { start: "07:47", end: "07:50", minutes: 3 },
      { start: "07:53", end: "07:55", minutes: 2 },
    ].map((expected) => {
      const meeting = dayton?.findings.find((finding) => finding.techId === "jeff-haney" && finding.start === expected.start && finding.notAGap);
      assert.equal(meeting?.end, expected.end);
      assert.equal(meeting?.minutes, expected.minutes);
      return meeting;
    });
    for (const meeting of coveredMeetings) {
      assert.equal(meeting?.notAGap, true);
      assert.equal(meeting?.recommendation, null);
      assert.equal(meeting?.suggested, "Covered by Non-Pro. No edit.");
    }
    const clarkMeeting = dayton?.findings.find((finding) => finding.techId === "chris-clark" && finding.start === "06:59");
    assert.ok(clarkMeeting?.nonPro);
    assert.equal(clarkMeeting?.end, "07:12");
    assert.equal(clarkMeeting?.minutes, 13);
    assert.equal(clarkMeeting?.recommendation, null);
    const greenville = OCTOBER_29_REPORTS.find((report) => report.shopId === "greenville");
    const johnsonMeeting = greenville?.findings.find((finding) => finding.techId === "david-johnson" && finding.start === "07:01" && finding.nonPro);
    assert.equal(johnsonMeeting?.end, "07:12");
    assert.equal(johnsonMeeting?.minutes, 11);
    const eversoleMeeting = greenville?.findings.find((finding) => finding.techId === "jack-eversole" && finding.start === "07:01" && finding.nonPro);
    assert.equal(eversoleMeeting?.end, "07:21");
    assert.equal(eversoleMeeting?.minutes, 20);
    const willsMeeting = greenville?.findings.find((finding) => finding.techId === "gage-wills" && finding.start === "07:01" && finding.nonPro);
    assert.equal(willsMeeting?.end, "07:15");
    assert.equal(willsMeeting?.minutes, 14);
    const waiting = greenville?.findings.find((finding) => finding.techId === "jack-eversole" && finding.start === "09:15");
    assert.equal(waiting?.end, "09:27");
    assert.equal(waiting?.minutes, 12);
    assert.equal(waiting?.recommendation, null);
    assert.equal(waiting?.nonPro, undefined);
    assert.match(waiting?.suggested ?? "", /Cleaning up waiting on job to arrive/);
    assert.match(waiting?.suggested ?? "", /stays off billable/);
    const springfield = OCTOBER_29_REPORTS.find((report) => report.shopId === "springfield");
    const withAndy = springfield?.findings.find((finding) => finding.techId === "john-spichty" && finding.start === "08:40");
    assert.equal(withAndy?.notAGap, true);
    assert.equal(withAndy?.end, "10:09");
    assert.equal(withAndy?.minutes, 89);
    assert.equal(withAndy?.recommendation, null);
    assert.equal(withAndy?.suggested, "Covered by Non-Pro. No edit.");
    assert.match(withAndy?.detail ?? "", /with Andy/);
    const cleaning = springfield?.findings.find((finding) => finding.techId === "john-spichty" && finding.start === "15:11");
    assert.ok(cleaning?.nonPro);
    assert.equal(cleaning?.end, "17:00");
    assert.equal(cleaning?.minutes, 109);
    assert.match(cleaning?.detail ?? "", /cleaning/);
    const suggestions = requiredDecisionFindingIds(OCTOBER_29_REPORTS, { day: thursdayOctober29, shopId: "greenville" });
    assert.equal(suggestions.includes(waiting?.id ?? ""), false);
    assert.equal(suggestions.includes(johnsonMeeting?.id ?? ""), true);
    assert.equal(suggestions.includes(eversoleMeeting?.id ?? ""), true);
    assert.equal(suggestions.includes(willsMeeting?.id ?? ""), true);
    const daytonSuggestions = requiredDecisionFindingIds(OCTOBER_29_REPORTS, { day: thursdayOctober29, shopId: "dayton" });
    assert.equal(daytonSuggestions.includes(clarkMeeting?.id ?? ""), true);
    for (const meeting of coveredMeetings) assert.equal(daytonSuggestions.includes(meeting?.id ?? ""), false);
    const springfieldSuggestions = requiredDecisionFindingIds(OCTOBER_29_REPORTS, { day: thursdayOctober29, shopId: "springfield" });
    assert.equal(springfieldSuggestions.includes(withAndy?.id ?? ""), false);
    assert.equal(springfieldSuggestions.includes(cleaning?.id ?? ""), true);
    assert.equal(requiredDecisionFindingIds(OCTOBER_29_REPORTS, { day: thursdayOctober29, shopId: "columbus" }).length, 0);
  });
});

describe("October 30 download", () => {
  it("keeps the Friday October 30 Details List download, including Travis Hess’s 24-hour placeholder", () => {
    const csv = readFileSync("data/fullbay-timesheets/timesheets-download-2026-10-30.csv", "utf8");
    assert.equal(csv, FRIDAY_OCTOBER_30_DETAILS_CSV);
    const file = parseDetailsListCsv(csv, fridayOctober30);
    assert.equal(file.date, fridayOctober30);
    assert.equal(file.rows.length, 324);
    const byShop = new Map<string, number>();
    for (const record of file.rows) byShop.set(record.shop, (byShop.get(record.shop) ?? 0) + 1);
    assert.equal(byShop.get("The Service Company - Dayton (D)"), 100);
    assert.equal(byShop.get("The Service Company - Greenville (G)"), 72);
    assert.equal(byShop.get("The Service Company - Covington (C)"), 69);
    assert.equal(byShop.get("The Service Company - Springfield (S)"), 43);
    assert.equal(byShop.get("The Service Company - Columbus (CL)"), 40);
    assert.equal(byShop.get("The Service Company-Mobile Units (M)"), undefined);
    const travis = file.rows.filter((record) => record.employee === "Travis Hess");
    assert.equal(travis.length, 1);
    assert.equal(travis[0]?.clock_in, "12:00:00AM 10/30/2026");
    assert.equal(travis[0]?.clock_out, "12:00:00AM 10/31/2026");
    assert.equal(travis[0]?.hours, 24);
    assert.equal(travis[0]?.clock_in_activity, "Inactive");
    assert.equal(travis[0]?.so_complaint, "");
    assert.ok(travis[0]?.shop.includes("Covington"));
    const overnight = file.rows.filter((record) => record.clock_out.includes("10/31/2026") || record.clock_in.includes("10/31/2026"));
    assert.deepEqual(
      overnight.map((record) => record.employee),
      ["Travis Hess"],
    );
    const flora = file.rows.filter((record) => record.employee === "Thomas Flora");
    assert.equal(flora.length, 9);
    assert.ok(flora.every((record) => record.shop.includes("Greenville")));
    assert.equal(
      flora.filter((record) => !record.so_complaint.trim()).reduce((sum, record) => sum + record.hours, 0),
      9.42,
    );
    const floraOrders = flora.filter((record) => record.so_complaint.trim());
    assert.equal(floraOrders.length, 7);
    assert.equal(
      Number(floraOrders.reduce((sum, record) => sum + record.hours, 0).toFixed(2)),
      1.95,
    );
    const kevin = file.rows.filter((record) => record.employee === "Kevin Neal");
    assert.equal(kevin.length, 1);
    assert.ok(kevin.every((record) => record.shop.includes("Covington")));
    assert.equal(kevin.filter((record) => record.so_complaint.trim()).length, 0);
    assert.equal(kevin[0]?.hours, 10.26);
    assert.equal(file.rows.filter((record) => record.employee === "James Benedict").length, 0);
    assert.equal(file.rows.filter((record) => record.employee === "Isaac Stockslager").length, 0);
    assert.equal(file.rows.filter((record) => record.shop === "The Service Company-Mobile Units (M)").length, 0);
    const open = file.rows.filter((record) => record.open_punch);
    assert.equal(open.length, 0);
  });

  it("adds Friday October 30 without replacing the earlier loaded days", () => {
    assert.equal(SEED.filter((report) => report.day === "2026-10-02").length, OCTOBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === "2026-10-03").length, OCTOBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === monday).length, OCTOBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesday).length, OCTOBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesday).length, OCTOBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursday).length, OCTOBER_8_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober9).length, OCTOBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober10).length, OCTOBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober12).length, OCTOBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober13).length, OCTOBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober14).length, OCTOBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober15).length, OCTOBER_15_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober16).length, OCTOBER_16_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober17).length, OCTOBER_17_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober19).length, OCTOBER_19_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober20).length, OCTOBER_20_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober21).length, OCTOBER_21_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober22).length, OCTOBER_22_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober23).length, OCTOBER_23_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober24).length, OCTOBER_24_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober26).length, OCTOBER_26_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober27).length, OCTOBER_27_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober28).length, OCTOBER_28_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober29).length, OCTOBER_29_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober30).length, OCTOBER_30_REPORTS.length);
    assert.equal(SEED.some((report) => report.day === "2026-10-11"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-18"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-25"), false);
  });

  it("builds Friday October 30 for the shops with service-order time, without foremen, the placeholder, or zero-SO techs", () => {
    assert.deepEqual(
      OCTOBER_30_REPORTS.map((report) => report.shopId),
      ["dayton", "covington", "greenville", "springfield", "columbus"],
    );
    assert.ok(OCTOBER_30_REPORTS.every((report) => report.day === fridayOctober30));
    assert.deepEqual(namesOn(OCTOBER_30_REPORTS, "dayton"), [
      "Brayden Mapp",
      "Chris Clark",
      "Colby Purvis",
      "Cole Lozan",
      "Jeff Haney",
      "Tanveer Dhaliwal",
      "Zach Spencer",
    ]);
    assert.deepEqual(namesOn(OCTOBER_30_REPORTS, "covington"), ["Anthony Montgomery", "Cline Wirick", "Dane Shelton", "Joe Hueber", "Kody Peters", "Oliver Todd"]);
    assert.deepEqual(namesOn(OCTOBER_30_REPORTS, "greenville"), ["Cody Kester", "David Johnson", "Gage Wills", "Jack Eversole", "Kyle Hickman"]);
    assert.deepEqual(namesOn(OCTOBER_30_REPORTS, "springfield"), ["Gary Evans", "John Spichty", "Mike Wooten"]);
    assert.deepEqual(namesOn(OCTOBER_30_REPORTS, "columbus"), ["Derek Roby", "Griffin Davis", "Justin Winner", "Stephen Hill"]);
    assert.equal(namesOn(OCTOBER_30_REPORTS, "mobile").length, 0);
    const techs = OCTOBER_30_REPORTS.flatMap((report) => report.technicians);
    assert.equal(techs.length, 25);
    const dropped = ["Thomas Flora", "James Benedict", "Isaac Stockslager", "Kevin Neal", "Jimmy Shinkle", "Travis Hess"];
    assert.equal(
      techs.some((tech) => dropped.includes(tech.name)),
      false,
    );
    assert.deepEqual(
      techs.filter((tech) => tech.clockedHours >= 14).map((tech) => tech.id),
      [],
    );
    assert.deepEqual(
      Object.fromEntries(
        OCTOBER_30_REPORTS.map((report) => [
          report.shopId,
          {
            techs: report.technicians.length,
            findings: report.findings.length,
            suggestions: requiredDecisionFindingIds(OCTOBER_30_REPORTS, { day: report.day, shopId: report.shopId }).length,
          },
        ]),
      ),
      {
        dayton: { techs: 7, findings: 99, suggestions: 15 },
        covington: { techs: 6, findings: 63, suggestions: 8 },
        greenville: { techs: 5, findings: 59, suggestions: 1 },
        springfield: { techs: 3, findings: 52, suggestions: 14 },
        columbus: { techs: 4, findings: 36, suggestions: 3 },
      },
    );
    const clark = techs.find((tech) => tech.id === "chris-clark");
    assert.equal(clark?.clockedHours, 10.15);
    assert.equal(clark?.soHours, 7.41);
    const zach = techs.find((tech) => tech.id === "zach-spencer");
    assert.equal(zach?.clockedHours, 9.13);
    assert.equal(zach?.soHours, 9.13);
    const haney = techs.find((tech) => tech.id === "jeff-haney");
    assert.equal(haney?.shopId, "dayton");
    assert.equal(haney?.clockedHours, 8.97);
    assert.equal(haney?.soHours, 8.06);
    assert.equal(
      OCTOBER_30_REPORTS.some((report) => report.findings.some((finding) => finding.minutes >= 24 * 60)),
      false,
    );
    assert.equal(
      OCTOBER_30_REPORTS.flatMap((report) => report.findings).filter((finding) => finding.forgotClockOut).length,
      0,
    );
    assertReportShape(OCTOBER_30_REPORTS);
  });

  it("keeps covered Non-Pro punches off the suggestion list and reviews the shop meetings", () => {
    assert.equal(
      OCTOBER_30_REPORTS.some((report) => report.technicians.some((tech) => tech.id === "travis-hess")),
      false,
    );
    assert.equal(
      OCTOBER_30_REPORTS.some((report) => report.shopId === "mobile"),
      false,
    );
    const multiShop = OCTOBER_30_REPORTS.flatMap((report) => report.technicians.map((tech) => tech.name));
    assert.equal(new Set(multiShop).size, multiShop.length);
    const dayton = OCTOBER_30_REPORTS.find((report) => report.shopId === "dayton");
    assert.equal(
      OCTOBER_30_REPORTS.some((report) => report.technicians.some((tech) => tech.id === "jeff-haney" && tech.shopId !== "dayton")),
      false,
    );
    const haneyMeeting = dayton?.findings.find((finding) => finding.techId === "jeff-haney" && finding.start === "07:03" && finding.nonPro);
    assert.equal(haneyMeeting?.end, "07:57");
    assert.equal(haneyMeeting?.minutes, 54);
    assert.equal(haneyMeeting?.recommendation, null);
    const clarkMorning = dayton?.findings.find((finding) => finding.techId === "chris-clark" && finding.start === "07:02" && finding.nonPro);
    assert.equal(clarkMorning?.end, "07:40");
    assert.equal(clarkMorning?.minutes, 38);
    const clarkMidday = dayton?.findings.find((finding) => finding.techId === "chris-clark" && finding.start === "10:12" && finding.nonPro);
    assert.equal(clarkMidday?.end, "10:27");
    assert.equal(clarkMidday?.minutes, 15);
    const kendall = dayton?.findings.find((finding) => finding.techId === "chris-clark" && finding.start === "17:05" && finding.nonPro);
    assert.equal(kendall?.end, "17:40");
    assert.equal(kendall?.minutes, 35);
    assert.match(kendall?.detail ?? "", /take truck back to kendall/);
    const laptops = dayton?.findings.find((finding) => finding.techId === "cole-lozan" && finding.start === "08:52");
    assert.equal(laptops?.notAGap, true);
    assert.equal(laptops?.end, "09:15");
    assert.equal(laptops?.minutes, 23);
    assert.equal(laptops?.recommendation, null);
    assert.equal(laptops?.suggested, "Covered by Non-Pro. No edit.");
    assert.match(laptops?.detail ?? "", /Update Cummins laptops/);
    const shopHelp = dayton?.findings.find((finding) => finding.techId === "tanveer-dhaliwal" && finding.start === "11:24" && finding.nonPro);
    assert.equal(shopHelp?.end, "11:30");
    assert.equal(shopHelp?.minutes, 6);
    assert.match(shopHelp?.detail ?? "", /shop help/);
    const covington = OCTOBER_30_REPORTS.find((report) => report.shopId === "covington");
    const meetings = [
      { techId: "kody-peters", start: "06:58", end: "07:05", minutes: 7 },
      { techId: "joe-hueber", start: "06:59", end: "07:04", minutes: 5 },
      { techId: "cline-wirick", start: "06:59", end: "07:05", minutes: 6 },
      { techId: "dane-shelton", start: "06:59", end: "07:04", minutes: 5 },
      { techId: "oliver-todd", start: "07:01", end: "07:10", minutes: 9 },
    ].map((expected) => {
      const meeting = covington?.findings.find((finding) => finding.techId === expected.techId && finding.start === expected.start && finding.nonPro);
      assert.equal(meeting?.end, expected.end);
      assert.equal(meeting?.minutes, expected.minutes);
      return meeting;
    });
    const springfield = OCTOBER_30_REPORTS.find((report) => report.shopId === "springfield");
    const andy = springfield?.findings.find((finding) => finding.techId === "john-spichty" && finding.start === "11:19");
    assert.equal(andy?.notAGap, true);
    assert.equal(andy?.end, "11:52");
    assert.equal(andy?.minutes, 33);
    assert.equal(andy?.recommendation, null);
    assert.equal(andy?.suggested, "Covered by Non-Pro. No edit.");
    assert.match(andy?.detail ?? "", /going after andy/);
    const trash = springfield?.findings.find((finding) => finding.techId === "john-spichty" && finding.start === "14:16");
    assert.equal(trash?.notAGap, true);
    assert.equal(trash?.end, "14:39");
    assert.equal(trash?.minutes, 23);
    assert.equal(trash?.recommendation, null);
    assert.equal(trash?.suggested, "Covered by Non-Pro. No edit.");
    assert.match(trash?.detail ?? "", /taking out the trash/);
    const columbus = OCTOBER_30_REPORTS.find((report) => report.shopId === "columbus");
    const cleaning = columbus?.findings.find((finding) => finding.techId === "justin-winner" && finding.start === "11:43" && finding.nonPro);
    assert.equal(cleaning?.end, "12:03");
    assert.equal(cleaning?.minutes, 20);
    assert.match(cleaning?.detail ?? "", /Cleaning/);
    const cleaningLater = columbus?.findings.find((finding) => finding.techId === "justin-winner" && finding.start === "12:37" && finding.nonPro);
    assert.equal(cleaningLater?.end, "14:07");
    assert.equal(cleaningLater?.minutes, 90);
    assert.match(cleaningLater?.detail ?? "", /cleaning/);
    const cleanShop = columbus?.findings.find((finding) => finding.techId === "stephen-hill" && finding.start === "09:31");
    assert.equal(cleanShop?.notAGap, true);
    assert.equal(cleanShop?.end, "10:10");
    assert.equal(cleanShop?.minutes, 39);
    assert.equal(cleanShop?.recommendation, null);
    assert.equal(cleanShop?.suggested, "Covered by Non-Pro. No edit.");
    assert.match(cleanShop?.detail ?? "", /Clean shop per JB/);
    const greenville = OCTOBER_30_REPORTS.find((report) => report.shopId === "greenville");
    const jackGap = greenville?.findings.find((finding) => finding.techId === "jack-eversole" && finding.start === "07:00" && finding.recommendation);
    assert.equal(jackGap?.end, "07:05");
    assert.equal(jackGap?.minutes, 5);
    assert.equal(jackGap?.recommendation?.orderId, "G-91301");
    const daytonSuggestions = requiredDecisionFindingIds(OCTOBER_30_REPORTS, { day: fridayOctober30, shopId: "dayton" });
    assert.equal(daytonSuggestions.includes(haneyMeeting?.id ?? ""), true);
    assert.equal(daytonSuggestions.includes(clarkMorning?.id ?? ""), true);
    assert.equal(daytonSuggestions.includes(clarkMidday?.id ?? ""), true);
    assert.equal(daytonSuggestions.includes(kendall?.id ?? ""), true);
    assert.equal(daytonSuggestions.includes(shopHelp?.id ?? ""), true);
    assert.equal(daytonSuggestions.includes(laptops?.id ?? ""), false);
    const covingtonSuggestions = requiredDecisionFindingIds(OCTOBER_30_REPORTS, { day: fridayOctober30, shopId: "covington" });
    for (const meeting of meetings) assert.equal(covingtonSuggestions.includes(meeting?.id ?? ""), true);
    const springfieldSuggestions = requiredDecisionFindingIds(OCTOBER_30_REPORTS, { day: fridayOctober30, shopId: "springfield" });
    assert.equal(springfieldSuggestions.includes(andy?.id ?? ""), false);
    assert.equal(springfieldSuggestions.includes(trash?.id ?? ""), false);
    const columbusSuggestions = requiredDecisionFindingIds(OCTOBER_30_REPORTS, { day: fridayOctober30, shopId: "columbus" });
    assert.equal(columbusSuggestions.includes(cleaning?.id ?? ""), true);
    assert.equal(columbusSuggestions.includes(cleaningLater?.id ?? ""), true);
    assert.equal(columbusSuggestions.includes(cleanShop?.id ?? ""), false);
    const greenvilleSuggestions = requiredDecisionFindingIds(OCTOBER_30_REPORTS, { day: fridayOctober30, shopId: "greenville" });
    assert.equal(greenvilleSuggestions.length, 1);
    assert.equal(greenvilleSuggestions.includes(jackGap?.id ?? ""), true);
  });
});

describe("October 31 download", () => {
  it("keeps the Saturday October 31 Details List download, including Travis Hess’s 24-hour placeholder", () => {
    const csv = readFileSync("data/fullbay-timesheets/timesheets-download-2026-10-31.csv", "utf8");
    assert.equal(csv, SATURDAY_OCTOBER_31_DETAILS_CSV);
    const file = parseDetailsListCsv(csv, saturdayOctober31);
    assert.equal(file.date, saturdayOctober31);
    assert.equal(file.rows.length, 15);
    const byShop = new Map<string, number>();
    for (const record of file.rows) byShop.set(record.shop, (byShop.get(record.shop) ?? 0) + 1);
    assert.equal(byShop.get("The Service Company - Greenville (G)"), 14);
    assert.equal(byShop.get("The Service Company - Covington (C)"), 1);
    assert.equal(byShop.get("The Service Company - Dayton (D)"), undefined);
    assert.equal(byShop.get("The Service Company - Springfield (S)"), undefined);
    assert.equal(byShop.get("The Service Company - Columbus (CL)"), undefined);
    assert.equal(byShop.get("The Service Company-Mobile Units (M)"), undefined);
    const travis = file.rows.filter((record) => record.employee === "Travis Hess");
    assert.equal(travis.length, 1);
    assert.equal(travis[0]?.clock_in, "12:00:00AM 10/31/2026");
    assert.equal(travis[0]?.clock_out, "12:00:00AM 11/1/2026");
    assert.equal(travis[0]?.hours, 24);
    assert.equal(travis[0]?.clock_in_activity, "Inactive");
    assert.equal(travis[0]?.so_complaint, "");
    assert.ok(travis[0]?.shop.includes("Covington"));
    const overnight = file.rows.filter((record) => record.clock_out.includes("11/1/2026") || record.clock_in.includes("11/1/2026"));
    assert.deepEqual(
      overnight.map((record) => record.employee),
      ["Travis Hess"],
    );
    const absent = ["Thomas Flora", "James Benedict", "Isaac Stockslager", "Kevin Neal"];
    assert.equal(
      file.rows.some((record) => absent.includes(record.employee)),
      false,
    );
    const zero = file.rows.filter((record) => record.hours === 0);
    assert.equal(zero.length, 2);
    assert.equal(zero[0]?.employee, "Gage Wills");
    assert.equal(zero[0]?.clock_in, "8:59:16AM 10/31/2026");
    assert.equal(zero[0]?.clock_out, "8:59:33AM 10/31/2026");
    assert.ok(zero[0]?.so_complaint.startsWith("G-90398"));
    assert.equal(zero[1]?.employee, "Gage Wills");
    assert.equal(zero[1]?.clock_in, "9:23:39AM 10/31/2026");
    assert.equal(zero[1]?.clock_out, "9:23:47AM 10/31/2026");
    assert.ok(zero[1]?.so_complaint.startsWith("G-91445"));
    const open = file.rows.filter((record) => record.open_punch);
    assert.equal(open.length, 0);
  });

  it("adds Saturday October 31 without replacing the earlier loaded days", () => {
    assert.equal(SEED.filter((report) => report.day === "2026-10-02").length, OCTOBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === "2026-10-03").length, OCTOBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === monday).length, OCTOBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesday).length, OCTOBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesday).length, OCTOBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursday).length, OCTOBER_8_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober9).length, OCTOBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober10).length, OCTOBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober12).length, OCTOBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober13).length, OCTOBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober14).length, OCTOBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober15).length, OCTOBER_15_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober16).length, OCTOBER_16_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober17).length, OCTOBER_17_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober19).length, OCTOBER_19_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober20).length, OCTOBER_20_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober21).length, OCTOBER_21_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober22).length, OCTOBER_22_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober23).length, OCTOBER_23_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober24).length, OCTOBER_24_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober26).length, OCTOBER_26_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober27).length, OCTOBER_27_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober28).length, OCTOBER_28_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober29).length, OCTOBER_29_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober30).length, OCTOBER_30_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober31).length, OCTOBER_31_REPORTS.length);
    assert.equal(SEED.some((report) => report.day === "2026-10-11"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-18"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-25"), false);
  });

  it("builds Saturday October 31 for the shops with service-order time, without foremen, the placeholder, or zero-SO techs", () => {
    assert.deepEqual(
      OCTOBER_31_REPORTS.map((report) => report.shopId),
      ["greenville"],
    );
    assert.ok(OCTOBER_31_REPORTS.every((report) => report.day === saturdayOctober31));
    assert.deepEqual(namesOn(OCTOBER_31_REPORTS, "greenville"), ["Gage Wills", "Jack Eversole"]);
    assert.equal(namesOn(OCTOBER_31_REPORTS, "dayton").length, 0);
    assert.equal(namesOn(OCTOBER_31_REPORTS, "covington").length, 0);
    assert.equal(namesOn(OCTOBER_31_REPORTS, "springfield").length, 0);
    assert.equal(namesOn(OCTOBER_31_REPORTS, "columbus").length, 0);
    assert.equal(namesOn(OCTOBER_31_REPORTS, "mobile").length, 0);
    const techs = OCTOBER_31_REPORTS.flatMap((report) => report.technicians);
    assert.equal(techs.length, 2);
    const dropped = ["Thomas Flora", "James Benedict", "Isaac Stockslager", "Kevin Neal", "Jimmy Shinkle", "Travis Hess"];
    assert.equal(
      techs.some((tech) => dropped.includes(tech.name)),
      false,
    );
    assert.deepEqual(
      techs.filter((tech) => tech.clockedHours >= 14).map((tech) => tech.id),
      [],
    );
    assert.deepEqual(
      Object.fromEntries(
        OCTOBER_31_REPORTS.map((report) => [
          report.shopId,
          {
            techs: report.technicians.length,
            findings: report.findings.length,
            suggestions: requiredDecisionFindingIds(OCTOBER_31_REPORTS, { day: report.day, shopId: report.shopId }).length,
          },
        ]),
      ),
      {
        greenville: { techs: 2, findings: 14, suggestions: 2 },
      },
    );
    const jack = techs.find((tech) => tech.id === "jack-eversole");
    const gage = techs.find((tech) => tech.id === "gage-wills");
    assert.equal(jack?.clockedHours, 2.7);
    assert.equal(jack?.soHours, 2.39);
    assert.equal(gage?.clockedHours, 2.45);
    assert.equal(gage?.soHours, 2.42);
    assert.equal(jack?.shopId, "greenville");
    assert.equal(gage?.shopId, "greenville");
    assert.equal(
      OCTOBER_31_REPORTS.some((report) => report.findings.some((finding) => finding.minutes >= 24 * 60)),
      false,
    );
    assert.equal(
      OCTOBER_31_REPORTS.flatMap((report) => report.findings).filter((finding) => finding.forgotClockOut).length,
      0,
    );
    assertReportShape(OCTOBER_31_REPORTS);
  });

  it("suggests Jack Eversole’s two Greenville gaps and leaves Gage Wills off the suggestion list", () => {
    assert.equal(
      OCTOBER_31_REPORTS.some((report) => report.technicians.some((tech) => tech.id === "travis-hess")),
      false,
    );
    assert.equal(
      OCTOBER_31_REPORTS.some((report) => report.shopId === "mobile" || report.shopId === "dayton" || report.shopId === "covington"),
      false,
    );
    const multiShop = OCTOBER_31_REPORTS.flatMap((report) => report.technicians.map((tech) => tech.name));
    assert.equal(new Set(multiShop).size, multiShop.length);
    const greenville = OCTOBER_31_REPORTS.find((report) => report.shopId === "greenville");
    const before = greenville?.findings.find((finding) => finding.techId === "jack-eversole" && finding.start === "08:04");
    assert.equal(before?.end, "08:12");
    assert.equal(before?.minutes, 8);
    assert.equal(before?.recommendation?.orderId, "G-91445");
    assert.equal(before?.recommendation?.summary, "Start G-91445 10/31 - Continental Carbo ... at 8:04 AM instead of 8:12 AM. The timesheet has no service order on this stretch.");
    const tail = greenville?.findings.find((finding) => finding.techId === "jack-eversole" && finding.start === "09:34");
    assert.equal(tail?.end, "09:44");
    assert.equal(tail?.minutes, 10);
    assert.equal(tail?.recommendation?.orderId, "G-91445");
    assert.equal(tail?.recommendation?.summary, "Keep G-91445 Service Auxiliary Engine until 9:44 AM. The timesheet has no service order on this stretch.");
    assert.deepEqual(
      requiredDecisionFindingIds(OCTOBER_31_REPORTS, { day: saturdayOctober31, shopId: "greenville" }),
      ["2026-10-31-greenville-jack-eversole-02", "2026-10-31-greenville-jack-eversole-07"],
    );
    assert.equal(
      greenville?.findings.some((finding) => finding.techId === "gage-wills" && (finding.nonPro || finding.recommendation)),
      false,
    );
  });
});

describe("November 2 download", () => {
  it("keeps the Monday November 2 Details List download, including Travis Hess’s 24-hour placeholder", () => {
    const csv = readFileSync("data/fullbay-timesheets/timesheets-download-2026-11-02.csv", "utf8");
    assert.equal(csv, MONDAY_NOVEMBER_2_DETAILS_CSV);
    const file = parseDetailsListCsv(csv, mondayNovember2);
    assert.equal(file.date, mondayNovember2);
    assert.equal(file.rows.length, 335);
    const byShop = new Map<string, number>();
    for (const record of file.rows) byShop.set(record.shop, (byShop.get(record.shop) ?? 0) + 1);
    assert.equal(byShop.get("The Service Company - Dayton (D)"), 98);
    assert.equal(byShop.get("The Service Company - Greenville (G)"), 71);
    assert.equal(byShop.get("The Service Company - Springfield (S)"), 53);
    assert.equal(byShop.get("The Service Company - Covington (C)"), 73);
    assert.equal(byShop.get("The Service Company - Columbus (CL)"), 39);
    assert.equal(byShop.get("The Service Company-Mobile Units (M)"), 1);
    const travis = file.rows.filter((record) => record.employee === "Travis Hess");
    assert.equal(travis.length, 1);
    assert.equal(travis[0]?.clock_in, "12:00:00AM 11/2/2026");
    assert.equal(travis[0]?.clock_out, "12:00:00AM 11/3/2026");
    assert.equal(travis[0]?.hours, 24);
    assert.equal(travis[0]?.clock_in_activity, "Inactive");
    assert.equal(travis[0]?.so_complaint, "");
    assert.ok(travis[0]?.shop.includes("Covington"));
    const overnight = file.rows.filter((record) => record.clock_out.includes("11/3/2026") || record.clock_in.includes("11/3/2026"));
    assert.deepEqual(
      overnight.map((record) => record.employee),
      ["Travis Hess", "David Johnson"],
    );
    const johnson = overnight.find((record) => record.employee === "David Johnson");
    assert.equal(johnson?.clock_in, "1:09:02PM 11/2/2026");
    assert.equal(johnson?.clock_out, "12:00:00AM 11/3/2026");
    assert.equal(johnson?.hours, 10.85);
    assert.equal(johnson?.clock_in_activity, "Inactive");
    assert.equal(johnson?.so_complaint, "");
    assert.ok(johnson?.shop.includes("Greenville"));
    const flora = file.rows.filter((record) => record.employee === "Thomas Flora");
    assert.equal(flora.length, 5);
    assert.ok(flora.every((record) => record.shop.includes("Greenville")));
    assert.equal(
      Number(flora.filter((record) => !record.so_complaint.trim()).reduce((sum, record) => sum + record.hours, 0).toFixed(2)),
      8.12,
    );
    const floraOrders = flora.filter((record) => record.so_complaint.trim());
    assert.equal(floraOrders.length, 3);
    assert.equal(
      Number(floraOrders.reduce((sum, record) => sum + record.hours, 0).toFixed(2)),
      0.45,
    );
    const benedict = file.rows.filter((record) => record.employee === "James Benedict");
    assert.equal(benedict.length, 4);
    assert.ok(benedict.every((record) => record.shop.includes("Columbus")));
    assert.equal(
      Number(benedict.filter((record) => record.so_complaint.trim()).reduce((sum, record) => sum + record.hours, 0).toFixed(2)),
      1.51,
    );
    assert.equal(file.rows.filter((record) => record.employee === "Kevin Neal").length, 0);
    assert.equal(file.rows.filter((record) => record.employee === "Isaac Stockslager").length, 0);
    assert.equal(file.rows.filter((record) => record.employee === "Nate Graf").length, 21);
    assert.equal(file.rows.filter((record) => record.employee === "Jimmy Shinkle").length, 0);
    assert.equal(file.rows.filter((record) => record.employee === "Jacob Griffith").length, 0);
    const haneyMobile = file.rows.filter((record) => record.employee === "Jeff Haney" && record.shop.includes("Mobile"));
    assert.equal(haneyMobile.length, 1);
    assert.equal(haneyMobile[0]?.clock_in, "6:57:14AM 11/2/2026");
    assert.equal(haneyMobile[0]?.clock_out, "7:16:02AM 11/2/2026");
    assert.equal(haneyMobile[0]?.hours, 0.31);
    assert.equal(haneyMobile[0]?.clock_in_activity, "Shop Meeting");
    assert.equal(haneyMobile[0]?.so_complaint, "");
    const open = file.rows.filter((record) => record.open_punch);
    assert.equal(open.length, 0);
  });

  it("adds Monday November 2 without replacing the earlier loaded days", () => {
    assert.equal(SEED.filter((report) => report.day === "2026-10-02").length, OCTOBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === "2026-10-03").length, OCTOBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === monday).length, OCTOBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesday).length, OCTOBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesday).length, OCTOBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursday).length, OCTOBER_8_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober9).length, OCTOBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober10).length, OCTOBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober12).length, OCTOBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober13).length, OCTOBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober14).length, OCTOBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober15).length, OCTOBER_15_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober16).length, OCTOBER_16_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober17).length, OCTOBER_17_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober19).length, OCTOBER_19_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober20).length, OCTOBER_20_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober21).length, OCTOBER_21_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober22).length, OCTOBER_22_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober23).length, OCTOBER_23_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober24).length, OCTOBER_24_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober26).length, OCTOBER_26_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober27).length, OCTOBER_27_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober28).length, OCTOBER_28_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober29).length, OCTOBER_29_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober30).length, OCTOBER_30_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober31).length, OCTOBER_31_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember2).length, NOVEMBER_2_REPORTS.length);
    assert.equal(SEED.some((report) => report.day === "2026-10-11"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-18"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-25"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-01"), false);
  });

  it("builds Monday November 2 for the shops with service-order time, without foremen, the placeholder, or zero-SO techs", () => {
    assert.deepEqual(
      NOVEMBER_2_REPORTS.map((report) => report.shopId),
      ["dayton", "covington", "greenville", "springfield", "columbus"],
    );
    assert.ok(NOVEMBER_2_REPORTS.every((report) => report.day === mondayNovember2));
    assert.deepEqual(namesOn(NOVEMBER_2_REPORTS, "dayton"), [
      "Brayden Mapp",
      "Chris Clark",
      "Colby Purvis",
      "Cole Lozan",
      "Jeff Haney",
      "Tanveer Dhaliwal",
      "Zach Spencer",
    ]);
    assert.deepEqual(namesOn(NOVEMBER_2_REPORTS, "covington"), ["Anthony Montgomery", "Cline Wirick", "Dane Shelton", "Joe Hueber", "Nate Graf", "Oliver Todd"]);
    assert.deepEqual(namesOn(NOVEMBER_2_REPORTS, "greenville"), ["Cody Kester", "David Johnson", "Gage Wills", "Jack Eversole", "Paul Henry"]);
    assert.deepEqual(namesOn(NOVEMBER_2_REPORTS, "springfield"), ["Chris Queary", "Gary Evans", "John Spichty", "Mike Wooten"]);
    assert.deepEqual(namesOn(NOVEMBER_2_REPORTS, "columbus"), ["Derek Roby", "Griffin Davis", "Stephen Hill"]);
    assert.equal(namesOn(NOVEMBER_2_REPORTS, "mobile").length, 0);
    const techs = NOVEMBER_2_REPORTS.flatMap((report) => report.technicians);
    assert.equal(techs.length, 25);
    const dropped = ["Thomas Flora", "James Benedict", "Isaac Stockslager", "Kevin Neal", "Jimmy Shinkle", "Travis Hess"];
    assert.equal(
      techs.some((tech) => dropped.includes(tech.name)),
      false,
    );
    assert.deepEqual(
      techs.filter((tech) => tech.clockedHours >= 14).map((tech) => tech.id),
      ["david-johnson"],
    );
    assert.deepEqual(
      Object.fromEntries(
        NOVEMBER_2_REPORTS.map((report) => [
          report.shopId,
          {
            techs: report.technicians.length,
            findings: report.findings.length,
            suggestions: requiredDecisionFindingIds(NOVEMBER_2_REPORTS, { day: report.day, shopId: report.shopId }).length,
          },
        ]),
      ),
      {
        dayton: { techs: 7, findings: 90, suggestions: 9 },
        covington: { techs: 6, findings: 71, suggestions: 5 },
        greenville: { techs: 5, findings: 66, suggestions: 7 },
        springfield: { techs: 4, findings: 64, suggestions: 19 },
        columbus: { techs: 3, findings: 34, suggestions: 2 },
      },
    );
    const johnson = techs.find((tech) => tech.id === "david-johnson");
    assert.equal(johnson?.clockedHours, 16.03);
    assert.equal(johnson?.soHours, 8.94);
    const cole = techs.find((tech) => tech.id === "cole-lozan");
    assert.equal(cole?.clockedHours, 10.13);
    assert.equal(cole?.soHours, 9.79);
    const cody = techs.find((tech) => tech.id === "cody-kester");
    assert.equal(cody?.clockedHours, 8.82);
    assert.equal(cody?.soHours, 8.82);
    const haney = techs.find((tech) => tech.id === "jeff-haney");
    assert.equal(haney?.shopId, "dayton");
    assert.equal(haney?.clockedHours, 9.68);
    assert.equal(haney?.soHours, 9.15);
    const nate = techs.find((tech) => tech.id === "nate-graf");
    assert.equal(nate?.shopId, "covington");
    assert.equal(nate?.clockedHours, 10.06);
    assert.equal(nate?.soHours, 6.4);
    assert.equal(haney?.foreignCoveredHours, undefined);
    assert.equal(
      NOVEMBER_2_REPORTS.some((report) => report.findings.some((finding) => finding.minutes >= 24 * 60)),
      false,
    );
    assert.equal(
      NOVEMBER_2_REPORTS.flatMap((report) => report.findings).filter((finding) => finding.forgotClockOut).length,
      1,
    );
    assertReportShape(NOVEMBER_2_REPORTS);
  });

  it("flags David Johnson’s midnight clock-out and reviews the Non-Pro punches that are not already covered", () => {
    assert.equal(
      NOVEMBER_2_REPORTS.some((report) => report.technicians.some((tech) => tech.id === "travis-hess")),
      false,
    );
    assert.equal(
      NOVEMBER_2_REPORTS.some((report) => report.shopId === "mobile"),
      false,
    );
    const multiShop = NOVEMBER_2_REPORTS.flatMap((report) => report.technicians.map((tech) => tech.name));
    assert.equal(new Set(multiShop).size, multiShop.length);
    const greenville = NOVEMBER_2_REPORTS.find((report) => report.shopId === "greenville");
    const forgot = greenville?.findings.find((finding) => finding.techId === "david-johnson" && finding.forgotClockOut);
    assert.equal(forgot?.start, "13:09");
    assert.equal(forgot?.end, "23:59");
    assert.equal(forgot?.forgotClockOut?.suggestedEnd, "16:57");
    assert.equal(forgot?.forgotClockOut?.shift?.late, true);
    assert.equal(forgot?.forgotClockOut?.shift?.clockIn, "13:09");
    assert.equal(forgot?.forgotClockOut?.shift?.clockOut, "23:59");
    assert.equal(forgot?.forgotClockOut?.shift?.hours, 10.85);
    assert.equal(forgot?.forgotClockOut?.order, null);
    const tail = greenville?.findings.find((finding) => finding.techId === "david-johnson" && finding.start === "16:57" && finding.recommendation);
    assert.equal(tail?.end, "23:59");
    assert.equal(tail?.minutes, 423);
    assert.equal(tail?.recommendation?.orderId, "G-91458");
    const whirlpool = greenville?.findings.find((finding) => finding.techId === "gage-wills" && finding.start === "15:59" && finding.nonPro);
    assert.equal(whirlpool?.end, "16:48");
    assert.equal(whirlpool?.minutes, 49);
    assert.match(whirlpool?.detail ?? "", /taking whirlpool back/);
    const waiting = greenville?.findings.find((finding) => finding.techId === "paul-henry" && finding.start === "14:57");
    assert.equal(waiting?.end, "15:07");
    assert.equal(waiting?.minutes, 10);
    assert.equal(waiting?.recommendation, null);
    assert.match(waiting?.suggested ?? "", /Waiting on job/);
    const dayton = NOVEMBER_2_REPORTS.find((report) => report.shopId === "dayton");
    assert.equal(
      dayton?.findings.some((finding) => finding.techId === "jeff-haney" && finding.start === "06:57"),
      false,
    );
    const clarkMeeting = dayton?.findings.find((finding) => finding.techId === "chris-clark" && finding.start === "06:58" && finding.nonPro);
    assert.equal(clarkMeeting?.end, "07:33");
    assert.equal(clarkMeeting?.minutes, 35);
    const beforeMeeting = dayton?.findings.find((finding) => finding.techId === "chris-clark" && finding.start === "06:56");
    assert.equal(beforeMeeting?.recommendation, null);
    assert.match(beforeMeeting?.suggested ?? "", /Non-Pro/);
    const shopHelp = dayton?.findings.find((finding) => finding.techId === "tanveer-dhaliwal" && finding.start === "07:01" && finding.nonPro);
    assert.equal(shopHelp?.end, "07:14");
    assert.equal(shopHelp?.minutes, 13);
    assert.match(shopHelp?.detail ?? "", /shop help/);
    const covered = [
      { techId: "cole-lozan", start: "08:47", end: "09:07", minutes: 20, note: /Test drive Univar Solutions/ },
      { techId: "colby-purvis", start: "07:09", end: "07:58", minutes: 49, note: /cleaned bay/ },
      { techId: "tanveer-dhaliwal", start: "09:27", end: "09:33", minutes: 6, note: /shop help/ },
      { techId: "tanveer-dhaliwal", start: "11:32", end: "11:41", minutes: 9, note: /shop clean/ },
    ].map((expected) => {
      const finding = dayton?.findings.find((item) => item.techId === expected.techId && item.start === expected.start);
      assert.equal(finding?.notAGap, true);
      assert.equal(finding?.end, expected.end);
      assert.equal(finding?.minutes, expected.minutes);
      assert.equal(finding?.recommendation, null);
      assert.equal(finding?.suggested, "Covered by Non-Pro. No edit.");
      assert.match(finding?.detail ?? "", expected.note);
      return finding;
    });
    const springfield = NOVEMBER_2_REPORTS.find((report) => report.shopId === "springfield");
    const warehouse = springfield?.findings.find((finding) => finding.techId === "chris-queary" && finding.start === "15:41" && finding.nonPro);
    assert.equal(warehouse?.end, "17:00");
    assert.equal(warehouse?.minutes, 79);
    assert.match(warehouse?.detail ?? "", /helping andy in warehouse/);
    const floor = springfield?.findings.find((finding) => finding.techId === "john-spichty" && finding.start === "14:36" && finding.nonPro);
    assert.equal(floor?.end, "14:51");
    assert.equal(floor?.minutes, 15);
    assert.match(floor?.detail ?? "", /cleaning the floor/);
    const cleanup = springfield?.findings.find((finding) => finding.techId === "john-spichty" && finding.start === "15:55" && finding.nonPro);
    assert.equal(cleanup?.end, "16:07");
    assert.equal(cleanup?.minutes, 12);
    assert.match(cleanup?.detail ?? "", /cleaning up/);
    const daytonSuggestions = requiredDecisionFindingIds(NOVEMBER_2_REPORTS, { day: mondayNovember2, shopId: "dayton" });
    assert.equal(daytonSuggestions.includes(clarkMeeting?.id ?? ""), true);
    assert.equal(daytonSuggestions.includes(shopHelp?.id ?? ""), true);
    assert.equal(daytonSuggestions.includes(beforeMeeting?.id ?? ""), false);
    for (const finding of covered) assert.equal(daytonSuggestions.includes(finding?.id ?? ""), false);
    const greenvilleSuggestions = requiredDecisionFindingIds(NOVEMBER_2_REPORTS, { day: mondayNovember2, shopId: "greenville" });
    assert.equal(greenvilleSuggestions.includes(forgot?.id ?? ""), true);
    assert.equal(greenvilleSuggestions.includes(tail?.id ?? ""), true);
    assert.equal(greenvilleSuggestions.includes(whirlpool?.id ?? ""), true);
    assert.equal(greenvilleSuggestions.includes(waiting?.id ?? ""), false);
    const springfieldSuggestions = requiredDecisionFindingIds(NOVEMBER_2_REPORTS, { day: mondayNovember2, shopId: "springfield" });
    assert.equal(springfieldSuggestions.includes(warehouse?.id ?? ""), true);
    assert.equal(springfieldSuggestions.includes(floor?.id ?? ""), true);
    assert.equal(springfieldSuggestions.includes(cleanup?.id ?? ""), true);
    const covington = NOVEMBER_2_REPORTS.find((report) => report.shopId === "covington");
    const nateMorning = covington?.findings.find((finding) => finding.id === "2026-11-02-covington-nate-graf-01");
    assert.equal(nateMorning?.techId, "nate-graf");
    assert.equal(nateMorning?.start, "07:00");
    assert.equal(nateMorning?.end, "09:30");
    assert.equal(nateMorning?.minutes, 150);
    assert.equal(nateMorning?.recommendation?.orderId, "C-90860");
    assert.deepEqual(
      requiredDecisionFindingIds(NOVEMBER_2_REPORTS, { day: mondayNovember2, shopId: "covington" }),
      [
        "2026-11-02-covington-cline-wirick-01",
        "2026-11-02-covington-nate-graf-01",
        "2026-11-02-covington-nate-graf-05",
        "2026-11-02-covington-nate-graf-23",
        "2026-11-02-covington-anthony-montgomery-05",
      ],
    );
    assert.deepEqual(
      requiredDecisionFindingIds(NOVEMBER_2_REPORTS, { day: mondayNovember2, shopId: "columbus" }),
      ["2026-11-02-columbus-griffin-davis-10", "2026-11-02-columbus-griffin-davis-12"],
    );
  });
});

describe("November 3 download", () => {
  it("keeps the Tuesday November 3 Details List download, including the 24-hour placeholders", () => {
    const csv = readFileSync("data/fullbay-timesheets/timesheets-download-2026-11-03.csv", "utf8");
    assert.equal(csv, TUESDAY_NOVEMBER_3_DETAILS_CSV);
    const file = parseDetailsListCsv(csv, tuesdayNovember3);
    assert.equal(file.date, tuesdayNovember3);
    assert.equal(file.rows.length, 349);
    const byShop = new Map<string, number>();
    for (const record of file.rows) byShop.set(record.shop, (byShop.get(record.shop) ?? 0) + 1);
    assert.equal(byShop.get("The Service Company - Dayton (D)"), 114);
    assert.equal(byShop.get("The Service Company - Covington (C)"), 87);
    assert.equal(byShop.get("The Service Company - Columbus (CL)"), 54);
    assert.equal(byShop.get("The Service Company - Greenville (G)"), 54);
    assert.equal(byShop.get("The Service Company - Springfield (S)"), 40);
    assert.equal(byShop.get("The Service Company-Mobile Units (M)"), undefined);
    const travis = file.rows.filter((record) => record.employee === "Travis Hess");
    assert.equal(travis.length, 1);
    assert.equal(travis[0]?.clock_in, "12:00:00AM 11/3/2026");
    assert.equal(travis[0]?.clock_out, "12:00:00AM 11/4/2026");
    assert.equal(travis[0]?.hours, 24);
    assert.equal(travis[0]?.clock_in_activity, "Inactive");
    assert.equal(travis[0]?.so_complaint, "");
    assert.ok(travis[0]?.shop.includes("Covington"));
    const jacob = file.rows.filter((record) => record.employee === "Jacob Griffith");
    assert.equal(jacob.length, 1);
    assert.equal(jacob[0]?.clock_in, "12:00:00AM 11/3/2026");
    assert.equal(jacob[0]?.clock_out, "12:00:00AM 11/4/2026");
    assert.equal(jacob[0]?.hours, 24);
    assert.equal(jacob[0]?.clock_in_activity, "Inactive");
    assert.equal(jacob[0]?.so_complaint, "");
    assert.ok(jacob[0]?.shop.includes("Dayton"));
    const overnight = file.rows.filter((record) => record.clock_out.includes("11/4/2026") || record.clock_in.includes("11/4/2026"));
    assert.deepEqual(
      overnight.map((record) => record.employee),
      ["Travis Hess", "Jacob Griffith", "Dane Shelton"],
    );
    const dane = overnight.find((record) => record.employee === "Dane Shelton");
    assert.equal(dane?.clock_in, "5:02:17PM 11/3/2026");
    assert.equal(dane?.clock_out, "12:00:00AM 11/4/2026");
    assert.equal(dane?.hours, 6.96);
    assert.equal(dane?.clock_in_activity, "Normal Non Pro");
    assert.equal(dane?.clock_in_comment, "Installing fire extinguisher into equipment share tractor");
    assert.equal(dane?.so_complaint, "");
    assert.ok(dane?.shop.includes("Covington"));
    const flora = file.rows.filter((record) => record.employee === "Thomas Flora");
    assert.equal(flora.length, 18);
    assert.ok(flora.every((record) => record.shop.includes("Greenville")));
    assert.equal(
      Number(flora.filter((record) => !record.so_complaint.trim()).reduce((sum, record) => sum + record.hours, 0).toFixed(2)),
      9.35,
    );
    const floraOrders = flora.filter((record) => record.so_complaint.trim());
    assert.equal(floraOrders.length, 15);
    assert.equal(
      Number(floraOrders.reduce((sum, record) => sum + record.hours, 0).toFixed(2)),
      6.91,
    );
    const benedict = file.rows.filter((record) => record.employee === "James Benedict");
    assert.equal(benedict.length, 10);
    assert.ok(benedict.every((record) => record.shop.includes("Columbus")));
    assert.equal(
      Number(benedict.filter((record) => record.so_complaint.trim()).reduce((sum, record) => sum + record.hours, 0).toFixed(2)),
      3.4,
    );
    assert.equal(file.rows.filter((record) => record.employee === "Kevin Neal").length, 0);
    assert.equal(file.rows.filter((record) => record.employee === "Isaac Stockslager").length, 0);
    const open = file.rows.filter((record) => record.open_punch);
    assert.equal(open.length, 0);
    assert.equal(file.rows.filter((record) => record.hours === 0).length, 16);
  });

  it("adds Tuesday November 3 without replacing the earlier loaded days", () => {
    assert.equal(SEED.filter((report) => report.day === "2026-10-02").length, OCTOBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === "2026-10-03").length, OCTOBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === monday).length, OCTOBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesday).length, OCTOBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesday).length, OCTOBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursday).length, OCTOBER_8_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober9).length, OCTOBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober10).length, OCTOBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober12).length, OCTOBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober13).length, OCTOBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober14).length, OCTOBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober15).length, OCTOBER_15_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober16).length, OCTOBER_16_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober17).length, OCTOBER_17_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober19).length, OCTOBER_19_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober20).length, OCTOBER_20_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober21).length, OCTOBER_21_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober22).length, OCTOBER_22_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober23).length, OCTOBER_23_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober24).length, OCTOBER_24_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober26).length, OCTOBER_26_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober27).length, OCTOBER_27_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober28).length, OCTOBER_28_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober29).length, OCTOBER_29_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober30).length, OCTOBER_30_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober31).length, OCTOBER_31_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember2).length, NOVEMBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember3).length, NOVEMBER_3_REPORTS.length);
    assert.equal(SEED.some((report) => report.day === "2026-10-11"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-18"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-25"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-01"), false);
  });

  it("builds Tuesday November 3 for the shops with service-order time, without foremen, the placeholders, or zero-SO techs", () => {
    assert.deepEqual(
      NOVEMBER_3_REPORTS.map((report) => report.shopId),
      ["dayton", "covington", "greenville", "springfield", "columbus"],
    );
    assert.ok(NOVEMBER_3_REPORTS.every((report) => report.day === tuesdayNovember3));
    assert.deepEqual(namesOn(NOVEMBER_3_REPORTS, "dayton"), [
      "Brayden Mapp",
      "Chris Clark",
      "Colby Purvis",
      "Cole Lozan",
      "Jeff Haney",
      "Tanveer Dhaliwal",
      "Zach Spencer",
    ]);
    assert.deepEqual(namesOn(NOVEMBER_3_REPORTS, "covington"), ["Anthony Montgomery", "Cline Wirick", "Dane Shelton", "Joe Hueber", "Kody Peters", "Nate Graf"]);
    assert.deepEqual(namesOn(NOVEMBER_3_REPORTS, "greenville"), ["Cody Kester", "Gage Wills", "Jack Eversole"]);
    assert.deepEqual(namesOn(NOVEMBER_3_REPORTS, "springfield"), ["Chris Queary", "John Spichty", "Mike Wooten"]);
    assert.deepEqual(namesOn(NOVEMBER_3_REPORTS, "columbus"), ["Derek Roby", "Griffin Davis", "Stephen Hill"]);
    assert.equal(namesOn(NOVEMBER_3_REPORTS, "mobile").length, 0);
    const techs = NOVEMBER_3_REPORTS.flatMap((report) => report.technicians);
    assert.equal(techs.length, 22);
    const dropped = ["Thomas Flora", "James Benedict", "Isaac Stockslager", "Kevin Neal", "Jimmy Shinkle", "Travis Hess", "Jacob Griffith"];
    assert.equal(
      techs.some((tech) => dropped.includes(tech.name)),
      false,
    );
    assert.deepEqual(
      techs.filter((tech) => tech.clockedHours >= 14).map((tech) => tech.id),
      ["dane-shelton"],
    );
    assert.deepEqual(
      Object.fromEntries(
        NOVEMBER_3_REPORTS.map((report) => [
          report.shopId,
          {
            techs: report.technicians.length,
            findings: report.findings.length,
            suggestions: requiredDecisionFindingIds(NOVEMBER_3_REPORTS, { day: report.day, shopId: report.shopId }).length,
          },
        ]),
      ),
      {
        dayton: { techs: 7, findings: 101, suggestions: 10 },
        covington: { techs: 6, findings: 88, suggestions: 9 },
        greenville: { techs: 3, findings: 34, suggestions: 3 },
        springfield: { techs: 3, findings: 44, suggestions: 13 },
        columbus: { techs: 3, findings: 46, suggestions: 5 },
      },
    );
    const dane = techs.find((tech) => tech.id === "dane-shelton");
    assert.equal(dane?.clockedHours, 15.99);
    assert.equal(dane?.soHours, 8.73);
    const cole = techs.find((tech) => tech.id === "cole-lozan");
    assert.equal(cole?.clockedHours, 10.25);
    assert.equal(cole?.soHours, 9.88);
    assert.equal(dane?.foreignCoveredHours, undefined);
    assert.equal(
      NOVEMBER_3_REPORTS.some((report) => report.findings.some((finding) => finding.minutes >= 24 * 60)),
      false,
    );
    assert.equal(
      NOVEMBER_3_REPORTS.flatMap((report) => report.findings).filter((finding) => finding.forgotClockOut).length,
      1,
    );
    assertReportShape(NOVEMBER_3_REPORTS);
  });

  it("flags Dane Shelton’s midnight clock-out and reviews the Non-Pro punches that are not already covered", () => {
    assert.equal(
      NOVEMBER_3_REPORTS.some((report) => report.technicians.some((tech) => tech.id === "travis-hess" || tech.id === "jacob-griffith")),
      false,
    );
    assert.equal(
      NOVEMBER_3_REPORTS.some((report) => report.shopId === "mobile"),
      false,
    );
    const multiShop = NOVEMBER_3_REPORTS.flatMap((report) => report.technicians.map((tech) => tech.name));
    assert.equal(new Set(multiShop).size, multiShop.length);
    const covington = NOVEMBER_3_REPORTS.find((report) => report.shopId === "covington");
    const forgot = covington?.findings.find((finding) => finding.techId === "dane-shelton" && finding.forgotClockOut);
    assert.equal(forgot?.start, "17:02");
    assert.equal(forgot?.end, "23:59");
    assert.equal(forgot?.minutes, 0);
    assert.equal(forgot?.forgotClockOut?.suggestedEnd, "17:02");
    assert.equal(forgot?.forgotClockOut?.shift?.late, true);
    assert.equal(forgot?.forgotClockOut?.shift?.clockIn, "17:02");
    assert.equal(forgot?.forgotClockOut?.shift?.clockOut, "23:59");
    assert.equal(forgot?.forgotClockOut?.shift?.hours, 6.96);
    assert.equal(forgot?.forgotClockOut?.order, null);
    const extinguisher = covington?.findings.find((finding) => finding.techId === "dane-shelton" && finding.start === "17:02" && finding.nonPro);
    assert.equal(extinguisher?.end, "23:59");
    assert.equal(extinguisher?.minutes, 418);
    assert.match(extinguisher?.detail ?? "", /Installing fire extinguisher into equipment share tractor/);
    const dayton = NOVEMBER_3_REPORTS.find((report) => report.shopId === "dayton");
    const haneyMeeting = dayton?.findings.find((finding) => finding.techId === "jeff-haney" && finding.start === "06:53" && finding.nonPro);
    assert.equal(haneyMeeting?.end, "07:12");
    assert.equal(haneyMeeting?.minutes, 19);
    const clarkAfternoon = dayton?.findings.find((finding) => finding.techId === "chris-clark" && finding.start === "16:29" && finding.nonPro);
    assert.equal(clarkAfternoon?.end, "16:54");
    assert.equal(clarkAfternoon?.minutes, 25);
    const shopClean = [
      { start: "11:13", end: "11:54", minutes: 41 },
      { start: "12:49", end: "13:10", minutes: 21 },
      { start: "16:42", end: "16:57", minutes: 15 },
    ].map((expected) => {
      const finding = dayton?.findings.find((item) => item.techId === "tanveer-dhaliwal" && item.start === expected.start && item.nonPro);
      assert.equal(finding?.end, expected.end);
      assert.equal(finding?.minutes, expected.minutes);
      assert.match(finding?.detail ?? "", /shop clean/);
      return finding;
    });
    const covered = [
      { techId: "cole-lozan", start: "09:25", end: "09:46", minutes: 21, note: /Help set engine/ },
      { techId: "chris-clark", start: "08:27", end: "08:59", minutes: 32, note: /Shop Meeting/ },
      { techId: "tanveer-dhaliwal", start: "11:09", end: "11:12", minutes: 3, note: /shop help/ },
    ].map((expected) => {
      const finding = dayton?.findings.find((item) => item.techId === expected.techId && item.start === expected.start);
      assert.equal(finding?.notAGap, true);
      assert.equal(finding?.end, expected.end);
      assert.equal(finding?.minutes, expected.minutes);
      assert.equal(finding?.recommendation, null);
      assert.equal(finding?.suggested, "Covered by Non-Pro. No edit.");
      assert.match(finding?.detail ?? "", expected.note);
      return finding;
    });
    const greenville = NOVEMBER_3_REPORTS.find((report) => report.shopId === "greenville");
    const jackMeeting = greenville?.findings.find((finding) => finding.techId === "jack-eversole" && finding.start === "07:29");
    assert.equal(jackMeeting?.notAGap, true);
    assert.equal(jackMeeting?.end, "07:41");
    assert.equal(jackMeeting?.minutes, 12);
    assert.equal(jackMeeting?.suggested, "Covered by Non-Pro. No edit.");
    const gageMeeting = greenville?.findings.find((finding) => finding.techId === "gage-wills" && finding.start === "07:30");
    assert.equal(gageMeeting?.notAGap, true);
    assert.equal(gageMeeting?.end, "07:43");
    assert.equal(gageMeeting?.minutes, 13);
    assert.equal(gageMeeting?.suggested, "Covered by Non-Pro. No edit.");
    const springfield = NOVEMBER_3_REPORTS.find((report) => report.shopId === "springfield");
    const training = [
      { start: "12:13", end: "13:00", minutes: 47 },
      { start: "16:19", end: "17:00", minutes: 41 },
    ].map((expected) => {
      const finding = springfield?.findings.find((item) => item.techId === "chris-queary" && item.start === expected.start && item.nonPro);
      assert.equal(finding?.end, expected.end);
      assert.equal(finding?.minutes, expected.minutes);
      assert.match(finding?.detail ?? "", /hda training/);
      return finding;
    });
    const pickup = springfield?.findings.find((finding) => finding.techId === "john-spichty" && finding.start === "11:27" && finding.nonPro);
    assert.equal(pickup?.end, "11:58");
    assert.equal(pickup?.minutes, 31);
    assert.match(pickup?.detail ?? "", /picking up andy/);
    const cleanup = springfield?.findings.find((finding) => finding.techId === "john-spichty" && finding.start === "13:55" && finding.nonPro);
    assert.equal(cleanup?.end, "15:52");
    assert.equal(cleanup?.minutes, 117);
    assert.match(cleanup?.detail ?? "", /cleaning up/);
    const daytonSuggestions = requiredDecisionFindingIds(NOVEMBER_3_REPORTS, { day: tuesdayNovember3, shopId: "dayton" });
    assert.equal(daytonSuggestions.includes(haneyMeeting?.id ?? ""), true);
    assert.equal(daytonSuggestions.includes(clarkAfternoon?.id ?? ""), true);
    for (const finding of shopClean) assert.equal(daytonSuggestions.includes(finding?.id ?? ""), true);
    for (const finding of covered) assert.equal(daytonSuggestions.includes(finding?.id ?? ""), false);
    const covingtonSuggestions = requiredDecisionFindingIds(NOVEMBER_3_REPORTS, { day: tuesdayNovember3, shopId: "covington" });
    assert.equal(covingtonSuggestions.includes(forgot?.id ?? ""), true);
    assert.equal(covingtonSuggestions.includes(extinguisher?.id ?? ""), true);
    const greenvilleSuggestions = requiredDecisionFindingIds(NOVEMBER_3_REPORTS, { day: tuesdayNovember3, shopId: "greenville" });
    assert.equal(greenvilleSuggestions.includes(jackMeeting?.id ?? ""), false);
    assert.equal(greenvilleSuggestions.includes(gageMeeting?.id ?? ""), false);
    const springfieldSuggestions = requiredDecisionFindingIds(NOVEMBER_3_REPORTS, { day: tuesdayNovember3, shopId: "springfield" });
    for (const finding of training) assert.equal(springfieldSuggestions.includes(finding?.id ?? ""), true);
    assert.equal(springfieldSuggestions.includes(pickup?.id ?? ""), true);
    assert.equal(springfieldSuggestions.includes(cleanup?.id ?? ""), true);
    assert.deepEqual(
      requiredDecisionFindingIds(NOVEMBER_3_REPORTS, { day: tuesdayNovember3, shopId: "covington" }),
      [
        "2026-11-03-covington-joe-hueber-04",
        "2026-11-03-covington-dane-shelton-15",
        "2026-11-03-covington-dane-shelton-18",
        "2026-11-03-covington-dane-shelton-21",
        "2026-11-03-covington-dane-shelton-23",
        "2026-11-03-covington-dane-shelton-24",
        "2026-11-03-covington-anthony-montgomery-02",
        "2026-11-03-covington-anthony-montgomery-04",
        "2026-11-03-covington-anthony-montgomery-09",
      ],
    );
    assert.deepEqual(
      requiredDecisionFindingIds(NOVEMBER_3_REPORTS, { day: tuesdayNovember3, shopId: "greenville" }),
      [
        "2026-11-03-greenville-jack-eversole-01",
        "2026-11-03-greenville-jack-eversole-06",
        "2026-11-03-greenville-jack-eversole-12",
      ],
    );
    assert.deepEqual(
      requiredDecisionFindingIds(NOVEMBER_3_REPORTS, { day: tuesdayNovember3, shopId: "columbus" }),
      [
        "2026-11-03-columbus-stephen-hill-01",
        "2026-11-03-columbus-stephen-hill-11",
        "2026-11-03-columbus-griffin-davis-03",
        "2026-11-03-columbus-griffin-davis-08",
        "2026-11-03-columbus-griffin-davis-20",
      ],
    );
  });
});

describe("November 4 download", () => {
  it("keeps the Wednesday November 4 Details List download, including the 24-hour placeholders", () => {
    const csv = readFileSync("data/fullbay-timesheets/timesheets-download-2026-11-04.csv", "utf8");
    assert.equal(csv, WEDNESDAY_NOVEMBER_4_DETAILS_CSV);
    const file = parseDetailsListCsv(csv, wednesdayNovember4);
    assert.equal(file.date, wednesdayNovember4);
    assert.equal(file.rows.length, 305);
    const byShop = new Map<string, number>();
    for (const record of file.rows) byShop.set(record.shop, (byShop.get(record.shop) ?? 0) + 1);
    assert.equal(byShop.get("The Service Company - Dayton (D)"), 76);
    assert.equal(byShop.get("The Service Company - Covington (C)"), 80);
    assert.equal(byShop.get("The Service Company - Columbus (CL)"), 47);
    assert.equal(byShop.get("The Service Company - Greenville (G)"), 68);
    assert.equal(byShop.get("The Service Company - Springfield (S)"), 33);
    assert.equal(byShop.get("The Service Company-Mobile Units (M)"), 1);
    const travis = file.rows.filter((record) => record.employee === "Travis Hess");
    assert.equal(travis.length, 1);
    assert.equal(travis[0]?.clock_in, "12:00:00AM 11/4/2026");
    assert.equal(travis[0]?.clock_out, "12:00:00AM 11/5/2026");
    assert.equal(travis[0]?.hours, 24);
    assert.equal(travis[0]?.clock_in_activity, "Inactive");
    assert.equal(travis[0]?.so_complaint, "");
    assert.ok(travis[0]?.shop.includes("Covington"));
    const jacob = file.rows.filter((record) => record.employee === "Jacob Griffith");
    assert.equal(jacob.length, 1);
    assert.equal(jacob[0]?.clock_in, "12:00:00AM 11/4/2026");
    assert.equal(jacob[0]?.clock_out, "12:00:00AM 11/5/2026");
    assert.equal(jacob[0]?.hours, 24);
    assert.equal(jacob[0]?.clock_in_activity, "Inactive");
    assert.equal(jacob[0]?.so_complaint, "");
    assert.ok(jacob[0]?.shop.includes("Dayton"));
    const overnight = file.rows.filter((record) => record.clock_out.includes("11/5/2026") || record.clock_in.includes("11/5/2026"));
    assert.deepEqual(
      overnight.map((record) => record.employee),
      ["Travis Hess", "Jacob Griffith"],
    );
    const flora = file.rows.filter((record) => record.employee === "Thomas Flora");
    assert.equal(flora.length, 15);
    assert.ok(flora.every((record) => record.shop.includes("Greenville")));
    assert.equal(
      Number(flora.filter((record) => !record.so_complaint.trim()).reduce((sum, record) => sum + record.hours, 0).toFixed(2)),
      9.33,
    );
    const floraOrders = flora.filter((record) => record.so_complaint.trim());
    assert.equal(floraOrders.length, 13);
    assert.equal(
      Number(floraOrders.reduce((sum, record) => sum + record.hours, 0).toFixed(2)),
      6.27,
    );
    const benedict = file.rows.filter((record) => record.employee === "James Benedict");
    assert.equal(benedict.length, 11);
    assert.ok(benedict.every((record) => record.shop.includes("Columbus")));
    assert.equal(
      Number(benedict.filter((record) => !record.so_complaint.trim()).reduce((sum, record) => sum + record.hours, 0).toFixed(2)),
      3.24,
    );
    assert.equal(
      Number(benedict.filter((record) => record.so_complaint.trim()).reduce((sum, record) => sum + record.hours, 0).toFixed(2)),
      3.24,
    );
    assert.equal(file.rows.filter((record) => record.employee === "Kevin Neal").length, 0);
    assert.equal(file.rows.filter((record) => record.employee === "Isaac Stockslager").length, 0);
    const jimmy = file.rows.filter((record) => record.employee === "Jimmy Shinkle");
    assert.equal(jimmy.length, 2);
    assert.ok(jimmy.every((record) => record.shop.includes("Dayton") && record.so_complaint === ""));
    assert.equal(Number(jimmy.reduce((sum, record) => sum + record.hours, 0).toFixed(2)), 9.09);
    const mobile = file.rows.filter((record) => record.shop.includes("Mobile"));
    assert.equal(mobile.length, 1);
    assert.equal(mobile[0]?.employee, "Jeff Haney");
    assert.equal(mobile[0]?.clock_in, "7:03:06AM 11/4/2026");
    assert.equal(mobile[0]?.clock_out, "7:07:53AM 11/4/2026");
    assert.equal(mobile[0]?.hours, 0.08);
    assert.equal(mobile[0]?.clock_in_activity, "Shop Meeting");
    assert.equal(mobile[0]?.so_complaint, "");
    const open = file.rows.filter((record) => record.open_punch);
    assert.equal(open.length, 0);
    assert.equal(file.rows.filter((record) => record.hours === 0).length, 7);
  });

  it("adds Wednesday November 4 without replacing the earlier loaded days", () => {
    assert.equal(SEED.filter((report) => report.day === "2026-10-02").length, OCTOBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === "2026-10-03").length, OCTOBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === monday).length, OCTOBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesday).length, OCTOBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesday).length, OCTOBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursday).length, OCTOBER_8_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober9).length, OCTOBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober10).length, OCTOBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober12).length, OCTOBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober13).length, OCTOBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober14).length, OCTOBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober15).length, OCTOBER_15_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober16).length, OCTOBER_16_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober17).length, OCTOBER_17_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober19).length, OCTOBER_19_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober20).length, OCTOBER_20_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober21).length, OCTOBER_21_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober22).length, OCTOBER_22_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober23).length, OCTOBER_23_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober24).length, OCTOBER_24_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober26).length, OCTOBER_26_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober27).length, OCTOBER_27_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober28).length, OCTOBER_28_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober29).length, OCTOBER_29_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober30).length, OCTOBER_30_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober31).length, OCTOBER_31_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember2).length, NOVEMBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember3).length, NOVEMBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember4).length, NOVEMBER_4_REPORTS.length);
    assert.equal(SEED.some((report) => report.day === "2026-10-11"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-18"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-25"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-01"), false);
  });

  it("builds Wednesday November 4 for the shops with service-order time, without foremen, the placeholders, or zero-SO techs", () => {
    assert.deepEqual(
      NOVEMBER_4_REPORTS.map((report) => report.shopId),
      ["dayton", "covington", "greenville", "springfield", "columbus"],
    );
    assert.ok(NOVEMBER_4_REPORTS.every((report) => report.day === wednesdayNovember4));
    assert.deepEqual(namesOn(NOVEMBER_4_REPORTS, "dayton"), [
      "Brayden Mapp",
      "Chris Clark",
      "Colby Purvis",
      "Cole Lozan",
      "Jeff Haney",
      "Tanveer Dhaliwal",
      "Zach Spencer",
    ]);
    assert.deepEqual(namesOn(NOVEMBER_4_REPORTS, "covington"), [
      "Anthony Montgomery",
      "Chuck Williams",
      "Cline Wirick",
      "Dane Shelton",
      "Joe Hueber",
      "Kody Peters",
      "Nate Graf",
    ]);
    assert.deepEqual(namesOn(NOVEMBER_4_REPORTS, "greenville"), ["Cody Kester", "David Johnson", "Gage Wills", "Jack Eversole"]);
    assert.deepEqual(namesOn(NOVEMBER_4_REPORTS, "springfield"), ["Chris Queary", "Mike Wooten"]);
    assert.deepEqual(namesOn(NOVEMBER_4_REPORTS, "columbus"), ["Derek Roby", "Griffin Davis", "Stephen Hill"]);
    assert.equal(namesOn(NOVEMBER_4_REPORTS, "mobile").length, 0);
    const techs = NOVEMBER_4_REPORTS.flatMap((report) => report.technicians);
    assert.equal(techs.length, 23);
    const dropped = ["Thomas Flora", "James Benedict", "Isaac Stockslager", "Kevin Neal", "Travis Hess", "Jacob Griffith", "Jimmy Shinkle"];
    assert.equal(
      techs.some((tech) => dropped.includes(tech.name)),
      false,
    );
    assert.deepEqual(
      techs.filter((tech) => tech.clockedHours >= 14).map((tech) => tech.id),
      [],
    );
    assert.equal(techs.every((tech) => tech.foreignCoveredHours == null), true);
    assert.deepEqual(
      Object.fromEntries(
        NOVEMBER_4_REPORTS.map((report) => [
          report.shopId,
          {
            techs: report.technicians.length,
            findings: report.findings.length,
            suggestions: requiredDecisionFindingIds(NOVEMBER_4_REPORTS, { day: report.day, shopId: report.shopId }).length,
          },
        ]),
      ),
      {
        dayton: { techs: 7, findings: 67, suggestions: 8 },
        covington: { techs: 7, findings: 79, suggestions: 9 },
        greenville: { techs: 4, findings: 56, suggestions: 7 },
        springfield: { techs: 2, findings: 32, suggestions: 5 },
        columbus: { techs: 3, findings: 37, suggestions: 4 },
      },
    );
    const clark = techs.find((tech) => tech.id === "chris-clark");
    assert.equal(clark?.shopId, "dayton");
    assert.equal(clark?.clockedHours, 11.61);
    assert.equal(clark?.soHours, 11.56);
    const tanveer = techs.find((tech) => tech.id === "tanveer-dhaliwal");
    assert.equal(tanveer?.clockedHours, 5.05);
    assert.equal(tanveer?.soHours, 4.5);
    const mike = techs.find((tech) => tech.id === "mike-wooten");
    assert.equal(mike?.shopId, "springfield");
    assert.equal(mike?.clockedHours, 8.57);
    assert.equal(mike?.soHours, 6.6);
    const chuck = techs.find((tech) => tech.id === "chuck-williams");
    assert.equal(chuck?.shopId, "covington");
    assert.equal(chuck?.clockedHours, 1.16);
    assert.equal(chuck?.soHours, 1.16);
    const jeff = techs.find((tech) => tech.id === "jeff-haney");
    assert.equal(jeff?.shopId, "dayton");
    assert.equal(jeff?.clockedHours, 9.07);
    assert.equal(jeff?.soHours, 8.21);
    assert.equal(
      NOVEMBER_4_REPORTS.some((report) => report.findings.some((finding) => finding.minutes >= 24 * 60)),
      false,
    );
    assert.equal(
      NOVEMBER_4_REPORTS.flatMap((report) => report.findings).filter((finding) => finding.forgotClockOut).length,
      0,
    );
    assertReportShape(NOVEMBER_4_REPORTS);
  });

  it("keeps covered Non-Pro punches off the suggestion list and leaves the Mobile shop meeting on Mobile", () => {
    assert.equal(
      NOVEMBER_4_REPORTS.some((report) => report.technicians.some((tech) => tech.id === "travis-hess" || tech.id === "jacob-griffith" || tech.id === "jimmy-shinkle")),
      false,
    );
    assert.equal(
      NOVEMBER_4_REPORTS.some((report) => report.shopId === "mobile"),
      false,
    );
    const multiShop = NOVEMBER_4_REPORTS.flatMap((report) => report.technicians.map((tech) => tech.name));
    assert.equal(new Set(multiShop).size, multiShop.length);
    const dayton = NOVEMBER_4_REPORTS.find((report) => report.shopId === "dayton");
    assert.equal(
      dayton?.findings.some((finding) => finding.techId === "jeff-haney" && finding.start === "07:03"),
      false,
    );
    const covered = [
      { techId: "cole-lozan", start: "07:25", end: "07:36", minutes: 11, note: /Shop Meeting/ },
      { techId: "colby-purvis", start: "07:28", end: "07:38", minutes: 10, note: /Shop Meeting/ },
      { techId: "tanveer-dhaliwal", start: "07:25", end: "07:50", minutes: 25, note: /Shop Meeting/ },
    ].map((expected) => {
      const finding = dayton?.findings.find((item) => item.techId === expected.techId && item.start === expected.start);
      assert.equal(finding?.notAGap, true);
      assert.equal(finding?.end, expected.end);
      assert.equal(finding?.minutes, expected.minutes);
      assert.equal(finding?.recommendation, null);
      assert.equal(finding?.suggested, "Covered by Non-Pro. No edit.");
      assert.match(finding?.detail ?? "", expected.note);
      return finding;
    });
    const shopClean = dayton?.findings.find((finding) => finding.techId === "tanveer-dhaliwal" && finding.start === "07:04" && finding.nonPro);
    assert.equal(shopClean?.end, "07:11");
    assert.equal(shopClean?.minutes, 7);
    assert.match(shopClean?.detail ?? "", /shop clean/);
    const haneyGap = dayton?.findings.find((finding) => finding.id === "2026-11-04-dayton-jeff-haney-02");
    assert.equal(haneyGap?.start, "07:10");
    assert.equal(haneyGap?.end, "07:25");
    assert.equal(haneyGap?.minutes, 15);
    assert.equal(haneyGap?.recommendation?.orderId, "D-88509");
    const haneyMeeting = dayton?.findings.find((finding) => finding.techId === "jeff-haney" && finding.start === "07:25" && finding.nonPro);
    assert.equal(haneyMeeting?.end, "07:58");
    assert.equal(haneyMeeting?.minutes, 33);
    const springfield = NOVEMBER_4_REPORTS.find((report) => report.shopId === "springfield");
    const moving = springfield?.findings.find((finding) => finding.techId === "chris-queary" && finding.start === "07:33");
    assert.equal(moving?.notAGap, true);
    assert.equal(moving?.end, "08:38");
    assert.equal(moving?.minutes, 65);
    assert.equal(moving?.suggested, "Covered by Non-Pro. No edit.");
    assert.match(moving?.detail ?? "", /moving trucks around/);
    const quearyMeeting = springfield?.findings.find((finding) => finding.techId === "chris-queary" && finding.start === "08:45");
    assert.equal(quearyMeeting?.notAGap, true);
    assert.equal(quearyMeeting?.end, "08:54");
    assert.equal(quearyMeeting?.minutes, 9);
    assert.equal(quearyMeeting?.suggested, "Covered by Non-Pro. No edit.");
    const moveTrucks = springfield?.findings.find((finding) => finding.techId === "mike-wooten" && finding.start === "08:31");
    assert.equal(moveTrucks?.notAGap, true);
    assert.equal(moveTrucks?.end, "08:34");
    assert.equal(moveTrucks?.minutes, 3);
    assert.match(moveTrucks?.detail ?? "", /move trucks/);
    const mikeMeeting = springfield?.findings.find((finding) => finding.techId === "mike-wooten" && finding.start === "08:46");
    assert.equal(mikeMeeting?.notAGap, true);
    assert.equal(mikeMeeting?.end, "09:00");
    assert.equal(mikeMeeting?.minutes, 14);
    assert.equal(mikeMeeting?.suggested, "Covered by Non-Pro. No edit.");
    const mikeGap = springfield?.findings.find((finding) => finding.id === "2026-11-04-springfield-mike-wooten-13");
    assert.equal(mikeGap?.start, "10:33");
    assert.equal(mikeGap?.end, "11:49");
    assert.equal(mikeGap?.minutes, 76);
    assert.equal(mikeGap?.recommendation?.orderId, "S-91577");
    const covington = NOVEMBER_4_REPORTS.find((report) => report.shopId === "covington");
    const pump = covington?.findings.find((finding) => finding.techId === "joe-hueber" && finding.start === "13:04" && finding.nonPro);
    assert.equal(pump?.end, "13:28");
    assert.equal(pump?.minutes, 24);
    assert.match(pump?.detail ?? "", /Worked on Herb Hess pump/);
    const daytonSuggestions = requiredDecisionFindingIds(NOVEMBER_4_REPORTS, { day: wednesdayNovember4, shopId: "dayton" });
    for (const finding of covered) assert.equal(daytonSuggestions.includes(finding?.id ?? ""), false);
    assert.equal(daytonSuggestions.includes(shopClean?.id ?? ""), true);
    assert.equal(daytonSuggestions.includes(haneyGap?.id ?? ""), true);
    assert.equal(daytonSuggestions.includes(haneyMeeting?.id ?? ""), true);
    const springfieldSuggestions = requiredDecisionFindingIds(NOVEMBER_4_REPORTS, { day: wednesdayNovember4, shopId: "springfield" });
    assert.equal(springfieldSuggestions.includes(moving?.id ?? ""), false);
    assert.equal(springfieldSuggestions.includes(quearyMeeting?.id ?? ""), false);
    assert.equal(springfieldSuggestions.includes(moveTrucks?.id ?? ""), false);
    assert.equal(springfieldSuggestions.includes(mikeMeeting?.id ?? ""), false);
    assert.equal(springfieldSuggestions.includes(mikeGap?.id ?? ""), true);
    const covingtonSuggestions = requiredDecisionFindingIds(NOVEMBER_4_REPORTS, { day: wednesdayNovember4, shopId: "covington" });
    assert.equal(covingtonSuggestions.includes(pump?.id ?? ""), true);
    assert.deepEqual(daytonSuggestions, [
      "2026-11-04-dayton-brayden-mapp-12",
      "2026-11-04-dayton-brayden-mapp-14",
      "2026-11-04-dayton-tanveer-dhaliwal-01",
      "2026-11-04-dayton-tanveer-dhaliwal-08",
      "2026-11-04-dayton-jeff-haney-02",
      "2026-11-04-dayton-jeff-haney-03",
      "2026-11-04-dayton-jeff-haney-07",
      "2026-11-04-dayton-jeff-haney-12",
    ]);
    assert.deepEqual(covingtonSuggestions, [
      "2026-11-04-covington-cline-wirick-07",
      "2026-11-04-covington-joe-hueber-16",
      "2026-11-04-covington-joe-hueber-17",
      "2026-11-04-covington-joe-hueber-19",
      "2026-11-04-covington-anthony-montgomery-03",
      "2026-11-04-covington-anthony-montgomery-05",
      "2026-11-04-covington-anthony-montgomery-07",
      "2026-11-04-covington-nate-graf-01",
      "2026-11-04-covington-kody-peters-08",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(NOVEMBER_4_REPORTS, { day: wednesdayNovember4, shopId: "greenville" }), [
      "2026-11-04-greenville-david-johnson-01",
      "2026-11-04-greenville-gage-wills-07",
      "2026-11-04-greenville-jack-eversole-01",
      "2026-11-04-greenville-jack-eversole-05",
      "2026-11-04-greenville-jack-eversole-07",
      "2026-11-04-greenville-jack-eversole-12",
      "2026-11-04-greenville-cody-kester-06",
    ]);
    assert.deepEqual(springfieldSuggestions, [
      "2026-11-04-springfield-chris-queary-01",
      "2026-11-04-springfield-chris-queary-10",
      "2026-11-04-springfield-mike-wooten-09",
      "2026-11-04-springfield-mike-wooten-13",
      "2026-11-04-springfield-mike-wooten-18",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(NOVEMBER_4_REPORTS, { day: wednesdayNovember4, shopId: "columbus" }), [
      "2026-11-04-columbus-griffin-davis-05",
      "2026-11-04-columbus-griffin-davis-07",
      "2026-11-04-columbus-griffin-davis-11",
      "2026-11-04-columbus-griffin-davis-19",
    ]);
  });
});

describe("November 5 download", () => {
  it("keeps the Thursday November 5 Details List download, including the 24-hour placeholders", () => {
    const csv = readFileSync("data/fullbay-timesheets/timesheets-download-2026-11-05.csv", "utf8");
    assert.equal(csv, THURSDAY_NOVEMBER_5_DETAILS_CSV);
    const file = parseDetailsListCsv(csv, thursdayNovember5);
    assert.equal(file.date, thursdayNovember5);
    assert.equal(file.rows.length, 295);
    const byShop = new Map<string, number>();
    for (const record of file.rows) byShop.set(record.shop, (byShop.get(record.shop) ?? 0) + 1);
    assert.equal(byShop.get("The Service Company - Dayton (D)"), 75);
    assert.equal(byShop.get("The Service Company - Covington (C)"), 85);
    assert.equal(byShop.get("The Service Company - Columbus (CL)"), 38);
    assert.equal(byShop.get("The Service Company - Greenville (G)"), 62);
    assert.equal(byShop.get("The Service Company - Springfield (S)"), 35);
    assert.equal(byShop.get("The Service Company-Mobile Units (M)"), undefined);
    const travis = file.rows.filter((record) => record.employee === "Travis Hess");
    assert.equal(travis.length, 1);
    assert.equal(travis[0]?.clock_in, "12:00:00AM 11/5/2026");
    assert.equal(travis[0]?.clock_out, "12:00:00AM 11/6/2026");
    assert.equal(travis[0]?.hours, 24);
    assert.equal(travis[0]?.clock_in_activity, "Inactive");
    assert.equal(travis[0]?.so_complaint, "");
    assert.ok(travis[0]?.shop.includes("Covington"));
    const jacob = file.rows.filter((record) => record.employee === "Jacob Griffith");
    assert.equal(jacob.length, 1);
    assert.equal(jacob[0]?.clock_in, "12:00:00AM 11/5/2026");
    assert.equal(jacob[0]?.clock_out, "12:00:00AM 11/6/2026");
    assert.equal(jacob[0]?.hours, 24);
    assert.equal(jacob[0]?.clock_in_activity, "Inactive");
    assert.equal(jacob[0]?.so_complaint, "");
    assert.ok(jacob[0]?.shop.includes("Dayton"));
    const overnight = file.rows.filter((record) => record.clock_out.includes("11/6/2026") || record.clock_in.includes("11/6/2026"));
    assert.deepEqual(
      overnight.map((record) => record.employee),
      ["Travis Hess", "Jacob Griffith"],
    );
    const flora = file.rows.filter((record) => record.employee === "Thomas Flora");
    assert.equal(flora.length, 6);
    assert.ok(flora.every((record) => record.shop.includes("Greenville")));
    assert.equal(
      Number(flora.filter((record) => !record.so_complaint.trim()).reduce((sum, record) => sum + record.hours, 0).toFixed(2)),
      9.2,
    );
    const floraOrders = flora.filter((record) => record.so_complaint.trim());
    assert.equal(floraOrders.length, 4);
    assert.equal(
      Number(floraOrders.reduce((sum, record) => sum + record.hours, 0).toFixed(2)),
      1.52,
    );
    const benedict = file.rows.filter((record) => record.employee === "James Benedict");
    assert.equal(benedict.length, 4);
    assert.ok(benedict.every((record) => record.shop.includes("Columbus")));
    assert.equal(
      Number(benedict.filter((record) => !record.so_complaint.trim()).reduce((sum, record) => sum + record.hours, 0).toFixed(2)),
      0.88,
    );
    assert.equal(
      Number(benedict.filter((record) => record.so_complaint.trim()).reduce((sum, record) => sum + record.hours, 0).toFixed(2)),
      0.88,
    );
    assert.equal(file.rows.filter((record) => record.employee === "Kevin Neal").length, 0);
    assert.equal(file.rows.filter((record) => record.employee === "Isaac Stockslager").length, 0);
    const jimmy = file.rows.filter((record) => record.employee === "Jimmy Shinkle");
    assert.equal(jimmy.length, 2);
    assert.ok(jimmy.every((record) => record.shop.includes("Dayton") && record.so_complaint === ""));
    assert.equal(Number(jimmy.reduce((sum, record) => sum + record.hours, 0).toFixed(2)), 9.28);
    assert.equal(file.rows.filter((record) => record.shop.includes("Mobile")).length, 0);
    const open = file.rows.filter((record) => record.open_punch);
    assert.equal(open.length, 0);
    assert.equal(file.rows.filter((record) => record.hours === 0).length, 16);
  });

  it("adds Thursday November 5 without replacing the earlier loaded days", () => {
    assert.equal(SEED.filter((report) => report.day === "2026-10-02").length, OCTOBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === "2026-10-03").length, OCTOBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === monday).length, OCTOBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesday).length, OCTOBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesday).length, OCTOBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursday).length, OCTOBER_8_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober9).length, OCTOBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober10).length, OCTOBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober12).length, OCTOBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober13).length, OCTOBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober14).length, OCTOBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober15).length, OCTOBER_15_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober16).length, OCTOBER_16_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober17).length, OCTOBER_17_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober19).length, OCTOBER_19_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober20).length, OCTOBER_20_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober21).length, OCTOBER_21_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober22).length, OCTOBER_22_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober23).length, OCTOBER_23_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober24).length, OCTOBER_24_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober26).length, OCTOBER_26_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober27).length, OCTOBER_27_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober28).length, OCTOBER_28_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober29).length, OCTOBER_29_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober30).length, OCTOBER_30_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober31).length, OCTOBER_31_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember2).length, NOVEMBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember3).length, NOVEMBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember4).length, NOVEMBER_4_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember5).length, NOVEMBER_5_REPORTS.length);
    assert.equal(SEED.some((report) => report.day === "2026-10-11"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-18"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-25"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-01"), false);
  });

  it("builds Thursday November 5 for the shops with service-order time, without foremen, the placeholders, or zero-SO techs", () => {
    assert.deepEqual(
      NOVEMBER_5_REPORTS.map((report) => report.shopId),
      ["dayton", "covington", "greenville", "springfield", "columbus"],
    );
    assert.ok(NOVEMBER_5_REPORTS.every((report) => report.day === thursdayNovember5));
    assert.deepEqual(namesOn(NOVEMBER_5_REPORTS, "dayton"), [
      "Brayden Mapp",
      "Colby Purvis",
      "Cole Lozan",
      "Jeff Haney",
      "Tanveer Dhaliwal",
      "Zach Spencer",
    ]);
    assert.deepEqual(namesOn(NOVEMBER_5_REPORTS, "covington"), [
      "Anthony Montgomery",
      "Chuck Williams",
      "Cline Wirick",
      "Dane Shelton",
      "Joe Hueber",
      "Kody Peters",
      "Nate Graf",
    ]);
    assert.deepEqual(namesOn(NOVEMBER_5_REPORTS, "greenville"), ["Cody Kester", "David Johnson", "Gage Wills", "Jack Eversole"]);
    assert.deepEqual(namesOn(NOVEMBER_5_REPORTS, "springfield"), ["Chris Queary", "John Spichty", "Mike Wooten"]);
    assert.deepEqual(namesOn(NOVEMBER_5_REPORTS, "columbus"), ["Derek Roby", "Griffin Davis", "Stephen Hill"]);
    assert.equal(namesOn(NOVEMBER_5_REPORTS, "mobile").length, 0);
    const techs = NOVEMBER_5_REPORTS.flatMap((report) => report.technicians);
    assert.equal(techs.length, 23);
    const dropped = ["Thomas Flora", "James Benedict", "Isaac Stockslager", "Kevin Neal", "Travis Hess", "Jacob Griffith", "Jimmy Shinkle"];
    assert.equal(
      techs.some((tech) => dropped.includes(tech.name)),
      false,
    );
    assert.deepEqual(
      techs.filter((tech) => tech.clockedHours >= 14).map((tech) => tech.id),
      [],
    );
    assert.equal(techs.every((tech) => tech.foreignCoveredHours == null), true);
    assert.deepEqual(
      Object.fromEntries(
        NOVEMBER_5_REPORTS.map((report) => [
          report.shopId,
          {
            techs: report.technicians.length,
            findings: report.findings.length,
            suggestions: requiredDecisionFindingIds(NOVEMBER_5_REPORTS, { day: report.day, shopId: report.shopId }).length,
          },
        ]),
      ),
      {
        dayton: { techs: 6, findings: 66, suggestions: 4 },
        covington: { techs: 7, findings: 77, suggestions: 5 },
        greenville: { techs: 4, findings: 52, suggestions: 1 },
        springfield: { techs: 3, findings: 36, suggestions: 5 },
        columbus: { techs: 3, findings: 32, suggestions: 1 },
      },
    );
    const cole = techs.find((tech) => tech.id === "cole-lozan");
    assert.equal(cole?.shopId, "dayton");
    assert.equal(cole?.clockedHours, 10.06);
    assert.equal(cole?.soHours, 10.04);
    const jeff = techs.find((tech) => tech.id === "jeff-haney");
    assert.equal(jeff?.shopId, "dayton");
    assert.equal(jeff?.clockedHours, 10);
    assert.equal(jeff?.soHours, 9.23);
    const chuck = techs.find((tech) => tech.id === "chuck-williams");
    assert.equal(chuck?.shopId, "covington");
    assert.equal(chuck?.clockedHours, 1.93);
    assert.equal(chuck?.soHours, 1.93);
    assert.equal(
      NOVEMBER_5_REPORTS.some((report) => report.findings.some((finding) => finding.minutes >= 24 * 60)),
      false,
    );
    assert.equal(
      NOVEMBER_5_REPORTS.flatMap((report) => report.findings).filter((finding) => finding.forgotClockOut).length,
      0,
    );
    assertReportShape(NOVEMBER_5_REPORTS);
  });

  it("keeps covered Non-Pro punches off the suggestion list", () => {
    assert.equal(
      NOVEMBER_5_REPORTS.some((report) => report.technicians.some((tech) => tech.id === "travis-hess" || tech.id === "jacob-griffith" || tech.id === "jimmy-shinkle")),
      false,
    );
    assert.equal(
      NOVEMBER_5_REPORTS.some((report) => report.shopId === "mobile"),
      false,
    );
    const multiShop = NOVEMBER_5_REPORTS.flatMap((report) => report.technicians.map((tech) => tech.name));
    assert.equal(new Set(multiShop).size, multiShop.length);
    const dayton = NOVEMBER_5_REPORTS.find((report) => report.shopId === "dayton");
    const haneyMeeting = dayton?.findings.find((finding) => finding.techId === "jeff-haney" && finding.start === "06:58" && finding.nonPro);
    assert.equal(haneyMeeting?.end, "07:16");
    assert.equal(haneyMeeting?.minutes, 18);
    assert.match(haneyMeeting?.detail ?? "", /Shop Meeting/);
    const covered = [
      { techId: "jeff-haney", start: "10:17", end: "10:34", minutes: 17, note: /Shop Meeting/ },
      { techId: "tanveer-dhaliwal", start: "13:09", end: "13:15", minutes: 6, note: /plugged tire/ },
      { techId: "tanveer-dhaliwal", start: "14:42", end: "14:47", minutes: 5, note: /shop clean/ },
    ].map((expected) => {
      const finding = dayton?.findings.find((item) => item.techId === expected.techId && item.start === expected.start);
      assert.equal(finding?.notAGap, true);
      assert.equal(finding?.end, expected.end);
      assert.equal(finding?.minutes, expected.minutes);
      assert.equal(finding?.recommendation, null);
      assert.equal(finding?.suggested, "Covered by Non-Pro. No edit.");
      assert.match(finding?.detail ?? "", expected.note);
      return finding;
    });
    const covington = NOVEMBER_5_REPORTS.find((report) => report.shopId === "covington");
    const coveredCovington = [
      { techId: "kody-peters", start: "07:32", end: "07:39", minutes: 7 },
      { techId: "anthony-montgomery", start: "07:33", end: "07:39", minutes: 6 },
      { techId: "joe-hueber", start: "07:33", end: "07:38", minutes: 5 },
    ].map((expected) => {
      const finding = covington?.findings.find((item) => item.techId === expected.techId && item.start === expected.start);
      assert.equal(finding?.notAGap, true);
      assert.equal(finding?.end, expected.end);
      assert.equal(finding?.minutes, expected.minutes);
      assert.equal(finding?.suggested, "Covered by Non-Pro. No edit.");
      assert.match(finding?.detail ?? "", /Shop Meeting/);
      return finding;
    });
    const joeGap = covington?.findings.find((finding) => finding.id === "2026-11-05-covington-joe-hueber-11");
    assert.equal(joeGap?.start, "16:36");
    assert.equal(joeGap?.end, "16:39");
    assert.equal(joeGap?.minutes, 3);
    assert.equal(joeGap?.recommendation?.orderId, "C-91527");
    const greenville = NOVEMBER_5_REPORTS.find((report) => report.shopId === "greenville");
    const cleaning = greenville?.findings.find((finding) => finding.techId === "jack-eversole" && finding.start === "16:18");
    assert.equal(cleaning?.notAGap, true);
    assert.equal(cleaning?.end, "16:26");
    assert.equal(cleaning?.minutes, 8);
    assert.equal(cleaning?.suggested, "Covered by Non-Pro. No edit.");
    assert.match(cleaning?.detail ?? "", /Cleaning up area/);
    const jackGap = greenville?.findings.find((finding) => finding.id === "2026-11-05-greenville-jack-eversole-01");
    assert.equal(jackGap?.start, "06:59");
    assert.equal(jackGap?.end, "07:07");
    assert.equal(jackGap?.minutes, 8);
    assert.equal(jackGap?.recommendation?.orderId, "G-91614");
    const springfield = NOVEMBER_5_REPORTS.find((report) => report.shopId === "springfield");
    const cleanup = springfield?.findings.find((finding) => finding.techId === "john-spichty" && finding.start === "16:53" && finding.nonPro);
    assert.equal(cleanup?.end, "17:00");
    assert.equal(cleanup?.minutes, 7);
    assert.match(cleanup?.detail ?? "", /cleaning up/);
    const mikeMorning = springfield?.findings.find((finding) => finding.id === "2026-11-05-springfield-mike-wooten-01");
    assert.equal(mikeMorning?.start, "06:57");
    assert.equal(mikeMorning?.end, "07:06");
    assert.equal(mikeMorning?.minutes, 9);
    assert.equal(mikeMorning?.recommendation?.orderId, "S-91561");
    const mikeGap = springfield?.findings.find((finding) => finding.id === "2026-11-05-springfield-mike-wooten-04");
    assert.equal(mikeGap?.start, "08:17");
    assert.equal(mikeGap?.end, "08:35");
    assert.equal(mikeGap?.minutes, 18);
    assert.equal(mikeGap?.recommendation?.orderId, "S-91612");
    const daytonSuggestions = requiredDecisionFindingIds(NOVEMBER_5_REPORTS, { day: thursdayNovember5, shopId: "dayton" });
    assert.equal(daytonSuggestions.includes(haneyMeeting?.id ?? ""), true);
    for (const finding of covered) assert.equal(daytonSuggestions.includes(finding?.id ?? ""), false);
    const covingtonSuggestions = requiredDecisionFindingIds(NOVEMBER_5_REPORTS, { day: thursdayNovember5, shopId: "covington" });
    for (const finding of coveredCovington) assert.equal(covingtonSuggestions.includes(finding?.id ?? ""), false);
    assert.equal(covingtonSuggestions.includes(joeGap?.id ?? ""), true);
    const greenvilleSuggestions = requiredDecisionFindingIds(NOVEMBER_5_REPORTS, { day: thursdayNovember5, shopId: "greenville" });
    assert.equal(greenvilleSuggestions.includes(cleaning?.id ?? ""), false);
    assert.equal(greenvilleSuggestions.includes(jackGap?.id ?? ""), true);
    const springfieldSuggestions = requiredDecisionFindingIds(NOVEMBER_5_REPORTS, { day: thursdayNovember5, shopId: "springfield" });
    assert.equal(springfieldSuggestions.includes(cleanup?.id ?? ""), true);
    assert.equal(springfieldSuggestions.includes(mikeMorning?.id ?? ""), true);
    assert.equal(springfieldSuggestions.includes(mikeGap?.id ?? ""), true);
    assert.deepEqual(daytonSuggestions, [
      "2026-11-05-dayton-jeff-haney-01",
      "2026-11-05-dayton-jeff-haney-09",
      "2026-11-05-dayton-jeff-haney-11",
      "2026-11-05-dayton-jeff-haney-13",
    ]);
    assert.deepEqual(covingtonSuggestions, [
      "2026-11-05-covington-joe-hueber-11",
      "2026-11-05-covington-cline-wirick-05",
      "2026-11-05-covington-cline-wirick-07",
      "2026-11-05-covington-cline-wirick-21",
      "2026-11-05-covington-anthony-montgomery-09",
    ]);
    assert.deepEqual(greenvilleSuggestions, ["2026-11-05-greenville-jack-eversole-01"]);
    assert.deepEqual(springfieldSuggestions, [
      "2026-11-05-springfield-mike-wooten-01",
      "2026-11-05-springfield-mike-wooten-04",
      "2026-11-05-springfield-john-spichty-01",
      "2026-11-05-springfield-john-spichty-14",
      "2026-11-05-springfield-john-spichty-15",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(NOVEMBER_5_REPORTS, { day: thursdayNovember5, shopId: "columbus" }), [
      "2026-11-05-columbus-stephen-hill-01",
    ]);
  });
});

describe("November 6 download", () => {
  it("keeps the Friday November 6 Details List download, including the 24-hour placeholders", () => {
    const csv = readFileSync("data/fullbay-timesheets/timesheets-download-2026-11-06.csv", "utf8");
    assert.equal(csv, FRIDAY_NOVEMBER_6_DETAILS_CSV);
    const file = parseDetailsListCsv(csv, fridayNovember6);
    assert.equal(file.date, fridayNovember6);
    assert.equal(file.rows.length, 277);
    const byShop = new Map<string, number>();
    for (const record of file.rows) byShop.set(record.shop, (byShop.get(record.shop) ?? 0) + 1);
    assert.equal(byShop.get("The Service Company - Dayton (D)"), 93);
    assert.equal(byShop.get("The Service Company - Covington (C)"), 64);
    assert.equal(byShop.get("The Service Company - Columbus (CL)"), 21);
    assert.equal(byShop.get("The Service Company - Greenville (G)"), 65);
    assert.equal(byShop.get("The Service Company - Springfield (S)"), 33);
    assert.equal(byShop.get("The Service Company-Mobile Units (M)"), 1);
    const travis = file.rows.filter((record) => record.employee === "Travis Hess");
    assert.equal(travis.length, 1);
    assert.equal(travis[0]?.clock_in, "12:00:00AM 11/6/2026");
    assert.equal(travis[0]?.clock_out, "12:00:00AM 11/7/2026");
    assert.equal(travis[0]?.hours, 24);
    assert.equal(travis[0]?.clock_in_activity, "Inactive");
    assert.equal(travis[0]?.so_complaint, "");
    assert.ok(travis[0]?.shop.includes("Covington"));
    const jacob = file.rows.filter((record) => record.employee === "Jacob Griffith");
    assert.equal(jacob.length, 1);
    assert.equal(jacob[0]?.clock_in, "12:00:00AM 11/6/2026");
    assert.equal(jacob[0]?.clock_out, "12:00:00AM 11/7/2026");
    assert.equal(jacob[0]?.hours, 24);
    assert.equal(jacob[0]?.clock_in_activity, "Inactive");
    assert.equal(jacob[0]?.so_complaint, "");
    assert.ok(jacob[0]?.shop.includes("Dayton"));
    const overnight = file.rows.filter((record) => record.clock_out.includes("11/7/2026") || record.clock_in.includes("11/7/2026"));
    assert.deepEqual(
      overnight.map((record) => record.employee),
      ["Travis Hess", "Jacob Griffith"],
    );
    const flora = file.rows.filter((record) => record.employee === "Thomas Flora");
    assert.equal(flora.length, 11);
    assert.ok(flora.every((record) => record.shop.includes("Greenville")));
    assert.equal(
      Number(flora.filter((record) => !record.so_complaint.trim()).reduce((sum, record) => sum + record.hours, 0).toFixed(2)),
      9.06,
    );
    const floraOrders = flora.filter((record) => record.so_complaint.trim());
    assert.equal(floraOrders.length, 9);
    assert.equal(
      Number(floraOrders.reduce((sum, record) => sum + record.hours, 0).toFixed(2)),
      4.05,
    );
    assert.equal(file.rows.filter((record) => record.employee === "James Benedict").length, 0);
    assert.equal(file.rows.filter((record) => record.employee === "Kevin Neal").length, 0);
    assert.equal(file.rows.filter((record) => record.employee === "Isaac Stockslager").length, 0);
    const mobile = file.rows.filter((record) => record.shop.includes("Mobile"));
    assert.equal(mobile.length, 1);
    assert.equal(mobile[0]?.employee, "Jeff Haney");
    assert.equal(mobile[0]?.clock_in_activity, "Shop Meeting");
    assert.equal(mobile[0]?.so_complaint, "");
    assert.equal(mobile[0]?.hours, 0.39);
    const open = file.rows.filter((record) => record.open_punch);
    assert.equal(open.length, 0);
    assert.equal(file.rows.filter((record) => record.hours === 0).length, 17);
  });

  it("adds Friday November 6 without replacing the earlier loaded days", () => {
    assert.equal(SEED.filter((report) => report.day === "2026-10-02").length, OCTOBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === "2026-10-03").length, OCTOBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === monday).length, OCTOBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesday).length, OCTOBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesday).length, OCTOBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursday).length, OCTOBER_8_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober9).length, OCTOBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober10).length, OCTOBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober12).length, OCTOBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober13).length, OCTOBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober14).length, OCTOBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober15).length, OCTOBER_15_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober16).length, OCTOBER_16_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober17).length, OCTOBER_17_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober19).length, OCTOBER_19_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober20).length, OCTOBER_20_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober21).length, OCTOBER_21_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober22).length, OCTOBER_22_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober23).length, OCTOBER_23_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober24).length, OCTOBER_24_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober26).length, OCTOBER_26_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober27).length, OCTOBER_27_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober28).length, OCTOBER_28_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober29).length, OCTOBER_29_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober30).length, OCTOBER_30_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober31).length, OCTOBER_31_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember2).length, NOVEMBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember3).length, NOVEMBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember4).length, NOVEMBER_4_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember5).length, NOVEMBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember6).length, NOVEMBER_6_REPORTS.length);
    assert.equal(SEED.some((report) => report.day === "2026-10-11"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-18"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-25"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-01"), false);
  });

  it("builds Friday November 6 for the shops with service-order time, without foremen, the placeholders, or zero-SO techs", () => {
    assert.deepEqual(
      NOVEMBER_6_REPORTS.map((report) => report.shopId),
      ["dayton", "covington", "greenville", "springfield", "columbus"],
    );
    assert.ok(NOVEMBER_6_REPORTS.every((report) => report.day === fridayNovember6));
    assert.deepEqual(namesOn(NOVEMBER_6_REPORTS, "dayton"), [
      "Brayden Mapp",
      "Colby Purvis",
      "Cole Lozan",
      "Jeff Haney",
      "Tanveer Dhaliwal",
      "Zach Spencer",
    ]);
    assert.deepEqual(namesOn(NOVEMBER_6_REPORTS, "covington"), [
      "Anthony Montgomery",
      "Cline Wirick",
      "Dane Shelton",
      "Joe Hueber",
      "Kody Peters",
      "Nate Graf",
    ]);
    assert.deepEqual(namesOn(NOVEMBER_6_REPORTS, "greenville"), ["Cody Kester", "David Johnson", "Gage Wills", "Jack Eversole"]);
    assert.deepEqual(namesOn(NOVEMBER_6_REPORTS, "springfield"), ["Chris Queary", "John Spichty", "Mike Wooten"]);
    assert.deepEqual(namesOn(NOVEMBER_6_REPORTS, "columbus"), ["Derek Roby", "Griffin Davis", "Stephen Hill"]);
    assert.equal(namesOn(NOVEMBER_6_REPORTS, "mobile").length, 0);
    const techs = NOVEMBER_6_REPORTS.flatMap((report) => report.technicians);
    assert.equal(techs.length, 22);
    const dropped = ["Thomas Flora", "James Benedict", "Isaac Stockslager", "Kevin Neal", "Jimmy Shinkle", "Travis Hess", "Jacob Griffith"];
    assert.equal(
      techs.some((tech) => dropped.includes(tech.name)),
      false,
    );
    assert.deepEqual(
      techs.filter((tech) => tech.clockedHours >= 14).map((tech) => tech.id),
      [],
    );
    assert.equal(techs.every((tech) => tech.foreignCoveredHours == null), true);
    assert.deepEqual(
      Object.fromEntries(
        NOVEMBER_6_REPORTS.map((report) => [
          report.shopId,
          {
            techs: report.technicians.length,
            findings: report.findings.length,
            suggestions: requiredDecisionFindingIds(NOVEMBER_6_REPORTS, { day: report.day, shopId: report.shopId }).length,
          },
        ]),
      ),
      {
        dayton: { techs: 6, findings: 82, suggestions: 9 },
        covington: { techs: 6, findings: 61, suggestions: 8 },
        greenville: { techs: 4, findings: 51, suggestions: 4 },
        springfield: { techs: 3, findings: 33, suggestions: 4 },
        columbus: { techs: 3, findings: 18, suggestions: 0 },
      },
    );
    const cole = techs.find((tech) => tech.id === "cole-lozan");
    assert.equal(cole?.shopId, "dayton");
    assert.equal(cole?.clockedHours, 10.03);
    assert.equal(cole?.soHours, 10.02);
    const jeff = techs.find((tech) => tech.id === "jeff-haney");
    assert.equal(jeff?.shopId, "dayton");
    assert.equal(jeff?.clockedHours, 8.81);
    assert.equal(jeff?.soHours, 8.07);
    const tanveer = techs.find((tech) => tech.id === "tanveer-dhaliwal");
    assert.equal(tanveer?.clockedHours, 5.05);
    assert.equal(tanveer?.soHours, 4.81);
    assert.equal(
      NOVEMBER_6_REPORTS.some((report) => report.findings.some((finding) => finding.minutes >= 24 * 60)),
      false,
    );
    assert.equal(
      NOVEMBER_6_REPORTS.flatMap((report) => report.findings).filter((finding) => finding.forgotClockOut).length,
      0,
    );
    assertReportShape(NOVEMBER_6_REPORTS);
  });

  it("keeps covered Non-Pro punches off the suggestion list", () => {
    assert.equal(
      NOVEMBER_6_REPORTS.some((report) => report.technicians.some((tech) => tech.id === "travis-hess" || tech.id === "jacob-griffith" || tech.id === "thomas-flora")),
      false,
    );
    assert.equal(
      NOVEMBER_6_REPORTS.some((report) => report.shopId === "mobile"),
      false,
    );
    const multiShop = NOVEMBER_6_REPORTS.flatMap((report) => report.technicians.map((tech) => tech.name));
    assert.equal(new Set(multiShop).size, multiShop.length);
    const dayton = NOVEMBER_6_REPORTS.find((report) => report.shopId === "dayton");
    const jeffFindings = dayton?.findings.filter((finding) => finding.techId === "jeff-haney") ?? [];
    assert.ok(jeffFindings.every((finding) => finding.start >= "07:24"));
    const haneyReview = dayton?.findings.find((finding) => finding.id === "2026-11-06-dayton-jeff-haney-18");
    assert.equal(haneyReview?.start, "10:57");
    assert.equal(haneyReview?.end, "11:09");
    assert.equal(haneyReview?.minutes, 12);
    assert.ok(haneyReview?.nonPro);
    assert.match(haneyReview?.detail ?? "", /Shop Meeting/);
    const covered = [
      { techId: "jeff-haney", start: "09:38", end: "09:56", minutes: 18, note: /Shop Meeting/ },
      { techId: "jeff-haney", start: "10:38", end: "10:44", minutes: 6, note: /Shop Meeting/ },
      { techId: "tanveer-dhaliwal", start: "07:16", end: "07:29", minutes: 13, note: /shop clean/ },
    ].map((expected) => {
      const finding = dayton?.findings.find((item) => item.techId === expected.techId && item.start === expected.start);
      assert.equal(finding?.notAGap, true);
      assert.equal(finding?.end, expected.end);
      assert.equal(finding?.minutes, expected.minutes);
      assert.equal(finding?.recommendation, null);
      assert.equal(finding?.suggested, "Covered by Non-Pro. No edit.");
      assert.match(finding?.detail ?? "", expected.note);
      return finding;
    });
    const covington = NOVEMBER_6_REPORTS.find((report) => report.shopId === "covington");
    const morningMeetings = [
      { id: "2026-11-06-covington-kody-peters-01", start: "06:55", end: "07:05", minutes: 10 },
      { id: "2026-11-06-covington-cline-wirick-01", start: "06:57", end: "07:06", minutes: 9 },
      { id: "2026-11-06-covington-joe-hueber-01", start: "06:59", end: "07:05", minutes: 6 },
      { id: "2026-11-06-covington-dane-shelton-01", start: "06:59", end: "07:08", minutes: 9 },
    ].map((expected) => {
      const finding = covington?.findings.find((item) => item.id === expected.id);
      assert.equal(finding?.start, expected.start);
      assert.equal(finding?.end, expected.end);
      assert.equal(finding?.minutes, expected.minutes);
      assert.ok(finding?.nonPro);
      assert.match(finding?.detail ?? "", /Shop Meeting/);
      return finding;
    });
    const greenville = NOVEMBER_6_REPORTS.find((report) => report.shopId === "greenville");
    const cleaning = greenville?.findings.find((finding) => finding.id === "2026-11-06-greenville-jack-eversole-06");
    assert.equal(cleaning?.start, "12:46");
    assert.equal(cleaning?.end, "12:54");
    assert.equal(cleaning?.minutes, 8);
    assert.ok(cleaning?.nonPro);
    assert.match(cleaning?.detail ?? "", /Cleaning up fluid mess/);
    const springfield = NOVEMBER_6_REPORTS.find((report) => report.shopId === "springfield");
    const offSite = springfield?.findings.find((finding) => finding.techId === "chris-queary" && finding.start === "15:35");
    assert.equal(offSite?.notAGap, true);
    assert.equal(offSite?.end, "16:03");
    assert.equal(offSite?.minutes, 28);
    assert.equal(offSite?.suggested, "Covered by Non-Pro. No edit.");
    assert.match(offSite?.detail ?? "", /going to look at truck off site/);
    const daytonSuggestions = requiredDecisionFindingIds(NOVEMBER_6_REPORTS, { day: fridayNovember6, shopId: "dayton" });
    assert.equal(daytonSuggestions.includes(haneyReview?.id ?? ""), true);
    for (const finding of covered) assert.equal(daytonSuggestions.includes(finding?.id ?? ""), false);
    const covingtonSuggestions = requiredDecisionFindingIds(NOVEMBER_6_REPORTS, { day: fridayNovember6, shopId: "covington" });
    for (const finding of morningMeetings) assert.equal(covingtonSuggestions.includes(finding?.id ?? ""), true);
    const greenvilleSuggestions = requiredDecisionFindingIds(NOVEMBER_6_REPORTS, { day: fridayNovember6, shopId: "greenville" });
    assert.equal(greenvilleSuggestions.includes(cleaning?.id ?? ""), true);
    const springfieldSuggestions = requiredDecisionFindingIds(NOVEMBER_6_REPORTS, { day: fridayNovember6, shopId: "springfield" });
    assert.equal(springfieldSuggestions.includes(offSite?.id ?? ""), false);
    assert.deepEqual(daytonSuggestions, [
      "2026-11-06-dayton-colby-purvis-03",
      "2026-11-06-dayton-zach-spencer-08",
      "2026-11-06-dayton-brayden-mapp-04",
      "2026-11-06-dayton-brayden-mapp-08",
      "2026-11-06-dayton-jeff-haney-02",
      "2026-11-06-dayton-jeff-haney-08",
      "2026-11-06-dayton-jeff-haney-17",
      "2026-11-06-dayton-jeff-haney-18",
      "2026-11-06-dayton-jeff-haney-23",
    ]);
    assert.deepEqual(covingtonSuggestions, [
      "2026-11-06-covington-kody-peters-01",
      "2026-11-06-covington-cline-wirick-01",
      "2026-11-06-covington-joe-hueber-01",
      "2026-11-06-covington-dane-shelton-01",
      "2026-11-06-covington-dane-shelton-03",
      "2026-11-06-covington-dane-shelton-14",
      "2026-11-06-covington-anthony-montgomery-07",
      "2026-11-06-covington-nate-graf-03",
    ]);
    assert.deepEqual(greenvilleSuggestions, [
      "2026-11-06-greenville-cody-kester-14",
      "2026-11-06-greenville-jack-eversole-06",
      "2026-11-06-greenville-jack-eversole-09",
      "2026-11-06-greenville-jack-eversole-11",
    ]);
    assert.deepEqual(springfieldSuggestions, [
      "2026-11-06-springfield-chris-queary-03",
      "2026-11-06-springfield-mike-wooten-01",
      "2026-11-06-springfield-mike-wooten-10",
      "2026-11-06-springfield-mike-wooten-13",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(NOVEMBER_6_REPORTS, { day: fridayNovember6, shopId: "columbus" }), []);
  });
});

describe("November 7 download", () => {
  it("keeps the Saturday November 7 Details List download, including the 24-hour placeholders", () => {
    const csv = readFileSync("data/fullbay-timesheets/timesheets-download-2026-11-07.csv", "utf8");
    assert.equal(csv, SATURDAY_NOVEMBER_7_DETAILS_CSV);
    const file = parseDetailsListCsv(csv, saturdayNovember7);
    assert.equal(file.date, saturdayNovember7);
    assert.equal(file.rows.length, 35);
    const byShop = new Map<string, number>();
    for (const record of file.rows) byShop.set(record.shop, (byShop.get(record.shop) ?? 0) + 1);
    assert.equal(byShop.get("The Service Company - Greenville (G)"), 19);
    assert.equal(byShop.get("The Service Company - Covington (C)"), 15);
    assert.equal(byShop.get("The Service Company - Dayton (D)"), 1);
    assert.equal(byShop.get("The Service Company - Springfield (S)"), undefined);
    assert.equal(byShop.get("The Service Company - Columbus (CL)"), undefined);
    assert.equal(byShop.get("The Service Company-Mobile Units (M)"), undefined);
    const travis = file.rows.filter((record) => record.employee === "Travis Hess");
    assert.equal(travis.length, 1);
    assert.equal(travis[0]?.clock_in, "12:00:00AM 11/7/2026");
    assert.equal(travis[0]?.clock_out, "12:00:00AM 11/8/2026");
    assert.equal(travis[0]?.hours, 24);
    assert.equal(travis[0]?.clock_in_activity, "Inactive");
    assert.equal(travis[0]?.so_complaint, "");
    assert.ok(travis[0]?.shop.includes("Covington"));
    const jacob = file.rows.filter((record) => record.employee === "Jacob Griffith");
    assert.equal(jacob.length, 1);
    assert.equal(jacob[0]?.clock_in, "12:00:00AM 11/7/2026");
    assert.equal(jacob[0]?.clock_out, "12:00:00AM 11/8/2026");
    assert.equal(jacob[0]?.hours, 24);
    assert.equal(jacob[0]?.clock_in_activity, "Inactive");
    assert.equal(jacob[0]?.so_complaint, "");
    assert.ok(jacob[0]?.shop.includes("Dayton"));
    const overnight = file.rows.filter((record) => record.clock_out.includes("11/8/2026") || record.clock_in.includes("11/8/2026"));
    assert.deepEqual(
      overnight.map((record) => record.employee),
      ["Travis Hess", "Jacob Griffith"],
    );
    const absent = ["Thomas Flora", "James Benedict", "Isaac Stockslager", "Kevin Neal"];
    assert.equal(
      file.rows.some((record) => absent.includes(record.employee)),
      false,
    );
    const zero = file.rows.filter((record) => record.hours === 0);
    assert.equal(zero.length, 5);
    assert.deepEqual(
      zero.map((record) => record.employee),
      ["Cody Kester", "David Johnson", "David Johnson", "Cody Kester", "David Johnson"],
    );
    assert.ok(zero.every((record) => record.so_complaint.length > 0));
    const open = file.rows.filter((record) => record.open_punch);
    assert.equal(open.length, 0);
    const prefixes = new Set(
      file.rows.flatMap((record) => {
        const match = /^\s*([A-Za-z]{1,3})-/.exec(record.so_complaint);
        return match ? [match[1]] : [];
      }),
    );
    assert.deepEqual([...prefixes].sort(), ["C", "G"]);
  });

  it("adds Saturday November 7 without replacing the earlier loaded days", () => {
    assert.equal(SEED.filter((report) => report.day === "2026-10-02").length, OCTOBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === "2026-10-03").length, OCTOBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === monday).length, OCTOBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesday).length, OCTOBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesday).length, OCTOBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursday).length, OCTOBER_8_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober9).length, OCTOBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober10).length, OCTOBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober12).length, OCTOBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober13).length, OCTOBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober14).length, OCTOBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober15).length, OCTOBER_15_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober16).length, OCTOBER_16_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober17).length, OCTOBER_17_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober19).length, OCTOBER_19_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober20).length, OCTOBER_20_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober21).length, OCTOBER_21_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober22).length, OCTOBER_22_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober23).length, OCTOBER_23_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober24).length, OCTOBER_24_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober26).length, OCTOBER_26_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober27).length, OCTOBER_27_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober28).length, OCTOBER_28_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober29).length, OCTOBER_29_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober30).length, OCTOBER_30_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober31).length, OCTOBER_31_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember2).length, NOVEMBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember3).length, NOVEMBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember4).length, NOVEMBER_4_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember5).length, NOVEMBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember6).length, NOVEMBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayNovember7).length, NOVEMBER_7_REPORTS.length);
    assert.equal(SEED.some((report) => report.day === "2026-10-11"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-18"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-25"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-01"), false);
  });

  it("builds Saturday November 7 for the shops with service-order time, without foremen, the placeholders, or zero-SO techs", () => {
    assert.deepEqual(
      NOVEMBER_7_REPORTS.map((report) => report.shopId),
      ["covington", "greenville"],
    );
    assert.ok(NOVEMBER_7_REPORTS.every((report) => report.day === saturdayNovember7));
    assert.deepEqual(namesOn(NOVEMBER_7_REPORTS, "covington"), ["Cline Wirick", "Kody Peters"]);
    assert.deepEqual(namesOn(NOVEMBER_7_REPORTS, "greenville"), ["Cody Kester", "David Johnson"]);
    assert.equal(namesOn(NOVEMBER_7_REPORTS, "dayton").length, 0);
    assert.equal(namesOn(NOVEMBER_7_REPORTS, "springfield").length, 0);
    assert.equal(namesOn(NOVEMBER_7_REPORTS, "columbus").length, 0);
    assert.equal(namesOn(NOVEMBER_7_REPORTS, "mobile").length, 0);
    const techs = NOVEMBER_7_REPORTS.flatMap((report) => report.technicians);
    assert.equal(techs.length, 4);
    const dropped = ["Thomas Flora", "James Benedict", "Isaac Stockslager", "Kevin Neal", "Jimmy Shinkle", "Travis Hess", "Jacob Griffith"];
    assert.equal(
      techs.some((tech) => dropped.includes(tech.name)),
      false,
    );
    assert.deepEqual(
      techs.filter((tech) => tech.clockedHours >= 14).map((tech) => tech.id),
      [],
    );
    assert.equal(techs.every((tech) => tech.foreignCoveredHours == null), true);
    assert.deepEqual(
      Object.fromEntries(
        NOVEMBER_7_REPORTS.map((report) => [
          report.shopId,
          {
            techs: report.technicians.length,
            findings: report.findings.length,
            suggestions: requiredDecisionFindingIds(NOVEMBER_7_REPORTS, { day: report.day, shopId: report.shopId }).length,
          },
        ]),
      ),
      {
        covington: { techs: 2, findings: 13, suggestions: 1 },
        greenville: { techs: 2, findings: 17, suggestions: 0 },
      },
    );
    const kody = techs.find((tech) => tech.id === "kody-peters");
    assert.equal(kody?.shopId, "covington");
    assert.equal(kody?.clockedHours, 6.31);
    assert.equal(kody?.soHours, 6.26);
    const cline = techs.find((tech) => tech.id === "cline-wirick");
    assert.equal(cline?.shopId, "covington");
    assert.equal(cline?.clockedHours, 4.96);
    assert.equal(cline?.soHours, 4.96);
    const david = techs.find((tech) => tech.id === "david-johnson");
    assert.equal(david?.shopId, "greenville");
    assert.equal(david?.clockedHours, 4.19);
    assert.equal(david?.soHours, 4.16);
    const cody = techs.find((tech) => tech.id === "cody-kester");
    assert.equal(cody?.shopId, "greenville");
    assert.equal(cody?.clockedHours, 4.23);
    assert.equal(cody?.soHours, 4.19);
    assert.equal(
      NOVEMBER_7_REPORTS.some((report) => report.findings.some((finding) => finding.minutes >= 24 * 60)),
      false,
    );
    assert.equal(
      NOVEMBER_7_REPORTS.flatMap((report) => report.findings).filter((finding) => finding.forgotClockOut).length,
      0,
    );
    assertReportShape(NOVEMBER_7_REPORTS);
  });

  it("suggests Kody Peters’s two-minute Covington gap and leaves the other techs off the suggestion list", () => {
    assert.equal(
      NOVEMBER_7_REPORTS.some((report) => report.technicians.some((tech) => tech.id === "travis-hess" || tech.id === "jacob-griffith" || tech.id === "thomas-flora")),
      false,
    );
    assert.equal(
      NOVEMBER_7_REPORTS.some((report) => report.shopId === "dayton" || report.shopId === "mobile" || report.shopId === "springfield" || report.shopId === "columbus"),
      false,
    );
    const multiShop = NOVEMBER_7_REPORTS.flatMap((report) => report.technicians.map((tech) => tech.name));
    assert.equal(new Set(multiShop).size, multiShop.length);
    const covington = NOVEMBER_7_REPORTS.find((report) => report.shopId === "covington");
    const gap = covington?.findings.find((finding) => finding.id === "2026-11-07-covington-kody-peters-06");
    assert.equal(gap?.start, "10:39");
    assert.equal(gap?.end, "10:41");
    assert.equal(gap?.minutes, 2);
    assert.equal(gap?.recommendation?.orderId, "C-90815");
    assert.equal(
      gap?.recommendation?.summary,
      "Start C-90815 *11/7 Replace front drive ... at 10:39 AM instead of 10:41 AM. The timesheet has no service order on this stretch.",
    );
    assert.equal(
      covington?.findings.some((finding) => finding.techId === "cline-wirick" && (finding.nonPro || finding.recommendation)),
      false,
    );
    const greenville = NOVEMBER_7_REPORTS.find((report) => report.shopId === "greenville");
    assert.equal(
      greenville?.findings.some((finding) => finding.nonPro || finding.recommendation),
      false,
    );
    assert.equal(NOVEMBER_7_REPORTS.some((report) => report.findings.some((finding) => finding.nonPro)), false);
    assert.deepEqual(requiredDecisionFindingIds(NOVEMBER_7_REPORTS, { day: saturdayNovember7, shopId: "covington" }), [
      "2026-11-07-covington-kody-peters-06",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(NOVEMBER_7_REPORTS, { day: saturdayNovember7, shopId: "greenville" }), []);
  });
});

describe("November 9 download", () => {
  it("keeps the Monday November 9 Details List download, including the 24-hour placeholders", () => {
    const csv = readFileSync("data/fullbay-timesheets/timesheets-download-2026-11-09.csv", "utf8");
    assert.equal(csv, MONDAY_NOVEMBER_9_DETAILS_CSV);
    const file = parseDetailsListCsv(csv, mondayNovember9);
    assert.equal(file.date, mondayNovember9);
    assert.equal(file.rows.length, 273);
    const byShop = new Map<string, number>();
    for (const record of file.rows) byShop.set(record.shop, (byShop.get(record.shop) ?? 0) + 1);
    assert.equal(byShop.get("The Service Company - Dayton (D)"), 90);
    assert.equal(byShop.get("The Service Company - Covington (C)"), 55);
    assert.equal(byShop.get("The Service Company - Greenville (G)"), 49);
    assert.equal(byShop.get("The Service Company - Columbus (CL)"), 46);
    assert.equal(byShop.get("The Service Company - Springfield (S)"), 31);
    assert.equal(byShop.get("The Service Company-Mobile Units (M)"), 2);
    const travis = file.rows.filter((record) => record.employee === "Travis Hess");
    assert.equal(travis.length, 1);
    assert.equal(travis[0]?.clock_in, "12:00:00AM 11/9/2026");
    assert.equal(travis[0]?.clock_out, "12:00:00AM 11/10/2026");
    assert.equal(travis[0]?.hours, 24);
    assert.equal(travis[0]?.clock_in_activity, "Inactive");
    assert.equal(travis[0]?.so_complaint, "");
    assert.ok(travis[0]?.shop.includes("Covington"));
    const jacob = file.rows.filter((record) => record.employee === "Jacob Griffith");
    assert.equal(jacob.length, 1);
    assert.equal(jacob[0]?.clock_in, "12:00:00AM 11/9/2026");
    assert.equal(jacob[0]?.clock_out, "12:00:00AM 11/10/2026");
    assert.equal(jacob[0]?.hours, 24);
    assert.equal(jacob[0]?.clock_in_activity, "Inactive");
    assert.equal(jacob[0]?.so_complaint, "");
    assert.ok(jacob[0]?.shop.includes("Dayton"));
    const overnight = file.rows.filter((record) => record.clock_out.includes("11/10/2026") || record.clock_in.includes("11/10/2026"));
    assert.deepEqual(
      overnight.map((record) => record.employee),
      ["Travis Hess", "Jacob Griffith", "Derek Roby"],
    );
    const derek = overnight.find((record) => record.employee === "Derek Roby");
    assert.equal(derek?.clock_in, "1:09:21PM 11/9/2026");
    assert.equal(derek?.clock_out, "12:00:00AM 11/10/2026");
    assert.equal(derek?.hours, 10.84);
    assert.equal(derek?.clock_in_activity, "Inactive");
    assert.equal(derek?.so_complaint, "");
    assert.ok(derek?.shop.includes("Columbus"));
    const flora = file.rows.filter((record) => record.employee === "Thomas Flora");
    assert.equal(flora.length, 5);
    assert.ok(flora.every((record) => record.shop.includes("Greenville")));
    assert.equal(
      Number(flora.filter((record) => !record.so_complaint.trim()).reduce((sum, record) => sum + record.hours, 0).toFixed(2)),
      9.39,
    );
    const floraOrders = flora.filter((record) => record.so_complaint.trim());
    assert.equal(floraOrders.length, 3);
    assert.equal(
      Number(floraOrders.reduce((sum, record) => sum + record.hours, 0).toFixed(2)),
      1.85,
    );
    const benedict = file.rows.filter((record) => record.employee === "James Benedict");
    assert.equal(benedict.length, 3);
    assert.ok(benedict.every((record) => record.shop.includes("Columbus")));
    assert.equal(
      Number(benedict.filter((record) => record.so_complaint.trim()).reduce((sum, record) => sum + record.hours, 0).toFixed(2)),
      0.6,
    );
    const kevin = file.rows.filter((record) => record.employee === "Kevin Neal");
    assert.equal(kevin.length, 2);
    assert.ok(kevin.every((record) => record.shop.includes("Covington") && record.so_complaint === ""));
    assert.equal(
      Number(kevin.reduce((sum, record) => sum + record.hours, 0).toFixed(2)),
      10.11,
    );
    assert.equal(file.rows.filter((record) => record.employee === "Isaac Stockslager").length, 0);
    const mobile = file.rows.filter((record) => record.shop.includes("Mobile"));
    assert.equal(mobile.length, 2);
    assert.ok(mobile.every((record) => record.employee === "Jeff Haney" && record.so_complaint === ""));
    const meeting = mobile.find((record) => record.clock_in_activity === "Shop Meeting");
    assert.equal(meeting?.clock_in, "6:56:14AM 11/9/2026");
    assert.equal(meeting?.clock_out, "7:14:14AM 11/9/2026");
    assert.equal(meeting?.hours, 0.3);
    const open = file.rows.filter((record) => record.open_punch);
    assert.equal(open.length, 0);
    assert.equal(file.rows.filter((record) => record.hours === 0).length, 16);
    const prefixes = new Set(
      file.rows.flatMap((record) => {
        const match = /^\s*([A-Za-z]{1,3})-/.exec(record.so_complaint);
        return match ? [match[1]] : [];
      }),
    );
    assert.deepEqual([...prefixes].sort(), ["C", "CL", "D", "G", "S"]);
  });

  it("adds Monday November 9 without replacing the earlier loaded days", () => {
    assert.equal(SEED.filter((report) => report.day === "2026-10-02").length, OCTOBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === "2026-10-03").length, OCTOBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === monday).length, OCTOBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesday).length, OCTOBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesday).length, OCTOBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursday).length, OCTOBER_8_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober9).length, OCTOBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober10).length, OCTOBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober12).length, OCTOBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober13).length, OCTOBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober14).length, OCTOBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober15).length, OCTOBER_15_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober16).length, OCTOBER_16_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober17).length, OCTOBER_17_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober19).length, OCTOBER_19_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober20).length, OCTOBER_20_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober21).length, OCTOBER_21_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober22).length, OCTOBER_22_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober23).length, OCTOBER_23_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober24).length, OCTOBER_24_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober26).length, OCTOBER_26_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober27).length, OCTOBER_27_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober28).length, OCTOBER_28_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober29).length, OCTOBER_29_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober30).length, OCTOBER_30_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober31).length, OCTOBER_31_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember2).length, NOVEMBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember3).length, NOVEMBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember4).length, NOVEMBER_4_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember5).length, NOVEMBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember6).length, NOVEMBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayNovember7).length, NOVEMBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember9).length, NOVEMBER_9_REPORTS.length);
    assert.equal(SEED.some((report) => report.day === "2026-10-11"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-18"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-25"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-01"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-08"), false);
  });

  it("builds Monday November 9 for the shops with service-order time, without foremen, the placeholders, or zero-SO techs", () => {
    assert.deepEqual(
      NOVEMBER_9_REPORTS.map((report) => report.shopId),
      ["dayton", "covington", "greenville", "springfield", "columbus"],
    );
    assert.ok(NOVEMBER_9_REPORTS.every((report) => report.day === mondayNovember9));
    assert.deepEqual(namesOn(NOVEMBER_9_REPORTS, "dayton"), [
      "Chris Clark",
      "Colby Purvis",
      "Cole Lozan",
      "Jeff Haney",
      "Tanveer Dhaliwal",
      "Zach Spencer",
    ]);
    assert.deepEqual(namesOn(NOVEMBER_9_REPORTS, "covington"), [
      "Anthony Montgomery",
      "Cline Wirick",
      "Dane Shelton",
      "Joe Hueber",
      "Nate Graf",
    ]);
    assert.deepEqual(namesOn(NOVEMBER_9_REPORTS, "greenville"), ["Cody Kester", "David Johnson", "Gage Wills", "Jack Eversole"]);
    assert.deepEqual(namesOn(NOVEMBER_9_REPORTS, "springfield"), ["Chris Queary", "John Spichty", "Mike Wooten"]);
    assert.deepEqual(namesOn(NOVEMBER_9_REPORTS, "columbus"), ["Derek Roby", "Griffin Davis", "Stephen Hill"]);
    assert.equal(namesOn(NOVEMBER_9_REPORTS, "mobile").length, 0);
    const techs = NOVEMBER_9_REPORTS.flatMap((report) => report.technicians);
    assert.equal(techs.length, 21);
    const dropped = ["Thomas Flora", "James Benedict", "Isaac Stockslager", "Kevin Neal", "Jimmy Shinkle", "Travis Hess", "Jacob Griffith"];
    assert.equal(
      techs.some((tech) => dropped.includes(tech.name)),
      false,
    );
    assert.deepEqual(
      techs.filter((tech) => tech.clockedHours >= 14).map((tech) => tech.id),
      ["derek-roby"],
    );
    assert.equal(techs.every((tech) => tech.foreignCoveredHours == null), true);
    assert.deepEqual(
      Object.fromEntries(
        NOVEMBER_9_REPORTS.map((report) => [
          report.shopId,
          {
            techs: report.technicians.length,
            findings: report.findings.length,
            suggestions: requiredDecisionFindingIds(NOVEMBER_9_REPORTS, { day: report.day, shopId: report.shopId }).length,
          },
        ]),
      ),
      {
        dayton: { techs: 6, findings: 84, suggestions: 12 },
        covington: { techs: 5, findings: 51, suggestions: 7 },
        greenville: { techs: 4, findings: 43, suggestions: 3 },
        springfield: { techs: 3, findings: 38, suggestions: 10 },
        columbus: { techs: 3, findings: 43, suggestions: 3 },
      },
    );
    const derek = techs.find((tech) => tech.id === "derek-roby");
    assert.equal(derek?.shopId, "columbus");
    assert.equal(derek?.clockedHours, 16.21);
    assert.equal(derek?.soHours, 9.25);
    const cole = techs.find((tech) => tech.id === "cole-lozan");
    assert.equal(cole?.shopId, "dayton");
    assert.equal(cole?.clockedHours, 10.25);
    assert.equal(cole?.soHours, 10.17);
    const jeff = techs.find((tech) => tech.id === "jeff-haney");
    assert.equal(jeff?.shopId, "dayton");
    assert.equal(jeff?.clockedHours, 9.37);
    assert.equal(jeff?.soHours, 8.81);
    const cody = techs.find((tech) => tech.id === "cody-kester");
    assert.equal(cody?.clockedHours, 8.77);
    assert.equal(cody?.soHours, 8.77);
    const dane = techs.find((tech) => tech.id === "dane-shelton");
    assert.equal(dane?.clockedHours, 8.99);
    assert.equal(dane?.soHours, 8.99);
    const stephen = techs.find((tech) => tech.id === "stephen-hill");
    assert.equal(stephen?.clockedHours, 9.26);
    assert.equal(stephen?.soHours, 9.26);
    assert.equal(
      NOVEMBER_9_REPORTS.some((report) => report.findings.some((finding) => finding.minutes >= 24 * 60)),
      false,
    );
    assert.equal(
      NOVEMBER_9_REPORTS.flatMap((report) => report.findings).filter((finding) => finding.forgotClockOut).length,
      1,
    );
    assertReportShape(NOVEMBER_9_REPORTS);
  });

  it("flags Derek Roby’s midnight clock-out and reviews the Non-Pro punches that are not already covered", () => {
    assert.equal(
      NOVEMBER_9_REPORTS.some((report) => report.technicians.some((tech) => tech.id === "travis-hess" || tech.id === "jacob-griffith" || tech.id === "thomas-flora" || tech.id === "kevin-neal" || tech.id === "james-benedict")),
      false,
    );
    assert.equal(
      NOVEMBER_9_REPORTS.some((report) => report.shopId === "mobile"),
      false,
    );
    const multiShop = NOVEMBER_9_REPORTS.flatMap((report) => report.technicians.map((tech) => tech.name));
    assert.equal(new Set(multiShop).size, multiShop.length);
    const columbus = NOVEMBER_9_REPORTS.find((report) => report.shopId === "columbus");
    const forgot = columbus?.findings.find((finding) => finding.techId === "derek-roby" && finding.forgotClockOut);
    assert.equal(forgot?.id, "2026-11-09-columbus-derek-roby-13");
    assert.equal(forgot?.start, "13:09");
    assert.equal(forgot?.end, "23:59");
    assert.equal(forgot?.forgotClockOut?.suggestedEnd, "17:03");
    assert.equal(forgot?.forgotClockOut?.shift?.late, true);
    assert.equal(forgot?.forgotClockOut?.shift?.clockIn, "13:09");
    assert.equal(forgot?.forgotClockOut?.shift?.clockOut, "23:59");
    assert.equal(forgot?.forgotClockOut?.shift?.hours, 10.84);
    assert.equal(forgot?.forgotClockOut?.order, null);
    const tail = columbus?.findings.find((finding) => finding.id === "2026-11-09-columbus-derek-roby-12");
    assert.equal(tail?.start, "17:03");
    assert.equal(tail?.end, "23:59");
    assert.equal(tail?.minutes, 417);
    assert.equal(tail?.recommendation?.orderId, "CL-90295");
    const dayton = NOVEMBER_9_REPORTS.find((report) => report.shopId === "dayton");
    assert.equal(
      dayton?.findings.some((finding) => finding.techId === "jeff-haney" && finding.start === "06:56"),
      false,
    );
    const clarkMeeting = dayton?.findings.find((finding) => finding.id === "2026-11-09-dayton-chris-clark-01");
    assert.equal(clarkMeeting?.start, "06:59");
    assert.equal(clarkMeeting?.end, "07:33");
    assert.equal(clarkMeeting?.minutes, 34);
    assert.ok(clarkMeeting?.nonPro);
    assert.match(clarkMeeting?.detail ?? "", /Shop Meeting/);
    const shopClean = [
      { id: "2026-11-09-dayton-tanveer-dhaliwal-01", start: "07:05", end: "07:11", minutes: 6 },
      { id: "2026-11-09-dayton-tanveer-dhaliwal-20", start: "11:46", end: "11:58", minutes: 12 },
    ].map((expected) => {
      const finding = dayton?.findings.find((item) => item.id === expected.id);
      assert.equal(finding?.start, expected.start);
      assert.equal(finding?.end, expected.end);
      assert.equal(finding?.minutes, expected.minutes);
      assert.ok(finding?.nonPro);
      assert.match(finding?.detail ?? "", /shop clean/);
      return finding;
    });
    const coveredMeeting = dayton?.findings.find((finding) => finding.id === "2026-11-09-dayton-jeff-haney-08");
    assert.equal(coveredMeeting?.notAGap, true);
    assert.equal(coveredMeeting?.start, "13:11");
    assert.equal(coveredMeeting?.end, "13:21");
    assert.equal(coveredMeeting?.minutes, 10);
    assert.equal(coveredMeeting?.recommendation, null);
    assert.equal(coveredMeeting?.suggested, "Covered by Non-Pro. No edit.");
    assert.match(coveredMeeting?.detail ?? "", /Shop Meeting/);
    const covington = NOVEMBER_9_REPORTS.find((report) => report.shopId === "covington");
    const hr = covington?.findings.find((finding) => finding.id === "2026-11-09-covington-nate-graf-03");
    assert.equal(hr?.start, "12:34");
    assert.equal(hr?.end, "13:00");
    assert.equal(hr?.minutes, 26);
    assert.ok(hr?.nonPro);
    assert.match(hr?.detail ?? "", /talked to HR/);
    const daytonSuggestions = requiredDecisionFindingIds(NOVEMBER_9_REPORTS, { day: mondayNovember9, shopId: "dayton" });
    assert.equal(daytonSuggestions.includes(clarkMeeting?.id ?? ""), true);
    for (const finding of shopClean) assert.equal(daytonSuggestions.includes(finding?.id ?? ""), true);
    assert.equal(daytonSuggestions.includes(coveredMeeting?.id ?? ""), false);
    const columbusSuggestions = requiredDecisionFindingIds(NOVEMBER_9_REPORTS, { day: mondayNovember9, shopId: "columbus" });
    assert.equal(columbusSuggestions.includes(forgot?.id ?? ""), true);
    assert.equal(columbusSuggestions.includes(tail?.id ?? ""), true);
    assert.deepEqual(daytonSuggestions, [
      "2026-11-09-dayton-zach-spencer-03",
      "2026-11-09-dayton-cole-lozan-04",
      "2026-11-09-dayton-cole-lozan-10",
      "2026-11-09-dayton-chris-clark-01",
      "2026-11-09-dayton-chris-clark-02",
      "2026-11-09-dayton-chris-clark-04",
      "2026-11-09-dayton-chris-clark-10",
      "2026-11-09-dayton-chris-clark-12",
      "2026-11-09-dayton-chris-clark-15",
      "2026-11-09-dayton-tanveer-dhaliwal-01",
      "2026-11-09-dayton-tanveer-dhaliwal-20",
      "2026-11-09-dayton-jeff-haney-05",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(NOVEMBER_9_REPORTS, { day: mondayNovember9, shopId: "covington" }), [
      "2026-11-09-covington-joe-hueber-14",
      "2026-11-09-covington-cline-wirick-01",
      "2026-11-09-covington-cline-wirick-06",
      "2026-11-09-covington-nate-graf-03",
      "2026-11-09-covington-anthony-montgomery-05",
      "2026-11-09-covington-anthony-montgomery-07",
      "2026-11-09-covington-anthony-montgomery-12",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(NOVEMBER_9_REPORTS, { day: mondayNovember9, shopId: "greenville" }), [
      "2026-11-09-greenville-david-johnson-05",
      "2026-11-09-greenville-gage-wills-11",
      "2026-11-09-greenville-jack-eversole-01",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(NOVEMBER_9_REPORTS, { day: mondayNovember9, shopId: "springfield" }), [
      "2026-11-09-springfield-mike-wooten-04",
      "2026-11-09-springfield-mike-wooten-06",
      "2026-11-09-springfield-mike-wooten-08",
      "2026-11-09-springfield-mike-wooten-10",
      "2026-11-09-springfield-john-spichty-05",
      "2026-11-09-springfield-john-spichty-07",
      "2026-11-09-springfield-john-spichty-10",
      "2026-11-09-springfield-john-spichty-13",
      "2026-11-09-springfield-john-spichty-18",
      "2026-11-09-springfield-john-spichty-20",
    ]);
    assert.deepEqual(columbusSuggestions, [
      "2026-11-09-columbus-griffin-davis-10",
      "2026-11-09-columbus-derek-roby-12",
      "2026-11-09-columbus-derek-roby-13",
    ]);
  });
});

describe("November 10 download", () => {
  it("keeps the Tuesday November 10 Details List download, including the 24-hour placeholders", () => {
    const csv = readFileSync("data/fullbay-timesheets/timesheets-download-2026-11-10.csv", "utf8");
    assert.equal(csv, TUESDAY_NOVEMBER_10_DETAILS_CSV);
    const file = parseDetailsListCsv(csv, tuesdayNovember10);
    assert.equal(file.date, tuesdayNovember10);
    assert.equal(file.rows.length, 326);
    const byShop = new Map<string, number>();
    for (const record of file.rows) byShop.set(record.shop, (byShop.get(record.shop) ?? 0) + 1);
    assert.equal(byShop.get("The Service Company - Dayton (D)"), 121);
    assert.equal(byShop.get("The Service Company - Covington (C)"), 67);
    assert.equal(byShop.get("The Service Company - Greenville (G)"), 63);
    assert.equal(byShop.get("The Service Company - Springfield (S)"), 39);
    assert.equal(byShop.get("The Service Company - Columbus (CL)"), 36);
    assert.equal(byShop.get("The Service Company-Mobile Units (M)"), undefined);
    const travis = file.rows.filter((record) => record.employee === "Travis Hess");
    assert.equal(travis.length, 1);
    assert.equal(travis[0]?.clock_in, "12:00:00AM 11/10/2026");
    assert.equal(travis[0]?.clock_out, "12:00:00AM 11/11/2026");
    assert.equal(travis[0]?.hours, 24);
    assert.equal(travis[0]?.clock_in_activity, "Inactive");
    assert.equal(travis[0]?.so_complaint, "");
    assert.ok(travis[0]?.shop.includes("Covington"));
    const jacob = file.rows.filter((record) => record.employee === "Jacob Griffith");
    assert.equal(jacob.length, 1);
    assert.equal(jacob[0]?.clock_in, "12:00:00AM 11/10/2026");
    assert.equal(jacob[0]?.clock_out, "12:00:00AM 11/11/2026");
    assert.equal(jacob[0]?.hours, 24);
    assert.equal(jacob[0]?.clock_in_activity, "Inactive");
    assert.equal(jacob[0]?.so_complaint, "");
    assert.ok(jacob[0]?.shop.includes("Dayton"));
    const overnight = file.rows.filter((record) => record.clock_out.includes("11/11/2026") || record.clock_in.includes("11/11/2026"));
    assert.deepEqual(
      overnight.map((record) => record.employee),
      ["Travis Hess", "Jacob Griffith"],
    );
    const flora = file.rows.filter((record) => record.employee === "Thomas Flora");
    assert.equal(flora.length, 2);
    assert.ok(flora.every((record) => record.shop.includes("Greenville") && record.so_complaint === ""));
    assert.equal(
      Number(flora.reduce((sum, record) => sum + record.hours, 0).toFixed(2)),
      9.14,
    );
    const benedict = file.rows.filter((record) => record.employee === "James Benedict");
    assert.equal(benedict.length, 6);
    assert.ok(benedict.every((record) => record.shop.includes("Columbus")));
    assert.equal(
      Number(benedict.filter((record) => record.so_complaint.trim()).reduce((sum, record) => sum + record.hours, 0).toFixed(2)),
      1.73,
    );
    assert.equal(
      Number(benedict.filter((record) => !record.so_complaint.trim()).reduce((sum, record) => sum + record.hours, 0).toFixed(2)),
      1.73,
    );
    const kevin = file.rows.filter((record) => record.employee === "Kevin Neal");
    assert.equal(kevin.length, 3);
    assert.ok(kevin.every((record) => record.shop.includes("Covington")));
    assert.equal(
      Number(kevin.filter((record) => !record.so_complaint.trim()).reduce((sum, record) => sum + record.hours, 0).toFixed(2)),
      10.06,
    );
    const kevinOrder = kevin.find((record) => record.so_complaint.trim());
    assert.equal(kevinOrder?.hours, 0.06);
    assert.match(kevinOrder?.so_complaint ?? "", /^C-91806 /);
    assert.equal(file.rows.filter((record) => record.employee === "Isaac Stockslager").length, 0);
    assert.equal(file.rows.filter((record) => record.shop.includes("Mobile")).length, 0);
    const open = file.rows.filter((record) => record.open_punch);
    assert.equal(open.length, 0);
    assert.equal(file.rows.filter((record) => record.hours === 0).length, 17);
    const prefixes = new Set(
      file.rows.flatMap((record) => {
        const match = /^\s*([A-Za-z]{1,3})-/.exec(record.so_complaint);
        return match ? [match[1]] : [];
      }),
    );
    assert.deepEqual([...prefixes].sort(), ["C", "CL", "D", "G", "S"]);
    const assessment = file.rows.find((record) => record.clock_in_comment === "Completing tech assessment form");
    assert.equal(assessment?.employee, "Cline Wirick");
    assert.equal(assessment?.clock_in, "1:05:42PM 11/10/2026");
    assert.equal(assessment?.clock_out, "1:06:33PM 11/10/2026");
    assert.equal(assessment?.hours, 0.01);
    assert.equal(assessment?.clock_in_activity, "Normal Non Pro");
  });

  it("adds Tuesday November 10 without replacing the earlier loaded days", () => {
    assert.equal(SEED.filter((report) => report.day === "2026-10-02").length, OCTOBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === "2026-10-03").length, OCTOBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === monday).length, OCTOBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesday).length, OCTOBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesday).length, OCTOBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursday).length, OCTOBER_8_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober9).length, OCTOBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober10).length, OCTOBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober12).length, OCTOBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober13).length, OCTOBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober14).length, OCTOBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober15).length, OCTOBER_15_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober16).length, OCTOBER_16_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober17).length, OCTOBER_17_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober19).length, OCTOBER_19_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober20).length, OCTOBER_20_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober21).length, OCTOBER_21_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober22).length, OCTOBER_22_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober23).length, OCTOBER_23_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober24).length, OCTOBER_24_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober26).length, OCTOBER_26_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober27).length, OCTOBER_27_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober28).length, OCTOBER_28_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober29).length, OCTOBER_29_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober30).length, OCTOBER_30_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober31).length, OCTOBER_31_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember2).length, NOVEMBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember3).length, NOVEMBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember4).length, NOVEMBER_4_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember5).length, NOVEMBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember6).length, NOVEMBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayNovember7).length, NOVEMBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember9).length, NOVEMBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember10).length, NOVEMBER_10_REPORTS.length);
    assert.equal(SEED.some((report) => report.day === "2026-10-11"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-18"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-25"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-01"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-08"), false);
  });

  it("builds Tuesday November 10 for the shops with service-order time, without foremen, the placeholders, or zero-SO techs", () => {
    assert.deepEqual(
      NOVEMBER_10_REPORTS.map((report) => report.shopId),
      ["dayton", "covington", "greenville", "springfield", "columbus"],
    );
    assert.ok(NOVEMBER_10_REPORTS.every((report) => report.day === tuesdayNovember10));
    assert.deepEqual(namesOn(NOVEMBER_10_REPORTS, "dayton"), [
      "Brayden Mapp",
      "Chris Clark",
      "Colby Purvis",
      "Cole Lozan",
      "Jeff Haney",
      "Tanveer Dhaliwal",
      "Zach Spencer",
    ]);
    assert.deepEqual(namesOn(NOVEMBER_10_REPORTS, "covington"), [
      "Anthony Montgomery",
      "Cline Wirick",
      "Dane Shelton",
      "Joe Hueber",
      "Kody Peters",
      "Nate Graf",
    ]);
    assert.deepEqual(namesOn(NOVEMBER_10_REPORTS, "greenville"), ["Cody Kester", "David Johnson", "Gage Wills", "Jack Eversole"]);
    assert.deepEqual(namesOn(NOVEMBER_10_REPORTS, "springfield"), ["Chris Queary", "John Spichty", "Mike Wooten"]);
    assert.deepEqual(namesOn(NOVEMBER_10_REPORTS, "columbus"), ["Derek Roby", "Griffin Davis", "Stephen Hill"]);
    assert.equal(namesOn(NOVEMBER_10_REPORTS, "mobile").length, 0);
    const techs = NOVEMBER_10_REPORTS.flatMap((report) => report.technicians);
    assert.equal(techs.length, 23);
    const dropped = ["Thomas Flora", "James Benedict", "Isaac Stockslager", "Kevin Neal", "Jimmy Shinkle", "Travis Hess", "Jacob Griffith"];
    assert.equal(
      techs.some((tech) => dropped.includes(tech.name)),
      false,
    );
    assert.deepEqual(
      techs.filter((tech) => tech.clockedHours >= 14).map((tech) => tech.id),
      [],
    );
    assert.equal(techs.every((tech) => tech.foreignCoveredHours == null), true);
    assert.deepEqual(
      Object.fromEntries(
        NOVEMBER_10_REPORTS.map((report) => [
          report.shopId,
          {
            techs: report.technicians.length,
            findings: report.findings.length,
            suggestions: requiredDecisionFindingIds(NOVEMBER_10_REPORTS, { day: report.day, shopId: report.shopId }).length,
          },
        ]),
      ),
      {
        dayton: { techs: 7, findings: 112, suggestions: 12 },
        covington: { techs: 6, findings: 58, suggestions: 3 },
        greenville: { techs: 4, findings: 60, suggestions: 3 },
        springfield: { techs: 3, findings: 40, suggestions: 4 },
        columbus: { techs: 3, findings: 28, suggestions: 1 },
      },
    );
    const cole = techs.find((tech) => tech.id === "cole-lozan");
    assert.equal(cole?.shopId, "dayton");
    assert.equal(cole?.clockedHours, 9.95);
    assert.equal(cole?.soHours, 9.85);
    assert.equal(
      techs.every((tech) => tech.clockedHours <= (cole?.clockedHours ?? 0)),
      true,
    );
    const nate = techs.find((tech) => tech.id === "nate-graf");
    assert.equal(nate?.clockedHours, 9.15);
    assert.equal(nate?.soHours, 9.15);
    assert.equal(
      NOVEMBER_10_REPORTS.some((report) => report.findings.some((finding) => finding.minutes >= 24 * 60)),
      false,
    );
    assert.equal(
      NOVEMBER_10_REPORTS.flatMap((report) => report.findings).filter((finding) => finding.forgotClockOut).length,
      0,
    );
    assertReportShape(NOVEMBER_10_REPORTS);
  });

  it("reviews the Non-Pro punches that are not already covered and leaves the short assessment out", () => {
    assert.equal(
      NOVEMBER_10_REPORTS.some((report) => report.technicians.some((tech) => tech.id === "travis-hess" || tech.id === "jacob-griffith" || tech.id === "thomas-flora" || tech.id === "kevin-neal" || tech.id === "james-benedict")),
      false,
    );
    assert.equal(
      NOVEMBER_10_REPORTS.some((report) => report.shopId === "mobile"),
      false,
    );
    const multiShop = NOVEMBER_10_REPORTS.flatMap((report) => report.technicians.map((tech) => tech.name));
    assert.equal(new Set(multiShop).size, multiShop.length);
    const dayton = NOVEMBER_10_REPORTS.find((report) => report.shopId === "dayton");
    const clarkMeeting = dayton?.findings.find((finding) => finding.id === "2026-11-10-dayton-chris-clark-01");
    assert.equal(clarkMeeting?.start, "06:52");
    assert.equal(clarkMeeting?.end, "07:18");
    assert.equal(clarkMeeting?.minutes, 26);
    assert.ok(clarkMeeting?.nonPro);
    assert.match(clarkMeeting?.detail ?? "", /Shop Meeting/);
    const shopClean = [
      { id: "2026-11-10-dayton-tanveer-dhaliwal-01", start: "07:04", end: "07:20", minutes: 16 },
      { id: "2026-11-10-dayton-tanveer-dhaliwal-27", start: "16:09", end: "16:52", minutes: 43 },
    ].map((expected) => {
      const finding = dayton?.findings.find((item) => item.id === expected.id);
      assert.equal(finding?.start, expected.start);
      assert.equal(finding?.end, expected.end);
      assert.equal(finding?.minutes, expected.minutes);
      assert.ok(finding?.nonPro);
      assert.match(finding?.detail ?? "", /shop clean/);
      return finding;
    });
    const coveredClean = dayton?.findings.find((finding) => finding.id === "2026-11-10-dayton-tanveer-dhaliwal-05");
    assert.equal(coveredClean?.notAGap, true);
    assert.equal(coveredClean?.start, "09:04");
    assert.equal(coveredClean?.end, "09:21");
    assert.equal(coveredClean?.minutes, 17);
    assert.equal(coveredClean?.recommendation, null);
    assert.equal(coveredClean?.suggested, "Covered by Non-Pro. No edit.");
    assert.match(coveredClean?.detail ?? "", /shop clean/);
    const covington = NOVEMBER_10_REPORTS.find((report) => report.shopId === "covington");
    assert.equal(
      covington?.findings.some((finding) => /tech assessment/i.test(finding.detail)),
      false,
    );
    assert.equal(
      covington?.findings.some((finding) => finding.techId === "cline-wirick" && finding.nonPro),
      false,
    );
    const daytonSuggestions = requiredDecisionFindingIds(NOVEMBER_10_REPORTS, { day: tuesdayNovember10, shopId: "dayton" });
    assert.equal(daytonSuggestions.includes(clarkMeeting?.id ?? ""), true);
    for (const finding of shopClean) assert.equal(daytonSuggestions.includes(finding?.id ?? ""), true);
    assert.equal(daytonSuggestions.includes(coveredClean?.id ?? ""), false);
    assert.deepEqual(daytonSuggestions, [
      "2026-11-10-dayton-zach-spencer-11",
      "2026-11-10-dayton-zach-spencer-15",
      "2026-11-10-dayton-chris-clark-01",
      "2026-11-10-dayton-chris-clark-03",
      "2026-11-10-dayton-chris-clark-09",
      "2026-11-10-dayton-cole-lozan-02",
      "2026-11-10-dayton-cole-lozan-09",
      "2026-11-10-dayton-jeff-haney-08",
      "2026-11-10-dayton-jeff-haney-11",
      "2026-11-10-dayton-jeff-haney-13",
      "2026-11-10-dayton-tanveer-dhaliwal-01",
      "2026-11-10-dayton-tanveer-dhaliwal-27",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(NOVEMBER_10_REPORTS, { day: tuesdayNovember10, shopId: "covington" }), [
      "2026-11-10-covington-anthony-montgomery-01",
      "2026-11-10-covington-anthony-montgomery-04",
      "2026-11-10-covington-anthony-montgomery-12",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(NOVEMBER_10_REPORTS, { day: tuesdayNovember10, shopId: "greenville" }), [
      "2026-11-10-greenville-david-johnson-03",
      "2026-11-10-greenville-jack-eversole-02",
      "2026-11-10-greenville-jack-eversole-08",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(NOVEMBER_10_REPORTS, { day: tuesdayNovember10, shopId: "springfield" }), [
      "2026-11-10-springfield-chris-queary-10",
      "2026-11-10-springfield-chris-queary-18",
      "2026-11-10-springfield-john-spichty-01",
      "2026-11-10-springfield-john-spichty-07",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(NOVEMBER_10_REPORTS, { day: tuesdayNovember10, shopId: "columbus" }), [
      "2026-11-10-columbus-stephen-hill-02",
    ]);
  });
});

describe("November 11 download", () => {
  it("keeps the Wednesday November 11 Details List download, including the 24-hour placeholders and the overnight clock-out", () => {
    const csv = readFileSync("data/fullbay-timesheets/timesheets-download-2026-11-11.csv", "utf8");
    assert.equal(csv, WEDNESDAY_NOVEMBER_11_DETAILS_CSV);
    const file = parseDetailsListCsv(csv, wednesdayNovember11);
    assert.equal(file.date, wednesdayNovember11);
    assert.equal(file.rows.length, 351);
    assert.equal(file.rows.filter((record) => record.so_complaint.trim()).length, 274);
    const byShop = new Map<string, number>();
    for (const record of file.rows) byShop.set(record.shop, (byShop.get(record.shop) ?? 0) + 1);
    assert.equal(byShop.get("The Service Company - Dayton (D)"), 104);
    assert.equal(byShop.get("The Service Company - Covington (C)"), 59);
    assert.equal(byShop.get("The Service Company - Greenville (G)"), 83);
    assert.equal(byShop.get("The Service Company - Springfield (S)"), 47);
    assert.equal(byShop.get("The Service Company - Columbus (CL)"), 58);
    assert.equal(byShop.get("The Service Company-Mobile Units (M)"), undefined);
    const travis = file.rows.filter((record) => record.employee === "Travis Hess");
    assert.equal(travis.length, 1);
    assert.equal(travis[0]?.clock_in, "12:00:00AM 11/11/2026");
    assert.equal(travis[0]?.clock_out, "12:00:00AM 11/12/2026");
    assert.equal(travis[0]?.hours, 24);
    assert.equal(travis[0]?.clock_in_activity, "Inactive");
    assert.equal(travis[0]?.so_complaint, "");
    assert.ok(travis[0]?.shop.includes("Covington"));
    const jacob = file.rows.filter((record) => record.employee === "Jacob Griffith");
    assert.equal(jacob.length, 1);
    assert.equal(jacob[0]?.clock_in, "12:00:00AM 11/11/2026");
    assert.equal(jacob[0]?.clock_out, "12:00:00AM 11/12/2026");
    assert.equal(jacob[0]?.hours, 24);
    assert.equal(jacob[0]?.clock_in_activity, "Inactive");
    assert.equal(jacob[0]?.so_complaint, "");
    assert.ok(jacob[0]?.shop.includes("Dayton"));
    const overnight = file.rows.filter((record) => record.clock_out.includes("11/12/2026") || record.clock_in.includes("11/12/2026"));
    assert.deepEqual(
      overnight.map((record) => record.employee),
      ["Travis Hess", "Jacob Griffith", "Derek Roby"],
    );
    const derek = overnight.find((record) => record.employee === "Derek Roby");
    assert.equal(derek?.clock_in, "12:43:28PM 11/11/2026");
    assert.equal(derek?.clock_out, "12:00:00AM 11/12/2026");
    assert.equal(derek?.hours, 11.28);
    assert.equal(derek?.clock_in_activity, "Inactive");
    assert.equal(derek?.so_complaint, "");
    assert.ok(derek?.shop.includes("Columbus"));
    const flora = file.rows.filter((record) => record.employee === "Thomas Flora");
    assert.equal(flora.length, 7);
    assert.ok(flora.every((record) => record.shop.includes("Greenville")));
    assert.equal(
      Number(flora.filter((record) => !record.so_complaint.trim()).reduce((sum, record) => sum + record.hours, 0).toFixed(2)),
      8.94,
    );
    assert.equal(
      Number(flora.filter((record) => record.so_complaint.trim()).reduce((sum, record) => sum + record.hours, 0).toFixed(2)),
      1.63,
    );
    const benedict = file.rows.filter((record) => record.employee === "James Benedict");
    assert.equal(benedict.length, 22);
    assert.ok(benedict.every((record) => record.shop.includes("Columbus")));
    assert.equal(
      Number(benedict.filter((record) => record.so_complaint.trim()).reduce((sum, record) => sum + record.hours, 0).toFixed(2)),
      3.28,
    );
    assert.equal(
      Number(benedict.filter((record) => !record.so_complaint.trim()).reduce((sum, record) => sum + record.hours, 0).toFixed(2)),
      3.29,
    );
    const kevin = file.rows.filter((record) => record.employee === "Kevin Neal");
    assert.equal(kevin.length, 2);
    assert.ok(kevin.every((record) => record.shop.includes("Covington") && record.so_complaint === ""));
    assert.equal(
      Number(kevin.reduce((sum, record) => sum + record.hours, 0).toFixed(2)),
      9.79,
    );
    assert.equal(file.rows.filter((record) => record.employee === "Isaac Stockslager").length, 0);
    assert.equal(file.rows.filter((record) => record.shop.includes("Mobile")).length, 0);
    const open = file.rows.filter((record) => record.open_punch);
    assert.equal(open.length, 0);
    assert.equal(file.rows.filter((record) => record.hours === 0).length, 19);
    const prefixes = new Set(
      file.rows.flatMap((record) => {
        const match = /^\s*([A-Za-z]{1,3})-/.exec(record.so_complaint);
        return match ? [match[1]] : [];
      }),
    );
    assert.deepEqual([...prefixes].sort(), ["C", "CL", "D", "G", "S"]);
    const newJob = file.rows.find((record) => record.clock_in_comment === "new job");
    assert.equal(newJob?.employee, "Kyle Hickman");
    assert.equal(newJob?.clock_in, "6:58:36AM 11/11/2026");
    assert.equal(newJob?.clock_out, "7:03:50AM 11/11/2026");
    assert.equal(newJob?.hours, 0.09);
    assert.equal(newJob?.clock_in_activity, "Normal Non Pro");
  });

  it("adds Wednesday November 11 without replacing the earlier loaded days", () => {
    assert.equal(SEED.filter((report) => report.day === "2026-10-02").length, OCTOBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === "2026-10-03").length, OCTOBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === monday).length, OCTOBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesday).length, OCTOBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesday).length, OCTOBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursday).length, OCTOBER_8_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober9).length, OCTOBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober10).length, OCTOBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober12).length, OCTOBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober13).length, OCTOBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober14).length, OCTOBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober15).length, OCTOBER_15_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober16).length, OCTOBER_16_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober17).length, OCTOBER_17_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober19).length, OCTOBER_19_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober20).length, OCTOBER_20_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober21).length, OCTOBER_21_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober22).length, OCTOBER_22_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober23).length, OCTOBER_23_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober24).length, OCTOBER_24_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober26).length, OCTOBER_26_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober27).length, OCTOBER_27_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober28).length, OCTOBER_28_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober29).length, OCTOBER_29_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober30).length, OCTOBER_30_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober31).length, OCTOBER_31_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember2).length, NOVEMBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember3).length, NOVEMBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember4).length, NOVEMBER_4_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember5).length, NOVEMBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember6).length, NOVEMBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayNovember7).length, NOVEMBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember9).length, NOVEMBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember10).length, NOVEMBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember11).length, NOVEMBER_11_REPORTS.length);
    assert.equal(SEED.some((report) => report.day === "2026-10-11"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-18"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-25"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-01"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-08"), false);
  });

  it("builds Wednesday November 11 for the shops with service-order time, without foremen, the placeholders, or zero-SO techs", () => {
    assert.deepEqual(
      NOVEMBER_11_REPORTS.map((report) => report.shopId),
      ["dayton", "covington", "greenville", "springfield", "columbus"],
    );
    assert.ok(NOVEMBER_11_REPORTS.every((report) => report.day === wednesdayNovember11));
    assert.deepEqual(namesOn(NOVEMBER_11_REPORTS, "dayton"), [
      "Brayden Mapp",
      "Chris Clark",
      "Colby Purvis",
      "Cole Lozan",
      "Jeff Haney",
      "Tanveer Dhaliwal",
      "Zach Spencer",
    ]);
    assert.deepEqual(namesOn(NOVEMBER_11_REPORTS, "covington"), [
      "Anthony Montgomery",
      "Cline Wirick",
      "Dane Shelton",
      "Joe Hueber",
      "Kody Peters",
      "Nate Graf",
      "Oliver Todd",
    ]);
    assert.deepEqual(namesOn(NOVEMBER_11_REPORTS, "greenville"), ["Cody Kester", "David Johnson", "Gage Wills", "Jack Eversole", "Kyle Hickman", "Paul Henry"]);
    assert.deepEqual(namesOn(NOVEMBER_11_REPORTS, "springfield"), ["Chris Queary", "John Spichty", "Mike Wooten"]);
    assert.deepEqual(namesOn(NOVEMBER_11_REPORTS, "columbus"), ["Derek Roby", "Griffin Davis", "Stephen Hill"]);
    assert.equal(namesOn(NOVEMBER_11_REPORTS, "mobile").length, 0);
    const techs = NOVEMBER_11_REPORTS.flatMap((report) => report.technicians);
    assert.equal(techs.length, 26);
    const dropped = ["Thomas Flora", "James Benedict", "Isaac Stockslager", "Kevin Neal", "Jimmy Shinkle", "Travis Hess", "Jacob Griffith"];
    assert.equal(
      techs.some((tech) => dropped.includes(tech.name)),
      false,
    );
    assert.deepEqual(
      techs.filter((tech) => tech.clockedHours >= 14).map((tech) => tech.id),
      ["derek-roby"],
    );
    assert.equal(techs.every((tech) => tech.foreignCoveredHours == null), true);
    assert.deepEqual(
      Object.fromEntries(
        NOVEMBER_11_REPORTS.map((report) => [
          report.shopId,
          {
            techs: report.technicians.length,
            findings: report.findings.length,
            suggestions: requiredDecisionFindingIds(NOVEMBER_11_REPORTS, { day: report.day, shopId: report.shopId }).length,
          },
        ]),
      ),
      {
        dayton: { techs: 7, findings: 93, suggestions: 7 },
        covington: { techs: 7, findings: 54, suggestions: 5 },
        greenville: { techs: 6, findings: 71, suggestions: 4 },
        springfield: { techs: 3, findings: 49, suggestions: 9 },
        columbus: { techs: 3, findings: 41, suggestions: 8 },
      },
    );
    const derek = techs.find((tech) => tech.id === "derek-roby");
    assert.equal(derek?.shopId, "columbus");
    assert.equal(derek?.clockedHours, 16.2);
    assert.equal(derek?.soHours, 9.18);
    const cole = techs.find((tech) => tech.id === "cole-lozan");
    assert.equal(cole?.shopId, "dayton");
    assert.equal(cole?.clockedHours, 10.1);
    assert.equal(cole?.soHours, 10.07);
    assert.equal(
      techs.filter((tech) => tech.id !== "derek-roby").every((tech) => tech.clockedHours <= (cole?.clockedHours ?? 0)),
      true,
    );
    const nate = techs.find((tech) => tech.id === "nate-graf");
    assert.equal(nate?.clockedHours, 9.16);
    assert.equal(nate?.soHours, 9.16);
    assert.equal(
      NOVEMBER_11_REPORTS.some((report) => report.findings.some((finding) => finding.minutes >= 24 * 60)),
      false,
    );
    assert.equal(
      NOVEMBER_11_REPORTS.flatMap((report) => report.findings).filter((finding) => finding.forgotClockOut).length,
      1,
    );
    assertReportShape(NOVEMBER_11_REPORTS);
  });

  it("flags Derek Roby’s midnight clock-out and reviews the Non-Pro punches that are not already covered", () => {
    assert.equal(
      NOVEMBER_11_REPORTS.some((report) => report.technicians.some((tech) => tech.id === "travis-hess" || tech.id === "jacob-griffith" || tech.id === "thomas-flora" || tech.id === "kevin-neal" || tech.id === "james-benedict")),
      false,
    );
    assert.equal(
      NOVEMBER_11_REPORTS.some((report) => report.shopId === "mobile"),
      false,
    );
    const multiShop = NOVEMBER_11_REPORTS.flatMap((report) => report.technicians.map((tech) => tech.name));
    assert.equal(new Set(multiShop).size, multiShop.length);
    const columbus = NOVEMBER_11_REPORTS.find((report) => report.shopId === "columbus");
    const forgot = columbus?.findings.find((finding) => finding.techId === "derek-roby" && finding.forgotClockOut);
    assert.equal(forgot?.id, "2026-11-11-columbus-derek-roby-07");
    assert.equal(forgot?.start, "12:43");
    assert.equal(forgot?.end, "23:59");
    assert.equal(forgot?.forgotClockOut?.suggestedEnd, "17:00");
    assert.equal(forgot?.forgotClockOut?.shift?.late, true);
    assert.equal(forgot?.forgotClockOut?.shift?.clockIn, "12:43");
    assert.equal(forgot?.forgotClockOut?.shift?.clockOut, "23:59");
    assert.equal(forgot?.forgotClockOut?.shift?.hours, 11.28);
    assert.equal(forgot?.forgotClockOut?.order, null);
    const tail = columbus?.findings.find((finding) => finding.id === "2026-11-11-columbus-derek-roby-06");
    assert.equal(tail?.start, "17:00");
    assert.equal(tail?.end, "23:59");
    assert.equal(tail?.minutes, 420);
    assert.equal(tail?.recommendation?.orderId, "CL-91148");
    const dayton = NOVEMBER_11_REPORTS.find((report) => report.shopId === "dayton");
    const clarkMeeting = dayton?.findings.find((finding) => finding.id === "2026-11-11-dayton-chris-clark-01");
    assert.equal(clarkMeeting?.start, "06:55");
    assert.equal(clarkMeeting?.end, "07:14");
    assert.equal(clarkMeeting?.minutes, 19);
    assert.ok(clarkMeeting?.nonPro);
    assert.match(clarkMeeting?.detail ?? "", /Shop Meeting/);
    const coveredMeeting = dayton?.findings.find((finding) => finding.id === "2026-11-11-dayton-jeff-haney-11");
    assert.equal(coveredMeeting?.notAGap, true);
    assert.equal(coveredMeeting?.start, "14:29");
    assert.equal(coveredMeeting?.end, "14:45");
    assert.equal(coveredMeeting?.minutes, 16);
    assert.equal(coveredMeeting?.recommendation, null);
    assert.equal(coveredMeeting?.suggested, "Covered by Non-Pro. No edit.");
    assert.match(coveredMeeting?.detail ?? "", /Shop Meeting/);
    const greenville = NOVEMBER_11_REPORTS.find((report) => report.shopId === "greenville");
    const newJob = greenville?.findings.find((finding) => finding.id === "2026-11-11-greenville-kyle-hickman-01");
    assert.equal(newJob?.start, "06:59");
    assert.equal(newJob?.end, "07:04");
    assert.equal(newJob?.minutes, 5);
    assert.ok(newJob?.nonPro);
    assert.match(newJob?.detail ?? "", /new job/);
    const waiting = greenville?.findings.find((finding) => finding.id === "2026-11-11-greenville-paul-henry-09");
    assert.equal(waiting?.start, "14:36");
    assert.equal(waiting?.end, "14:59");
    assert.equal(waiting?.minutes, 23);
    assert.equal(waiting?.nonPro, undefined);
    assert.equal(waiting?.recommendation, null);
    assert.equal(waiting?.suggested, "Non-Pro “Waiting on job”. That stretch stays off billable service-order time.");
    const springfield = NOVEMBER_11_REPORTS.find((report) => report.shopId === "springfield");
    const training = springfield?.findings.find((finding) => finding.id === "2026-11-11-springfield-chris-queary-05");
    assert.equal(training?.notAGap, true);
    assert.equal(training?.start, "09:27");
    assert.equal(training?.end, "11:34");
    assert.equal(training?.minutes, 127);
    assert.equal(training?.recommendation, null);
    assert.equal(training?.suggested, "Covered by Non-Pro. No edit.");
    assert.match(training?.detail ?? "", /training/);
    const tests = [
      { id: "2026-11-11-springfield-mike-wooten-19", start: "15:20", end: "15:26", minutes: 6 },
      { id: "2026-11-11-springfield-mike-wooten-21", start: "15:53", end: "16:29", minutes: 36 },
    ].map((expected) => {
      const finding = springfield?.findings.find((item) => item.id === expected.id);
      assert.equal(finding?.start, expected.start);
      assert.equal(finding?.end, expected.end);
      assert.equal(finding?.minutes, expected.minutes);
      assert.ok(finding?.nonPro);
      assert.match(finding?.detail ?? "", /test/);
      return finding;
    });
    const daytonSuggestions = requiredDecisionFindingIds(NOVEMBER_11_REPORTS, { day: wednesdayNovember11, shopId: "dayton" });
    assert.equal(daytonSuggestions.includes(clarkMeeting?.id ?? ""), true);
    assert.equal(daytonSuggestions.includes(coveredMeeting?.id ?? ""), false);
    const columbusSuggestions = requiredDecisionFindingIds(NOVEMBER_11_REPORTS, { day: wednesdayNovember11, shopId: "columbus" });
    assert.equal(columbusSuggestions.includes(forgot?.id ?? ""), true);
    assert.equal(columbusSuggestions.includes(tail?.id ?? ""), true);
    const springfieldSuggestions = requiredDecisionFindingIds(NOVEMBER_11_REPORTS, { day: wednesdayNovember11, shopId: "springfield" });
    assert.equal(springfieldSuggestions.includes(training?.id ?? ""), false);
    for (const finding of tests) assert.equal(springfieldSuggestions.includes(finding?.id ?? ""), true);
    const greenvilleSuggestions = requiredDecisionFindingIds(NOVEMBER_11_REPORTS, { day: wednesdayNovember11, shopId: "greenville" });
    assert.equal(greenvilleSuggestions.includes(newJob?.id ?? ""), true);
    assert.equal(greenvilleSuggestions.includes(waiting?.id ?? ""), false);
    assert.deepEqual(daytonSuggestions, [
      "2026-11-11-dayton-zach-spencer-09",
      "2026-11-11-dayton-chris-clark-01",
      "2026-11-11-dayton-chris-clark-03",
      "2026-11-11-dayton-brayden-mapp-12",
      "2026-11-11-dayton-jeff-haney-04",
      "2026-11-11-dayton-jeff-haney-13",
      "2026-11-11-dayton-tanveer-dhaliwal-01",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(NOVEMBER_11_REPORTS, { day: wednesdayNovember11, shopId: "covington" }), [
      "2026-11-11-covington-kody-peters-01",
      "2026-11-11-covington-oliver-todd-01",
      "2026-11-11-covington-anthony-montgomery-01",
      "2026-11-11-covington-anthony-montgomery-04",
      "2026-11-11-covington-anthony-montgomery-07",
    ]);
    assert.deepEqual(greenvilleSuggestions, [
      "2026-11-11-greenville-kyle-hickman-01",
      "2026-11-11-greenville-gage-wills-01",
      "2026-11-11-greenville-cody-kester-11",
      "2026-11-11-greenville-paul-henry-01",
    ]);
    assert.deepEqual(springfieldSuggestions, [
      "2026-11-11-springfield-chris-queary-03",
      "2026-11-11-springfield-mike-wooten-01",
      "2026-11-11-springfield-mike-wooten-11",
      "2026-11-11-springfield-mike-wooten-16",
      "2026-11-11-springfield-mike-wooten-18",
      "2026-11-11-springfield-mike-wooten-19",
      "2026-11-11-springfield-mike-wooten-21",
      "2026-11-11-springfield-john-spichty-03",
      "2026-11-11-springfield-john-spichty-10",
    ]);
    assert.deepEqual(columbusSuggestions, [
      "2026-11-11-columbus-griffin-davis-04",
      "2026-11-11-columbus-griffin-davis-07",
      "2026-11-11-columbus-griffin-davis-10",
      "2026-11-11-columbus-griffin-davis-17",
      "2026-11-11-columbus-griffin-davis-19",
      "2026-11-11-columbus-griffin-davis-23",
      "2026-11-11-columbus-derek-roby-06",
      "2026-11-11-columbus-derek-roby-07",
    ]);
  });
});

describe("November 12 download", () => {
  it("keeps the Thursday November 12 Details List download, including the 24-hour placeholders and Kevin Neal’s midnight punch", () => {
    const csv = readFileSync("data/fullbay-timesheets/timesheets-download-2026-11-12.csv", "utf8");
    assert.equal(csv, THURSDAY_NOVEMBER_12_DETAILS_CSV);
    const file = parseDetailsListCsv(csv, thursdayNovember12);
    assert.equal(file.date, thursdayNovember12);
    assert.equal(file.rows.length, 357);
    assert.equal(file.rows.filter((record) => record.so_complaint.trim()).length, 267);
    const byShop = new Map<string, number>();
    for (const record of file.rows) byShop.set(record.shop, (byShop.get(record.shop) ?? 0) + 1);
    assert.equal(byShop.get("The Service Company - Dayton (D)"), 108);
    assert.equal(byShop.get("The Service Company - Covington (C)"), 83);
    assert.equal(byShop.get("The Service Company - Greenville (G)"), 103);
    assert.equal(byShop.get("The Service Company - Springfield (S)"), 31);
    assert.equal(byShop.get("The Service Company - Columbus (CL)"), 31);
    assert.equal(byShop.get("The Service Company-Mobile Units (M)"), 1);
    const travis = file.rows.filter((record) => record.employee === "Travis Hess");
    assert.equal(travis.length, 1);
    assert.equal(travis[0]?.clock_in, "12:00:00AM 11/12/2026");
    assert.equal(travis[0]?.clock_out, "12:00:00AM 11/13/2026");
    assert.equal(travis[0]?.hours, 24);
    assert.equal(travis[0]?.clock_in_activity, "Inactive");
    assert.equal(travis[0]?.so_complaint, "");
    assert.ok(travis[0]?.shop.includes("Covington"));
    const jacob = file.rows.filter((record) => record.employee === "Jacob Griffith");
    assert.equal(jacob.length, 1);
    assert.equal(jacob[0]?.clock_in, "12:00:00AM 11/12/2026");
    assert.equal(jacob[0]?.clock_out, "12:00:00AM 11/13/2026");
    assert.equal(jacob[0]?.hours, 24);
    assert.equal(jacob[0]?.clock_in_activity, "Inactive");
    assert.equal(jacob[0]?.so_complaint, "");
    assert.ok(jacob[0]?.shop.includes("Dayton"));
    const overnight = file.rows.filter((record) => record.clock_out.includes("11/13/2026") || record.clock_in.includes("11/13/2026"));
    assert.deepEqual(
      overnight.map((record) => record.employee),
      ["Travis Hess", "Jacob Griffith", "Kevin Neal"],
    );
    const kevinMidnight = overnight.find((record) => record.employee === "Kevin Neal");
    assert.equal(kevinMidnight?.clock_in, "5:30:47PM 11/12/2026");
    assert.equal(kevinMidnight?.clock_out, "12:00:00AM 11/13/2026");
    assert.equal(kevinMidnight?.hours, 6.49);
    assert.equal(kevinMidnight?.clock_in_activity, "Inactive");
    assert.equal(kevinMidnight?.so_complaint, "");
    assert.ok(kevinMidnight?.shop.includes("Covington"));
    const flora = file.rows.filter((record) => record.employee === "Thomas Flora");
    assert.equal(flora.length, 14);
    assert.ok(flora.every((record) => record.shop.includes("Greenville")));
    assert.equal(
      Number(flora.filter((record) => !record.so_complaint.trim()).reduce((sum, record) => sum + record.hours, 0).toFixed(2)),
      9.21,
    );
    assert.equal(
      Number(flora.filter((record) => record.so_complaint.trim()).reduce((sum, record) => sum + record.hours, 0).toFixed(2)),
      3.38,
    );
    const benedict = file.rows.filter((record) => record.employee === "James Benedict");
    assert.equal(benedict.length, 16);
    assert.ok(benedict.every((record) => record.shop.includes("Columbus")));
    assert.equal(
      Number(benedict.filter((record) => record.so_complaint.trim()).reduce((sum, record) => sum + record.hours, 0).toFixed(2)),
      6.26,
    );
    assert.equal(
      Number(benedict.filter((record) => !record.so_complaint.trim()).reduce((sum, record) => sum + record.hours, 0).toFixed(2)),
      6.27,
    );
    const kevin = file.rows.filter((record) => record.employee === "Kevin Neal");
    assert.equal(kevin.length, 5);
    assert.ok(kevin.every((record) => record.shop.includes("Covington")));
    assert.equal(
      Number(kevin.filter((record) => !record.so_complaint.trim()).reduce((sum, record) => sum + record.hours, 0).toFixed(2)),
      16.43,
    );
    assert.equal(
      Number(kevin.filter((record) => record.so_complaint.trim()).reduce((sum, record) => sum + record.hours, 0).toFixed(2)),
      0.02,
    );
    const kevinQc = kevin.find((record) => record.so_complaint.startsWith("C-91606"));
    assert.equal(kevinQc?.clock_in, "5:23:07PM 11/12/2026");
    assert.equal(kevinQc?.clock_out, "5:23:16PM 11/12/2026");
    assert.equal(kevinQc?.hours, 0);
    assert.equal(file.rows.filter((record) => record.employee === "Isaac Stockslager").length, 0);
    const mobile = file.rows.filter((record) => record.shop.includes("Mobile"));
    assert.equal(mobile.length, 1);
    assert.equal(mobile[0]?.employee, "Jeff Haney");
    assert.equal(mobile[0]?.clock_in, "7:17:26AM 11/12/2026");
    assert.equal(mobile[0]?.clock_out, "7:18:38AM 11/12/2026");
    assert.equal(mobile[0]?.hours, 0.02);
    assert.equal(mobile[0]?.clock_in_activity, "Shop Meeting");
    assert.equal(mobile[0]?.so_complaint, "");
    const open = file.rows.filter((record) => record.open_punch);
    assert.equal(open.length, 0);
    assert.equal(file.rows.filter((record) => record.hours === 0).length, 31);
    const prefixes = new Set(
      file.rows.flatMap((record) => {
        const match = /^\s*([A-Za-z]{1,3})-/.exec(record.so_complaint);
        return match ? [match[1]] : [];
      }),
    );
    assert.deepEqual([...prefixes].sort(), ["C", "CL", "D", "G", "S"]);
    const shopClean = file.rows.find((record) => record.clock_in_comment === "Shop clean");
    assert.equal(shopClean?.employee, "Tanveer Dhaliwal");
    assert.equal(shopClean?.clock_in, "7:02:22AM 11/12/2026");
    assert.equal(shopClean?.clock_out, "7:16:43AM 11/12/2026");
    assert.equal(shopClean?.hours, 0.24);
    assert.equal(shopClean?.clock_in_activity, "Normal Non Pro");
  });

  it("adds Thursday November 12 without replacing the earlier loaded days", () => {
    assert.equal(SEED.filter((report) => report.day === "2026-10-02").length, OCTOBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === "2026-10-03").length, OCTOBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === monday).length, OCTOBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesday).length, OCTOBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesday).length, OCTOBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursday).length, OCTOBER_8_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober9).length, OCTOBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober10).length, OCTOBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober12).length, OCTOBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober13).length, OCTOBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober14).length, OCTOBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober15).length, OCTOBER_15_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober16).length, OCTOBER_16_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober17).length, OCTOBER_17_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober19).length, OCTOBER_19_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober20).length, OCTOBER_20_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober21).length, OCTOBER_21_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober22).length, OCTOBER_22_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober23).length, OCTOBER_23_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober24).length, OCTOBER_24_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober26).length, OCTOBER_26_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober27).length, OCTOBER_27_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober28).length, OCTOBER_28_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober29).length, OCTOBER_29_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober30).length, OCTOBER_30_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober31).length, OCTOBER_31_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember2).length, NOVEMBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember3).length, NOVEMBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember4).length, NOVEMBER_4_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember5).length, NOVEMBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember6).length, NOVEMBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayNovember7).length, NOVEMBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember9).length, NOVEMBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember10).length, NOVEMBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember11).length, NOVEMBER_11_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember12).length, NOVEMBER_12_REPORTS.length);
    assert.equal(SEED.some((report) => report.day === "2026-10-11"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-18"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-25"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-01"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-08"), false);
  });

  it("builds Thursday November 12 for the shops with service-order time, without foremen, the placeholders, or zero-SO techs", () => {
    assert.deepEqual(
      NOVEMBER_12_REPORTS.map((report) => report.shopId),
      ["dayton", "covington", "greenville", "springfield", "columbus"],
    );
    assert.ok(NOVEMBER_12_REPORTS.every((report) => report.day === thursdayNovember12));
    assert.deepEqual(namesOn(NOVEMBER_12_REPORTS, "dayton"), [
      "Brayden Mapp",
      "Chris Clark",
      "Colby Purvis",
      "Cole Lozan",
      "Jeff Haney",
      "Tanveer Dhaliwal",
      "Zach Spencer",
    ]);
    assert.deepEqual(namesOn(NOVEMBER_12_REPORTS, "covington"), [
      "Anthony Montgomery",
      "Cline Wirick",
      "Dane Shelton",
      "Joe Hueber",
      "Kody Peters",
      "Nate Graf",
      "Oliver Todd",
    ]);
    assert.deepEqual(namesOn(NOVEMBER_12_REPORTS, "greenville"), ["Cody Kester", "David Johnson", "Gage Wills", "Jack Eversole", "Kyle Hickman", "Paul Henry"]);
    assert.deepEqual(namesOn(NOVEMBER_12_REPORTS, "springfield"), ["Chris Queary", "John Spichty", "Mike Wooten"]);
    assert.deepEqual(namesOn(NOVEMBER_12_REPORTS, "columbus"), ["Derek Roby", "Griffin Davis", "Stephen Hill"]);
    assert.equal(namesOn(NOVEMBER_12_REPORTS, "mobile").length, 0);
    const techs = NOVEMBER_12_REPORTS.flatMap((report) => report.technicians);
    assert.equal(techs.length, 26);
    const dropped = ["Thomas Flora", "James Benedict", "Isaac Stockslager", "Kevin Neal", "Jimmy Shinkle", "Travis Hess", "Jacob Griffith"];
    assert.equal(
      techs.some((tech) => dropped.includes(tech.name)),
      false,
    );
    assert.deepEqual(
      techs.filter((tech) => tech.clockedHours >= 14).map((tech) => tech.id),
      [],
    );
    assert.equal(techs.every((tech) => tech.foreignCoveredHours == null), true);
    assert.deepEqual(
      Object.fromEntries(
        NOVEMBER_12_REPORTS.map((report) => [
          report.shopId,
          {
            techs: report.technicians.length,
            findings: report.findings.length,
            suggestions: requiredDecisionFindingIds(NOVEMBER_12_REPORTS, { day: report.day, shopId: report.shopId }).length,
          },
        ]),
      ),
      {
        dayton: { techs: 7, findings: 95, suggestions: 14 },
        covington: { techs: 7, findings: 74, suggestions: 4 },
        greenville: { techs: 6, findings: 80, suggestions: 8 },
        springfield: { techs: 3, findings: 36, suggestions: 11 },
        columbus: { techs: 3, findings: 12, suggestions: 0 },
      },
    );
    const zach = techs.find((tech) => tech.id === "zach-spencer");
    assert.equal(zach?.shopId, "dayton");
    assert.equal(zach?.clockedHours, 10.25);
    assert.equal(zach?.soHours, 10.23);
    assert.equal(
      techs.every((tech) => tech.clockedHours <= (zach?.clockedHours ?? 0)),
      true,
    );
    const jeff = techs.find((tech) => tech.id === "jeff-haney");
    assert.equal(jeff?.shopId, "dayton");
    assert.equal(jeff?.clockedHours, 9.09);
    assert.equal(jeff?.soHours, 8.76);
    assert.equal(
      NOVEMBER_12_REPORTS.some((report) => report.findings.some((finding) => finding.minutes >= 24 * 60)),
      false,
    );
    assert.equal(
      NOVEMBER_12_REPORTS.flatMap((report) => report.findings).filter((finding) => finding.forgotClockOut).length,
      0,
    );
    assertReportShape(NOVEMBER_12_REPORTS);
  });

  it("reviews the Non-Pro punches that are not already covered and leaves waiting-on-job off the suggestion list", () => {
    assert.equal(
      NOVEMBER_12_REPORTS.some((report) => report.technicians.some((tech) => tech.id === "travis-hess" || tech.id === "jacob-griffith" || tech.id === "thomas-flora" || tech.id === "kevin-neal" || tech.id === "james-benedict")),
      false,
    );
    assert.equal(
      NOVEMBER_12_REPORTS.some((report) => report.shopId === "mobile"),
      false,
    );
    const multiShop = NOVEMBER_12_REPORTS.flatMap((report) => report.technicians.map((tech) => tech.name));
    assert.equal(new Set(multiShop).size, multiShop.length);
    const dayton = NOVEMBER_12_REPORTS.find((report) => report.shopId === "dayton");
    const shopClean = dayton?.findings.find((finding) => finding.id === "2026-11-12-dayton-tanveer-dhaliwal-01");
    assert.equal(shopClean?.start, "07:02");
    assert.equal(shopClean?.end, "07:17");
    assert.equal(shopClean?.minutes, 15);
    assert.ok(shopClean?.nonPro);
    assert.match(shopClean?.detail ?? "", /Shop clean/);
    const clarkMeeting = dayton?.findings.find((finding) => finding.id === "2026-11-12-dayton-chris-clark-01");
    assert.equal(clarkMeeting?.start, "07:08");
    assert.equal(clarkMeeting?.end, "07:51");
    assert.equal(clarkMeeting?.minutes, 43);
    assert.ok(clarkMeeting?.nonPro);
    assert.match(clarkMeeting?.detail ?? "", /Shop Meeting/);
    const afternoonMeeting = dayton?.findings.find((finding) => finding.id === "2026-11-12-dayton-chris-clark-10");
    assert.equal(afternoonMeeting?.start, "13:12");
    assert.equal(afternoonMeeting?.end, "13:24");
    assert.equal(afternoonMeeting?.minutes, 12);
    assert.ok(afternoonMeeting?.nonPro);
    assert.match(afternoonMeeting?.detail ?? "", /Shop Meeting/);
    const greenville = NOVEMBER_12_REPORTS.find((report) => report.shopId === "greenville");
    const coveredBus = greenville?.findings.find((finding) => finding.id === "2026-11-12-greenville-cody-kester-11");
    assert.equal(coveredBus?.notAGap, true);
    assert.equal(coveredBus?.start, "16:11");
    assert.equal(coveredBus?.end, "16:15");
    assert.equal(coveredBus?.minutes, 4);
    assert.equal(coveredBus?.recommendation, null);
    assert.equal(coveredBus?.suggested, "Covered by Non-Pro. No edit.");
    assert.match(coveredBus?.detail ?? "", /Pick up bus/);
    const waiting = [
      { id: "2026-11-12-greenville-paul-henry-04", start: "14:11", end: "14:16", minutes: 5 },
      { id: "2026-11-12-greenville-paul-henry-11", start: "15:46", end: "16:26", minutes: 40 },
    ].map((expected) => {
      const finding = greenville?.findings.find((item) => item.id === expected.id);
      assert.equal(finding?.start, expected.start);
      assert.equal(finding?.end, expected.end);
      assert.equal(finding?.minutes, expected.minutes);
      assert.equal(finding?.nonPro, undefined);
      assert.equal(finding?.recommendation, null);
      assert.equal(finding?.suggested, "Non-Pro “Waiting on job”. That stretch stays off billable service-order time.");
      return finding;
    });
    const springfield = NOVEMBER_12_REPORTS.find((report) => report.shopId === "springfield");
    const parts = springfield?.findings.find((finding) => finding.id === "2026-11-12-springfield-john-spichty-05");
    assert.equal(parts?.start, "08:26");
    assert.equal(parts?.end, "12:29");
    assert.equal(parts?.minutes, 243);
    assert.ok(parts?.nonPro);
    assert.match(parts?.detail ?? "", /putting parts away/);
    const cleaning = springfield?.findings.find((finding) => finding.id === "2026-11-12-springfield-john-spichty-08");
    assert.equal(cleaning?.start, "13:09");
    assert.equal(cleaning?.end, "15:19");
    assert.equal(cleaning?.minutes, 130);
    assert.ok(cleaning?.nonPro);
    assert.match(cleaning?.detail ?? "", /cleaning and putting parts away/);
    const daytonSuggestions = requiredDecisionFindingIds(NOVEMBER_12_REPORTS, { day: thursdayNovember12, shopId: "dayton" });
    assert.equal(daytonSuggestions.includes(shopClean?.id ?? ""), true);
    assert.equal(daytonSuggestions.includes(clarkMeeting?.id ?? ""), true);
    assert.equal(daytonSuggestions.includes(afternoonMeeting?.id ?? ""), true);
    const greenvilleSuggestions = requiredDecisionFindingIds(NOVEMBER_12_REPORTS, { day: thursdayNovember12, shopId: "greenville" });
    assert.equal(greenvilleSuggestions.includes(coveredBus?.id ?? ""), false);
    for (const finding of waiting) assert.equal(greenvilleSuggestions.includes(finding?.id ?? ""), false);
    const springfieldSuggestions = requiredDecisionFindingIds(NOVEMBER_12_REPORTS, { day: thursdayNovember12, shopId: "springfield" });
    assert.equal(springfieldSuggestions.includes(parts?.id ?? ""), true);
    assert.equal(springfieldSuggestions.includes(cleaning?.id ?? ""), true);
    assert.deepEqual(daytonSuggestions, [
      "2026-11-12-dayton-cole-lozan-02",
      "2026-11-12-dayton-cole-lozan-07",
      "2026-11-12-dayton-brayden-mapp-01",
      "2026-11-12-dayton-tanveer-dhaliwal-01",
      "2026-11-12-dayton-chris-clark-01",
      "2026-11-12-dayton-chris-clark-07",
      "2026-11-12-dayton-chris-clark-09",
      "2026-11-12-dayton-chris-clark-10",
      "2026-11-12-dayton-chris-clark-12",
      "2026-11-12-dayton-chris-clark-14",
      "2026-11-12-dayton-chris-clark-17",
      "2026-11-12-dayton-jeff-haney-03",
      "2026-11-12-dayton-jeff-haney-07",
      "2026-11-12-dayton-jeff-haney-23",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(NOVEMBER_12_REPORTS, { day: thursdayNovember12, shopId: "covington" }), [
      "2026-11-12-covington-kody-peters-13",
      "2026-11-12-covington-joe-hueber-07",
      "2026-11-12-covington-oliver-todd-01",
      "2026-11-12-covington-anthony-montgomery-05",
    ]);
    assert.deepEqual(greenvilleSuggestions, [
      "2026-11-12-greenville-david-johnson-01",
      "2026-11-12-greenville-gage-wills-01",
      "2026-11-12-greenville-gage-wills-18",
      "2026-11-12-greenville-kyle-hickman-01",
      "2026-11-12-greenville-jack-eversole-01",
      "2026-11-12-greenville-jack-eversole-07",
      "2026-11-12-greenville-jack-eversole-09",
      "2026-11-12-greenville-cody-kester-05",
    ]);
    assert.deepEqual(springfieldSuggestions, [
      "2026-11-12-springfield-chris-queary-06",
      "2026-11-12-springfield-chris-queary-12",
      "2026-11-12-springfield-mike-wooten-02",
      "2026-11-12-springfield-mike-wooten-08",
      "2026-11-12-springfield-mike-wooten-13",
      "2026-11-12-springfield-john-spichty-02",
      "2026-11-12-springfield-john-spichty-04",
      "2026-11-12-springfield-john-spichty-05",
      "2026-11-12-springfield-john-spichty-07",
      "2026-11-12-springfield-john-spichty-08",
      "2026-11-12-springfield-john-spichty-10",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(NOVEMBER_12_REPORTS, { day: thursdayNovember12, shopId: "columbus" }), []);
  });
});

describe("November 13 download", () => {
  it("keeps the Friday November 13 Details List download, including the 24-hour placeholders and the unlabeled cruise-control rows", () => {
    const csv = readFileSync("data/fullbay-timesheets/timesheets-download-2026-11-13.csv", "utf8");
    assert.equal(csv, FRIDAY_NOVEMBER_13_DETAILS_CSV);
    const file = parseDetailsListCsv(csv, fridayNovember13);
    assert.equal(file.date, fridayNovember13);
    assert.equal(file.rows.length, 341);
    assert.equal(file.rows.filter((record) => record.so_complaint.trim()).length, 261);
    const byShop = new Map<string, number>();
    for (const record of file.rows) byShop.set(record.shop, (byShop.get(record.shop) ?? 0) + 1);
    assert.equal(byShop.get("The Service Company - Covington (C)"), 93);
    assert.equal(byShop.get("The Service Company - Dayton (D)"), 86);
    assert.equal(byShop.get("The Service Company - Greenville (G)"), 61);
    assert.equal(byShop.get("The Service Company - Columbus (CL)"), 53);
    assert.equal(byShop.get("The Service Company - Springfield (S)"), 48);
    assert.equal(byShop.get("The Service Company-Mobile Units (M)"), undefined);
    const travis = file.rows.filter((record) => record.employee === "Travis Hess");
    assert.equal(travis.length, 1);
    assert.equal(travis[0]?.clock_in, "12:00:00AM 11/13/2026");
    assert.equal(travis[0]?.clock_out, "12:00:00AM 11/14/2026");
    assert.equal(travis[0]?.hours, 24);
    assert.equal(travis[0]?.clock_in_activity, "Inactive");
    assert.equal(travis[0]?.so_complaint, "");
    assert.ok(travis[0]?.shop.includes("Covington"));
    const jacob = file.rows.filter((record) => record.employee === "Jacob Griffith");
    assert.equal(jacob.length, 1);
    assert.equal(jacob[0]?.clock_in, "12:00:00AM 11/13/2026");
    assert.equal(jacob[0]?.clock_out, "12:00:00AM 11/14/2026");
    assert.equal(jacob[0]?.hours, 24);
    assert.equal(jacob[0]?.clock_in_activity, "Inactive");
    assert.equal(jacob[0]?.so_complaint, "");
    assert.ok(jacob[0]?.shop.includes("Dayton"));
    const overnight = file.rows.filter((record) => record.clock_out.includes("11/14/2026") || record.clock_in.includes("11/14/2026"));
    assert.deepEqual(
      overnight.map((record) => record.employee),
      ["Travis Hess", "Jacob Griffith"],
    );
    const flora = file.rows.filter((record) => record.employee === "Thomas Flora");
    assert.equal(flora.length, 9);
    assert.ok(flora.every((record) => record.shop.includes("Greenville")));
    assert.equal(
      Number(flora.filter((record) => !record.so_complaint.trim()).reduce((sum, record) => sum + record.hours, 0).toFixed(2)),
      9.33,
    );
    assert.equal(
      Number(flora.filter((record) => record.so_complaint.trim()).reduce((sum, record) => sum + record.hours, 0).toFixed(2)),
      2.92,
    );
    const benedict = file.rows.filter((record) => record.employee === "James Benedict");
    assert.equal(benedict.length, 23);
    assert.ok(benedict.every((record) => record.shop.includes("Columbus")));
    assert.equal(
      Number(benedict.filter((record) => record.so_complaint.trim()).reduce((sum, record) => sum + record.hours, 0).toFixed(2)),
      5.67,
    );
    assert.equal(
      Number(benedict.filter((record) => !record.so_complaint.trim()).reduce((sum, record) => sum + record.hours, 0).toFixed(2)),
      5.7,
    );
    const kevin = file.rows.filter((record) => record.employee === "Kevin Neal");
    assert.equal(kevin.length, 2);
    assert.ok(kevin.every((record) => record.shop.includes("Covington")));
    assert.equal(
      Number(kevin.filter((record) => !record.so_complaint.trim()).reduce((sum, record) => sum + record.hours, 0).toFixed(2)),
      10.18,
    );
    assert.equal(kevin.filter((record) => record.so_complaint.trim()).length, 0);
    assert.equal(file.rows.filter((record) => record.employee === "Isaac Stockslager").length, 0);
    assert.equal(file.rows.filter((record) => record.employee === "Jeff Haney").length, 0);
    assert.equal(file.rows.filter((record) => record.shop.includes("Mobile")).length, 0);
    const open = file.rows.filter((record) => record.open_punch);
    assert.equal(open.length, 0);
    assert.equal(file.rows.filter((record) => record.hours === 0).length, 20);
    const prefixes = new Set(
      file.rows.flatMap((record) => {
        const match = /^\s*([A-Za-z]{1,3})-/.exec(record.so_complaint);
        return match ? [match[1]] : [];
      }),
    );
    assert.deepEqual([...prefixes].sort(), ["C", "CL", "D", "G", "S"]);
    const unlabeled = file.rows.filter((record) => record.so_complaint.trim() === "/ Cruise control will not d ...");
    assert.equal(unlabeled.length, 6);
    assert.ok(unlabeled.every((record) => record.employee === "Mike Wooten" && record.shop.includes("Springfield")));
    assert.equal(Number(unlabeled.reduce((sum, record) => sum + record.hours, 0).toFixed(2)), 4.24);
    const calibrate = file.rows.find((record) => record.clock_in_comment === "Help calibrate Pilot transmission");
    assert.equal(calibrate?.employee, "Cole Lozan");
    assert.equal(calibrate?.clock_in, "8:03:35AM 11/13/2026");
    assert.equal(calibrate?.clock_out, "8:19:11AM 11/13/2026");
    assert.equal(calibrate?.hours, 0.26);
    assert.equal(calibrate?.clock_in_activity, "Normal Non Pro");
  });

  it("adds Friday November 13 without replacing the earlier loaded days", () => {
    assert.equal(SEED.filter((report) => report.day === "2026-10-02").length, OCTOBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === "2026-10-03").length, OCTOBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === monday).length, OCTOBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesday).length, OCTOBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesday).length, OCTOBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursday).length, OCTOBER_8_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober9).length, OCTOBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober10).length, OCTOBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober12).length, OCTOBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober13).length, OCTOBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober14).length, OCTOBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober15).length, OCTOBER_15_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober16).length, OCTOBER_16_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober17).length, OCTOBER_17_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober19).length, OCTOBER_19_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober20).length, OCTOBER_20_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober21).length, OCTOBER_21_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober22).length, OCTOBER_22_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober23).length, OCTOBER_23_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober24).length, OCTOBER_24_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober26).length, OCTOBER_26_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober27).length, OCTOBER_27_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober28).length, OCTOBER_28_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober29).length, OCTOBER_29_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober30).length, OCTOBER_30_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober31).length, OCTOBER_31_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember2).length, NOVEMBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember3).length, NOVEMBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember4).length, NOVEMBER_4_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember5).length, NOVEMBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember6).length, NOVEMBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayNovember7).length, NOVEMBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember9).length, NOVEMBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember10).length, NOVEMBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember11).length, NOVEMBER_11_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember12).length, NOVEMBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember13).length, NOVEMBER_13_REPORTS.length);
    assert.equal(SEED.some((report) => report.day === "2026-10-11"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-18"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-25"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-01"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-08"), false);
  });

  it("builds Friday November 13 for the shops with service-order time, without foremen, the placeholders, or zero-SO techs", () => {
    assert.deepEqual(
      NOVEMBER_13_REPORTS.map((report) => report.shopId),
      ["dayton", "covington", "greenville", "springfield", "columbus"],
    );
    assert.ok(NOVEMBER_13_REPORTS.every((report) => report.day === fridayNovember13));
    assert.deepEqual(namesOn(NOVEMBER_13_REPORTS, "dayton"), [
      "Brayden Mapp",
      "Chris Clark",
      "Colby Purvis",
      "Cole Lozan",
      "Tanveer Dhaliwal",
      "Zach Spencer",
    ]);
    assert.deepEqual(namesOn(NOVEMBER_13_REPORTS, "covington"), [
      "Anthony Montgomery",
      "Cline Wirick",
      "Dane Shelton",
      "Joe Hueber",
      "Kody Peters",
      "Nate Graf",
      "Oliver Todd",
    ]);
    assert.deepEqual(namesOn(NOVEMBER_13_REPORTS, "greenville"), ["Cody Kester", "David Johnson", "Gage Wills", "Jack Eversole", "Kyle Hickman", "Paul Henry"]);
    assert.deepEqual(namesOn(NOVEMBER_13_REPORTS, "springfield"), ["Chris Queary", "John Spichty", "Mike Wooten"]);
    assert.deepEqual(namesOn(NOVEMBER_13_REPORTS, "columbus"), ["Derek Roby", "Griffin Davis", "Stephen Hill"]);
    assert.equal(namesOn(NOVEMBER_13_REPORTS, "mobile").length, 0);
    const techs = NOVEMBER_13_REPORTS.flatMap((report) => report.technicians);
    assert.equal(techs.length, 25);
    const dropped = ["Thomas Flora", "James Benedict", "Isaac Stockslager", "Kevin Neal", "Jimmy Shinkle", "Travis Hess", "Jacob Griffith", "Jeff Haney"];
    assert.equal(
      techs.some((tech) => dropped.includes(tech.name)),
      false,
    );
    assert.deepEqual(
      techs.filter((tech) => tech.clockedHours >= 14).map((tech) => tech.id),
      [],
    );
    assert.equal(techs.every((tech) => tech.foreignCoveredHours == null), true);
    assert.deepEqual(
      Object.fromEntries(
        NOVEMBER_13_REPORTS.map((report) => [
          report.shopId,
          {
            techs: report.technicians.length,
            findings: report.findings.length,
            suggestions: requiredDecisionFindingIds(NOVEMBER_13_REPORTS, { day: report.day, shopId: report.shopId }).length,
          },
        ]),
      ),
      {
        dayton: { techs: 6, findings: 77, suggestions: 8 },
        covington: { techs: 7, findings: 86, suggestions: 9 },
        greenville: { techs: 6, findings: 48, suggestions: 2 },
        springfield: { techs: 3, findings: 52, suggestions: 14 },
        columbus: { techs: 3, findings: 29, suggestions: 2 },
      },
    );
    const dane = techs.find((tech) => tech.id === "dane-shelton");
    assert.equal(dane?.shopId, "covington");
    assert.equal(dane?.clockedHours, 9.79);
    assert.equal(dane?.soHours, 9.46);
    assert.equal(
      techs.every((tech) => tech.clockedHours <= (dane?.clockedHours ?? 0)),
      true,
    );
    const mike = techs.find((tech) => tech.id === "mike-wooten");
    assert.equal(mike?.shopId, "springfield");
    assert.equal(mike?.clockedHours, 9.19);
    assert.equal(mike?.soHours, 3.08);
    const tanveer = techs.find((tech) => tech.id === "tanveer-dhaliwal");
    assert.equal(tanveer?.clockedHours, 5.01);
    assert.equal(tanveer?.soHours, 5.01);
    assert.equal(
      NOVEMBER_13_REPORTS.some((report) => report.findings.some((finding) => finding.minutes >= 24 * 60)),
      false,
    );
    assert.equal(
      NOVEMBER_13_REPORTS.flatMap((report) => report.findings).filter((finding) => finding.forgotClockOut).length,
      0,
    );
    assertReportShape(NOVEMBER_13_REPORTS);
  });

  it("reviews the shop meetings and leaves covered Non-Pro and waiting-on-job off the suggestion list", () => {
    assert.equal(
      NOVEMBER_13_REPORTS.some((report) => report.technicians.some((tech) => tech.id === "travis-hess" || tech.id === "jacob-griffith" || tech.id === "thomas-flora" || tech.id === "kevin-neal" || tech.id === "james-benedict")),
      false,
    );
    assert.equal(
      NOVEMBER_13_REPORTS.some((report) => report.shopId === "mobile"),
      false,
    );
    const multiShop = NOVEMBER_13_REPORTS.flatMap((report) => report.technicians.map((tech) => tech.name));
    assert.equal(new Set(multiShop).size, multiShop.length);
    const dayton = NOVEMBER_13_REPORTS.find((report) => report.shopId === "dayton");
    const clarkMeeting = dayton?.findings.find((finding) => finding.id === "2026-11-13-dayton-chris-clark-01");
    assert.equal(clarkMeeting?.start, "07:03");
    assert.equal(clarkMeeting?.end, "07:45");
    assert.equal(clarkMeeting?.minutes, 42);
    assert.ok(clarkMeeting?.nonPro);
    assert.match(clarkMeeting?.detail ?? "", /Shop Meeting/);
    const calibrate = dayton?.findings.find((finding) => finding.id === "2026-11-13-dayton-cole-lozan-03");
    assert.equal(calibrate?.notAGap, true);
    assert.equal(calibrate?.start, "08:04");
    assert.equal(calibrate?.end, "08:19");
    assert.equal(calibrate?.minutes, 15);
    assert.equal(calibrate?.recommendation, null);
    assert.equal(calibrate?.suggested, "Covered by Non-Pro. No edit.");
    assert.match(calibrate?.detail ?? "", /Help calibrate Pilot transmission/);
    const program = dayton?.findings.find((finding) => finding.id === "2026-11-13-dayton-cole-lozan-09");
    assert.equal(program?.notAGap, true);
    assert.equal(program?.start, "09:47");
    assert.equal(program?.end, "09:57");
    assert.equal(program?.minutes, 10);
    assert.equal(program?.recommendation, null);
    assert.match(program?.detail ?? "", /Help program Pilot transmission/);
    const greenville = NOVEMBER_13_REPORTS.find((report) => report.shopId === "greenville");
    const waiting = greenville?.findings.find((finding) => finding.id === "2026-11-13-greenville-paul-henry-06");
    assert.equal(waiting?.start, "09:56");
    assert.equal(waiting?.end, "10:33");
    assert.equal(waiting?.minutes, 37);
    assert.equal(waiting?.nonPro, undefined);
    assert.equal(waiting?.recommendation, null);
    assert.equal(waiting?.suggested, "Non-Pro “Waiting on job”. That stretch stays off billable service-order time.");
    const springfield = NOVEMBER_13_REPORTS.find((report) => report.shopId === "springfield");
    const trailer = springfield?.findings.find((finding) => finding.id === "2026-11-13-springfield-john-spichty-15");
    assert.equal(trailer?.notAGap, true);
    assert.equal(trailer?.start, "16:27");
    assert.equal(trailer?.end, "16:35");
    assert.equal(trailer?.minutes, 8);
    assert.equal(trailer?.recommendation, null);
    assert.match(trailer?.detail ?? "", /looking at a trailer/);
    const daytonSuggestions = requiredDecisionFindingIds(NOVEMBER_13_REPORTS, { day: fridayNovember13, shopId: "dayton" });
    assert.equal(daytonSuggestions.includes(clarkMeeting?.id ?? ""), true);
    assert.equal(daytonSuggestions.includes(calibrate?.id ?? ""), false);
    assert.equal(daytonSuggestions.includes(program?.id ?? ""), false);
    const greenvilleSuggestions = requiredDecisionFindingIds(NOVEMBER_13_REPORTS, { day: fridayNovember13, shopId: "greenville" });
    assert.equal(greenvilleSuggestions.includes(waiting?.id ?? ""), false);
    const springfieldSuggestions = requiredDecisionFindingIds(NOVEMBER_13_REPORTS, { day: fridayNovember13, shopId: "springfield" });
    assert.equal(springfieldSuggestions.includes(trailer?.id ?? ""), false);
    assert.deepEqual(daytonSuggestions, [
      "2026-11-13-dayton-brayden-mapp-11",
      "2026-11-13-dayton-chris-clark-01",
      "2026-11-13-dayton-chris-clark-03",
      "2026-11-13-dayton-chris-clark-08",
      "2026-11-13-dayton-chris-clark-14",
      "2026-11-13-dayton-chris-clark-16",
      "2026-11-13-dayton-chris-clark-18",
      "2026-11-13-dayton-zach-spencer-01",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(NOVEMBER_13_REPORTS, { day: fridayNovember13, shopId: "covington" }), [
      "2026-11-13-covington-kody-peters-01",
      "2026-11-13-covington-cline-wirick-01",
      "2026-11-13-covington-oliver-todd-01",
      "2026-11-13-covington-oliver-todd-06",
      "2026-11-13-covington-joe-hueber-01",
      "2026-11-13-covington-joe-hueber-16",
      "2026-11-13-covington-joe-hueber-20",
      "2026-11-13-covington-dane-shelton-01",
      "2026-11-13-covington-anthony-montgomery-04",
    ]);
    assert.deepEqual(greenvilleSuggestions, [
      "2026-11-13-greenville-jack-eversole-01",
      "2026-11-13-greenville-jack-eversole-07",
    ]);
    assert.deepEqual(springfieldSuggestions, [
      "2026-11-13-springfield-chris-queary-01",
      "2026-11-13-springfield-chris-queary-04",
      "2026-11-13-springfield-chris-queary-17",
      "2026-11-13-springfield-mike-wooten-01",
      "2026-11-13-springfield-mike-wooten-03",
      "2026-11-13-springfield-mike-wooten-06",
      "2026-11-13-springfield-mike-wooten-09",
      "2026-11-13-springfield-mike-wooten-11",
      "2026-11-13-springfield-mike-wooten-13",
      "2026-11-13-springfield-mike-wooten-15",
      "2026-11-13-springfield-mike-wooten-18",
      "2026-11-13-springfield-john-spichty-01",
      "2026-11-13-springfield-john-spichty-06",
      "2026-11-13-springfield-john-spichty-13",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(NOVEMBER_13_REPORTS, { day: fridayNovember13, shopId: "columbus" }), [
      "2026-11-13-columbus-derek-roby-02",
      "2026-11-13-columbus-stephen-hill-05",
    ]);
  });
});

describe("November 14 download", () => {
  it("keeps the Saturday November 14 Details List download, including the 24-hour placeholders", () => {
    const csv = readFileSync("data/fullbay-timesheets/timesheets-download-2026-11-14.csv", "utf8");
    assert.equal(csv, SATURDAY_NOVEMBER_14_DETAILS_CSV);
    const file = parseDetailsListCsv(csv, saturdayNovember14);
    assert.equal(file.date, saturdayNovember14);
    assert.equal(file.rows.length, 19);
    const byShop = new Map<string, number>();
    for (const record of file.rows) byShop.set(record.shop, (byShop.get(record.shop) ?? 0) + 1);
    assert.equal(byShop.get("The Service Company - Covington (C)"), 18);
    assert.equal(byShop.get("The Service Company - Dayton (D)"), 1);
    assert.equal(byShop.get("The Service Company - Greenville (G)"), undefined);
    assert.equal(byShop.get("The Service Company - Springfield (S)"), undefined);
    assert.equal(byShop.get("The Service Company - Columbus (CL)"), undefined);
    assert.equal(byShop.get("The Service Company-Mobile Units (M)"), undefined);
    const travis = file.rows.filter((record) => record.employee === "Travis Hess");
    assert.equal(travis.length, 1);
    assert.equal(travis[0]?.clock_in, "12:00:00AM 11/14/2026");
    assert.equal(travis[0]?.clock_out, "12:00:00AM 11/15/2026");
    assert.equal(travis[0]?.hours, 24);
    assert.equal(travis[0]?.clock_in_activity, "Inactive");
    assert.equal(travis[0]?.so_complaint, "");
    assert.ok(travis[0]?.shop.includes("Covington"));
    const jacob = file.rows.filter((record) => record.employee === "Jacob Griffith");
    assert.equal(jacob.length, 1);
    assert.equal(jacob[0]?.clock_in, "12:00:00AM 11/14/2026");
    assert.equal(jacob[0]?.clock_out, "12:00:00AM 11/15/2026");
    assert.equal(jacob[0]?.hours, 24);
    assert.equal(jacob[0]?.clock_in_activity, "Inactive");
    assert.equal(jacob[0]?.so_complaint, "");
    assert.ok(jacob[0]?.shop.includes("Dayton"));
    const overnight = file.rows.filter((record) => record.clock_out.includes("11/15/2026") || record.clock_in.includes("11/15/2026"));
    assert.deepEqual(
      overnight.map((record) => record.employee),
      ["Travis Hess", "Jacob Griffith"],
    );
    const absent = ["Thomas Flora", "James Benedict", "Isaac Stockslager", "Kevin Neal"];
    assert.equal(
      file.rows.some((record) => absent.includes(record.employee)),
      false,
    );
    assert.equal(file.rows.filter((record) => record.hours === 0).length, 0);
    const open = file.rows.filter((record) => record.open_punch);
    assert.equal(open.length, 0);
    assert.equal(
      file.rows.some((record) => record.clock_in_activity !== "Inactive" || (record.clock_in_comment ?? "").length > 0),
      false,
    );
    const prefixes = new Set(
      file.rows.flatMap((record) => {
        const match = /^\s*([A-Za-z]{1,3})-/.exec(record.so_complaint);
        return match ? [match[1]] : [];
      }),
    );
    assert.deepEqual([...prefixes].sort(), ["C"]);
  });

  it("adds Saturday November 14 without replacing the earlier loaded days", () => {
    assert.equal(SEED.filter((report) => report.day === "2026-10-02").length, OCTOBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === "2026-10-03").length, OCTOBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === monday).length, OCTOBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesday).length, OCTOBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesday).length, OCTOBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursday).length, OCTOBER_8_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober9).length, OCTOBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober10).length, OCTOBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober12).length, OCTOBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober13).length, OCTOBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober14).length, OCTOBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober15).length, OCTOBER_15_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober16).length, OCTOBER_16_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober17).length, OCTOBER_17_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober19).length, OCTOBER_19_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober20).length, OCTOBER_20_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober21).length, OCTOBER_21_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober22).length, OCTOBER_22_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober23).length, OCTOBER_23_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober24).length, OCTOBER_24_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober26).length, OCTOBER_26_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober27).length, OCTOBER_27_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober28).length, OCTOBER_28_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober29).length, OCTOBER_29_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober30).length, OCTOBER_30_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober31).length, OCTOBER_31_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember2).length, NOVEMBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember3).length, NOVEMBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember4).length, NOVEMBER_4_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember5).length, NOVEMBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember6).length, NOVEMBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayNovember7).length, NOVEMBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember9).length, NOVEMBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember10).length, NOVEMBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember11).length, NOVEMBER_11_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember12).length, NOVEMBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember13).length, NOVEMBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayNovember14).length, NOVEMBER_14_REPORTS.length);
    assert.equal(SEED.some((report) => report.day === "2026-10-11"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-18"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-25"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-01"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-08"), false);
  });

  it("builds Saturday November 14 for the shops with service-order time, without foremen, the placeholders, or zero-SO techs", () => {
    assert.deepEqual(
      NOVEMBER_14_REPORTS.map((report) => report.shopId),
      ["covington"],
    );
    assert.ok(NOVEMBER_14_REPORTS.every((report) => report.day === saturdayNovember14));
    assert.deepEqual(namesOn(NOVEMBER_14_REPORTS, "covington"), ["Joe Hueber", "Kody Peters", "Oliver Todd"]);
    assert.equal(namesOn(NOVEMBER_14_REPORTS, "dayton").length, 0);
    assert.equal(namesOn(NOVEMBER_14_REPORTS, "greenville").length, 0);
    assert.equal(namesOn(NOVEMBER_14_REPORTS, "springfield").length, 0);
    assert.equal(namesOn(NOVEMBER_14_REPORTS, "columbus").length, 0);
    assert.equal(namesOn(NOVEMBER_14_REPORTS, "mobile").length, 0);
    const techs = NOVEMBER_14_REPORTS.flatMap((report) => report.technicians);
    assert.equal(techs.length, 3);
    const dropped = ["Thomas Flora", "James Benedict", "Isaac Stockslager", "Kevin Neal", "Jimmy Shinkle", "Travis Hess", "Jacob Griffith"];
    assert.equal(
      techs.some((tech) => dropped.includes(tech.name)),
      false,
    );
    assert.deepEqual(
      techs.filter((tech) => tech.clockedHours >= 14).map((tech) => tech.id),
      [],
    );
    assert.equal(techs.every((tech) => tech.foreignCoveredHours == null), true);
    assert.deepEqual(
      Object.fromEntries(
        NOVEMBER_14_REPORTS.map((report) => [
          report.shopId,
          {
            techs: report.technicians.length,
            findings: report.findings.length,
            suggestions: requiredDecisionFindingIds(NOVEMBER_14_REPORTS, { day: report.day, shopId: report.shopId }).length,
          },
        ]),
      ),
      {
        covington: { techs: 3, findings: 16, suggestions: 2 },
      },
    );
    const kody = techs.find((tech) => tech.id === "kody-peters");
    assert.equal(kody?.shopId, "covington");
    assert.equal(kody?.clockedHours, 4.98);
    assert.equal(kody?.soHours, 4.92);
    const joe = techs.find((tech) => tech.id === "joe-hueber");
    assert.equal(joe?.shopId, "covington");
    assert.equal(joe?.clockedHours, 2.74);
    assert.equal(joe?.soHours, 2.74);
    const oliver = techs.find((tech) => tech.id === "oliver-todd");
    assert.equal(oliver?.shopId, "covington");
    assert.equal(oliver?.clockedHours, 3.61);
    assert.equal(oliver?.soHours, 3.5);
    assert.equal(
      techs.every((tech) => tech.clockedHours <= (kody?.clockedHours ?? 0)),
      true,
    );
    assert.equal(
      NOVEMBER_14_REPORTS.some((report) => report.findings.some((finding) => finding.minutes >= 24 * 60)),
      false,
    );
    assert.equal(
      NOVEMBER_14_REPORTS.flatMap((report) => report.findings).filter((finding) => finding.forgotClockOut).length,
      0,
    );
    assertReportShape(NOVEMBER_14_REPORTS);
  });

  it("suggests Kody Peters’s two-minute gap and Oliver Todd’s six-minute gap, and leaves Joe Hueber off the suggestion list", () => {
    assert.equal(
      NOVEMBER_14_REPORTS.some((report) => report.technicians.some((tech) => tech.id === "travis-hess" || tech.id === "jacob-griffith" || tech.id === "thomas-flora" || tech.id === "kevin-neal" || tech.id === "james-benedict" || tech.id === "isaac-stockslager" || tech.id === "jimmy-shinkle")),
      false,
    );
    assert.equal(
      NOVEMBER_14_REPORTS.some((report) => report.shopId === "dayton" || report.shopId === "greenville" || report.shopId === "springfield" || report.shopId === "columbus" || report.shopId === "mobile"),
      false,
    );
    const multiShop = NOVEMBER_14_REPORTS.flatMap((report) => report.technicians.map((tech) => tech.name));
    assert.equal(new Set(multiShop).size, multiShop.length);
    const covington = NOVEMBER_14_REPORTS.find((report) => report.shopId === "covington");
    const kodyGap = covington?.findings.find((finding) => finding.id === "2026-11-14-covington-kody-peters-05");
    assert.equal(kodyGap?.start, "10:32");
    assert.equal(kodyGap?.end, "10:34");
    assert.equal(kodyGap?.minutes, 2);
    assert.equal(kodyGap?.recommendation?.orderId, "C-91387");
    assert.equal(
      kodyGap?.recommendation?.summary,
      "Start C-91387 *11/9  If the truck sits  ... at 10:32 AM instead of 10:34 AM. The timesheet has no service order on this stretch.",
    );
    const oliverGap = covington?.findings.find((finding) => finding.id === "2026-11-14-covington-oliver-todd-04");
    assert.equal(oliverGap?.start, "08:05");
    assert.equal(oliverGap?.end, "08:11");
    assert.equal(oliverGap?.minutes, 6);
    assert.equal(oliverGap?.recommendation?.orderId, "C-91676");
    assert.equal(
      oliverGap?.recommendation?.summary,
      "Start C-91676 *11/14 B service Tractor  ... at 8:05 AM instead of 8:11 AM. The timesheet has no service order on this stretch.",
    );
    assert.equal(
      covington?.findings.some((finding) => finding.techId === "joe-hueber" && (finding.nonPro || finding.recommendation)),
      false,
    );
    assert.equal(NOVEMBER_14_REPORTS.some((report) => report.findings.some((finding) => finding.nonPro)), false);
    assert.deepEqual(requiredDecisionFindingIds(NOVEMBER_14_REPORTS, { day: saturdayNovember14, shopId: "covington" }), [
      "2026-11-14-covington-kody-peters-05",
      "2026-11-14-covington-oliver-todd-04",
    ]);
  });
});

describe("November 16 download", () => {
  it("keeps the Monday November 16 Details List download, including the 24-hour placeholders", () => {
    const csv = readFileSync("data/fullbay-timesheets/timesheets-download-2026-11-16.csv", "utf8");
    assert.equal(csv, MONDAY_NOVEMBER_16_DETAILS_CSV);
    const file = parseDetailsListCsv(csv, mondayNovember16);
    assert.equal(file.date, mondayNovember16);
    assert.equal(file.rows.length, 285);
    const byShop = new Map<string, number>();
    for (const record of file.rows) byShop.set(record.shop, (byShop.get(record.shop) ?? 0) + 1);
    assert.equal(byShop.get("The Service Company - Dayton (D)"), 82);
    assert.equal(byShop.get("The Service Company - Greenville (G)"), 62);
    assert.equal(byShop.get("The Service Company - Covington (C)"), 60);
    assert.equal(byShop.get("The Service Company - Columbus (CL)"), 51);
    assert.equal(byShop.get("The Service Company - Springfield (S)"), 29);
    assert.equal(byShop.get("The Service Company-Mobile Units (M)"), 1);
    const travis = file.rows.filter((record) => record.employee === "Travis Hess");
    assert.equal(travis.length, 1);
    assert.equal(travis[0]?.clock_in, "12:00:00AM 11/16/2026");
    assert.equal(travis[0]?.clock_out, "12:00:00AM 11/17/2026");
    assert.equal(travis[0]?.hours, 24);
    assert.equal(travis[0]?.clock_in_activity, "Inactive");
    assert.equal(travis[0]?.so_complaint, "");
    assert.ok(travis[0]?.shop.includes("Covington"));
    const jacob = file.rows.filter((record) => record.employee === "Jacob Griffith");
    assert.equal(jacob.length, 1);
    assert.equal(jacob[0]?.clock_in, "12:00:00AM 11/16/2026");
    assert.equal(jacob[0]?.clock_out, "12:00:00AM 11/17/2026");
    assert.equal(jacob[0]?.hours, 24);
    assert.equal(jacob[0]?.clock_in_activity, "Inactive");
    assert.equal(jacob[0]?.so_complaint, "");
    assert.ok(jacob[0]?.shop.includes("Dayton"));
    const overnight = file.rows.filter((record) => record.clock_out.includes("11/17/2026") || record.clock_in.includes("11/17/2026"));
    assert.deepEqual(
      overnight.map((record) => record.employee),
      ["Travis Hess", "Jacob Griffith", "Kevin Neal"],
    );
    const kevin = overnight.find((record) => record.employee === "Kevin Neal");
    assert.equal(kevin?.clock_in, "12:41:44PM 11/16/2026");
    assert.equal(kevin?.clock_out, "12:00:00AM 11/17/2026");
    assert.equal(kevin?.hours, 11.3);
    assert.equal(kevin?.clock_in_activity, "Inactive");
    assert.equal(kevin?.so_complaint, "");
    assert.ok(kevin?.shop.includes("Covington"));
    const flora = file.rows.filter((record) => record.employee === "Thomas Flora");
    assert.equal(flora.length, 10);
    assert.ok(flora.every((record) => record.shop.includes("Greenville")));
    assert.equal(
      Number(flora.filter((record) => !record.so_complaint.trim()).reduce((sum, record) => sum + record.hours, 0).toFixed(2)),
      8.86,
    );
    const floraOrders = flora.filter((record) => record.so_complaint.trim());
    assert.equal(
      Number(floraOrders.reduce((sum, record) => sum + record.hours, 0).toFixed(2)),
      3.41,
    );
    const benedict = file.rows.filter((record) => record.employee === "James Benedict");
    assert.equal(benedict.length, 32);
    assert.ok(benedict.every((record) => record.shop.includes("Columbus")));
    assert.equal(
      Number(benedict.filter((record) => !record.so_complaint.trim()).reduce((sum, record) => sum + record.hours, 0).toFixed(2)),
      7.04,
    );
    assert.equal(
      Number(benedict.filter((record) => record.so_complaint.trim()).reduce((sum, record) => sum + record.hours, 0).toFixed(2)),
      7.03,
    );
    const kevinRows = file.rows.filter((record) => record.employee === "Kevin Neal");
    assert.equal(kevinRows.length, 2);
    assert.ok(kevinRows.every((record) => record.shop.includes("Covington") && record.so_complaint === ""));
    assert.equal(
      Number(kevinRows.reduce((sum, record) => sum + record.hours, 0).toFixed(2)),
      16.38,
    );
    assert.equal(file.rows.filter((record) => record.employee === "Isaac Stockslager").length, 0);
    assert.equal(file.rows.filter((record) => record.employee === "Nate Graf").length, 0);
    assert.equal(file.rows.filter((record) => record.employee === "Nathaniel Graf").length, 4);
    const mobile = file.rows.filter((record) => record.shop.includes("Mobile"));
    assert.equal(mobile.length, 1);
    assert.ok(mobile.every((record) => record.employee === "Jeff Haney" && record.so_complaint === ""));
    const meeting = mobile.find((record) => record.clock_in_activity === "Shop Meeting");
    assert.equal(meeting?.clock_in, "7:07:13AM 11/16/2026");
    assert.equal(meeting?.clock_out, "7:49:29AM 11/16/2026");
    assert.equal(meeting?.hours, 0.7);
    const open = file.rows.filter((record) => record.open_punch);
    assert.equal(open.length, 0);
    assert.equal(file.rows.filter((record) => record.hours === 0).length, 13);
    const prefixes = new Set(
      file.rows.flatMap((record) => {
        const match = /^\s*([A-Za-z]{1,3})-/.exec(record.so_complaint);
        return match ? [match[1]] : [];
      }),
    );
    assert.deepEqual([...prefixes].sort(), ["C", "CL", "D", "G", "S"]);
    assert.equal(
      file.rows.some((record) => record.so_complaint.trim().length > 0 && !/^\s*[A-Za-z]{1,3}-/.test(record.so_complaint)),
      false,
    );
  });

  it("adds Monday November 16 without replacing the earlier loaded days", () => {
    assert.equal(SEED.filter((report) => report.day === "2026-10-02").length, OCTOBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === "2026-10-03").length, OCTOBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === monday).length, OCTOBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesday).length, OCTOBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesday).length, OCTOBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursday).length, OCTOBER_8_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober9).length, OCTOBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober10).length, OCTOBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober12).length, OCTOBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober13).length, OCTOBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober14).length, OCTOBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober15).length, OCTOBER_15_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober16).length, OCTOBER_16_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober17).length, OCTOBER_17_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober19).length, OCTOBER_19_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober20).length, OCTOBER_20_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober21).length, OCTOBER_21_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober22).length, OCTOBER_22_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober23).length, OCTOBER_23_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober24).length, OCTOBER_24_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober26).length, OCTOBER_26_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober27).length, OCTOBER_27_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober28).length, OCTOBER_28_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober29).length, OCTOBER_29_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober30).length, OCTOBER_30_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober31).length, OCTOBER_31_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember2).length, NOVEMBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember3).length, NOVEMBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember4).length, NOVEMBER_4_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember5).length, NOVEMBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember6).length, NOVEMBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayNovember7).length, NOVEMBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember9).length, NOVEMBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember10).length, NOVEMBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember11).length, NOVEMBER_11_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember12).length, NOVEMBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember13).length, NOVEMBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayNovember14).length, NOVEMBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember16).length, NOVEMBER_16_REPORTS.length);
    assert.equal(SEED.some((report) => report.day === "2026-10-11"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-18"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-25"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-01"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-08"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-15"), false);
  });

  it("builds Monday November 16 for the shops with service-order time, without foremen, the placeholders, or zero-SO techs", () => {
    assert.deepEqual(
      NOVEMBER_16_REPORTS.map((report) => report.shopId),
      ["dayton", "covington", "greenville", "springfield", "columbus"],
    );
    assert.ok(NOVEMBER_16_REPORTS.every((report) => report.day === mondayNovember16));
    assert.deepEqual(namesOn(NOVEMBER_16_REPORTS, "dayton"), [
      "Brayden Mapp",
      "Chris Clark",
      "Cole Lozan",
      "Jeff Haney",
      "Tanveer Dhaliwal",
      "Zach Spencer",
    ]);
    assert.deepEqual(namesOn(NOVEMBER_16_REPORTS, "covington"), [
      "Anthony Montgomery",
      "Cline Wirick",
      "Dane Shelton",
      "Joe Hueber",
      "Nathaniel Graf",
      "Oliver Todd",
    ]);
    assert.deepEqual(namesOn(NOVEMBER_16_REPORTS, "greenville"), ["Cody Kester", "Gage Wills", "Jack Eversole", "Kyle Hickman", "Paul Henry"]);
    assert.deepEqual(namesOn(NOVEMBER_16_REPORTS, "springfield"), ["Chris Queary", "John Spichty", "Mike Wooten"]);
    assert.deepEqual(namesOn(NOVEMBER_16_REPORTS, "columbus"), ["Derek Roby", "Griffin Davis", "Stephen Hill"]);
    assert.equal(namesOn(NOVEMBER_16_REPORTS, "mobile").length, 0);
    const techs = NOVEMBER_16_REPORTS.flatMap((report) => report.technicians);
    assert.equal(techs.length, 23);
    const dropped = ["Thomas Flora", "James Benedict", "Isaac Stockslager", "Kevin Neal", "Jimmy Shinkle", "Travis Hess", "Jacob Griffith"];
    assert.equal(
      techs.some((tech) => dropped.includes(tech.name)),
      false,
    );
    assert.deepEqual(
      techs.filter((tech) => tech.clockedHours >= 14).map((tech) => tech.id),
      [],
    );
    assert.equal(techs.every((tech) => tech.foreignCoveredHours == null), true);
    assert.deepEqual(
      Object.fromEntries(
        NOVEMBER_16_REPORTS.map((report) => [
          report.shopId,
          {
            techs: report.technicians.length,
            findings: report.findings.length,
            suggestions: requiredDecisionFindingIds(NOVEMBER_16_REPORTS, { day: report.day, shopId: report.shopId }).length,
          },
        ]),
      ),
      {
        dayton: { techs: 6, findings: 76, suggestions: 11 },
        covington: { techs: 6, findings: 56, suggestions: 5 },
        greenville: { techs: 5, findings: 48, suggestions: 4 },
        springfield: { techs: 3, findings: 35, suggestions: 12 },
        columbus: { techs: 3, findings: 17, suggestions: 1 },
      },
    );
    const mike = techs.find((tech) => tech.id === "mike-wooten");
    assert.equal(mike?.shopId, "springfield");
    assert.equal(mike?.clockedHours, 8.13);
    assert.equal(mike?.soHours, 1.55);
    const nate = techs.find((tech) => tech.id === "nathaniel-graf");
    assert.equal(nate?.name, "Nathaniel Graf");
    assert.equal(nate?.shopId, "covington");
    assert.equal(nate?.clockedHours, 9.04);
    assert.equal(nate?.soHours, 9.04);
    assert.equal(techs.some((tech) => tech.id === "nate-graf"), false);
    const queary = techs.find((tech) => tech.id === "chris-queary");
    assert.equal(queary?.clockedHours, 9.92);
    assert.equal(queary?.soHours, 9.88);
    const tanveer = techs.find((tech) => tech.id === "tanveer-dhaliwal");
    assert.equal(tanveer?.clockedHours, 4.94);
    assert.equal(tanveer?.soHours, 4.48);
    assert.equal(
      techs.every((tech) => tech.clockedHours <= (queary?.clockedHours ?? 0)),
      true,
    );
    assert.equal(
      NOVEMBER_16_REPORTS.some((report) => report.findings.some((finding) => finding.minutes >= 24 * 60)),
      false,
    );
    assert.equal(
      NOVEMBER_16_REPORTS.flatMap((report) => report.findings).filter((finding) => finding.forgotClockOut).length,
      0,
    );
    assertReportShape(NOVEMBER_16_REPORTS);
  });

  it("reviews the Non-Pro punches that are not already covered and leaves the placeholders, foremen, and Mobile meeting off the board", () => {
    assert.equal(
      NOVEMBER_16_REPORTS.some((report) => report.technicians.some((tech) => tech.id === "travis-hess" || tech.id === "jacob-griffith" || tech.id === "thomas-flora" || tech.id === "kevin-neal" || tech.id === "james-benedict" || tech.id === "isaac-stockslager" || tech.id === "jimmy-shinkle")),
      false,
    );
    assert.equal(
      NOVEMBER_16_REPORTS.some((report) => report.shopId === "mobile"),
      false,
    );
    const multiShop = NOVEMBER_16_REPORTS.flatMap((report) => report.technicians.map((tech) => tech.name));
    assert.equal(new Set(multiShop).size, multiShop.length);
    const dayton = NOVEMBER_16_REPORTS.find((report) => report.shopId === "dayton");
    assert.equal(
      dayton?.findings.some((finding) => finding.techId === "jeff-haney" && finding.start === "07:07"),
      false,
    );
    const clarkMeeting = dayton?.findings.find((finding) => finding.id === "2026-11-16-dayton-chris-clark-01");
    assert.equal(clarkMeeting?.start, "07:14");
    assert.equal(clarkMeeting?.end, "07:39");
    assert.equal(clarkMeeting?.minutes, 25);
    assert.ok(clarkMeeting?.nonPro);
    assert.match(clarkMeeting?.detail ?? "", /Shop Meeting/);
    const shopClean = dayton?.findings.find((finding) => finding.id === "2026-11-16-dayton-tanveer-dhaliwal-05");
    assert.equal(shopClean?.start, "11:32");
    assert.equal(shopClean?.end, "11:59");
    assert.equal(shopClean?.minutes, 27);
    assert.ok(shopClean?.nonPro);
    assert.match(shopClean?.detail ?? "", /shop clean/);
    const haneyMeeting = dayton?.findings.find((finding) => finding.id === "2026-11-16-dayton-jeff-haney-10");
    assert.equal(haneyMeeting?.start, "13:22");
    assert.equal(haneyMeeting?.end, "13:39");
    assert.equal(haneyMeeting?.minutes, 17);
    assert.ok(haneyMeeting?.nonPro);
    assert.match(haneyMeeting?.detail ?? "", /Shop Meeting/);
    const coveredMeeting = dayton?.findings.find((finding) => finding.id === "2026-11-16-dayton-jeff-haney-15");
    assert.equal(coveredMeeting?.notAGap, true);
    assert.equal(coveredMeeting?.start, "15:16");
    assert.equal(coveredMeeting?.end, "15:41");
    assert.equal(coveredMeeting?.minutes, 25);
    assert.equal(coveredMeeting?.recommendation, null);
    assert.equal(coveredMeeting?.suggested, "Covered by Non-Pro. No edit.");
    assert.match(coveredMeeting?.detail ?? "", /Shop Meeting/);
    const greenville = NOVEMBER_16_REPORTS.find((report) => report.shopId === "greenville");
    const newJob = greenville?.findings.find((finding) => finding.id === "2026-11-16-greenville-kyle-hickman-01");
    assert.equal(newJob?.start, "06:59");
    assert.equal(newJob?.end, "07:12");
    assert.equal(newJob?.minutes, 13);
    assert.ok(newJob?.nonPro);
    assert.match(newJob?.detail ?? "", /new job/);
    const waiting = greenville?.findings.find((finding) => finding.id === "2026-11-16-greenville-paul-henry-07");
    assert.equal(waiting?.start, "15:23");
    assert.equal(waiting?.end, "15:56");
    assert.equal(waiting?.minutes, 33);
    assert.equal(waiting?.recommendation, null);
    assert.match(waiting?.suggested ?? "", /off billable/);
    assert.match(waiting?.detail ?? "", /Waiting on job/);
    const springfield = NOVEMBER_16_REPORTS.find((report) => report.shopId === "springfield");
    const trash = springfield?.findings.find((finding) => finding.id === "2026-11-16-springfield-john-spichty-13");
    assert.equal(trash?.start, "14:01");
    assert.equal(trash?.end, "14:39");
    assert.equal(trash?.minutes, 38);
    assert.ok(trash?.nonPro);
    assert.match(trash?.detail ?? "", /Taking out the trash and cleaning up/);
    const cleaning = springfield?.findings.find((finding) => finding.id === "2026-11-16-springfield-john-spichty-16");
    assert.equal(cleaning?.start, "14:59");
    assert.equal(cleaning?.end, "16:09");
    assert.equal(cleaning?.minutes, 70);
    assert.ok(cleaning?.nonPro);
    assert.match(cleaning?.detail ?? "", /cleaning up/);
    const daytonSuggestions = requiredDecisionFindingIds(NOVEMBER_16_REPORTS, { day: mondayNovember16, shopId: "dayton" });
    assert.equal(daytonSuggestions.includes(clarkMeeting?.id ?? ""), true);
    assert.equal(daytonSuggestions.includes(shopClean?.id ?? ""), true);
    assert.equal(daytonSuggestions.includes(haneyMeeting?.id ?? ""), true);
    assert.equal(daytonSuggestions.includes(coveredMeeting?.id ?? ""), false);
    const greenvilleSuggestions = requiredDecisionFindingIds(NOVEMBER_16_REPORTS, { day: mondayNovember16, shopId: "greenville" });
    assert.equal(greenvilleSuggestions.includes(newJob?.id ?? ""), true);
    assert.equal(greenvilleSuggestions.includes(waiting?.id ?? ""), false);
    const springfieldSuggestions = requiredDecisionFindingIds(NOVEMBER_16_REPORTS, { day: mondayNovember16, shopId: "springfield" });
    assert.equal(springfieldSuggestions.includes(trash?.id ?? ""), true);
    assert.equal(springfieldSuggestions.includes(cleaning?.id ?? ""), true);
    assert.deepEqual(daytonSuggestions, [
      "2026-11-16-dayton-brayden-mapp-09",
      "2026-11-16-dayton-tanveer-dhaliwal-05",
      "2026-11-16-dayton-zach-spencer-01",
      "2026-11-16-dayton-cole-lozan-03",
      "2026-11-16-dayton-cole-lozan-22",
      "2026-11-16-dayton-chris-clark-01",
      "2026-11-16-dayton-chris-clark-03",
      "2026-11-16-dayton-chris-clark-05",
      "2026-11-16-dayton-jeff-haney-03",
      "2026-11-16-dayton-jeff-haney-09",
      "2026-11-16-dayton-jeff-haney-10",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(NOVEMBER_16_REPORTS, { day: mondayNovember16, shopId: "covington" }), [
      "2026-11-16-covington-dane-shelton-01",
      "2026-11-16-covington-dane-shelton-04",
      "2026-11-16-covington-anthony-montgomery-02",
      "2026-11-16-covington-anthony-montgomery-08",
      "2026-11-16-covington-oliver-todd-01",
    ]);
    assert.deepEqual(greenvilleSuggestions, [
      "2026-11-16-greenville-kyle-hickman-01",
      "2026-11-16-greenville-jack-eversole-03",
      "2026-11-16-greenville-cody-kester-16",
      "2026-11-16-greenville-paul-henry-06",
    ]);
    assert.deepEqual(springfieldSuggestions, [
      "2026-11-16-springfield-mike-wooten-01",
      "2026-11-16-springfield-mike-wooten-03",
      "2026-11-16-springfield-mike-wooten-05",
      "2026-11-16-springfield-mike-wooten-08",
      "2026-11-16-springfield-mike-wooten-10",
      "2026-11-16-springfield-john-spichty-04",
      "2026-11-16-springfield-john-spichty-06",
      "2026-11-16-springfield-john-spichty-08",
      "2026-11-16-springfield-john-spichty-12",
      "2026-11-16-springfield-john-spichty-13",
      "2026-11-16-springfield-john-spichty-15",
      "2026-11-16-springfield-john-spichty-16",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(NOVEMBER_16_REPORTS, { day: mondayNovember16, shopId: "columbus" }), [
      "2026-11-16-columbus-griffin-davis-02",
    ]);
  });
});

describe("November 17 download", () => {
  it("keeps the Tuesday November 17 Details List download, including the 24-hour placeholders", () => {
    const csv = readFileSync("data/fullbay-timesheets/timesheets-download-2026-11-17.csv", "utf8");
    assert.equal(csv, TUESDAY_NOVEMBER_17_DETAILS_CSV);
    const file = parseDetailsListCsv(csv, tuesdayNovember17);
    assert.equal(file.date, tuesdayNovember17);
    assert.equal(file.rows.length, 350);
    const byShop = new Map<string, number>();
    for (const record of file.rows) byShop.set(record.shop, (byShop.get(record.shop) ?? 0) + 1);
    assert.equal(byShop.get("The Service Company - Covington (C)"), 101);
    assert.equal(byShop.get("The Service Company - Dayton (D)"), 94);
    assert.equal(byShop.get("The Service Company - Greenville (G)"), 85);
    assert.equal(byShop.get("The Service Company - Columbus (CL)"), 44);
    assert.equal(byShop.get("The Service Company - Springfield (S)"), 25);
    assert.equal(byShop.get("The Service Company-Mobile Units (M)"), 1);
    const travis = file.rows.filter((record) => record.employee === "Travis Hess");
    assert.equal(travis.length, 1);
    assert.equal(travis[0]?.clock_in, "12:00:00AM 11/17/2026");
    assert.equal(travis[0]?.clock_out, "12:00:00AM 11/18/2026");
    assert.equal(travis[0]?.hours, 24);
    assert.equal(travis[0]?.clock_in_activity, "Inactive");
    assert.equal(travis[0]?.so_complaint, "");
    assert.ok(travis[0]?.shop.includes("Covington"));
    const jacob = file.rows.filter((record) => record.employee === "Jacob Griffith");
    assert.equal(jacob.length, 1);
    assert.equal(jacob[0]?.clock_in, "12:00:00AM 11/17/2026");
    assert.equal(jacob[0]?.clock_out, "12:00:00AM 11/18/2026");
    assert.equal(jacob[0]?.hours, 24);
    assert.equal(jacob[0]?.clock_in_activity, "Inactive");
    assert.equal(jacob[0]?.so_complaint, "");
    assert.ok(jacob[0]?.shop.includes("Dayton"));
    const overnight = file.rows.filter((record) => record.clock_out.includes("11/18/2026") || record.clock_in.includes("11/18/2026"));
    assert.deepEqual(
      overnight.map((record) => record.employee),
      ["Travis Hess", "Jacob Griffith"],
    );
    const flora = file.rows.filter((record) => record.employee === "Thomas Flora");
    assert.equal(flora.length, 7);
    assert.ok(flora.every((record) => record.shop.includes("Greenville")));
    assert.equal(
      Number(flora.filter((record) => !record.so_complaint.trim()).reduce((sum, record) => sum + record.hours, 0).toFixed(2)),
      9.14,
    );
    assert.equal(
      Number(flora.filter((record) => record.so_complaint.trim()).reduce((sum, record) => sum + record.hours, 0).toFixed(2)),
      0.98,
    );
    const benedict = file.rows.filter((record) => record.employee === "James Benedict");
    assert.equal(benedict.length, 27);
    assert.ok(benedict.every((record) => record.shop.includes("Columbus")));
    assert.equal(
      Number(benedict.filter((record) => !record.so_complaint.trim()).reduce((sum, record) => sum + record.hours, 0).toFixed(2)),
      4.88,
    );
    assert.equal(
      Number(benedict.filter((record) => record.so_complaint.trim()).reduce((sum, record) => sum + record.hours, 0).toFixed(2)),
      4.82,
    );
    const kevinRows = file.rows.filter((record) => record.employee === "Kevin Neal");
    assert.equal(kevinRows.length, 3);
    assert.ok(kevinRows.every((record) => record.shop.includes("Covington") && record.so_complaint === ""));
    assert.equal(
      Number(kevinRows.reduce((sum, record) => sum + record.hours, 0).toFixed(2)),
      8.41,
    );
    assert.equal(file.rows.filter((record) => record.employee === "Isaac Stockslager").length, 0);
    assert.equal(file.rows.filter((record) => record.employee === "Nate Graf").length, 0);
    assert.equal(file.rows.filter((record) => record.employee === "Nathaniel Graf").length, 4);
    const mobile = file.rows.filter((record) => record.shop.includes("Mobile"));
    assert.equal(mobile.length, 1);
    assert.ok(mobile.every((record) => record.employee === "Jeff Haney" && record.so_complaint === ""));
    const meeting = mobile.find((record) => record.clock_in_activity === "Shop Meeting");
    assert.equal(meeting?.clock_in, "7:07:59AM 11/17/2026");
    assert.equal(meeting?.clock_out, "7:19:39AM 11/17/2026");
    assert.equal(meeting?.hours, 0.19);
    const open = file.rows.filter((record) => record.open_punch);
    assert.equal(open.length, 0);
    assert.equal(file.rows.filter((record) => record.hours === 0).length, 15);
    const prefixes = new Set(
      file.rows.flatMap((record) => {
        const match = /^\s*([A-Za-z]{1,3})-/.exec(record.so_complaint);
        return match ? [match[1]] : [];
      }),
    );
    assert.deepEqual([...prefixes].sort(), ["C", "CL", "D", "G", "S"]);
    assert.equal(
      file.rows.some((record) => record.so_complaint.trim().length > 0 && !/^\s*[A-Za-z]{1,3}-/.test(record.so_complaint)),
      false,
    );
  });

  it("adds Tuesday November 17 without replacing the earlier loaded days", () => {
    assert.equal(SEED.filter((report) => report.day === "2026-10-02").length, OCTOBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === "2026-10-03").length, OCTOBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === monday).length, OCTOBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesday).length, OCTOBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesday).length, OCTOBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursday).length, OCTOBER_8_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober9).length, OCTOBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober10).length, OCTOBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober12).length, OCTOBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober13).length, OCTOBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober14).length, OCTOBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober15).length, OCTOBER_15_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober16).length, OCTOBER_16_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober17).length, OCTOBER_17_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober19).length, OCTOBER_19_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober20).length, OCTOBER_20_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober21).length, OCTOBER_21_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober22).length, OCTOBER_22_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober23).length, OCTOBER_23_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober24).length, OCTOBER_24_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober26).length, OCTOBER_26_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober27).length, OCTOBER_27_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober28).length, OCTOBER_28_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober29).length, OCTOBER_29_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober30).length, OCTOBER_30_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober31).length, OCTOBER_31_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember2).length, NOVEMBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember3).length, NOVEMBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember4).length, NOVEMBER_4_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember5).length, NOVEMBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember6).length, NOVEMBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayNovember7).length, NOVEMBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember9).length, NOVEMBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember10).length, NOVEMBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember11).length, NOVEMBER_11_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember12).length, NOVEMBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember13).length, NOVEMBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayNovember14).length, NOVEMBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember16).length, NOVEMBER_16_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember17).length, NOVEMBER_17_REPORTS.length);
    assert.equal(SEED.some((report) => report.day === "2026-10-11"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-18"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-25"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-01"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-08"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-15"), false);
  });

  it("builds Tuesday November 17 for the shops with service-order time, without foremen, the placeholders, or zero-SO techs", () => {
    assert.deepEqual(
      NOVEMBER_17_REPORTS.map((report) => report.shopId),
      ["dayton", "covington", "greenville", "springfield", "columbus"],
    );
    assert.ok(NOVEMBER_17_REPORTS.every((report) => report.day === tuesdayNovember17));
    assert.deepEqual(namesOn(NOVEMBER_17_REPORTS, "dayton"), [
      "Brayden Mapp",
      "Chris Clark",
      "Cole Lozan",
      "Jeff Haney",
      "Tanveer Dhaliwal",
      "Zach Spencer",
    ]);
    assert.deepEqual(namesOn(NOVEMBER_17_REPORTS, "covington"), [
      "Anthony Montgomery",
      "Cline Wirick",
      "Dane Shelton",
      "Joe Hueber",
      "Kody Peters",
      "Nathaniel Graf",
      "Oliver Todd",
    ]);
    assert.deepEqual(namesOn(NOVEMBER_17_REPORTS, "greenville"), [
      "Cody Kester",
      "David Johnson",
      "Gage Wills",
      "Jack Eversole",
      "Kyle Hickman",
      "Paul Henry",
      "Seth Wogoman",
    ]);
    assert.deepEqual(namesOn(NOVEMBER_17_REPORTS, "springfield"), ["Chris Queary", "John Spichty", "Mike Wooten"]);
    assert.deepEqual(namesOn(NOVEMBER_17_REPORTS, "columbus"), ["Derek Roby", "Griffin Davis", "Stephen Hill"]);
    assert.equal(namesOn(NOVEMBER_17_REPORTS, "mobile").length, 0);
    const techs = NOVEMBER_17_REPORTS.flatMap((report) => report.technicians);
    assert.equal(techs.length, 26);
    const dropped = ["Thomas Flora", "James Benedict", "Isaac Stockslager", "Kevin Neal", "Jimmy Shinkle", "Travis Hess", "Jacob Griffith"];
    assert.equal(
      techs.some((tech) => dropped.includes(tech.name)),
      false,
    );
    assert.deepEqual(
      techs.filter((tech) => tech.clockedHours >= 14).map((tech) => tech.id),
      [],
    );
    assert.equal(techs.every((tech) => tech.foreignCoveredHours == null), true);
    assert.deepEqual(
      Object.fromEntries(
        NOVEMBER_17_REPORTS.map((report) => [
          report.shopId,
          {
            techs: report.technicians.length,
            findings: report.findings.length,
            suggestions: requiredDecisionFindingIds(NOVEMBER_17_REPORTS, { day: report.day, shopId: report.shopId }).length,
          },
        ]),
      ),
      {
        dayton: { techs: 6, findings: 92, suggestions: 14 },
        covington: { techs: 7, findings: 100, suggestions: 11 },
        greenville: { techs: 7, findings: 78, suggestions: 8 },
        springfield: { techs: 3, findings: 30, suggestions: 8 },
        columbus: { techs: 3, findings: 16, suggestions: 2 },
      },
    );
    const mike = techs.find((tech) => tech.id === "mike-wooten");
    assert.equal(mike?.shopId, "springfield");
    assert.equal(mike?.clockedHours, 9.38);
    assert.equal(mike?.soHours, 7.62);
    const nate = techs.find((tech) => tech.id === "nathaniel-graf");
    assert.equal(nate?.name, "Nathaniel Graf");
    assert.equal(nate?.shopId, "covington");
    assert.equal(nate?.clockedHours, 8.95);
    assert.equal(nate?.soHours, 8.94);
    assert.equal(techs.some((tech) => tech.id === "nate-graf"), false);
    const dane = techs.find((tech) => tech.id === "dane-shelton");
    assert.equal(dane?.clockedHours, 10.18);
    assert.equal(dane?.soHours, 10.16);
    const seth = techs.find((tech) => tech.id === "seth-wogoman");
    assert.equal(seth?.name, "Seth Wogoman");
    assert.equal(seth?.shopId, "greenville");
    assert.equal(seth?.clockedHours, 8.89);
    assert.equal(seth?.soHours, 8.42);
    assert.equal(
      techs.every((tech) => tech.clockedHours <= (dane?.clockedHours ?? 0)),
      true,
    );
    assert.equal(
      NOVEMBER_17_REPORTS.some((report) => report.findings.some((finding) => finding.minutes >= 24 * 60)),
      false,
    );
    assert.equal(
      NOVEMBER_17_REPORTS.flatMap((report) => report.findings).filter((finding) => finding.forgotClockOut).length,
      0,
    );
    assertReportShape(NOVEMBER_17_REPORTS);
  });

  it("reviews the uncovered Non-Pro punch and leaves the placeholders, foremen, covered attendance, and Mobile meeting off the suggestion list", () => {
    assert.equal(
      NOVEMBER_17_REPORTS.some((report) => report.technicians.some((tech) => tech.id === "travis-hess" || tech.id === "jacob-griffith" || tech.id === "thomas-flora" || tech.id === "kevin-neal" || tech.id === "james-benedict" || tech.id === "isaac-stockslager" || tech.id === "jimmy-shinkle")),
      false,
    );
    assert.equal(
      NOVEMBER_17_REPORTS.some((report) => report.shopId === "mobile"),
      false,
    );
    const multiShop = NOVEMBER_17_REPORTS.flatMap((report) => report.technicians.map((tech) => tech.name));
    assert.equal(new Set(multiShop).size, multiShop.length);
    const dayton = NOVEMBER_17_REPORTS.find((report) => report.shopId === "dayton");
    assert.equal(
      dayton?.findings.some((finding) => finding.techId === "jeff-haney" && finding.start === "07:07"),
      false,
    );
    const coveredMeeting = dayton?.findings.find((finding) => finding.id === "2026-11-17-dayton-jeff-haney-02");
    assert.equal(coveredMeeting?.notAGap, true);
    assert.equal(coveredMeeting?.start, "07:20");
    assert.equal(coveredMeeting?.end, "07:36");
    assert.equal(coveredMeeting?.minutes, 16);
    assert.equal(coveredMeeting?.recommendation, null);
    assert.equal(coveredMeeting?.suggested, "Covered by Non-Pro. No edit.");
    assert.match(coveredMeeting?.detail ?? "", /Shop Meeting/);
    const haneyMeeting = dayton?.findings.find((finding) => finding.id === "2026-11-17-dayton-jeff-haney-33");
    assert.equal(haneyMeeting?.start, "13:36");
    assert.equal(haneyMeeting?.end, "13:54");
    assert.equal(haneyMeeting?.minutes, 18);
    assert.ok(haneyMeeting?.nonPro);
    assert.match(haneyMeeting?.detail ?? "", /Shop Meeting/);
    const shopClean = dayton?.findings.find((finding) => finding.id === "2026-11-17-dayton-tanveer-dhaliwal-17");
    assert.equal(shopClean?.notAGap, true);
    assert.equal(shopClean?.start, "15:48");
    assert.equal(shopClean?.end, "16:27");
    assert.equal(shopClean?.minutes, 39);
    assert.equal(shopClean?.recommendation, null);
    assert.equal(shopClean?.suggested, "Covered by Non-Pro. No edit.");
    assert.match(shopClean?.detail ?? "", /shop clean/);
    const covington = NOVEMBER_17_REPORTS.find((report) => report.shopId === "covington");
    const cleanedBay = covington?.findings.find((finding) => finding.id === "2026-11-17-covington-kody-peters-03");
    assert.equal(cleanedBay?.notAGap, true);
    assert.equal(cleanedBay?.start, "07:15");
    assert.equal(cleanedBay?.end, "07:24");
    assert.equal(cleanedBay?.minutes, 9);
    assert.equal(cleanedBay?.recommendation, null);
    assert.equal(cleanedBay?.suggested, "Covered by Non-Pro. No edit.");
    assert.match(cleanedBay?.detail ?? "", /cleaned bay/);
    const springfield = NOVEMBER_17_REPORTS.find((report) => report.shopId === "springfield");
    const mikeMorning = springfield?.findings.find((finding) => finding.id === "2026-11-17-springfield-mike-wooten-01");
    assert.equal(mikeMorning?.start, "06:59");
    assert.equal(mikeMorning?.end, "08:09");
    assert.equal(mikeMorning?.minutes, 70);
    assert.equal(mikeMorning?.recommendation?.orderId, "S-91786");
    const greenville = NOVEMBER_17_REPORTS.find((report) => report.shopId === "greenville");
    const clutch = greenville?.findings.find((finding) => finding.id === "2026-11-17-greenville-seth-wogoman-01");
    assert.equal(clutch?.start, "07:03");
    assert.equal(clutch?.end, "07:21");
    assert.equal(clutch?.minutes, 18);
    assert.equal(clutch?.recommendation?.orderId, "G-91273");
    const daytonSuggestions = requiredDecisionFindingIds(NOVEMBER_17_REPORTS, { day: tuesdayNovember17, shopId: "dayton" });
    assert.equal(daytonSuggestions.includes(coveredMeeting?.id ?? ""), false);
    assert.equal(daytonSuggestions.includes(shopClean?.id ?? ""), false);
    assert.equal(daytonSuggestions.includes(haneyMeeting?.id ?? ""), true);
    const covingtonSuggestions = requiredDecisionFindingIds(NOVEMBER_17_REPORTS, { day: tuesdayNovember17, shopId: "covington" });
    assert.equal(covingtonSuggestions.includes(cleanedBay?.id ?? ""), false);
    assert.deepEqual(daytonSuggestions, [
      "2026-11-17-dayton-brayden-mapp-10",
      "2026-11-17-dayton-brayden-mapp-13",
      "2026-11-17-dayton-cole-lozan-17",
      "2026-11-17-dayton-jeff-haney-05",
      "2026-11-17-dayton-jeff-haney-09",
      "2026-11-17-dayton-jeff-haney-13",
      "2026-11-17-dayton-jeff-haney-16",
      "2026-11-17-dayton-jeff-haney-20",
      "2026-11-17-dayton-jeff-haney-23",
      "2026-11-17-dayton-jeff-haney-25",
      "2026-11-17-dayton-jeff-haney-27",
      "2026-11-17-dayton-jeff-haney-29",
      "2026-11-17-dayton-jeff-haney-32",
      "2026-11-17-dayton-jeff-haney-33",
    ]);
    assert.deepEqual(covingtonSuggestions, [
      "2026-11-17-covington-kody-peters-01",
      "2026-11-17-covington-kody-peters-20",
      "2026-11-17-covington-joe-hueber-15",
      "2026-11-17-covington-cline-wirick-04",
      "2026-11-17-covington-cline-wirick-06",
      "2026-11-17-covington-cline-wirick-08",
      "2026-11-17-covington-cline-wirick-21",
      "2026-11-17-covington-cline-wirick-23",
      "2026-11-17-covington-oliver-todd-06",
      "2026-11-17-covington-anthony-montgomery-05",
      "2026-11-17-covington-anthony-montgomery-07",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(NOVEMBER_17_REPORTS, { day: tuesdayNovember17, shopId: "greenville" }), [
      "2026-11-17-greenville-david-johnson-07",
      "2026-11-17-greenville-jack-eversole-01",
      "2026-11-17-greenville-jack-eversole-10",
      "2026-11-17-greenville-jack-eversole-15",
      "2026-11-17-greenville-seth-wogoman-01",
      "2026-11-17-greenville-seth-wogoman-05",
      "2026-11-17-greenville-seth-wogoman-12",
      "2026-11-17-greenville-paul-henry-06",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(NOVEMBER_17_REPORTS, { day: tuesdayNovember17, shopId: "springfield" }), [
      "2026-11-17-springfield-mike-wooten-01",
      "2026-11-17-springfield-mike-wooten-07",
      "2026-11-17-springfield-mike-wooten-09",
      "2026-11-17-springfield-mike-wooten-11",
      "2026-11-17-springfield-john-spichty-03",
      "2026-11-17-springfield-john-spichty-05",
      "2026-11-17-springfield-john-spichty-09",
      "2026-11-17-springfield-chris-queary-01",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(NOVEMBER_17_REPORTS, { day: tuesdayNovember17, shopId: "columbus" }), [
      "2026-11-17-columbus-derek-roby-06",
      "2026-11-17-columbus-stephen-hill-03",
    ]);
  });
});

describe("November 18 download", () => {
  it("keeps the Wednesday November 18 Details List download, including the 24-hour placeholders", () => {
    const csv = readFileSync("data/fullbay-timesheets/timesheets-download-2026-11-18.csv", "utf8");
    assert.equal(csv, WEDNESDAY_NOVEMBER_18_DETAILS_CSV);
    const file = parseDetailsListCsv(csv, wednesdayNovember18);
    assert.equal(file.date, wednesdayNovember18);
    assert.equal(file.rows.length, 371);
    const byShop = new Map<string, number>();
    for (const record of file.rows) byShop.set(record.shop, (byShop.get(record.shop) ?? 0) + 1);
    assert.equal(byShop.get("The Service Company - Covington (C)"), 96);
    assert.equal(byShop.get("The Service Company - Dayton (D)"), 91);
    assert.equal(byShop.get("The Service Company - Greenville (G)"), 90);
    assert.equal(byShop.get("The Service Company - Columbus (CL)"), 54);
    assert.equal(byShop.get("The Service Company - Springfield (S)"), 39);
    assert.equal(byShop.get("The Service Company-Mobile Units (M)"), 1);
    const travis = file.rows.filter((record) => record.employee === "Travis Hess");
    assert.equal(travis.length, 1);
    assert.equal(travis[0]?.clock_in, "12:00:00AM 11/18/2026");
    assert.equal(travis[0]?.clock_out, "12:00:00AM 11/19/2026");
    assert.equal(travis[0]?.hours, 24);
    assert.equal(travis[0]?.clock_in_activity, "Inactive");
    assert.equal(travis[0]?.so_complaint, "");
    assert.ok(travis[0]?.shop.includes("Covington"));
    const jacob = file.rows.filter((record) => record.employee === "Jacob Griffith");
    assert.equal(jacob.length, 1);
    assert.equal(jacob[0]?.clock_in, "12:00:00AM 11/18/2026");
    assert.equal(jacob[0]?.clock_out, "12:00:00AM 11/19/2026");
    assert.equal(jacob[0]?.hours, 24);
    assert.equal(jacob[0]?.clock_in_activity, "Inactive");
    assert.equal(jacob[0]?.so_complaint, "");
    assert.ok(jacob[0]?.shop.includes("Dayton"));
    const overnight = file.rows.filter((record) => record.clock_out.includes("11/19/2026") || record.clock_in.includes("11/19/2026"));
    assert.deepEqual(
      overnight.map((record) => record.employee),
      ["Travis Hess", "Jacob Griffith"],
    );
    const flora = file.rows.filter((record) => record.employee === "Thomas Flora");
    assert.equal(flora.length, 3);
    assert.ok(flora.every((record) => record.shop.includes("Greenville")));
    assert.equal(
      Number(flora.filter((record) => !record.so_complaint.trim()).reduce((sum, record) => sum + record.hours, 0).toFixed(2)),
      8.91,
    );
    assert.equal(
      Number(flora.filter((record) => record.so_complaint.trim()).reduce((sum, record) => sum + record.hours, 0).toFixed(2)),
      0,
    );
    const benedict = file.rows.filter((record) => record.employee === "James Benedict");
    assert.equal(benedict.length, 14);
    assert.ok(benedict.every((record) => record.shop.includes("Columbus")));
    assert.equal(
      Number(benedict.filter((record) => !record.so_complaint.trim()).reduce((sum, record) => sum + record.hours, 0).toFixed(2)),
      3.68,
    );
    assert.equal(
      Number(benedict.filter((record) => record.so_complaint.trim()).reduce((sum, record) => sum + record.hours, 0).toFixed(2)),
      3.68,
    );
    const kevinRows = file.rows.filter((record) => record.employee === "Kevin Neal");
    assert.equal(kevinRows.length, 2);
    assert.ok(kevinRows.every((record) => record.shop.includes("Covington") && record.so_complaint === ""));
    assert.equal(
      Number(kevinRows.reduce((sum, record) => sum + record.hours, 0).toFixed(2)),
      9.85,
    );
    assert.equal(file.rows.filter((record) => record.employee === "Isaac Stockslager").length, 0);
    assert.equal(file.rows.filter((record) => record.employee === "Nate Graf").length, 0);
    assert.equal(file.rows.filter((record) => record.employee === "Nathaniel Graf").length, 5);
    assert.equal(file.rows.filter((record) => record.employee === "Jimmy Shinkle (Full User)").length, 0);
    assert.equal(file.rows.filter((record) => record.employee === "Jimmy Shinkle").length, 3);
    const mobile = file.rows.filter((record) => record.shop.includes("Mobile"));
    assert.equal(mobile.length, 1);
    assert.ok(mobile.every((record) => record.employee === "Jeff Haney" && record.so_complaint === ""));
    const meeting = mobile.find((record) => record.clock_in_activity === "Shop Meeting");
    assert.equal(meeting?.clock_in, "6:57:21AM 11/18/2026");
    assert.equal(meeting?.clock_out, "7:11:48AM 11/18/2026");
    assert.equal(meeting?.hours, 0.24);
    const open = file.rows.filter((record) => record.open_punch);
    assert.equal(open.length, 0);
    assert.equal(file.rows.filter((record) => record.hours === 0).length, 21);
    const prefixes = new Set(
      file.rows.flatMap((record) => {
        const match = /^\s*([A-Za-z]{1,3})-/.exec(record.so_complaint);
        return match ? [match[1]] : [];
      }),
    );
    assert.deepEqual([...prefixes].sort(), ["C", "CL", "D", "G", "S"]);
    assert.equal(
      file.rows.some((record) => record.so_complaint.trim().length > 0 && !/^\s*[A-Za-z]{1,3}-/.test(record.so_complaint)),
      false,
    );
  });

  it("adds Wednesday November 18 without replacing the earlier loaded days", () => {
    assert.equal(SEED.filter((report) => report.day === "2026-10-02").length, OCTOBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === "2026-10-03").length, OCTOBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === monday).length, OCTOBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesday).length, OCTOBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesday).length, OCTOBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursday).length, OCTOBER_8_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober9).length, OCTOBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober10).length, OCTOBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober12).length, OCTOBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober13).length, OCTOBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober14).length, OCTOBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober15).length, OCTOBER_15_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober16).length, OCTOBER_16_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober17).length, OCTOBER_17_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober19).length, OCTOBER_19_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober20).length, OCTOBER_20_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober21).length, OCTOBER_21_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober22).length, OCTOBER_22_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober23).length, OCTOBER_23_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober24).length, OCTOBER_24_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober26).length, OCTOBER_26_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober27).length, OCTOBER_27_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober28).length, OCTOBER_28_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober29).length, OCTOBER_29_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober30).length, OCTOBER_30_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober31).length, OCTOBER_31_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember2).length, NOVEMBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember3).length, NOVEMBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember4).length, NOVEMBER_4_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember5).length, NOVEMBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember6).length, NOVEMBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayNovember7).length, NOVEMBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember9).length, NOVEMBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember10).length, NOVEMBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember11).length, NOVEMBER_11_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember12).length, NOVEMBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember13).length, NOVEMBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayNovember14).length, NOVEMBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember16).length, NOVEMBER_16_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember17).length, NOVEMBER_17_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember18).length, NOVEMBER_18_REPORTS.length);
    assert.equal(SEED.some((report) => report.day === "2026-10-11"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-18"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-25"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-01"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-08"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-15"), false);
  });

  it("builds Wednesday November 18 for the shops with service-order time, without foremen, the placeholders, or zero-SO techs", () => {
    assert.deepEqual(
      NOVEMBER_18_REPORTS.map((report) => report.shopId),
      ["dayton", "covington", "greenville", "springfield", "columbus"],
    );
    assert.ok(NOVEMBER_18_REPORTS.every((report) => report.day === wednesdayNovember18));
    assert.deepEqual(namesOn(NOVEMBER_18_REPORTS, "dayton"), [
      "Brayden Mapp",
      "Chris Clark",
      "Colby Purvis",
      "Cole Lozan",
      "Jeff Haney",
      "Tanveer Dhaliwal",
      "Zach Spencer",
    ]);
    assert.deepEqual(namesOn(NOVEMBER_18_REPORTS, "covington"), [
      "Anthony Montgomery",
      "Cline Wirick",
      "Dane Shelton",
      "Joe Hueber",
      "Kody Peters",
      "Nathaniel Graf",
      "Oliver Todd",
    ]);
    assert.deepEqual(namesOn(NOVEMBER_18_REPORTS, "greenville"), [
      "Cody Kester",
      "David Johnson",
      "Gage Wills",
      "Jack Eversole",
      "Kyle Hickman",
      "Paul Henry",
      "Seth Wogoman",
    ]);
    assert.deepEqual(namesOn(NOVEMBER_18_REPORTS, "springfield"), ["Chris Queary", "John Spichty", "Mike Wooten"]);
    assert.deepEqual(namesOn(NOVEMBER_18_REPORTS, "columbus"), ["Derek Roby", "Griffin Davis", "Stephen Hill"]);
    assert.equal(namesOn(NOVEMBER_18_REPORTS, "mobile").length, 0);
    const techs = NOVEMBER_18_REPORTS.flatMap((report) => report.technicians);
    assert.equal(techs.length, 27);
    const dropped = ["Thomas Flora", "James Benedict", "Isaac Stockslager", "Kevin Neal", "Jimmy Shinkle", "Travis Hess", "Jacob Griffith"];
    assert.equal(
      techs.some((tech) => dropped.includes(tech.name)),
      false,
    );
    assert.deepEqual(
      techs.filter((tech) => tech.clockedHours >= 14).map((tech) => tech.id),
      [],
    );
    assert.equal(techs.every((tech) => tech.foreignCoveredHours == null), true);
    assert.deepEqual(
      Object.fromEntries(
        NOVEMBER_18_REPORTS.map((report) => [
          report.shopId,
          {
            techs: report.technicians.length,
            findings: report.findings.length,
            suggestions: requiredDecisionFindingIds(NOVEMBER_18_REPORTS, { day: report.day, shopId: report.shopId }).length,
          },
        ]),
      ),
      {
        dayton: { techs: 7, findings: 91, suggestions: 11 },
        covington: { techs: 7, findings: 97, suggestions: 12 },
        greenville: { techs: 7, findings: 83, suggestions: 6 },
        springfield: { techs: 3, findings: 47, suggestions: 11 },
        columbus: { techs: 3, findings: 41, suggestions: 4 },
      },
    );
    assert.equal(techs.some((tech) => tech.id === "jimmy-shinkle-full-user"), false);
    const mike = techs.find((tech) => tech.id === "mike-wooten");
    assert.equal(mike?.shopId, "springfield");
    assert.equal(mike?.clockedHours, 9.28);
    assert.equal(mike?.soHours, 7.94);
    const nate = techs.find((tech) => tech.id === "nathaniel-graf");
    assert.equal(nate?.name, "Nathaniel Graf");
    assert.equal(nate?.shopId, "covington");
    assert.equal(nate?.clockedHours, 9.14);
    assert.equal(nate?.soHours, 9.13);
    assert.equal(techs.some((tech) => tech.id === "nate-graf"), false);
    const cole = techs.find((tech) => tech.id === "cole-lozan");
    assert.equal(cole?.clockedHours, 10.07);
    assert.equal(cole?.soHours, 9.95);
    assert.equal(
      techs.every((tech) => tech.clockedHours <= (cole?.clockedHours ?? 0)),
      true,
    );
    assert.equal(
      NOVEMBER_18_REPORTS.some((report) => report.findings.some((finding) => finding.minutes >= 24 * 60)),
      false,
    );
    assert.equal(
      NOVEMBER_18_REPORTS.flatMap((report) => report.findings).filter((finding) => finding.forgotClockOut).length,
      0,
    );
    assertReportShape(NOVEMBER_18_REPORTS);
  });

  it("reviews the uncovered Non-Pro punches and leaves the placeholders, foremen, waiting note, and Mobile meeting off the suggestion list", () => {
    assert.equal(
      NOVEMBER_18_REPORTS.some((report) => report.technicians.some((tech) => tech.id === "travis-hess" || tech.id === "jacob-griffith" || tech.id === "thomas-flora" || tech.id === "kevin-neal" || tech.id === "james-benedict" || tech.id === "isaac-stockslager" || tech.id === "jimmy-shinkle")),
      false,
    );
    assert.equal(
      NOVEMBER_18_REPORTS.some((report) => report.shopId === "mobile"),
      false,
    );
    const multiShop = NOVEMBER_18_REPORTS.flatMap((report) => report.technicians.map((tech) => tech.name));
    assert.equal(new Set(multiShop).size, multiShop.length);
    const dayton = NOVEMBER_18_REPORTS.find((report) => report.shopId === "dayton");
    assert.equal(
      dayton?.findings.some((finding) => finding.techId === "jeff-haney" && finding.start === "06:57"),
      false,
    );
    const covington = NOVEMBER_18_REPORTS.find((report) => report.shopId === "covington");
    const cleaning = covington?.findings.find((finding) => finding.id === "2026-11-18-covington-cline-wirick-19");
    assert.equal(cleaning?.start, "11:51");
    assert.equal(cleaning?.end, "12:05");
    assert.equal(cleaning?.minutes, 14);
    assert.ok(cleaning?.nonPro);
    assert.match(cleaning?.detail ?? "", /Cleaning danes mess/);
    const greenville = NOVEMBER_18_REPORTS.find((report) => report.shopId === "greenville");
    const nextJob = greenville?.findings.find((finding) => finding.id === "2026-11-18-greenville-kyle-hickman-18");
    assert.equal(nextJob?.start, "16:12");
    assert.equal(nextJob?.end, "16:30");
    assert.equal(nextJob?.minutes, 18);
    assert.ok(nextJob?.nonPro);
    assert.match(nextJob?.detail ?? "", /next job/);
    const waiting = greenville?.findings.find((finding) => finding.id === "2026-11-18-greenville-paul-henry-06");
    assert.equal(waiting?.start, "14:54");
    assert.equal(waiting?.end, "15:04");
    assert.equal(waiting?.minutes, 10);
    assert.equal(waiting?.recommendation, null);
    assert.match(waiting?.suggested ?? "", /Waiting on job/);
    const springfield = NOVEMBER_18_REPORTS.find((report) => report.shopId === "springfield");
    const mikeMorning = springfield?.findings.find((finding) => finding.id === "2026-11-18-springfield-mike-wooten-01");
    assert.equal(mikeMorning?.start, "06:57");
    assert.equal(mikeMorning?.end, "07:03");
    assert.equal(mikeMorning?.minutes, 6);
    assert.equal(mikeMorning?.recommendation?.orderId, "S-91911");
    const daytonSuggestions = requiredDecisionFindingIds(NOVEMBER_18_REPORTS, { day: wednesdayNovember18, shopId: "dayton" });
    const covingtonSuggestions = requiredDecisionFindingIds(NOVEMBER_18_REPORTS, { day: wednesdayNovember18, shopId: "covington" });
    assert.equal(covingtonSuggestions.includes(cleaning?.id ?? ""), true);
    const greenvilleSuggestions = requiredDecisionFindingIds(NOVEMBER_18_REPORTS, { day: wednesdayNovember18, shopId: "greenville" });
    assert.equal(greenvilleSuggestions.includes(nextJob?.id ?? ""), true);
    assert.equal(greenvilleSuggestions.includes(waiting?.id ?? ""), false);
    assert.deepEqual(daytonSuggestions, [
      "2026-11-18-dayton-colby-purvis-01",
      "2026-11-18-dayton-cole-lozan-05",
      "2026-11-18-dayton-cole-lozan-17",
      "2026-11-18-dayton-brayden-mapp-01",
      "2026-11-18-dayton-brayden-mapp-27",
      "2026-11-18-dayton-chris-clark-04",
      "2026-11-18-dayton-zach-spencer-01",
      "2026-11-18-dayton-zach-spencer-06",
      "2026-11-18-dayton-jeff-haney-02",
      "2026-11-18-dayton-jeff-haney-08",
      "2026-11-18-dayton-jeff-haney-11",
    ]);
    assert.deepEqual(covingtonSuggestions, [
      "2026-11-18-covington-joe-hueber-20",
      "2026-11-18-covington-cline-wirick-04",
      "2026-11-18-covington-cline-wirick-12",
      "2026-11-18-covington-cline-wirick-17",
      "2026-11-18-covington-cline-wirick-19",
      "2026-11-18-covington-dane-shelton-02",
      "2026-11-18-covington-dane-shelton-04",
      "2026-11-18-covington-dane-shelton-08",
      "2026-11-18-covington-dane-shelton-12",
      "2026-11-18-covington-oliver-todd-01",
      "2026-11-18-covington-anthony-montgomery-02",
      "2026-11-18-covington-anthony-montgomery-04",
    ]);
    assert.deepEqual(greenvilleSuggestions, [
      "2026-11-18-greenville-kyle-hickman-17",
      "2026-11-18-greenville-kyle-hickman-18",
      "2026-11-18-greenville-david-johnson-08",
      "2026-11-18-greenville-jack-eversole-06",
      "2026-11-18-greenville-cody-kester-02",
      "2026-11-18-greenville-cody-kester-06",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(NOVEMBER_18_REPORTS, { day: wednesdayNovember18, shopId: "springfield" }), [
      "2026-11-18-springfield-chris-queary-15",
      "2026-11-18-springfield-mike-wooten-01",
      "2026-11-18-springfield-mike-wooten-03",
      "2026-11-18-springfield-mike-wooten-09",
      "2026-11-18-springfield-mike-wooten-12",
      "2026-11-18-springfield-mike-wooten-14",
      "2026-11-18-springfield-mike-wooten-17",
      "2026-11-18-springfield-mike-wooten-21",
      "2026-11-18-springfield-john-spichty-04",
      "2026-11-18-springfield-john-spichty-08",
      "2026-11-18-springfield-john-spichty-10",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(NOVEMBER_18_REPORTS, { day: wednesdayNovember18, shopId: "columbus" }), [
      "2026-11-18-columbus-griffin-davis-13",
      "2026-11-18-columbus-griffin-davis-15",
      "2026-11-18-columbus-griffin-davis-21",
      "2026-11-18-columbus-griffin-davis-25",
    ]);
  });
});

describe("November 19 download", () => {
  it("keeps the Thursday November 19 Details List download, including the 24-hour placeholders", () => {
    const csv = readFileSync("data/fullbay-timesheets/timesheets-download-2026-11-19.csv", "utf8");
    assert.equal(csv, THURSDAY_NOVEMBER_19_DETAILS_CSV);
    const file = parseDetailsListCsv(csv, thursdayNovember19);
    assert.equal(file.date, thursdayNovember19);
    assert.equal(file.rows.length, 389);
    const byShop = new Map<string, number>();
    for (const record of file.rows) byShop.set(record.shop, (byShop.get(record.shop) ?? 0) + 1);
    assert.equal(byShop.get("The Service Company - Covington (C)"), 89);
    assert.equal(byShop.get("The Service Company - Dayton (D)"), 101);
    assert.equal(byShop.get("The Service Company - Greenville (G)"), 121);
    assert.equal(byShop.get("The Service Company - Columbus (CL)"), 39);
    assert.equal(byShop.get("The Service Company - Springfield (S)"), 39);
    assert.equal(byShop.get("The Service Company-Mobile Units (M)"), undefined);
    const travis = file.rows.filter((record) => record.employee === "Travis Hess");
    assert.equal(travis.length, 1);
    assert.equal(travis[0]?.clock_in, "12:00:00AM 11/19/2026");
    assert.equal(travis[0]?.clock_out, "12:00:00AM 11/20/2026");
    assert.equal(travis[0]?.hours, 24);
    assert.equal(travis[0]?.clock_in_activity, "Inactive");
    assert.equal(travis[0]?.so_complaint, "");
    assert.ok(travis[0]?.shop.includes("Covington"));
    const jacob = file.rows.filter((record) => record.employee === "Jacob Griffith");
    assert.equal(jacob.length, 1);
    assert.equal(jacob[0]?.clock_in, "12:00:00AM 11/19/2026");
    assert.equal(jacob[0]?.clock_out, "12:00:00AM 11/20/2026");
    assert.equal(jacob[0]?.hours, 24);
    assert.equal(jacob[0]?.clock_in_activity, "Inactive");
    assert.equal(jacob[0]?.so_complaint, "");
    assert.ok(jacob[0]?.shop.includes("Dayton"));
    const overnight = file.rows.filter((record) => record.clock_out.includes("11/20/2026") || record.clock_in.includes("11/20/2026"));
    assert.deepEqual(
      overnight.map((record) => record.employee),
      ["Travis Hess", "Jacob Griffith"],
    );
    const flora = file.rows.filter((record) => record.employee === "Thomas Flora");
    assert.equal(flora.length, 6);
    assert.ok(flora.every((record) => record.shop.includes("Greenville")));
    assert.equal(
      Number(flora.filter((record) => !record.so_complaint.trim()).reduce((sum, record) => sum + record.hours, 0).toFixed(2)),
      8.35,
    );
    assert.equal(
      Number(flora.filter((record) => record.so_complaint.trim()).reduce((sum, record) => sum + record.hours, 0).toFixed(2)),
      1.02,
    );
    const benedict = file.rows.filter((record) => record.employee === "James Benedict");
    assert.equal(benedict.length, 16);
    assert.ok(benedict.every((record) => record.shop.includes("Columbus")));
    assert.equal(
      Number(benedict.filter((record) => !record.so_complaint.trim()).reduce((sum, record) => sum + record.hours, 0).toFixed(2)),
      3.84,
    );
    assert.equal(
      Number(benedict.filter((record) => record.so_complaint.trim()).reduce((sum, record) => sum + record.hours, 0).toFixed(2)),
      3.83,
    );
    const kevinRows = file.rows.filter((record) => record.employee === "Kevin Neal");
    assert.equal(kevinRows.length, 2);
    assert.ok(kevinRows.every((record) => record.shop.includes("Covington") && record.so_complaint === ""));
    assert.equal(Number(kevinRows.reduce((sum, record) => sum + record.hours, 0).toFixed(2)), 10.04);
    assert.equal(file.rows.filter((record) => record.employee === "Isaac Stockslager").length, 0);
    assert.equal(file.rows.filter((record) => record.employee === "Nate Graf").length, 0);
    assert.equal(file.rows.filter((record) => record.employee === "Nathaniel Graf").length, 4);
    assert.equal(file.rows.filter((record) => record.employee === "Jimmy Shinkle (Full User)").length, 0);
    assert.equal(file.rows.filter((record) => record.employee === "Jimmy Shinkle").length, 9);
    assert.equal(file.rows.filter((record) => record.shop.includes("Mobile")).length, 0);
    const open = file.rows.filter((record) => record.open_punch);
    assert.equal(open.length, 0);
    assert.equal(file.rows.filter((record) => record.hours === 0).length, 34);
    const prefixes = new Set(
      file.rows.flatMap((record) => {
        const match = /^\s*([A-Za-z]{1,3})-/.exec(record.so_complaint);
        return match ? [match[1]] : [];
      }),
    );
    assert.deepEqual([...prefixes].sort(), ["C", "CL", "D", "G", "S"]);
    assert.equal(
      file.rows.some((record) => record.so_complaint.trim().length > 0 && !/^\s*[A-Za-z]{1,3}-/.test(record.so_complaint)),
      false,
    );
  });

  it("adds Thursday November 19 without replacing the earlier loaded days", () => {
    assert.equal(SEED.filter((report) => report.day === "2026-10-02").length, OCTOBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === "2026-10-03").length, OCTOBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === monday).length, OCTOBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesday).length, OCTOBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesday).length, OCTOBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursday).length, OCTOBER_8_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober9).length, OCTOBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober10).length, OCTOBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober12).length, OCTOBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober13).length, OCTOBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober14).length, OCTOBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober15).length, OCTOBER_15_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober16).length, OCTOBER_16_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober17).length, OCTOBER_17_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober19).length, OCTOBER_19_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober20).length, OCTOBER_20_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober21).length, OCTOBER_21_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober22).length, OCTOBER_22_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober23).length, OCTOBER_23_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober24).length, OCTOBER_24_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober26).length, OCTOBER_26_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober27).length, OCTOBER_27_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober28).length, OCTOBER_28_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober29).length, OCTOBER_29_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober30).length, OCTOBER_30_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober31).length, OCTOBER_31_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember2).length, NOVEMBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember3).length, NOVEMBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember4).length, NOVEMBER_4_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember5).length, NOVEMBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember6).length, NOVEMBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayNovember7).length, NOVEMBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember9).length, NOVEMBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember10).length, NOVEMBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember11).length, NOVEMBER_11_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember12).length, NOVEMBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember13).length, NOVEMBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayNovember14).length, NOVEMBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember16).length, NOVEMBER_16_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember17).length, NOVEMBER_17_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember18).length, NOVEMBER_18_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember19).length, NOVEMBER_19_REPORTS.length);
    assert.equal(SEED.some((report) => report.day === "2026-10-11"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-18"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-25"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-01"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-08"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-15"), false);
  });

  it("builds Thursday November 19 for the shops with service-order time, without foremen, the placeholders, or zero-SO techs", () => {
    assert.deepEqual(
      NOVEMBER_19_REPORTS.map((report) => report.shopId),
      ["dayton", "covington", "greenville", "springfield", "columbus"],
    );
    assert.ok(NOVEMBER_19_REPORTS.every((report) => report.day === thursdayNovember19));
    assert.deepEqual(namesOn(NOVEMBER_19_REPORTS, "dayton"), [
      "Brayden Mapp",
      "Chris Clark",
      "Colby Purvis",
      "Cole Lozan",
      "Jeff Haney",
      "Tanveer Dhaliwal",
      "Zach Spencer",
    ]);
    assert.deepEqual(namesOn(NOVEMBER_19_REPORTS, "covington"), [
      "Anthony Montgomery",
      "Cline Wirick",
      "Dane Shelton",
      "Joe Hueber",
      "Kody Peters",
      "Nathaniel Graf",
      "Oliver Todd",
    ]);
    assert.deepEqual(namesOn(NOVEMBER_19_REPORTS, "greenville"), [
      "Cody Kester",
      "David Johnson",
      "Gage Wills",
      "Jack Eversole",
      "Kyle Hickman",
      "Paul Henry",
      "Seth Wogoman",
    ]);
    assert.deepEqual(namesOn(NOVEMBER_19_REPORTS, "springfield"), ["Chris Queary", "John Spichty", "Mike Wooten"]);
    assert.deepEqual(namesOn(NOVEMBER_19_REPORTS, "columbus"), ["Derek Roby", "Griffin Davis", "Stephen Hill"]);
    assert.equal(namesOn(NOVEMBER_19_REPORTS, "mobile").length, 0);
    const techs = NOVEMBER_19_REPORTS.flatMap((report) => report.technicians);
    assert.equal(techs.length, 27);
    const dropped = ["Thomas Flora", "James Benedict", "Isaac Stockslager", "Kevin Neal", "Jimmy Shinkle", "Travis Hess", "Jacob Griffith"];
    assert.equal(
      techs.some((tech) => dropped.includes(tech.name)),
      false,
    );
    assert.deepEqual(
      techs.filter((tech) => tech.clockedHours >= 14).map((tech) => tech.id),
      [],
    );
    assert.equal(techs.every((tech) => tech.foreignCoveredHours == null), true);
    assert.deepEqual(
      Object.fromEntries(
        NOVEMBER_19_REPORTS.map((report) => [
          report.shopId,
          {
            techs: report.technicians.length,
            findings: report.findings.length,
            suggestions: requiredDecisionFindingIds(NOVEMBER_19_REPORTS, { day: report.day, shopId: report.shopId }).length,
          },
        ]),
      ),
      {
        dayton: { techs: 7, findings: 89, suggestions: 9 },
        covington: { techs: 7, findings: 86, suggestions: 7 },
        greenville: { techs: 7, findings: 103, suggestions: 9 },
        springfield: { techs: 3, findings: 39, suggestions: 6 },
        columbus: { techs: 3, findings: 21, suggestions: 1 },
      },
    );
    assert.equal(techs.some((tech) => tech.id === "jimmy-shinkle-full-user"), false);
    const nate = techs.find((tech) => tech.id === "nathaniel-graf");
    assert.equal(nate?.name, "Nathaniel Graf");
    assert.equal(nate?.shopId, "covington");
    assert.equal(nate?.clockedHours, 9.05);
    assert.equal(nate?.soHours, 9.05);
    assert.equal(techs.some((tech) => tech.id === "nate-graf"), false);
    const dane = techs.find((tech) => tech.id === "dane-shelton");
    assert.equal(dane?.clockedHours, 9.13);
    assert.equal(dane?.soHours, 9.14);
    assert.equal(
      NOVEMBER_19_REPORTS.some((report) => report.findings.some((finding) => finding.minutes >= 24 * 60)),
      false,
    );
    assert.equal(
      NOVEMBER_19_REPORTS.flatMap((report) => report.findings).filter((finding) => finding.forgotClockOut).length,
      0,
    );
    assertReportShape(NOVEMBER_19_REPORTS);
  });

  it("reviews the uncovered shop meetings and leaves the placeholders, foremen, waiting notes, and between-order Non-Pro off the suggestion list", () => {
    assert.equal(
      NOVEMBER_19_REPORTS.some((report) => report.technicians.some((tech) => tech.id === "travis-hess" || tech.id === "jacob-griffith" || tech.id === "thomas-flora" || tech.id === "kevin-neal" || tech.id === "james-benedict" || tech.id === "isaac-stockslager" || tech.id === "jimmy-shinkle")),
      false,
    );
    assert.equal(
      NOVEMBER_19_REPORTS.some((report) => report.shopId === "mobile"),
      false,
    );
    const multiShop = NOVEMBER_19_REPORTS.flatMap((report) => report.technicians.map((tech) => tech.name));
    assert.equal(new Set(multiShop).size, multiShop.length);
    const dayton = NOVEMBER_19_REPORTS.find((report) => report.shopId === "dayton");
    const meeting = dayton?.findings.find((finding) => finding.id === "2026-11-19-dayton-jeff-haney-01");
    assert.equal(meeting?.start, "06:57");
    assert.equal(meeting?.end, "07:40");
    assert.equal(meeting?.minutes, 43);
    assert.ok(meeting?.nonPro);
    const helping = dayton?.findings.find((finding) => finding.id === "2026-11-19-dayton-tanveer-dhaliwal-05");
    assert.equal(helping?.recommendation, null);
    assert.match(helping?.suggested ?? "", /Covered by Non-Pro/);
    assert.match(helping?.detail ?? "", /helping jimmy make hydraulic hose on sunrise/);
    const greenville = NOVEMBER_19_REPORTS.find((report) => report.shopId === "greenville");
    const waiting = greenville?.findings.find((finding) => finding.id === "2026-11-19-greenville-paul-henry-10");
    assert.equal(waiting?.start, "16:12");
    assert.equal(waiting?.end, "16:30");
    assert.equal(waiting?.minutes, 18);
    assert.equal(waiting?.recommendation, null);
    assert.match(waiting?.suggested ?? "", /Waiting on job/);
    const showUp = greenville?.findings.find((finding) => finding.id === "2026-11-19-greenville-jack-eversole-12");
    assert.equal(showUp?.recommendation, null);
    assert.match(showUp?.suggested ?? "", /Waiting on job to show up/);
    const springfield = NOVEMBER_19_REPORTS.find((report) => report.shopId === "springfield");
    const lookOver = springfield?.findings.find((finding) => finding.id === "2026-11-19-springfield-mike-wooten-04");
    assert.equal(lookOver?.recommendation, null);
    assert.match(lookOver?.detail ?? "", /look over shop/);
    assert.match(lookOver?.suggested ?? "", /Covered by Non-Pro/);
    const daytonSuggestions = requiredDecisionFindingIds(NOVEMBER_19_REPORTS, { day: thursdayNovember19, shopId: "dayton" });
    assert.equal(daytonSuggestions.includes(meeting?.id ?? ""), true);
    assert.equal(daytonSuggestions.includes(helping?.id ?? ""), false);
    const greenvilleSuggestions = requiredDecisionFindingIds(NOVEMBER_19_REPORTS, { day: thursdayNovember19, shopId: "greenville" });
    assert.equal(greenvilleSuggestions.includes(waiting?.id ?? ""), false);
    assert.equal(greenvilleSuggestions.includes(showUp?.id ?? ""), false);
    assert.deepEqual(daytonSuggestions, [
      "2026-11-19-dayton-zach-spencer-09",
      "2026-11-19-dayton-jeff-haney-01",
      "2026-11-19-dayton-jeff-haney-04",
      "2026-11-19-dayton-jeff-haney-06",
      "2026-11-19-dayton-jeff-haney-13",
      "2026-11-19-dayton-jeff-haney-17",
      "2026-11-19-dayton-brayden-mapp-01",
      "2026-11-19-dayton-tanveer-dhaliwal-03",
      "2026-11-19-dayton-chris-clark-04",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(NOVEMBER_19_REPORTS, { day: thursdayNovember19, shopId: "covington" }), [
      "2026-11-19-covington-cline-wirick-03",
      "2026-11-19-covington-cline-wirick-08",
      "2026-11-19-covington-cline-wirick-12",
      "2026-11-19-covington-joe-hueber-04",
      "2026-11-19-covington-oliver-todd-02",
      "2026-11-19-covington-oliver-todd-05",
      "2026-11-19-covington-oliver-todd-15",
    ]);
    assert.deepEqual(greenvilleSuggestions, [
      "2026-11-19-greenville-jack-eversole-01",
      "2026-11-19-greenville-jack-eversole-19",
      "2026-11-19-greenville-david-johnson-01",
      "2026-11-19-greenville-david-johnson-05",
      "2026-11-19-greenville-gage-wills-01",
      "2026-11-19-greenville-seth-wogoman-01",
      "2026-11-19-greenville-seth-wogoman-05",
      "2026-11-19-greenville-kyle-hickman-01",
      "2026-11-19-greenville-cody-kester-04",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(NOVEMBER_19_REPORTS, { day: thursdayNovember19, shopId: "springfield" }), [
      "2026-11-19-springfield-john-spichty-03",
      "2026-11-19-springfield-john-spichty-05",
      "2026-11-19-springfield-john-spichty-07",
      "2026-11-19-springfield-mike-wooten-12",
      "2026-11-19-springfield-mike-wooten-14",
      "2026-11-19-springfield-mike-wooten-16",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(NOVEMBER_19_REPORTS, { day: thursdayNovember19, shopId: "columbus" }), [
      "2026-11-19-columbus-griffin-davis-01",
    ]);
  });
});

describe("November 20 download", () => {
  it("keeps the Friday November 20 Details List download, including the 24-hour placeholders", () => {
    const csv = readFileSync("data/fullbay-timesheets/timesheets-download-2026-11-20.csv", "utf8");
    assert.equal(csv, FRIDAY_NOVEMBER_20_DETAILS_CSV);
    const file = parseDetailsListCsv(csv, fridayNovember20);
    assert.equal(file.date, fridayNovember20);
    assert.equal(file.rows.length, 336);
    const byShop = new Map<string, number>();
    for (const record of file.rows) byShop.set(record.shop, (byShop.get(record.shop) ?? 0) + 1);
    assert.equal(byShop.get("The Service Company - Covington (C)"), 92);
    assert.equal(byShop.get("The Service Company - Dayton (D)"), 68);
    assert.equal(byShop.get("The Service Company - Greenville (G)"), 116);
    assert.equal(byShop.get("The Service Company - Columbus (CL)"), 30);
    assert.equal(byShop.get("The Service Company - Springfield (S)"), 30);
    assert.equal(byShop.get("The Service Company-Mobile Units (M)"), undefined);
    const travis = file.rows.filter((record) => record.employee === "Travis Hess");
    assert.equal(travis.length, 1);
    assert.equal(travis[0]?.clock_in, "12:00:00AM 11/20/2026");
    assert.equal(travis[0]?.clock_out, "12:00:00AM 11/21/2026");
    assert.equal(travis[0]?.hours, 24);
    assert.equal(travis[0]?.clock_in_activity, "Inactive");
    assert.equal(travis[0]?.so_complaint, "");
    assert.ok(travis[0]?.shop.includes("Covington"));
    const jacob = file.rows.filter((record) => record.employee === "Jacob Griffith");
    assert.equal(jacob.length, 1);
    assert.equal(jacob[0]?.clock_in, "12:00:00AM 11/20/2026");
    assert.equal(jacob[0]?.clock_out, "12:00:00AM 11/21/2026");
    assert.equal(jacob[0]?.hours, 24);
    assert.equal(jacob[0]?.clock_in_activity, "Inactive");
    assert.equal(jacob[0]?.so_complaint, "");
    assert.ok(jacob[0]?.shop.includes("Dayton"));
    const overnight = file.rows.filter((record) => record.clock_out.includes("11/21/2026") || record.clock_in.includes("11/21/2026"));
    assert.deepEqual(
      overnight.map((record) => record.employee),
      ["Travis Hess", "Jacob Griffith"],
    );
    const flora = file.rows.filter((record) => record.employee === "Thomas Flora");
    assert.equal(flora.length, 3);
    assert.ok(flora.every((record) => record.shop.includes("Greenville")));
    assert.equal(
      Number(flora.filter((record) => !record.so_complaint.trim()).reduce((sum, record) => sum + record.hours, 0).toFixed(2)),
      8.99,
    );
    assert.equal(
      Number(flora.filter((record) => record.so_complaint.trim()).reduce((sum, record) => sum + record.hours, 0).toFixed(2)),
      0.1,
    );
    const benedict = file.rows.filter((record) => record.employee === "James Benedict");
    assert.equal(benedict.length, 10);
    assert.ok(benedict.every((record) => record.shop.includes("Columbus")));
    assert.equal(
      Number(benedict.filter((record) => !record.so_complaint.trim()).reduce((sum, record) => sum + record.hours, 0).toFixed(2)),
      5.11,
    );
    assert.equal(
      Number(benedict.filter((record) => record.so_complaint.trim()).reduce((sum, record) => sum + record.hours, 0).toFixed(2)),
      7.15,
    );
    const kevinRows = file.rows.filter((record) => record.employee === "Kevin Neal");
    assert.equal(kevinRows.length, 2);
    assert.ok(kevinRows.every((record) => record.shop.includes("Covington") && record.so_complaint === ""));
    assert.equal(Number(kevinRows.reduce((sum, record) => sum + record.hours, 0).toFixed(2)), 9.59);
    assert.equal(file.rows.filter((record) => record.employee === "Isaac Stockslager").length, 0);
    const jimmyRows = file.rows.filter((record) => record.employee === "Jimmy Shinkle");
    assert.equal(jimmyRows.length, 2);
    assert.ok(jimmyRows.every((record) => record.shop.includes("Dayton") && record.so_complaint === ""));
    assert.equal(Number(jimmyRows.reduce((sum, record) => sum + record.hours, 0).toFixed(2)), 9.2);
    assert.equal(file.rows.filter((record) => record.employee === "Nate Graf").length, 0);
    assert.equal(file.rows.filter((record) => record.employee === "Nathaniel Graf").length, 6);
    assert.equal(file.rows.filter((record) => record.employee === "Jimmy Shinkle (Full User)").length, 0);
    assert.equal(file.rows.filter((record) => record.shop.includes("Mobile")).length, 0);
    const open = file.rows.filter((record) => record.open_punch);
    assert.equal(open.length, 0);
    assert.equal(file.rows.filter((record) => record.hours === 0).length, 19);
    const prefixes = new Set(
      file.rows.flatMap((record) => {
        const match = /^\s*([A-Za-z]{1,3})-/.exec(record.so_complaint);
        return match ? [match[1]] : [];
      }),
    );
    assert.deepEqual([...prefixes].sort(), ["C", "CL", "D", "G", "S"]);
    assert.equal(
      file.rows.some((record) => record.so_complaint.trim().length > 0 && !/^\s*[A-Za-z]{1,3}-/.test(record.so_complaint)),
      false,
    );
  });

  it("adds Friday November 20 without replacing the earlier loaded days", () => {
    assert.equal(SEED.filter((report) => report.day === "2026-10-02").length, OCTOBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === "2026-10-03").length, OCTOBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === monday).length, OCTOBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesday).length, OCTOBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesday).length, OCTOBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursday).length, OCTOBER_8_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober9).length, OCTOBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober10).length, OCTOBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober12).length, OCTOBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober13).length, OCTOBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober14).length, OCTOBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober15).length, OCTOBER_15_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober16).length, OCTOBER_16_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober17).length, OCTOBER_17_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober19).length, OCTOBER_19_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober20).length, OCTOBER_20_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober21).length, OCTOBER_21_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober22).length, OCTOBER_22_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober23).length, OCTOBER_23_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober24).length, OCTOBER_24_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober26).length, OCTOBER_26_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober27).length, OCTOBER_27_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober28).length, OCTOBER_28_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober29).length, OCTOBER_29_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober30).length, OCTOBER_30_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober31).length, OCTOBER_31_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember2).length, NOVEMBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember3).length, NOVEMBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember4).length, NOVEMBER_4_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember5).length, NOVEMBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember6).length, NOVEMBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayNovember7).length, NOVEMBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember9).length, NOVEMBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember10).length, NOVEMBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember11).length, NOVEMBER_11_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember12).length, NOVEMBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember13).length, NOVEMBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayNovember14).length, NOVEMBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember16).length, NOVEMBER_16_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember17).length, NOVEMBER_17_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember18).length, NOVEMBER_18_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember19).length, NOVEMBER_19_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember20).length, NOVEMBER_20_REPORTS.length);
    assert.equal(SEED.some((report) => report.day === "2026-10-11"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-18"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-25"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-01"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-08"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-15"), false);
  });

  it("builds Friday November 20 for the shops with service-order time, without foremen, the placeholders, or zero-SO techs", () => {
    assert.deepEqual(
      NOVEMBER_20_REPORTS.map((report) => report.shopId),
      ["dayton", "covington", "greenville", "springfield", "columbus"],
    );
    assert.ok(NOVEMBER_20_REPORTS.every((report) => report.day === fridayNovember20));
    assert.deepEqual(namesOn(NOVEMBER_20_REPORTS, "dayton"), [
      "Brayden Mapp",
      "Chris Clark",
      "Colby Purvis",
      "Cole Lozan",
      "Tanveer Dhaliwal",
      "Zach Spencer",
    ]);
    assert.deepEqual(namesOn(NOVEMBER_20_REPORTS, "covington"), [
      "Anthony Montgomery",
      "Cline Wirick",
      "Dane Shelton",
      "Joe Hueber",
      "Kody Peters",
      "Nathaniel Graf",
      "Oliver Todd",
    ]);
    assert.deepEqual(namesOn(NOVEMBER_20_REPORTS, "greenville"), [
      "Cody Kester",
      "David Johnson",
      "Gage Wills",
      "Jack Eversole",
      "Kyle Hickman",
      "Paul Henry",
      "Seth Wogoman",
    ]);
    assert.deepEqual(namesOn(NOVEMBER_20_REPORTS, "springfield"), ["Chris Queary", "John Spichty", "Mike Wooten"]);
    assert.deepEqual(namesOn(NOVEMBER_20_REPORTS, "columbus"), ["Derek Roby", "Griffin Davis", "Stephen Hill"]);
    assert.equal(namesOn(NOVEMBER_20_REPORTS, "mobile").length, 0);
    const techs = NOVEMBER_20_REPORTS.flatMap((report) => report.technicians);
    assert.equal(techs.length, 26);
    const dropped = ["Thomas Flora", "James Benedict", "Isaac Stockslager", "Kevin Neal", "Travis Hess", "Jacob Griffith", "Jimmy Shinkle"];
    assert.equal(
      techs.some((tech) => dropped.includes(tech.name)),
      false,
    );
    assert.deepEqual(
      techs.filter((tech) => tech.clockedHours >= 14).map((tech) => tech.id),
      [],
    );
    assert.equal(techs.every((tech) => tech.foreignCoveredHours == null), true);
    assert.deepEqual(
      Object.fromEntries(
        NOVEMBER_20_REPORTS.map((report) => [
          report.shopId,
          {
            techs: report.technicians.length,
            findings: report.findings.length,
            suggestions: requiredDecisionFindingIds(NOVEMBER_20_REPORTS, { day: report.day, shopId: report.shopId }).length,
          },
        ]),
      ),
      {
        dayton: { techs: 6, findings: 65, suggestions: 9 },
        covington: { techs: 7, findings: 95, suggestions: 13 },
        greenville: { techs: 7, findings: 110, suggestions: 10 },
        springfield: { techs: 3, findings: 30, suggestions: 5 },
        columbus: { techs: 3, findings: 17, suggestions: 0 },
      },
    );
    const cole = techs.find((tech) => tech.id === "cole-lozan");
    assert.equal(cole?.shopId, "dayton");
    assert.equal(cole?.clockedHours, 9.93);
    assert.equal(cole?.soHours, 9.91);
    assert.equal(techs.some((tech) => tech.id === "jimmy-shinkle" || tech.id === "jimmy-shinkle-full-user"), false);
    const nate = techs.find((tech) => tech.id === "nathaniel-graf");
    assert.equal(nate?.name, "Nathaniel Graf");
    assert.equal(nate?.shopId, "covington");
    assert.equal(nate?.clockedHours, 8.96);
    assert.equal(nate?.soHours, 8.96);
    assert.equal(techs.some((tech) => tech.id === "nate-graf"), false);
    assert.equal(
      techs.every((tech) => tech.clockedHours <= (cole?.clockedHours ?? 0)),
      true,
    );
    assert.equal(
      NOVEMBER_20_REPORTS.some((report) => report.findings.some((finding) => finding.minutes >= 24 * 60)),
      false,
    );
    assert.equal(
      NOVEMBER_20_REPORTS.flatMap((report) => report.findings).filter((finding) => finding.forgotClockOut).length,
      0,
    );
    assertReportShape(NOVEMBER_20_REPORTS);
  });

  it("reviews the uncovered shop meeting and Non-Pro punches and leaves the placeholders, foremen, waiting notes, and between-order attendance off the suggestion list", () => {
    assert.equal(
      NOVEMBER_20_REPORTS.some((report) => report.technicians.some((tech) => tech.id === "travis-hess" || tech.id === "jacob-griffith" || tech.id === "thomas-flora" || tech.id === "kevin-neal" || tech.id === "james-benedict" || tech.id === "isaac-stockslager" || tech.id === "jimmy-shinkle")),
      false,
    );
    assert.equal(
      NOVEMBER_20_REPORTS.some((report) => report.shopId === "mobile"),
      false,
    );
    const multiShop = NOVEMBER_20_REPORTS.flatMap((report) => report.technicians.map((tech) => tech.name));
    assert.equal(new Set(multiShop).size, multiShop.length);
    const dayton = NOVEMBER_20_REPORTS.find((report) => report.shopId === "dayton");
    const meeting = dayton?.findings.find((finding) => finding.id === "2026-11-20-dayton-chris-clark-01");
    assert.equal(meeting?.start, "07:02");
    assert.equal(meeting?.end, "07:17");
    assert.equal(meeting?.minutes, 15);
    assert.ok(meeting?.nonPro);
    const coveredMeeting = dayton?.findings.find((finding) => finding.id === "2026-11-20-dayton-chris-clark-08");
    assert.equal(coveredMeeting?.start, "11:00");
    assert.equal(coveredMeeting?.end, "11:46");
    assert.equal(coveredMeeting?.minutes, 46);
    assert.equal(coveredMeeting?.recommendation, null);
    assert.match(coveredMeeting?.suggested ?? "", /Covered by Non-Pro/);
    assert.match(coveredMeeting?.detail ?? "", /Shop Meeting/);
    const greenville = NOVEMBER_20_REPORTS.find((report) => report.shopId === "greenville");
    const waitingParts = greenville?.findings.find((finding) => finding.id === "2026-11-20-greenville-kyle-hickman-13");
    assert.equal(waitingParts?.start, "09:29");
    assert.equal(waitingParts?.end, "09:36");
    assert.equal(waitingParts?.minutes, 7);
    assert.equal(waitingParts?.recommendation, null);
    assert.match(waitingParts?.suggested ?? "", /Covered by Non-Pro/);
    assert.match(waitingParts?.detail ?? "", /waiting on jpt/);
    assert.equal(greenville?.findings.some((finding) => /waiting on jpc/i.test(finding.detail)), false);
    const showUp = greenville?.findings.find((finding) => finding.id === "2026-11-20-greenville-paul-henry-10");
    assert.equal(showUp?.start, "09:41");
    assert.equal(showUp?.end, "10:33");
    assert.equal(showUp?.minutes, 52);
    assert.equal(showUp?.recommendation, null);
    assert.match(showUp?.suggested ?? "", /Waiting on job to show up/);
    const waiting = greenville?.findings.find((finding) => finding.id === "2026-11-20-greenville-paul-henry-18");
    assert.equal(waiting?.start, "15:32");
    assert.equal(waiting?.end, "16:11");
    assert.equal(waiting?.minutes, 39);
    assert.equal(waiting?.recommendation, null);
    assert.match(waiting?.suggested ?? "", /Waiting on job/);
    const springfield = NOVEMBER_20_REPORTS.find((report) => report.shopId === "springfield");
    const lookOver = springfield?.findings.find((finding) => finding.id === "2026-11-20-springfield-mike-wooten-09");
    assert.equal(lookOver?.start, "12:41");
    assert.equal(lookOver?.end, "16:29");
    assert.equal(lookOver?.minutes, 228);
    assert.ok(lookOver?.nonPro);
    assert.match(lookOver?.detail ?? "", /over look shop/);
    const moving = springfield?.findings.find((finding) => finding.id === "2026-11-20-springfield-chris-queary-18");
    assert.equal(moving?.start, "15:57");
    assert.equal(moving?.end, "16:22");
    assert.equal(moving?.minutes, 25);
    assert.ok(moving?.nonPro);
    assert.match(moving?.detail ?? "", /moving trucks/);
    const daytonSuggestions = requiredDecisionFindingIds(NOVEMBER_20_REPORTS, { day: fridayNovember20, shopId: "dayton" });
    assert.equal(daytonSuggestions.includes(meeting?.id ?? ""), true);
    assert.equal(daytonSuggestions.includes(coveredMeeting?.id ?? ""), false);
    const greenvilleSuggestions = requiredDecisionFindingIds(NOVEMBER_20_REPORTS, { day: fridayNovember20, shopId: "greenville" });
    assert.equal(greenvilleSuggestions.includes(waitingParts?.id ?? ""), false);
    assert.equal(greenvilleSuggestions.includes(showUp?.id ?? ""), false);
    assert.equal(greenvilleSuggestions.includes(waiting?.id ?? ""), false);
    const springfieldSuggestions = requiredDecisionFindingIds(NOVEMBER_20_REPORTS, { day: fridayNovember20, shopId: "springfield" });
    assert.equal(springfieldSuggestions.includes(lookOver?.id ?? ""), true);
    assert.equal(springfieldSuggestions.includes(moving?.id ?? ""), true);
    assert.deepEqual(daytonSuggestions, [
      "2026-11-20-dayton-zach-spencer-04",
      "2026-11-20-dayton-zach-spencer-06",
      "2026-11-20-dayton-zach-spencer-10",
      "2026-11-20-dayton-zach-spencer-12",
      "2026-11-20-dayton-zach-spencer-15",
      "2026-11-20-dayton-brayden-mapp-08",
      "2026-11-20-dayton-chris-clark-01",
      "2026-11-20-dayton-chris-clark-06",
      "2026-11-20-dayton-colby-purvis-05",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(NOVEMBER_20_REPORTS, { day: fridayNovember20, shopId: "covington" }), [
      "2026-11-20-covington-oliver-todd-01",
      "2026-11-20-covington-oliver-todd-09",
      "2026-11-20-covington-oliver-todd-11",
      "2026-11-20-covington-oliver-todd-20",
      "2026-11-20-covington-joe-hueber-06",
      "2026-11-20-covington-cline-wirick-03",
      "2026-11-20-covington-cline-wirick-05",
      "2026-11-20-covington-cline-wirick-10",
      "2026-11-20-covington-dane-shelton-05",
      "2026-11-20-covington-dane-shelton-10",
      "2026-11-20-covington-anthony-montgomery-02",
      "2026-11-20-covington-anthony-montgomery-10",
      "2026-11-20-covington-anthony-montgomery-12",
    ]);
    assert.deepEqual(greenvilleSuggestions, [
      "2026-11-20-greenville-kyle-hickman-08",
      "2026-11-20-greenville-kyle-hickman-21",
      "2026-11-20-greenville-gage-wills-01",
      "2026-11-20-greenville-gage-wills-08",
      "2026-11-20-greenville-gage-wills-24",
      "2026-11-20-greenville-paul-henry-17",
      "2026-11-20-greenville-jack-eversole-01",
      "2026-11-20-greenville-jack-eversole-04",
      "2026-11-20-greenville-jack-eversole-12",
      "2026-11-20-greenville-cody-kester-05",
    ]);
    assert.deepEqual(springfieldSuggestions, [
      "2026-11-20-springfield-mike-wooten-01",
      "2026-11-20-springfield-mike-wooten-08",
      "2026-11-20-springfield-mike-wooten-09",
      "2026-11-20-springfield-chris-queary-07",
      "2026-11-20-springfield-chris-queary-18",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(NOVEMBER_20_REPORTS, { day: fridayNovember20, shopId: "columbus" }), []);
  });
});

describe("November 21 download", () => {
  it("keeps the Saturday November 21 Details List download, including the 24-hour placeholders", () => {
    const csv = readFileSync("data/fullbay-timesheets/timesheets-download-2026-11-21.csv", "utf8");
    assert.equal(csv, SATURDAY_NOVEMBER_21_DETAILS_CSV);
    const file = parseDetailsListCsv(csv, saturdayNovember21);
    assert.equal(file.date, saturdayNovember21);
    assert.equal(file.rows.length, 41);
    const byShop = new Map<string, number>();
    for (const record of file.rows) byShop.set(record.shop, (byShop.get(record.shop) ?? 0) + 1);
    assert.equal(byShop.get("The Service Company - Covington (C)"), 23);
    assert.equal(byShop.get("The Service Company - Dayton (D)"), 1);
    assert.equal(byShop.get("The Service Company - Greenville (G)"), 17);
    assert.equal(byShop.get("The Service Company - Springfield (S)"), undefined);
    assert.equal(byShop.get("The Service Company - Columbus (CL)"), undefined);
    assert.equal(byShop.get("The Service Company-Mobile Units (M)"), undefined);
    const travis = file.rows.filter((record) => record.employee === "Travis Hess");
    assert.equal(travis.length, 1);
    assert.equal(travis[0]?.clock_in, "12:00:00AM 11/21/2026");
    assert.equal(travis[0]?.clock_out, "12:00:00AM 11/22/2026");
    assert.equal(travis[0]?.hours, 24);
    assert.equal(travis[0]?.clock_in_activity, "Inactive");
    assert.equal(travis[0]?.so_complaint, "");
    assert.ok(travis[0]?.shop.includes("Covington"));
    const jacob = file.rows.filter((record) => record.employee === "Jacob Griffith");
    assert.equal(jacob.length, 1);
    assert.equal(jacob[0]?.clock_in, "12:00:00AM 11/21/2026");
    assert.equal(jacob[0]?.clock_out, "12:00:00AM 11/22/2026");
    assert.equal(jacob[0]?.hours, 24);
    assert.equal(jacob[0]?.clock_in_activity, "Inactive");
    assert.equal(jacob[0]?.so_complaint, "");
    assert.ok(jacob[0]?.shop.includes("Dayton"));
    const overnight = file.rows.filter((record) => record.clock_out.includes("11/22/2026") || record.clock_in.includes("11/22/2026"));
    assert.deepEqual(
      overnight.map((record) => record.employee),
      ["Travis Hess", "Jacob Griffith"],
    );
    const absent = ["Thomas Flora", "James Benedict", "Isaac Stockslager", "Kevin Neal", "Jimmy Shinkle", "Jimmy Shinkle (Full User)", "Nate Graf"];
    assert.equal(
      file.rows.some((record) => absent.includes(record.employee)),
      false,
    );
    assert.equal(file.rows.filter((record) => record.employee === "Nathaniel Graf").length, 4);
    assert.equal(file.rows.filter((record) => record.hours === 0).length, 3);
    const open = file.rows.filter((record) => record.open_punch);
    assert.equal(open.length, 0);
    assert.equal(
      file.rows.some((record) => record.clock_in_activity !== "Inactive" || (record.clock_in_comment ?? "").length > 0),
      false,
    );
    const prefixes = new Set(
      file.rows.flatMap((record) => {
        const match = /^\s*([A-Za-z]{1,3})-/.exec(record.so_complaint);
        return match ? [match[1]] : [];
      }),
    );
    assert.deepEqual([...prefixes].sort(), ["C", "G"]);
    assert.equal(
      file.rows.some((record) => record.so_complaint.trim().length > 0 && !/^\s*[A-Za-z]{1,3}-/.test(record.so_complaint)),
      false,
    );
  });

  it("adds Saturday November 21 without replacing the earlier loaded days", () => {
    assert.equal(SEED.filter((report) => report.day === "2026-10-02").length, OCTOBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === "2026-10-03").length, OCTOBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === monday).length, OCTOBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesday).length, OCTOBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesday).length, OCTOBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursday).length, OCTOBER_8_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober9).length, OCTOBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober10).length, OCTOBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober12).length, OCTOBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober13).length, OCTOBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober14).length, OCTOBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober15).length, OCTOBER_15_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober16).length, OCTOBER_16_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober17).length, OCTOBER_17_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober19).length, OCTOBER_19_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober20).length, OCTOBER_20_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober21).length, OCTOBER_21_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober22).length, OCTOBER_22_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober23).length, OCTOBER_23_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober24).length, OCTOBER_24_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober26).length, OCTOBER_26_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober27).length, OCTOBER_27_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober28).length, OCTOBER_28_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober29).length, OCTOBER_29_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober30).length, OCTOBER_30_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober31).length, OCTOBER_31_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember2).length, NOVEMBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember3).length, NOVEMBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember4).length, NOVEMBER_4_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember5).length, NOVEMBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember6).length, NOVEMBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayNovember7).length, NOVEMBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember9).length, NOVEMBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember10).length, NOVEMBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember11).length, NOVEMBER_11_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember12).length, NOVEMBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember13).length, NOVEMBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayNovember14).length, NOVEMBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember16).length, NOVEMBER_16_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember17).length, NOVEMBER_17_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember18).length, NOVEMBER_18_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember19).length, NOVEMBER_19_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember20).length, NOVEMBER_20_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayNovember21).length, NOVEMBER_21_REPORTS.length);
    assert.equal(SEED.some((report) => report.day === "2026-10-11"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-18"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-25"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-01"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-08"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-15"), false);
  });

  it("builds Saturday November 21 for the shops with service-order time, without foremen, the placeholders, or zero-SO techs", () => {
    assert.deepEqual(
      NOVEMBER_21_REPORTS.map((report) => report.shopId),
      ["covington", "greenville"],
    );
    assert.ok(NOVEMBER_21_REPORTS.every((report) => report.day === saturdayNovember21));
    assert.deepEqual(namesOn(NOVEMBER_21_REPORTS, "covington"), ["Dane Shelton", "Kody Peters", "Nathaniel Graf"]);
    assert.deepEqual(namesOn(NOVEMBER_21_REPORTS, "greenville"), ["Gage Wills", "Jack Eversole"]);
    assert.equal(namesOn(NOVEMBER_21_REPORTS, "dayton").length, 0);
    assert.equal(namesOn(NOVEMBER_21_REPORTS, "springfield").length, 0);
    assert.equal(namesOn(NOVEMBER_21_REPORTS, "columbus").length, 0);
    assert.equal(namesOn(NOVEMBER_21_REPORTS, "mobile").length, 0);
    const techs = NOVEMBER_21_REPORTS.flatMap((report) => report.technicians);
    assert.equal(techs.length, 5);
    const dropped = ["Thomas Flora", "James Benedict", "Isaac Stockslager", "Kevin Neal", "Travis Hess", "Jacob Griffith", "Jimmy Shinkle"];
    assert.equal(
      techs.some((tech) => dropped.includes(tech.name)),
      false,
    );
    assert.deepEqual(
      techs.filter((tech) => tech.clockedHours >= 14).map((tech) => tech.id),
      [],
    );
    assert.equal(techs.every((tech) => tech.foreignCoveredHours == null), true);
    assert.deepEqual(
      Object.fromEntries(
        NOVEMBER_21_REPORTS.map((report) => [
          report.shopId,
          {
            techs: report.technicians.length,
            findings: report.findings.length,
            suggestions: requiredDecisionFindingIds(NOVEMBER_21_REPORTS, { day: report.day, shopId: report.shopId }).length,
          },
        ]),
      ),
      {
        covington: { techs: 3, findings: 20, suggestions: 1 },
        greenville: { techs: 2, findings: 20, suggestions: 5 },
      },
    );
    const kody = techs.find((tech) => tech.id === "kody-peters");
    assert.equal(kody?.shopId, "covington");
    assert.equal(kody?.clockedHours, 6.19);
    assert.equal(kody?.soHours, 6.16);
    const nate = techs.find((tech) => tech.id === "nathaniel-graf");
    assert.equal(nate?.name, "Nathaniel Graf");
    assert.equal(nate?.shopId, "covington");
    assert.equal(nate?.clockedHours, 3.06);
    assert.equal(nate?.soHours, 2.98);
    assert.equal(techs.some((tech) => tech.id === "nate-graf"), false);
    const dane = techs.find((tech) => tech.id === "dane-shelton");
    assert.equal(dane?.shopId, "covington");
    assert.equal(dane?.clockedHours, 4.66);
    assert.equal(dane?.soHours, 4.63);
    const jack = techs.find((tech) => tech.id === "jack-eversole");
    assert.equal(jack?.shopId, "greenville");
    assert.equal(jack?.clockedHours, 4.1);
    assert.equal(jack?.soHours, 3.69);
    const gage = techs.find((tech) => tech.id === "gage-wills");
    assert.equal(gage?.shopId, "greenville");
    assert.equal(gage?.clockedHours, 3.96);
    assert.equal(gage?.soHours, 3.68);
    assert.equal(techs.some((tech) => tech.id === "jimmy-shinkle" || tech.id === "jimmy-shinkle-full-user"), false);
    assert.equal(
      techs.every((tech) => tech.clockedHours <= (kody?.clockedHours ?? 0)),
      true,
    );
    assert.equal(
      NOVEMBER_21_REPORTS.some((report) => report.findings.some((finding) => finding.minutes >= 24 * 60)),
      false,
    );
    assert.equal(
      NOVEMBER_21_REPORTS.flatMap((report) => report.findings).filter((finding) => finding.forgotClockOut).length,
      0,
    );
    assertReportShape(NOVEMBER_21_REPORTS);
  });

  it("suggests Nathaniel Graf’s three-minute gap and the Greenville gaps, and leaves Kody Peters and Dane Shelton off the suggestion list", () => {
    assert.equal(
      NOVEMBER_21_REPORTS.some((report) => report.technicians.some((tech) => tech.id === "travis-hess" || tech.id === "jacob-griffith" || tech.id === "thomas-flora" || tech.id === "kevin-neal" || tech.id === "james-benedict" || tech.id === "isaac-stockslager" || tech.id === "jimmy-shinkle")),
      false,
    );
    assert.equal(
      NOVEMBER_21_REPORTS.some((report) => report.shopId === "dayton" || report.shopId === "springfield" || report.shopId === "columbus" || report.shopId === "mobile"),
      false,
    );
    const multiShop = NOVEMBER_21_REPORTS.flatMap((report) => report.technicians.map((tech) => tech.name));
    assert.equal(new Set(multiShop).size, multiShop.length);
    const covington = NOVEMBER_21_REPORTS.find((report) => report.shopId === "covington");
    const nateGap = covington?.findings.find((finding) => finding.id === "2026-11-21-covington-nathaniel-graf-04");
    assert.equal(nateGap?.start, "10:08");
    assert.equal(nateGap?.end, "10:11");
    assert.equal(nateGap?.minutes, 3);
    assert.equal(nateGap?.recommendation?.orderId, "C-92088");
    assert.equal(
      nateGap?.recommendation?.summary,
      "Keep C-92088 CUSTOMER REQUEST TO HAVE  ... until 10:11 AM. The timesheet has no service order on this stretch.",
    );
    assert.equal(
      covington?.findings.some((finding) => (finding.techId === "kody-peters" || finding.techId === "dane-shelton") && (finding.nonPro || finding.recommendation)),
      false,
    );
    const greenville = NOVEMBER_21_REPORTS.find((report) => report.shopId === "greenville");
    const jackStart = greenville?.findings.find((finding) => finding.id === "2026-11-21-greenville-jack-eversole-01");
    assert.equal(jackStart?.start, "07:02");
    assert.equal(jackStart?.end, "07:14");
    assert.equal(jackStart?.minutes, 12);
    assert.equal(jackStart?.recommendation?.orderId, "G-91595");
    assert.equal(
      jackStart?.recommendation?.summary,
      "Start G-91595 11/21 - LFD Wheel Seal Re ... at 7:02 AM instead of 7:14 AM. The timesheet has no service order on this stretch.",
    );
    const jackEnd = greenville?.findings.find((finding) => finding.id === "2026-11-21-greenville-jack-eversole-06");
    assert.equal(jackEnd?.start, "10:56");
    assert.equal(jackEnd?.end, "11:08");
    assert.equal(jackEnd?.minutes, 12);
    assert.equal(jackEnd?.recommendation?.orderId, "G-91856");
    assert.equal(
      jackEnd?.recommendation?.summary,
      "Keep G-91856 11/21 - Federal Inspectio ... until 11:08 AM. The timesheet has no service order on this stretch.",
    );
    const gageOne = greenville?.findings.find((finding) => finding.id === "2026-11-21-greenville-gage-wills-09");
    assert.equal(gageOne?.start, "10:08");
    assert.equal(gageOne?.end, "10:09");
    assert.equal(gageOne?.minutes, 1);
    assert.equal(gageOne?.recommendation?.orderId, "G-91595");
    const gageTwo = greenville?.findings.find((finding) => finding.id === "2026-11-21-greenville-gage-wills-11");
    assert.equal(gageTwo?.start, "10:10");
    assert.equal(gageTwo?.end, "10:12");
    assert.equal(gageTwo?.minutes, 2);
    assert.equal(gageTwo?.recommendation?.orderId, "G-91595");
    const gageTail = greenville?.findings.find((finding) => finding.id === "2026-11-21-greenville-gage-wills-13");
    assert.equal(gageTail?.start, "10:42");
    assert.equal(gageTail?.end, "10:55");
    assert.equal(gageTail?.minutes, 13);
    assert.equal(gageTail?.recommendation?.orderId, "G-91595");
    assert.equal(
      gageTail?.recommendation?.summary,
      "Start G-91595 Rotate Drive Tires in an  ... at 10:42 AM instead of 10:55 AM. The timesheet has no service order on this stretch.",
    );
    assert.equal(NOVEMBER_21_REPORTS.some((report) => report.findings.some((finding) => finding.nonPro)), false);
    assert.deepEqual(requiredDecisionFindingIds(NOVEMBER_21_REPORTS, { day: saturdayNovember21, shopId: "covington" }), [
      "2026-11-21-covington-nathaniel-graf-04",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(NOVEMBER_21_REPORTS, { day: saturdayNovember21, shopId: "greenville" }), [
      "2026-11-21-greenville-jack-eversole-01",
      "2026-11-21-greenville-jack-eversole-06",
      "2026-11-21-greenville-gage-wills-09",
      "2026-11-21-greenville-gage-wills-11",
      "2026-11-21-greenville-gage-wills-13",
    ]);
  });
});

describe("November 23 download", () => {
  it("keeps the Monday November 23 Details List download, including the 24-hour placeholders", () => {
    const csv = readFileSync("data/fullbay-timesheets/timesheets-download-2026-11-23.csv", "utf8");
    assert.equal(csv, MONDAY_NOVEMBER_23_DETAILS_CSV);
    const file = parseDetailsListCsv(csv, mondayNovember23);
    assert.equal(file.date, mondayNovember23);
    assert.equal(file.rows.length, 356);
    const byShop = new Map<string, number>();
    for (const record of file.rows) byShop.set(record.shop, (byShop.get(record.shop) ?? 0) + 1);
    assert.equal(byShop.get("The Service Company - Covington (C)"), 112);
    assert.equal(byShop.get("The Service Company - Greenville (G)"), 92);
    assert.equal(byShop.get("The Service Company - Dayton (D)"), 73);
    assert.equal(byShop.get("The Service Company - Springfield (S)"), 51);
    assert.equal(byShop.get("The Service Company - Columbus (CL)"), 28);
    assert.equal(byShop.get("The Service Company-Mobile Units (M)"), undefined);
    const travis = file.rows.filter((record) => record.employee === "Travis Hess");
    assert.equal(travis.length, 1);
    assert.equal(travis[0]?.clock_in, "12:00:00AM 11/23/2026");
    assert.equal(travis[0]?.clock_out, "12:00:00AM 11/24/2026");
    assert.equal(travis[0]?.hours, 24);
    assert.equal(travis[0]?.clock_in_activity, "Inactive");
    assert.equal(travis[0]?.so_complaint, "");
    assert.ok(travis[0]?.shop.includes("Covington"));
    const jacob = file.rows.filter((record) => record.employee === "Jacob Griffith");
    assert.equal(jacob.length, 1);
    assert.equal(jacob[0]?.clock_in, "12:00:00AM 11/23/2026");
    assert.equal(jacob[0]?.clock_out, "12:00:00AM 11/24/2026");
    assert.equal(jacob[0]?.hours, 24);
    assert.equal(jacob[0]?.clock_in_activity, "Inactive");
    assert.equal(jacob[0]?.so_complaint, "");
    assert.ok(jacob[0]?.shop.includes("Dayton"));
    const overnight = file.rows.filter((record) => record.clock_out.includes("11/24/2026") || record.clock_in.includes("11/24/2026"));
    assert.deepEqual(
      overnight.map((record) => record.employee),
      ["Travis Hess", "Jacob Griffith"],
    );
    const absent = ["James Benedict", "Isaac Stockslager", "Jimmy Shinkle (Full User)", "Nate Graf", "Kody Peters"];
    assert.equal(
      file.rows.some((record) => absent.includes(record.employee)),
      false,
    );
    assert.equal(file.rows.filter((record) => record.employee === "Nathaniel Graf").length, 7);
    assert.equal(file.rows.filter((record) => record.employee === "Jimmy Shinkle").length, 4);
    assert.equal(file.rows.filter((record) => record.employee === "Matthew Brookey").length, 13);
    assert.equal(file.rows.filter((record) => record.employee === "Kevin Neal").length, 2);
    assert.equal(file.rows.filter((record) => record.employee === "Thomas Flora").length, 5);
    assert.equal(file.rows.filter((record) => record.hours === 0).length, 27);
    assert.equal(file.rows.filter((record) => record.open_punch).length, 0);
    assert.equal(
      file.rows.filter((record) => record.clock_in_activity !== "Inactive").length,
      9,
    );
    const prefixes = new Set(
      file.rows.flatMap((record) => {
        const match = /^\s*([A-Za-z]{1,3})-/.exec(record.so_complaint);
        return match ? [match[1]] : [];
      }),
    );
    assert.deepEqual([...prefixes].sort(), ["C", "CL", "D", "G", "S"]);
    assert.equal(
      file.rows.some((record) => record.so_complaint.trim().length > 0 && !/^\s*[A-Za-z]{1,3}-/.test(record.so_complaint)),
      false,
    );
  });

  it("adds Monday November 23 without replacing the earlier loaded days", () => {
    assert.equal(SEED.filter((report) => report.day === "2026-10-02").length, OCTOBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === "2026-10-03").length, OCTOBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === monday).length, OCTOBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesday).length, OCTOBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesday).length, OCTOBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursday).length, OCTOBER_8_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober9).length, OCTOBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober10).length, OCTOBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober12).length, OCTOBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober13).length, OCTOBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober14).length, OCTOBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober15).length, OCTOBER_15_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober16).length, OCTOBER_16_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober17).length, OCTOBER_17_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober19).length, OCTOBER_19_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober20).length, OCTOBER_20_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober21).length, OCTOBER_21_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober22).length, OCTOBER_22_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober23).length, OCTOBER_23_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober24).length, OCTOBER_24_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober26).length, OCTOBER_26_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober27).length, OCTOBER_27_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober28).length, OCTOBER_28_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober29).length, OCTOBER_29_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober30).length, OCTOBER_30_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober31).length, OCTOBER_31_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember2).length, NOVEMBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember3).length, NOVEMBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember4).length, NOVEMBER_4_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember5).length, NOVEMBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember6).length, NOVEMBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayNovember7).length, NOVEMBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember9).length, NOVEMBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember10).length, NOVEMBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember11).length, NOVEMBER_11_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember12).length, NOVEMBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember13).length, NOVEMBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayNovember14).length, NOVEMBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember16).length, NOVEMBER_16_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember17).length, NOVEMBER_17_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember18).length, NOVEMBER_18_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember19).length, NOVEMBER_19_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember20).length, NOVEMBER_20_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayNovember21).length, NOVEMBER_21_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember23).length, NOVEMBER_23_REPORTS.length);
    assert.equal(SEED.some((report) => report.day === "2026-10-11"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-18"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-25"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-01"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-08"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-15"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-22"), false);
  });

  it("builds Monday November 23 for the shops with service-order time, without foremen, the placeholders, or zero-SO techs", () => {
    assert.deepEqual(
      NOVEMBER_23_REPORTS.map((report) => report.shopId),
      ["dayton", "covington", "greenville", "springfield", "columbus"],
    );
    assert.ok(NOVEMBER_23_REPORTS.every((report) => report.day === mondayNovember23));
    assert.deepEqual(namesOn(NOVEMBER_23_REPORTS, "dayton"), ["Brayden Mapp", "Chris Clark", "Colby Purvis", "Cole Lozan", "Jeff Haney", "Tanveer Dhaliwal", "Zach Spencer"]);
    assert.deepEqual(namesOn(NOVEMBER_23_REPORTS, "covington"), ["Anthony Montgomery", "Cline Wirick", "Dane Shelton", "Joe Hueber", "Matthew Brookey", "Nathaniel Graf", "Oliver Todd"]);
    assert.deepEqual(namesOn(NOVEMBER_23_REPORTS, "greenville"), ["Cody Kester", "David Johnson", "Gage Wills", "Jack Eversole", "Kyle Hickman", "Paul Henry", "Seth Wogoman"]);
    assert.deepEqual(namesOn(NOVEMBER_23_REPORTS, "springfield"), ["Chris Queary", "John Spichty", "Mike Wooten"]);
    assert.deepEqual(namesOn(NOVEMBER_23_REPORTS, "columbus"), ["Derek Roby", "Griffin Davis", "Stephen Hill"]);
    assert.equal(namesOn(NOVEMBER_23_REPORTS, "mobile").length, 0);
    const techs = NOVEMBER_23_REPORTS.flatMap((report) => report.technicians);
    assert.equal(techs.length, 27);
    const dropped = ["Thomas Flora", "James Benedict", "Isaac Stockslager", "Kevin Neal", "Jimmy Shinkle", "Travis Hess", "Jacob Griffith"];
    assert.equal(
      techs.some((tech) => dropped.includes(tech.name)),
      false,
    );
    assert.deepEqual(
      techs.filter((tech) => tech.clockedHours >= 14).map((tech) => tech.id),
      [],
    );
    assert.equal(techs.every((tech) => tech.foreignCoveredHours == null), true);
    assert.deepEqual(
      Object.fromEntries(
        NOVEMBER_23_REPORTS.map((report) => [
          report.shopId,
          {
            techs: report.technicians.length,
            findings: report.findings.length,
            suggestions: requiredDecisionFindingIds(NOVEMBER_23_REPORTS, { day: report.day, shopId: report.shopId }).length,
          },
        ]),
      ),
      {
        dayton: { techs: 7, findings: 65, suggestions: 6 },
        covington: { techs: 7, findings: 113, suggestions: 12 },
        greenville: { techs: 7, findings: 86, suggestions: 10 },
        springfield: { techs: 3, findings: 53, suggestions: 8 },
        columbus: { techs: 3, findings: 25, suggestions: 0 },
      },
    );
    const hours = Object.fromEntries(techs.map((tech) => [tech.id, [tech.clockedHours, tech.soHours]]));
    assert.deepEqual(hours, {
      "brayden-mapp": [9.04, 8.77],
      "cole-lozan": [8.69, 8.68],
      "chris-clark": [8.36, 8.12],
      "colby-purvis": [9.04, 9.05],
      "tanveer-dhaliwal": [5.13, 5.12],
      "jeff-haney": [9.02, 7.79],
      "zach-spencer": [9.11, 8.95],
      "joe-hueber": [9.03, 8.94],
      "matthew-brookey": [9.1, 3.91],
      "dane-shelton": [9.08, 9.06],
      "oliver-todd": [9.04, 8.74],
      "nathaniel-graf": [8.92, 8.92],
      "anthony-montgomery": [9.03, 8.98],
      "cline-wirick": [8.72, 8.71],
      "david-johnson": [6.93, 6.66],
      "gage-wills": [8.93, 8.9],
      "kyle-hickman": [8.77, 7.79],
      "jack-eversole": [9.03, 8.41],
      "seth-wogoman": [7.96, 6.89],
      "cody-kester": [8.74, 8.68],
      "paul-henry": [4.66, 3.96],
      "mike-wooten": [10.13, 8.88],
      "chris-queary": [8.06, 7.93],
      "john-spichty": [8.57, 7.42],
      "griffin-davis": [9.5, 9.49],
      "derek-roby": [9.25, 9.22],
      "stephen-hill": [9.34, 9.3],
    });
    const nate = techs.find((tech) => tech.id === "nathaniel-graf");
    assert.equal(nate?.name, "Nathaniel Graf");
    assert.equal(nate?.shopId, "covington");
    assert.equal(techs.some((tech) => tech.id === "nate-graf"), false);
    assert.equal(techs.some((tech) => tech.id === "jimmy-shinkle-full-user"), false);
    const mike = techs.find((tech) => tech.id === "mike-wooten");
    assert.equal(
      techs.every((tech) => tech.clockedHours <= (mike?.clockedHours ?? 0)),
      true,
    );
    assert.equal(
      NOVEMBER_23_REPORTS.some((report) => report.findings.some((finding) => finding.minutes >= 24 * 60)),
      false,
    );
    assert.equal(
      NOVEMBER_23_REPORTS.flatMap((report) => report.findings).filter((finding) => finding.forgotClockOut).length,
      0,
    );
    const names = techs.map((tech) => tech.name);
    assert.equal(new Set(names).size, names.length);
    assertReportShape(NOVEMBER_23_REPORTS);
  });

  it("suggests the uncovered stretches and the Non-Pro reviews, and leaves Columbus and the covered Non-Pro punches off the suggestion list", () => {
    assert.equal(
      NOVEMBER_23_REPORTS.some((report) => report.technicians.some((tech) => tech.id === "travis-hess" || tech.id === "jacob-griffith" || tech.id === "thomas-flora" || tech.id === "kevin-neal" || tech.id === "james-benedict" || tech.id === "isaac-stockslager" || tech.id === "jimmy-shinkle")),
      false,
    );
    assert.equal(
      NOVEMBER_23_REPORTS.some((report) => report.shopId === "mobile"),
      false,
    );
    const dayton = NOVEMBER_23_REPORTS.find((report) => report.shopId === "dayton");
    const jeffMeeting = dayton?.findings.find((finding) => finding.id === "2026-11-23-dayton-jeff-haney-01");
    assert.equal(jeffMeeting?.nonPro != null, true);
    assert.equal(jeffMeeting?.start, "07:07");
    assert.equal(jeffMeeting?.end, "07:40");
    assert.equal(jeffMeeting?.minutes, 33);
    assert.equal(jeffMeeting?.recommendation, null);
    const jeffCovered = dayton?.findings.find((finding) => finding.id === "2026-11-23-dayton-jeff-haney-05");
    assert.equal(jeffCovered?.notAGap, true);
    assert.equal(jeffCovered?.nonPro, undefined);
    assert.equal(jeffCovered?.suggested, "Covered by Non-Pro. No edit.");
    const covington = NOVEMBER_23_REPORTS.find((report) => report.shopId === "covington");
    const matthewNonPro = covington?.findings.find((finding) => finding.id === "2026-11-23-covington-matthew-brookey-01");
    assert.equal(matthewNonPro?.techId, "matthew-brookey");
    assert.equal(matthewNonPro?.start, "07:00");
    assert.equal(matthewNonPro?.end, "11:29");
    assert.equal(matthewNonPro?.minutes, 269);
    assert.equal(matthewNonPro?.nonPro != null, true);
    assert.equal(matthewNonPro?.detail, "Clocked. Activity: Normal Non Pro. No service order on this punch.");
    assert.equal(
      covington?.findings.some((finding) => finding.techId === "nathaniel-graf" && (finding.nonPro || finding.recommendation)),
      false,
    );
    const greenville = NOVEMBER_23_REPORTS.find((report) => report.shopId === "greenville");
    const kyleClean = greenville?.findings.find((finding) => finding.id === "2026-11-23-greenville-kyle-hickman-23");
    assert.equal(kyleClean?.start, "16:38");
    assert.equal(kyleClean?.end, "16:42");
    assert.equal(kyleClean?.minutes, 4);
    assert.equal(kyleClean?.nonPro != null, true);
    assert.equal(kyleClean?.detail, "Clocked. Activity: Normal Non Pro. No service order on this punch. Clock In Comment: “clean up”.");
    const kyleCovered = greenville?.findings.find((finding) => finding.id === "2026-11-23-greenville-kyle-hickman-12");
    assert.equal(kyleCovered?.notAGap, true);
    assert.equal(kyleCovered?.suggested, "Covered by Non-Pro. No edit.");
    const sethCovered = greenville?.findings.find((finding) => finding.id === "2026-11-23-greenville-seth-wogoman-02");
    assert.equal(sethCovered?.notAGap, true);
    assert.equal(sethCovered?.minutes, 62);
    const paulPit = greenville?.findings.find((finding) => finding.id === "2026-11-23-greenville-paul-henry-05");
    assert.equal(paulPit?.start, "14:55");
    assert.equal(paulPit?.end, "15:36");
    assert.equal(paulPit?.minutes, 41);
    assert.equal(paulPit?.nonPro != null, true);
    const springfield = NOVEMBER_23_REPORTS.find((report) => report.shopId === "springfield");
    const johnNonPro = springfield?.findings.find((finding) => finding.id === "2026-11-23-springfield-john-spichty-10");
    assert.equal(johnNonPro?.minutes, 5);
    assert.equal(johnNonPro?.nonPro != null, true);
    const johnCovered = springfield?.findings.find((finding) => finding.id === "2026-11-23-springfield-john-spichty-12");
    assert.equal(johnCovered?.notAGap, true);
    assert.equal(johnCovered?.minutes, 43);
    assert.deepEqual(requiredDecisionFindingIds(NOVEMBER_23_REPORTS, { day: mondayNovember23, shopId: "dayton" }), [
      "2026-11-23-dayton-brayden-mapp-09",
      "2026-11-23-dayton-brayden-mapp-12",
      "2026-11-23-dayton-brayden-mapp-14",
      "2026-11-23-dayton-chris-clark-05",
      "2026-11-23-dayton-jeff-haney-01",
      "2026-11-23-dayton-zach-spencer-08",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(NOVEMBER_23_REPORTS, { day: mondayNovember23, shopId: "covington" }), [
      "2026-11-23-covington-joe-hueber-23",
      "2026-11-23-covington-matthew-brookey-01",
      "2026-11-23-covington-matthew-brookey-07",
      "2026-11-23-covington-matthew-brookey-11",
      "2026-11-23-covington-matthew-brookey-13",
      "2026-11-23-covington-matthew-brookey-15",
      "2026-11-23-covington-oliver-todd-01",
      "2026-11-23-covington-oliver-todd-17",
      "2026-11-23-covington-oliver-todd-26",
      "2026-11-23-covington-oliver-todd-32",
      "2026-11-23-covington-anthony-montgomery-01",
      "2026-11-23-covington-anthony-montgomery-03",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(NOVEMBER_23_REPORTS, { day: mondayNovember23, shopId: "greenville" }), [
      "2026-11-23-greenville-david-johnson-04",
      "2026-11-23-greenville-kyle-hickman-03",
      "2026-11-23-greenville-kyle-hickman-22",
      "2026-11-23-greenville-kyle-hickman-23",
      "2026-11-23-greenville-jack-eversole-01",
      "2026-11-23-greenville-jack-eversole-03",
      "2026-11-23-greenville-jack-eversole-07",
      "2026-11-23-greenville-jack-eversole-09",
      "2026-11-23-greenville-cody-kester-10",
      "2026-11-23-greenville-paul-henry-05",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(NOVEMBER_23_REPORTS, { day: mondayNovember23, shopId: "springfield" }), [
      "2026-11-23-springfield-mike-wooten-02",
      "2026-11-23-springfield-mike-wooten-05",
      "2026-11-23-springfield-mike-wooten-19",
      "2026-11-23-springfield-chris-queary-01",
      "2026-11-23-springfield-john-spichty-02",
      "2026-11-23-springfield-john-spichty-05",
      "2026-11-23-springfield-john-spichty-09",
      "2026-11-23-springfield-john-spichty-10",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(NOVEMBER_23_REPORTS, { day: mondayNovember23, shopId: "columbus" }), []);
    assert.deepEqual(requiredDecisionFindingIds(NOVEMBER_23_REPORTS, { day: mondayNovember23, shopId: "mobile" }), []);
  });
});

describe("November 24 download", () => {
  it("keeps the Tuesday November 24 Details List download, including the 24-hour placeholders", () => {
    const csv = readFileSync("data/fullbay-timesheets/timesheets-download-2026-11-24.csv", "utf8");
    assert.equal(csv, TUESDAY_NOVEMBER_24_DETAILS_CSV);
    const file = parseDetailsListCsv(csv, tuesdayNovember24);
    assert.equal(file.date, tuesdayNovember24);
    assert.equal(file.rows.length, 400);
    const byShop = new Map<string, number>();
    for (const record of file.rows) byShop.set(record.shop, (byShop.get(record.shop) ?? 0) + 1);
    assert.equal(byShop.get("The Service Company - Greenville (G)"), 128);
    assert.equal(byShop.get("The Service Company - Dayton (D)"), 111);
    assert.equal(byShop.get("The Service Company - Covington (C)"), 95);
    assert.equal(byShop.get("The Service Company - Springfield (S)"), 38);
    assert.equal(byShop.get("The Service Company - Columbus (CL)"), 28);
    assert.equal(byShop.get("The Service Company-Mobile Units (M)"), undefined);
    const travis = file.rows.filter((record) => record.employee === "Travis Hess");
    assert.equal(travis.length, 1);
    assert.equal(travis[0]?.clock_in, "12:00:00AM 11/24/2026");
    assert.equal(travis[0]?.clock_out, "12:00:00AM 11/25/2026");
    assert.equal(travis[0]?.hours, 24);
    assert.equal(travis[0]?.clock_in_activity, "Inactive");
    assert.equal(travis[0]?.so_complaint, "");
    assert.ok(travis[0]?.shop.includes("Covington"));
    const jacob = file.rows.filter((record) => record.employee === "Jacob Griffith");
    assert.equal(jacob.length, 1);
    assert.equal(jacob[0]?.clock_in, "12:00:00AM 11/24/2026");
    assert.equal(jacob[0]?.clock_out, "12:00:00AM 11/25/2026");
    assert.equal(jacob[0]?.hours, 24);
    assert.equal(jacob[0]?.clock_in_activity, "Inactive");
    assert.equal(jacob[0]?.so_complaint, "");
    assert.ok(jacob[0]?.shop.includes("Dayton"));
    const overnight = file.rows.filter((record) => record.clock_out.includes("11/25/2026") || record.clock_in.includes("11/25/2026"));
    assert.deepEqual(
      overnight.map((record) => record.employee),
      ["Travis Hess", "Jacob Griffith"],
    );
    const absent = ["James Benedict", "Isaac Stockslager", "Jimmy Shinkle (Full User)", "Nate Graf"];
    assert.equal(
      file.rows.some((record) => absent.includes(record.employee)),
      false,
    );
    assert.equal(file.rows.filter((record) => record.employee === "Nathaniel Graf").length, 4);
    assert.equal(file.rows.filter((record) => record.employee === "Jimmy Shinkle").length, 4);
    assert.equal(file.rows.filter((record) => record.employee === "Matthew Brookey").length, 12);
    assert.equal(file.rows.filter((record) => record.employee === "Kody Peters").length, 12);
    assert.equal(file.rows.filter((record) => record.employee === "Kevin Neal").length, 2);
    assert.equal(file.rows.filter((record) => record.employee === "Thomas Flora").length, 9);
    assert.equal(file.rows.filter((record) => record.employee === "Cody Kester" && record.shop.includes("Dayton")).length, 1);
    assert.equal(file.rows.filter((record) => record.hours === 0).length, 23);
    assert.equal(file.rows.filter((record) => record.open_punch).length, 0);
    assert.equal(
      file.rows.filter((record) => record.clock_in_activity !== "Inactive").length,
      22,
    );
    const prefixes = new Set(
      file.rows.flatMap((record) => {
        const match = /^\s*([A-Za-z]{1,3})-/.exec(record.so_complaint);
        return match ? [match[1]] : [];
      }),
    );
    assert.deepEqual([...prefixes].sort(), ["C", "CL", "D", "G", "S"]);
    assert.equal(
      file.rows.some((record) => record.so_complaint.trim().length > 0 && !/^\s*[A-Za-z]{1,3}-/.test(record.so_complaint)),
      false,
    );
  });

  it("adds Tuesday November 24 without replacing the earlier loaded days", () => {
    assert.equal(SEED.filter((report) => report.day === "2026-10-02").length, OCTOBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === "2026-10-03").length, OCTOBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === monday).length, OCTOBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesday).length, OCTOBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesday).length, OCTOBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursday).length, OCTOBER_8_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober9).length, OCTOBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober10).length, OCTOBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober12).length, OCTOBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober13).length, OCTOBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober14).length, OCTOBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober15).length, OCTOBER_15_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober16).length, OCTOBER_16_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober17).length, OCTOBER_17_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober19).length, OCTOBER_19_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober20).length, OCTOBER_20_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober21).length, OCTOBER_21_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober22).length, OCTOBER_22_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober23).length, OCTOBER_23_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober24).length, OCTOBER_24_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober26).length, OCTOBER_26_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober27).length, OCTOBER_27_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober28).length, OCTOBER_28_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober29).length, OCTOBER_29_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober30).length, OCTOBER_30_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober31).length, OCTOBER_31_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember2).length, NOVEMBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember3).length, NOVEMBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember4).length, NOVEMBER_4_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember5).length, NOVEMBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember6).length, NOVEMBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayNovember7).length, NOVEMBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember9).length, NOVEMBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember10).length, NOVEMBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember11).length, NOVEMBER_11_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember12).length, NOVEMBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember13).length, NOVEMBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayNovember14).length, NOVEMBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember16).length, NOVEMBER_16_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember17).length, NOVEMBER_17_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember18).length, NOVEMBER_18_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember19).length, NOVEMBER_19_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember20).length, NOVEMBER_20_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayNovember21).length, NOVEMBER_21_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember23).length, NOVEMBER_23_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember24).length, NOVEMBER_24_REPORTS.length);
    assert.equal(SEED.some((report) => report.day === "2026-10-11"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-18"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-25"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-01"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-08"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-15"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-22"), false);
  });

  it("builds Tuesday November 24 for the shops with service-order time, without foremen, the placeholders, or zero-SO techs", () => {
    assert.deepEqual(
      NOVEMBER_24_REPORTS.map((report) => report.shopId),
      ["dayton", "covington", "greenville", "springfield", "columbus"],
    );
    assert.ok(NOVEMBER_24_REPORTS.every((report) => report.day === tuesdayNovember24));
    assert.deepEqual(namesOn(NOVEMBER_24_REPORTS, "dayton"), ["Brayden Mapp", "Chris Clark", "Cody Kester", "Colby Purvis", "Cole Lozan", "Jeff Haney", "Tanveer Dhaliwal", "Zach Spencer"]);
    assert.deepEqual(namesOn(NOVEMBER_24_REPORTS, "covington"), ["Anthony Montgomery", "Cline Wirick", "Dane Shelton", "Joe Hueber", "Kody Peters", "Matthew Brookey", "Nathaniel Graf", "Oliver Todd"]);
    assert.deepEqual(namesOn(NOVEMBER_24_REPORTS, "greenville"), ["Cody Kester", "David Johnson", "Gage Wills", "Jack Eversole", "Kyle Hickman", "Paul Henry", "Seth Wogoman"]);
    assert.deepEqual(namesOn(NOVEMBER_24_REPORTS, "springfield"), ["Chris Queary", "John Spichty", "Mike Wooten"]);
    assert.deepEqual(namesOn(NOVEMBER_24_REPORTS, "columbus"), ["Derek Roby", "Griffin Davis", "Stephen Hill"]);
    assert.equal(namesOn(NOVEMBER_24_REPORTS, "mobile").length, 0);
    const techs = NOVEMBER_24_REPORTS.flatMap((report) => report.technicians);
    assert.equal(techs.length, 29);
    const dropped = ["Thomas Flora", "James Benedict", "Isaac Stockslager", "Kevin Neal", "Jimmy Shinkle", "Travis Hess", "Jacob Griffith"];
    assert.equal(
      techs.some((tech) => dropped.includes(tech.name)),
      false,
    );
    assert.deepEqual(
      techs.filter((tech) => tech.clockedHours >= 14).map((tech) => tech.id),
      [],
    );
    assert.deepEqual(
      techs.filter((tech) => tech.foreignCoveredHours != null).map((tech) => [tech.shopId, tech.id, tech.foreignCoveredHours]),
      [["greenville", "cody-kester", 0.48]],
    );
    assert.deepEqual(
      Object.fromEntries(
        NOVEMBER_24_REPORTS.map((report) => [
          report.shopId,
          {
            techs: report.technicians.length,
            findings: report.findings.length,
            suggestions: requiredDecisionFindingIds(NOVEMBER_24_REPORTS, { day: report.day, shopId: report.shopId }).length,
          },
        ]),
      ),
      {
        dayton: { techs: 8, findings: 108, suggestions: 12 },
        covington: { techs: 8, findings: 92, suggestions: 10 },
        greenville: { techs: 7, findings: 110, suggestions: 7 },
        springfield: { techs: 3, findings: 38, suggestions: 10 },
        columbus: { techs: 3, findings: 25, suggestions: 0 },
      },
    );
    const hours = Object.fromEntries(techs.map((tech) => [`${tech.shopId}:${tech.id}`, [tech.clockedHours, tech.soHours]]));
    assert.deepEqual(hours, {
      "dayton:brayden-mapp": [9.05, 8.87],
      "dayton:cole-lozan": [9.31, 9.29],
      "dayton:chris-clark": [8.79, 7.58],
      "dayton:colby-purvis": [9.21, 9.16],
      "dayton:tanveer-dhaliwal": [9.04, 8.13],
      "dayton:jeff-haney": [9.77, 8.49],
      "dayton:zach-spencer": [8.73, 8.7],
      "dayton:cody-kester": [0.48, 0.48],
      "covington:joe-hueber": [9.03, 8.98],
      "covington:matthew-brookey": [9, 7.64],
      "covington:dane-shelton": [8.21, 8.2],
      "covington:oliver-todd": [8.67, 8.03],
      "covington:nathaniel-graf": [9.19, 6.38],
      "covington:anthony-montgomery": [9.2, 9.21],
      "covington:cline-wirick": [9.01, 8.79],
      "covington:kody-peters": [9.46, 9.15],
      "greenville:david-johnson": [8.99, 8.96],
      "greenville:gage-wills": [8.88, 8.5],
      "greenville:kyle-hickman": [7.41, 7.4],
      "greenville:jack-eversole": [8.81, 6.54],
      "greenville:seth-wogoman": [8.78, 6.27],
      "greenville:cody-kester": [8.29, 8.2],
      "greenville:paul-henry": [6.16, 5.44],
      "springfield:mike-wooten": [9.36, 9.34],
      "springfield:chris-queary": [9.71, 8.58],
      "springfield:john-spichty": [7.18, 2.26],
      "columbus:griffin-davis": [8.98, 8.95],
      "columbus:derek-roby": [9.11, 9.08],
      "columbus:stephen-hill": [9.51, 9.5],
    });
    const nate = techs.find((tech) => tech.id === "nathaniel-graf");
    assert.equal(nate?.name, "Nathaniel Graf");
    assert.equal(nate?.shopId, "covington");
    assert.equal(techs.some((tech) => tech.id === "nate-graf"), false);
    assert.equal(techs.some((tech) => tech.id === "jimmy-shinkle-full-user"), false);
    const jeff = techs.find((tech) => tech.id === "jeff-haney");
    assert.equal(
      techs.every((tech) => tech.clockedHours <= (jeff?.clockedHours ?? 0)),
      true,
    );
    assert.equal(
      NOVEMBER_24_REPORTS.some((report) => report.findings.some((finding) => finding.minutes >= 24 * 60)),
      false,
    );
    assert.equal(
      NOVEMBER_24_REPORTS.flatMap((report) => report.findings).filter((finding) => finding.forgotClockOut).length,
      0,
    );
    const duplicated = techs.map((tech) => tech.name).filter((name, index, all) => all.indexOf(name) !== index);
    assert.deepEqual(duplicated, ["Cody Kester"]);
    assertReportShape(NOVEMBER_24_REPORTS);
  });

  it("suggests the uncovered stretches and the Non-Pro reviews, and leaves Columbus and the covered Non-Pro punches off the suggestion list", () => {
    assert.equal(
      NOVEMBER_24_REPORTS.some((report) => report.technicians.some((tech) => tech.id === "travis-hess" || tech.id === "jacob-griffith" || tech.id === "thomas-flora" || tech.id === "kevin-neal" || tech.id === "james-benedict" || tech.id === "isaac-stockslager" || tech.id === "jimmy-shinkle")),
      false,
    );
    assert.equal(
      NOVEMBER_24_REPORTS.some((report) => report.shopId === "mobile"),
      false,
    );
    const dayton = NOVEMBER_24_REPORTS.find((report) => report.shopId === "dayton");
    const tanveerClean = dayton?.findings.find((finding) => finding.id === "2026-11-24-dayton-tanveer-dhaliwal-01");
    assert.equal(tanveerClean?.nonPro != null, true);
    assert.equal(tanveerClean?.start, "07:02");
    assert.equal(tanveerClean?.end, "07:18");
    assert.equal(tanveerClean?.minutes, 16);
    assert.equal(tanveerClean?.recommendation, null);
    assert.equal(tanveerClean?.detail, "Clocked. Activity: Normal Non Pro. No service order on this punch. Clock In Comment: “shop clean”.");
    const chrisMeeting = dayton?.findings.find((finding) => finding.id === "2026-11-24-dayton-chris-clark-06");
    assert.equal(chrisMeeting?.nonPro != null, true);
    assert.equal(chrisMeeting?.minutes, 29);
    assert.equal(chrisMeeting?.detail, "Clocked. Activity: Shop Meeting. No service order on this punch.");
    const covington = NOVEMBER_24_REPORTS.find((report) => report.shopId === "covington");
    const nateGap = covington?.findings.find((finding) => finding.id === "2026-11-24-covington-nathaniel-graf-01");
    assert.equal(nateGap?.techId, "nathaniel-graf");
    assert.equal(nateGap?.start, "07:01");
    assert.equal(nateGap?.end, "09:49");
    assert.equal(nateGap?.minutes, 168);
    assert.equal(nateGap?.recommendation?.orderId, "C-88291");
    const kodyCovered = covington?.findings.find((finding) => finding.id === "2026-11-24-covington-kody-peters-02");
    assert.equal(kodyCovered?.notAGap, true);
    assert.equal(kodyCovered?.suggested, "Covered by Non-Pro. No edit.");
    const greenville = NOVEMBER_24_REPORTS.find((report) => report.shopId === "greenville");
    const codyOnDayton = greenville?.findings.find((finding) => finding.id === "2026-11-24-greenville-cody-kester-08");
    assert.equal(codyOnDayton?.notAGap, true);
    assert.equal(codyOnDayton?.start, "16:35");
    assert.equal(codyOnDayton?.end, "17:04");
    assert.equal(codyOnDayton?.minutes, 0);
    assert.equal(codyOnDayton?.suggested, "No edit. Covered on the Dayton shop.");
    const springfield = NOVEMBER_24_REPORTS.find((report) => report.shopId === "springfield");
    const johnParts = springfield?.findings.find((finding) => finding.id === "2026-11-24-springfield-john-spichty-06");
    assert.equal(johnParts?.minutes, 43);
    assert.equal(johnParts?.nonPro != null, true);
    const johnCovered = springfield?.findings.find((finding) => finding.id === "2026-11-24-springfield-john-spichty-03");
    assert.equal(johnCovered?.notAGap, true);
    assert.equal(johnCovered?.minutes, 141);
    assert.deepEqual(requiredDecisionFindingIds(NOVEMBER_24_REPORTS, { day: tuesdayNovember24, shopId: "dayton" }), [
      "2026-11-24-dayton-zach-spencer-06",
      "2026-11-24-dayton-brayden-mapp-03",
      "2026-11-24-dayton-tanveer-dhaliwal-01",
      "2026-11-24-dayton-tanveer-dhaliwal-18",
      "2026-11-24-dayton-jeff-haney-05",
      "2026-11-24-dayton-jeff-haney-07",
      "2026-11-24-dayton-jeff-haney-11",
      "2026-11-24-dayton-chris-clark-01",
      "2026-11-24-dayton-chris-clark-05",
      "2026-11-24-dayton-chris-clark-06",
      "2026-11-24-dayton-chris-clark-13",
      "2026-11-24-dayton-chris-clark-20",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(NOVEMBER_24_REPORTS, { day: tuesdayNovember24, shopId: "covington" }), [
      "2026-11-24-covington-oliver-todd-02",
      "2026-11-24-covington-oliver-todd-13",
      "2026-11-24-covington-cline-wirick-02",
      "2026-11-24-covington-cline-wirick-10",
      "2026-11-24-covington-nathaniel-graf-01",
      "2026-11-24-covington-matthew-brookey-01",
      "2026-11-24-covington-matthew-brookey-04",
      "2026-11-24-covington-matthew-brookey-07",
      "2026-11-24-covington-matthew-brookey-10",
      "2026-11-24-covington-matthew-brookey-12",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(NOVEMBER_24_REPORTS, { day: tuesdayNovember24, shopId: "greenville" }), [
      "2026-11-24-greenville-jack-eversole-06",
      "2026-11-24-greenville-jack-eversole-14",
      "2026-11-24-greenville-seth-wogoman-04",
      "2026-11-24-greenville-seth-wogoman-13",
      "2026-11-24-greenville-cody-kester-07",
      "2026-11-24-greenville-paul-henry-08",
      "2026-11-24-greenville-paul-henry-10",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(NOVEMBER_24_REPORTS, { day: tuesdayNovember24, shopId: "springfield" }), [
      "2026-11-24-springfield-chris-queary-01",
      "2026-11-24-springfield-chris-queary-07",
      "2026-11-24-springfield-chris-queary-09",
      "2026-11-24-springfield-chris-queary-11",
      "2026-11-24-springfield-john-spichty-01",
      "2026-11-24-springfield-john-spichty-05",
      "2026-11-24-springfield-john-spichty-06",
      "2026-11-24-springfield-john-spichty-08",
      "2026-11-24-springfield-john-spichty-10",
      "2026-11-24-springfield-john-spichty-11",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(NOVEMBER_24_REPORTS, { day: tuesdayNovember24, shopId: "columbus" }), []);
    assert.deepEqual(requiredDecisionFindingIds(NOVEMBER_24_REPORTS, { day: tuesdayNovember24, shopId: "mobile" }), []);
  });
});

describe("November 25 download", () => {
  it("keeps the Wednesday November 25 Details List download, including the 24-hour placeholders", () => {
    const csv = readFileSync("data/fullbay-timesheets/timesheets-download-2026-11-25.csv", "utf8");
    assert.equal(csv, WEDNESDAY_NOVEMBER_25_DETAILS_CSV);
    const file = parseDetailsListCsv(csv, wednesdayNovember25);
    assert.equal(file.date, wednesdayNovember25);
    assert.equal(file.rows.length, 370);
    const byShop = new Map<string, number>();
    for (const record of file.rows) byShop.set(record.shop, (byShop.get(record.shop) ?? 0) + 1);
    assert.equal(byShop.get("The Service Company - Dayton (D)"), 103);
    assert.equal(byShop.get("The Service Company - Covington (C)"), 97);
    assert.equal(byShop.get("The Service Company - Greenville (G)"), 87);
    assert.equal(byShop.get("The Service Company - Columbus (CL)"), 61);
    assert.equal(byShop.get("The Service Company - Springfield (S)"), 22);
    assert.equal(byShop.get("The Service Company-Mobile Units (M)"), undefined);
    const travis = file.rows.filter((record) => record.employee === "Travis Hess");
    assert.equal(travis.length, 1);
    assert.equal(travis[0]?.clock_in, "12:00:00AM 11/25/2026");
    assert.equal(travis[0]?.clock_out, "12:00:00AM 11/26/2026");
    assert.equal(travis[0]?.hours, 24);
    assert.equal(travis[0]?.clock_in_activity, "Inactive");
    assert.equal(travis[0]?.so_complaint, "");
    assert.ok(travis[0]?.shop.includes("Covington"));
    const jacob = file.rows.filter((record) => record.employee === "Jacob Griffith");
    assert.equal(jacob.length, 1);
    assert.equal(jacob[0]?.clock_in, "12:00:00AM 11/25/2026");
    assert.equal(jacob[0]?.clock_out, "12:00:00AM 11/26/2026");
    assert.equal(jacob[0]?.hours, 24);
    assert.equal(jacob[0]?.clock_in_activity, "Inactive");
    assert.equal(jacob[0]?.so_complaint, "");
    assert.ok(jacob[0]?.shop.includes("Dayton"));
    const overnight = file.rows.filter((record) => record.clock_out.includes("11/26/2026") || record.clock_in.includes("11/26/2026"));
    assert.deepEqual(
      overnight.map((record) => record.employee),
      ["Travis Hess", "Jacob Griffith"],
    );
    const absent = ["Thomas Flora", "Isaac Stockslager", "Mike Wooten", "Jimmy Shinkle (Full User)", "Nate Graf"];
    assert.equal(
      file.rows.some((record) => absent.includes(record.employee)),
      false,
    );
    assert.equal(file.rows.filter((record) => record.employee === "Nathaniel Graf").length, 13);
    assert.equal(file.rows.filter((record) => record.employee === "Jimmy Shinkle").length, 4);
    assert.equal(file.rows.filter((record) => record.employee === "James Benedict").length, 19);
    assert.equal(file.rows.filter((record) => record.employee === "Kevin Neal").length, 2);
    assert.equal(file.rows.filter((record) => record.employee === "Finn Todd").length, 1);
    const finn = file.rows.find((record) => record.employee === "Finn Todd");
    assert.equal(finn?.clock_in, "1:23:25PM 11/25/2026");
    assert.equal(finn?.clock_out, "1:23:38PM 11/25/2026");
    assert.equal(finn?.hours, 0);
    assert.equal(finn?.so_complaint, "");
    assert.ok(finn?.shop.includes("Columbus"));
    assert.equal(file.rows.filter((record) => record.hours === 0).length, 23);
    assert.equal(file.rows.filter((record) => record.open_punch).length, 0);
    assert.equal(
      file.rows.filter((record) => record.clock_in_activity !== "Inactive").length,
      16,
    );
    const prefixes = new Set(
      file.rows.flatMap((record) => {
        const match = /^\s*([A-Za-z]{1,3})-/.exec(record.so_complaint);
        return match ? [match[1]] : [];
      }),
    );
    assert.deepEqual([...prefixes].sort(), ["C", "CL", "D", "G", "S"]);
    assert.equal(
      file.rows.some((record) => record.so_complaint.trim().length > 0 && !/^\s*[A-Za-z]{1,3}-/.test(record.so_complaint)),
      false,
    );
  });

  it("adds Wednesday November 25 without replacing the earlier loaded days", () => {
    assert.equal(SEED.filter((report) => report.day === "2026-10-02").length, OCTOBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === "2026-10-03").length, OCTOBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === monday).length, OCTOBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesday).length, OCTOBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesday).length, OCTOBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursday).length, OCTOBER_8_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober9).length, OCTOBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober10).length, OCTOBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober12).length, OCTOBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober13).length, OCTOBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober14).length, OCTOBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober15).length, OCTOBER_15_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober16).length, OCTOBER_16_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober17).length, OCTOBER_17_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober19).length, OCTOBER_19_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober20).length, OCTOBER_20_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober21).length, OCTOBER_21_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober22).length, OCTOBER_22_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober23).length, OCTOBER_23_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober24).length, OCTOBER_24_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober26).length, OCTOBER_26_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober27).length, OCTOBER_27_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober28).length, OCTOBER_28_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober29).length, OCTOBER_29_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober30).length, OCTOBER_30_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober31).length, OCTOBER_31_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember2).length, NOVEMBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember3).length, NOVEMBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember4).length, NOVEMBER_4_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember5).length, NOVEMBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember6).length, NOVEMBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayNovember7).length, NOVEMBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember9).length, NOVEMBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember10).length, NOVEMBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember11).length, NOVEMBER_11_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember12).length, NOVEMBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember13).length, NOVEMBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayNovember14).length, NOVEMBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember16).length, NOVEMBER_16_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember17).length, NOVEMBER_17_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember18).length, NOVEMBER_18_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember19).length, NOVEMBER_19_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember20).length, NOVEMBER_20_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayNovember21).length, NOVEMBER_21_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember23).length, NOVEMBER_23_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember24).length, NOVEMBER_24_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember25).length, NOVEMBER_25_REPORTS.length);
    assert.equal(SEED.some((report) => report.day === "2026-10-11"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-18"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-25"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-01"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-08"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-15"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-22"), false);
  });

  it("builds Wednesday November 25 for the shops with service-order time, without foremen, the placeholders, or zero-SO techs", () => {
    assert.deepEqual(
      NOVEMBER_25_REPORTS.map((report) => report.shopId),
      ["dayton", "covington", "greenville", "springfield", "columbus"],
    );
    assert.ok(NOVEMBER_25_REPORTS.every((report) => report.day === wednesdayNovember25));
    assert.deepEqual(namesOn(NOVEMBER_25_REPORTS, "dayton"), ["Brayden Mapp", "Chris Clark", "Cody Kester", "Colby Purvis", "Cole Lozan", "Jeff Haney", "Tanveer Dhaliwal", "Zach Spencer"]);
    assert.deepEqual(namesOn(NOVEMBER_25_REPORTS, "covington"), ["Anthony Montgomery", "Cline Wirick", "Dane Shelton", "Joe Hueber", "Kody Peters", "Matthew Brookey", "Nathaniel Graf", "Oliver Todd"]);
    assert.deepEqual(namesOn(NOVEMBER_25_REPORTS, "greenville"), ["Cody Kester", "David Johnson", "Gage Wills", "Jack Eversole", "Kyle Hickman", "Paul Henry", "Seth Wogoman"]);
    assert.deepEqual(namesOn(NOVEMBER_25_REPORTS, "springfield"), ["Chris Queary", "John Spichty"]);
    assert.deepEqual(namesOn(NOVEMBER_25_REPORTS, "columbus"), ["Derek Roby", "Griffin Davis", "Stephen Hill"]);
    assert.equal(namesOn(NOVEMBER_25_REPORTS, "mobile").length, 0);
    const techs = NOVEMBER_25_REPORTS.flatMap((report) => report.technicians);
    assert.equal(techs.length, 28);
    const dropped = ["Thomas Flora", "James Benedict", "Isaac Stockslager", "Kevin Neal", "Jimmy Shinkle", "Travis Hess", "Jacob Griffith", "Finn Todd", "Mike Wooten"];
    assert.equal(
      techs.some((tech) => dropped.includes(tech.name)),
      false,
    );
    assert.deepEqual(
      techs.filter((tech) => tech.clockedHours >= 14).map((tech) => tech.id),
      [],
    );
    assert.deepEqual(
      techs.filter((tech) => tech.foreignCoveredHours != null).map((tech) => [tech.shopId, tech.id, tech.foreignCoveredHours]),
      [["dayton", "cody-kester", 2.57]],
    );
    assert.deepEqual(
      Object.fromEntries(
        NOVEMBER_25_REPORTS.map((report) => [
          report.shopId,
          {
            techs: report.technicians.length,
            findings: report.findings.length,
            suggestions: requiredDecisionFindingIds(NOVEMBER_25_REPORTS, { day: report.day, shopId: report.shopId }).length,
          },
        ]),
      ),
      {
        dayton: { techs: 8, findings: 103, suggestions: 12 },
        covington: { techs: 8, findings: 97, suggestions: 14 },
        greenville: { techs: 7, findings: 86, suggestions: 7 },
        springfield: { techs: 2, findings: 24, suggestions: 9 },
        columbus: { techs: 3, findings: 41, suggestions: 3 },
      },
    );
    const hours = Object.fromEntries(techs.map((tech) => [`${tech.shopId}:${tech.id}`, [tech.clockedHours, tech.soHours]]));
    assert.deepEqual(hours, {
      "dayton:brayden-mapp": [9.99, 9.83],
      "dayton:cole-lozan": [9.94, 9.89],
      "dayton:chris-clark": [9.17, 7.91],
      "dayton:colby-purvis": [9.09, 9.08],
      "dayton:tanveer-dhaliwal": [5.03, 5.03],
      "dayton:jeff-haney": [9.61, 9.12],
      "dayton:zach-spencer": [9.15, 9.14],
      "dayton:cody-kester": [5.29, 4.84],
      "covington:joe-hueber": [8.87, 8.85],
      "covington:matthew-brookey": [8.57, 7.54],
      "covington:dane-shelton": [8.94, 8.16],
      "covington:oliver-todd": [7.97, 7.63],
      "covington:nathaniel-graf": [8.67, 8.63],
      "covington:anthony-montgomery": [8.81, 8.8],
      "covington:cline-wirick": [9.4, 8.94],
      "covington:kody-peters": [9.06, 8.94],
      "greenville:david-johnson": [7.58, 7.51],
      "greenville:gage-wills": [7.63, 7.06],
      "greenville:kyle-hickman": [7.83, 7.27],
      "greenville:jack-eversole": [9.21, 7.18],
      "greenville:seth-wogoman": [6.62, 6.39],
      "greenville:cody-kester": [3.61, 2.57],
      "greenville:paul-henry": [6.98, 6.43],
      "springfield:chris-queary": [8.17, 6.8],
      "springfield:john-spichty": [7.58, 5.11],
      "columbus:griffin-davis": [9.23, 9.14],
      "columbus:derek-roby": [6.19, 6.05],
      "columbus:stephen-hill": [8.96, 8.93],
    });
    const nate = techs.find((tech) => tech.id === "nathaniel-graf");
    assert.equal(nate?.name, "Nathaniel Graf");
    assert.equal(nate?.shopId, "covington");
    assert.equal(techs.some((tech) => tech.id === "nate-graf"), false);
    assert.equal(techs.some((tech) => tech.id === "jimmy-shinkle-full-user"), false);
    const brayden = techs.find((tech) => tech.id === "brayden-mapp");
    assert.equal(
      techs.every((tech) => tech.clockedHours <= (brayden?.clockedHours ?? 0)),
      true,
    );
    assert.equal(
      NOVEMBER_25_REPORTS.some((report) => report.findings.some((finding) => finding.minutes >= 24 * 60)),
      false,
    );
    assert.equal(
      NOVEMBER_25_REPORTS.flatMap((report) => report.findings).filter((finding) => finding.forgotClockOut).length,
      0,
    );
    const duplicated = techs.map((tech) => tech.name).filter((name, index, all) => all.indexOf(name) !== index);
    assert.deepEqual(duplicated, ["Cody Kester"]);
    assertReportShape(NOVEMBER_25_REPORTS);
  });

  it("suggests the uncovered stretches and the Non-Pro reviews, and leaves the covered cross-shop punches off the suggestion list", () => {
    assert.equal(
      NOVEMBER_25_REPORTS.some((report) => report.technicians.some((tech) => tech.id === "travis-hess" || tech.id === "jacob-griffith" || tech.id === "thomas-flora" || tech.id === "kevin-neal" || tech.id === "james-benedict" || tech.id === "isaac-stockslager" || tech.id === "jimmy-shinkle" || tech.id === "finn-todd" || tech.id === "mike-wooten")),
      false,
    );
    assert.equal(
      NOVEMBER_25_REPORTS.some((report) => report.shopId === "mobile"),
      false,
    );
    const dayton = NOVEMBER_25_REPORTS.find((report) => report.shopId === "dayton");
    const chrisMeeting = dayton?.findings.find((finding) => finding.id === "2026-11-25-dayton-chris-clark-01");
    assert.equal(chrisMeeting?.nonPro != null, true);
    assert.equal(chrisMeeting?.start, "06:53");
    assert.equal(chrisMeeting?.end, "07:14");
    assert.equal(chrisMeeting?.minutes, 21);
    assert.equal(chrisMeeting?.recommendation, null);
    assert.equal(chrisMeeting?.detail, "Clocked. Activity: Shop Meeting. No service order on this punch.");
    const codyOnGreenville = dayton?.findings.find((finding) => finding.id === "2026-11-25-dayton-cody-kester-12");
    assert.equal(codyOnGreenville?.notAGap, true);
    assert.equal(codyOnGreenville?.start, "07:48");
    assert.equal(codyOnGreenville?.end, "08:22");
    assert.equal(codyOnGreenville?.minutes, 0);
    assert.equal(codyOnGreenville?.suggested, "No edit. Covered on the Greenville shop.");
    const covington = NOVEMBER_25_REPORTS.find((report) => report.shopId === "covington");
    const nateGap = covington?.findings.find((finding) => finding.id === "2026-11-25-covington-nathaniel-graf-01");
    assert.equal(nateGap?.techId, "nathaniel-graf");
    assert.equal(nateGap?.start, "07:01");
    assert.equal(nateGap?.end, "07:03");
    assert.equal(nateGap?.minutes, 2);
    assert.equal(nateGap?.recommendation?.orderId, "C-88291");
    const greenville = NOVEMBER_25_REPORTS.find((report) => report.shopId === "greenville");
    const codyHelp = greenville?.findings.find((finding) => finding.id === "2026-11-25-greenville-cody-kester-01");
    assert.equal(codyHelp?.nonPro != null, true);
    assert.equal(codyHelp?.start, "16:18");
    assert.equal(codyHelp?.end, "17:21");
    assert.equal(codyHelp?.minutes, 63);
    assert.equal(codyHelp?.recommendation, null);
    assert.equal(codyHelp?.detail, "Clocked. Activity: Normal Non Pro. No service order on this punch. Clock In Comment: “Help finish up alignment.”.");
    const codyOnDayton = greenville?.findings.find((finding) => finding.id === "2026-11-25-greenville-cody-kester-11");
    assert.equal(codyOnDayton?.notAGap, true);
    assert.equal(codyOnDayton?.start, "13:12");
    assert.equal(codyOnDayton?.end, "16:16");
    assert.equal(codyOnDayton?.minutes, 0);
    assert.equal(codyOnDayton?.suggested, "No edit. Covered on the Dayton shop.");
    const kyleHelp = greenville?.findings.find((finding) => finding.id === "2026-11-25-greenville-kyle-hickman-04");
    assert.equal(kyleHelp?.notAGap, true);
    assert.equal(kyleHelp?.suggested, "Covered by Non-Pro. No edit.");
    assert.deepEqual(requiredDecisionFindingIds(NOVEMBER_25_REPORTS, { day: wednesdayNovember25, shopId: "dayton" }), [
      "2026-11-25-dayton-chris-clark-01",
      "2026-11-25-dayton-chris-clark-08",
      "2026-11-25-dayton-chris-clark-10",
      "2026-11-25-dayton-chris-clark-12",
      "2026-11-25-dayton-brayden-mapp-05",
      "2026-11-25-dayton-brayden-mapp-11",
      "2026-11-25-dayton-cole-lozan-03",
      "2026-11-25-dayton-jeff-haney-01",
      "2026-11-25-dayton-jeff-haney-11",
      "2026-11-25-dayton-cody-kester-02",
      "2026-11-25-dayton-cody-kester-04",
      "2026-11-25-dayton-cody-kester-08",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(NOVEMBER_25_REPORTS, { day: wednesdayNovember25, shopId: "covington" }), [
      "2026-11-25-covington-oliver-todd-01",
      "2026-11-25-covington-cline-wirick-08",
      "2026-11-25-covington-cline-wirick-11",
      "2026-11-25-covington-cline-wirick-12",
      "2026-11-25-covington-dane-shelton-01",
      "2026-11-25-covington-dane-shelton-03",
      "2026-11-25-covington-dane-shelton-13",
      "2026-11-25-covington-dane-shelton-17",
      "2026-11-25-covington-nathaniel-graf-01",
      "2026-11-25-covington-matthew-brookey-01",
      "2026-11-25-covington-matthew-brookey-03",
      "2026-11-25-covington-matthew-brookey-08",
      "2026-11-25-covington-matthew-brookey-10",
      "2026-11-25-covington-kody-peters-10",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(NOVEMBER_25_REPORTS, { day: wednesdayNovember25, shopId: "greenville" }), [
      "2026-11-25-greenville-gage-wills-16",
      "2026-11-25-greenville-david-johnson-07",
      "2026-11-25-greenville-paul-henry-06",
      "2026-11-25-greenville-seth-wogoman-04",
      "2026-11-25-greenville-seth-wogoman-11",
      "2026-11-25-greenville-jack-eversole-09",
      "2026-11-25-greenville-cody-kester-01",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(NOVEMBER_25_REPORTS, { day: wednesdayNovember25, shopId: "springfield" }), [
      "2026-11-25-springfield-chris-queary-03",
      "2026-11-25-springfield-chris-queary-07",
      "2026-11-25-springfield-john-spichty-02",
      "2026-11-25-springfield-john-spichty-04",
      "2026-11-25-springfield-john-spichty-06",
      "2026-11-25-springfield-john-spichty-07",
      "2026-11-25-springfield-john-spichty-09",
      "2026-11-25-springfield-john-spichty-11",
      "2026-11-25-springfield-john-spichty-14",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(NOVEMBER_25_REPORTS, { day: wednesdayNovember25, shopId: "columbus" }), [
      "2026-11-25-columbus-griffin-davis-01",
      "2026-11-25-columbus-griffin-davis-07",
      "2026-11-25-columbus-derek-roby-11",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(NOVEMBER_25_REPORTS, { day: wednesdayNovember25, shopId: "mobile" }), []);
  });
});

describe("November 30 download", () => {
  it("keeps the Monday November 30 Details List download, including the 24-hour placeholders", () => {
    const csv = readFileSync("data/fullbay-timesheets/timesheets-download-2026-11-30.csv", "utf8");
    assert.equal(csv, MONDAY_NOVEMBER_30_DETAILS_CSV);
    const file = parseDetailsListCsv(csv, mondayNovember30);
    assert.equal(file.date, mondayNovember30);
    assert.equal(file.rows.length, 331);
    const byShop = new Map<string, number>();
    for (const record of file.rows) byShop.set(record.shop, (byShop.get(record.shop) ?? 0) + 1);
    assert.equal(byShop.get("The Service Company - Dayton (D)"), 76);
    assert.equal(byShop.get("The Service Company - Covington (C)"), 86);
    assert.equal(byShop.get("The Service Company - Greenville (G)"), 85);
    assert.equal(byShop.get("The Service Company - Columbus (CL)"), 44);
    assert.equal(byShop.get("The Service Company - Springfield (S)"), 40);
    assert.equal(byShop.get("The Service Company-Mobile Units (M)"), undefined);
    const travis = file.rows.filter((record) => record.employee === "Travis Hess");
    assert.equal(travis.length, 1);
    assert.equal(travis[0]?.clock_in, "12:00:00AM 11/30/2026");
    assert.equal(travis[0]?.clock_out, "12:00:00AM 12/1/2026");
    assert.equal(travis[0]?.hours, 24);
    assert.equal(travis[0]?.clock_in_activity, "Inactive");
    assert.equal(travis[0]?.so_complaint, "");
    assert.ok(travis[0]?.shop.includes("Covington"));
    const jacob = file.rows.filter((record) => record.employee === "Jacob Griffith");
    assert.equal(jacob.length, 1);
    assert.equal(jacob[0]?.clock_in, "12:00:00AM 11/30/2026");
    assert.equal(jacob[0]?.clock_out, "12:00:00AM 12/1/2026");
    assert.equal(jacob[0]?.hours, 24);
    assert.equal(jacob[0]?.clock_in_activity, "Inactive");
    assert.equal(jacob[0]?.so_complaint, "");
    assert.ok(jacob[0]?.shop.includes("Dayton"));
    const overnight = file.rows.filter((record) => record.clock_out.includes("12/1/2026") || record.clock_in.includes("12/1/2026"));
    assert.deepEqual(
      overnight.map((record) => record.employee),
      ["Travis Hess", "Jacob Griffith"],
    );
    const absent = ["Thomas Flora", "Isaac Stockslager", "Jimmy Shinkle (Full User)", "Nate Graf", "Finn Todd", "Kody Peters", "Jack Eversole"];
    assert.equal(
      file.rows.some((record) => absent.includes(record.employee)),
      false,
    );
    assert.equal(file.rows.filter((record) => record.employee === "Nathaniel Graf").length, 4);
    assert.equal(file.rows.filter((record) => record.employee === "Jimmy Shinkle").length, 5);
    assert.equal(file.rows.filter((record) => record.employee === "James Benedict").length, 16);
    assert.equal(file.rows.filter((record) => record.employee === "Kevin Neal").length, 3);
    assert.equal(file.rows.filter((record) => record.employee === "Mike Wooten").length, 16);
    assert.equal(file.rows.filter((record) => record.hours === 0).length, 13);
    assert.equal(file.rows.filter((record) => record.open_punch).length, 0);
    assert.equal(
      file.rows.filter((record) => record.clock_in_activity !== "Inactive").length,
      17,
    );
    const prefixes = new Set(
      file.rows.flatMap((record) => {
        const match = /^\s*([A-Za-z]{1,3})-/.exec(record.so_complaint);
        return match ? [match[1]] : [];
      }),
    );
    assert.deepEqual([...prefixes].sort(), ["C", "CL", "D", "G", "S"]);
    assert.equal(
      file.rows.some((record) => record.so_complaint.trim().length > 0 && !/^\s*[A-Za-z]{1,3}-/.test(record.so_complaint)),
      false,
    );
  });

  it("adds Monday November 30 without replacing the earlier loaded days", () => {
    assert.equal(SEED.filter((report) => report.day === "2026-10-02").length, OCTOBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === "2026-10-03").length, OCTOBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === monday).length, OCTOBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesday).length, OCTOBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesday).length, OCTOBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursday).length, OCTOBER_8_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober9).length, OCTOBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober10).length, OCTOBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober12).length, OCTOBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober13).length, OCTOBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober14).length, OCTOBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober15).length, OCTOBER_15_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober16).length, OCTOBER_16_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober17).length, OCTOBER_17_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober19).length, OCTOBER_19_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober20).length, OCTOBER_20_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober21).length, OCTOBER_21_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober22).length, OCTOBER_22_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober23).length, OCTOBER_23_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober24).length, OCTOBER_24_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober26).length, OCTOBER_26_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober27).length, OCTOBER_27_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober28).length, OCTOBER_28_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober29).length, OCTOBER_29_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober30).length, OCTOBER_30_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober31).length, OCTOBER_31_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember2).length, NOVEMBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember3).length, NOVEMBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember4).length, NOVEMBER_4_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember5).length, NOVEMBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember6).length, NOVEMBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayNovember7).length, NOVEMBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember9).length, NOVEMBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember10).length, NOVEMBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember11).length, NOVEMBER_11_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember12).length, NOVEMBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember13).length, NOVEMBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayNovember14).length, NOVEMBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember16).length, NOVEMBER_16_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember17).length, NOVEMBER_17_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember18).length, NOVEMBER_18_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember19).length, NOVEMBER_19_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember20).length, NOVEMBER_20_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayNovember21).length, NOVEMBER_21_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember23).length, NOVEMBER_23_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember24).length, NOVEMBER_24_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember25).length, NOVEMBER_25_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember30).length, NOVEMBER_30_REPORTS.length);
    assert.equal(SEED.some((report) => report.day === "2026-10-11"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-18"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-25"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-01"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-08"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-15"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-22"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-26"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-27"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-28"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-29"), false);
  });

  it("builds Monday November 30 for the shops with service-order time, without foremen, the placeholders, or zero-SO techs", () => {
    assert.deepEqual(
      NOVEMBER_30_REPORTS.map((report) => report.shopId),
      ["dayton", "covington", "greenville", "springfield", "columbus"],
    );
    assert.ok(NOVEMBER_30_REPORTS.every((report) => report.day === mondayNovember30));
    assert.deepEqual(namesOn(NOVEMBER_30_REPORTS, "dayton"), ["Brayden Mapp", "Cody Kester", "Colby Purvis", "Cole Lozan", "Jeff Haney", "Tanveer Dhaliwal", "Zach Spencer"]);
    assert.deepEqual(namesOn(NOVEMBER_30_REPORTS, "covington"), ["Anthony Montgomery", "Cline Wirick", "Dane Shelton", "Joe Hueber", "Matthew Brookey", "Nathaniel Graf", "Oliver Todd"]);
    assert.deepEqual(namesOn(NOVEMBER_30_REPORTS, "greenville"), ["Cody Kester", "David Johnson", "Gage Wills", "Kyle Hickman", "Paul Henry", "Seth Wogoman"]);
    assert.deepEqual(namesOn(NOVEMBER_30_REPORTS, "springfield"), ["Chris Queary", "John Spichty", "Mike Wooten"]);
    assert.deepEqual(namesOn(NOVEMBER_30_REPORTS, "columbus"), ["Chris Clark", "Derek Roby", "Griffin Davis", "Stephen Hill"]);
    assert.equal(namesOn(NOVEMBER_30_REPORTS, "mobile").length, 0);
    const techs = NOVEMBER_30_REPORTS.flatMap((report) => report.technicians);
    assert.equal(techs.length, 27);
    const dropped = ["Thomas Flora", "James Benedict", "Isaac Stockslager", "Kevin Neal", "Jimmy Shinkle", "Travis Hess", "Jacob Griffith", "Finn Todd"];
    assert.equal(
      techs.some((tech) => dropped.includes(tech.name)),
      false,
    );
    assert.deepEqual(
      techs.filter((tech) => tech.clockedHours >= 14).map((tech) => tech.id),
      [],
    );
    assert.deepEqual(
      techs.filter((tech) => tech.foreignCoveredHours != null).map((tech) => [tech.shopId, tech.id, tech.foreignCoveredHours]),
      [["greenville", "cody-kester", 2.8]],
    );
    assert.deepEqual(
      Object.fromEntries(
        NOVEMBER_30_REPORTS.map((report) => [
          report.shopId,
          {
            techs: report.technicians.length,
            findings: report.findings.length,
            suggestions: requiredDecisionFindingIds(NOVEMBER_30_REPORTS, { day: report.day, shopId: report.shopId }).length,
          },
        ]),
      ),
      {
        dayton: { techs: 7, findings: 71, suggestions: 7 },
        covington: { techs: 7, findings: 85, suggestions: 14 },
        greenville: { techs: 6, findings: 82, suggestions: 9 },
        springfield: { techs: 3, findings: 40, suggestions: 9 },
        columbus: { techs: 4, findings: 25, suggestions: 3 },
      },
    );
    const hours = Object.fromEntries(techs.map((tech) => [`${tech.shopId}:${tech.id}`, [tech.clockedHours, tech.soHours]]));
    assert.deepEqual(hours, {
      "dayton:brayden-mapp": [9, 8.59],
      "dayton:colby-purvis": [9.05, 9.04],
      "dayton:cole-lozan": [10.02, 9.96],
      "dayton:tanveer-dhaliwal": [5.05, 5.04],
      "dayton:zach-spencer": [9, 8.99],
      "dayton:jeff-haney": [8.72, 7.81],
      "dayton:cody-kester": [6.84, 6.84],
      "covington:matthew-brookey": [8.65, 7.61],
      "covington:nathaniel-graf": [9.07, 8.89],
      "covington:joe-hueber": [9.06, 9.03],
      "covington:cline-wirick": [9.02, 7.62],
      "covington:dane-shelton": [9.01, 8.78],
      "covington:oliver-todd": [8.91, 8.58],
      "covington:anthony-montgomery": [9.11, 9.04],
      "greenville:kyle-hickman": [9.17, 8.89],
      "greenville:david-johnson": [9.02, 8.99],
      "greenville:gage-wills": [9.04, 8.53],
      "greenville:seth-wogoman": [7.97, 7.05],
      "greenville:cody-kester": [1.65, 1.61],
      "greenville:paul-henry": [6.41, 5.89],
      "springfield:chris-queary": [10.14, 9.69],
      "springfield:john-spichty": [8.59, 5.16],
      "springfield:mike-wooten": [8.32, 5.94],
      "columbus:chris-clark": [11.6, 9.03],
      "columbus:griffin-davis": [9.46, 9.44],
      "columbus:derek-roby": [9.27, 9.22],
      "columbus:stephen-hill": [9.49, 9.46],
    });
    const nate = techs.find((tech) => tech.id === "nathaniel-graf");
    assert.equal(nate?.name, "Nathaniel Graf");
    assert.equal(nate?.shopId, "covington");
    assert.equal(techs.some((tech) => tech.id === "nate-graf"), false);
    assert.equal(techs.some((tech) => tech.id === "jimmy-shinkle-full-user"), false);
    const chris = techs.find((tech) => tech.id === "chris-clark");
    assert.equal(chris?.name, "Chris Clark");
    assert.equal(chris?.shopId, "columbus");
    assert.equal(
      techs.every((tech) => tech.clockedHours <= (chris?.clockedHours ?? 0)),
      true,
    );
    assert.equal(
      NOVEMBER_30_REPORTS.some((report) => report.findings.some((finding) => finding.minutes >= 24 * 60)),
      false,
    );
    assert.equal(
      NOVEMBER_30_REPORTS.flatMap((report) => report.findings).filter((finding) => finding.forgotClockOut).length,
      0,
    );
    const duplicated = techs.map((tech) => tech.name).filter((name, index, all) => all.indexOf(name) !== index);
    assert.deepEqual(duplicated, ["Cody Kester"]);
    assertReportShape(NOVEMBER_30_REPORTS);
  });

  it("suggests the uncovered stretches and the Non-Pro reviews, and leaves the covered cross-shop punches off the suggestion list", () => {
    assert.equal(
      NOVEMBER_30_REPORTS.some((report) => report.technicians.some((tech) => tech.id === "travis-hess" || tech.id === "jacob-griffith" || tech.id === "thomas-flora" || tech.id === "kevin-neal" || tech.id === "james-benedict" || tech.id === "isaac-stockslager" || tech.id === "jimmy-shinkle" || tech.id === "finn-todd")),
      false,
    );
    assert.equal(
      NOVEMBER_30_REPORTS.some((report) => report.shopId === "mobile"),
      false,
    );
    const dayton = NOVEMBER_30_REPORTS.find((report) => report.shopId === "dayton");
    const jeffMeeting = dayton?.findings.find((finding) => finding.id === "2026-11-30-dayton-jeff-haney-01");
    assert.equal(jeffMeeting?.nonPro != null, true);
    assert.equal(jeffMeeting?.start, "07:02");
    assert.equal(jeffMeeting?.end, "07:21");
    assert.equal(jeffMeeting?.minutes, 19);
    assert.equal(jeffMeeting?.recommendation, null);
    assert.equal(jeffMeeting?.detail, "Clocked. Activity: Shop Meeting. No service order on this punch.");
    const codyOnGreenville = dayton?.findings.find((finding) => finding.id === "2026-11-30-dayton-cody-kester-04");
    assert.equal(codyOnGreenville?.notAGap, true);
    assert.equal(codyOnGreenville?.start, "10:20");
    assert.equal(codyOnGreenville?.end, "10:51");
    assert.equal(codyOnGreenville?.minutes, 0);
    assert.equal(codyOnGreenville?.suggested, "No edit. Covered on the Greenville shop.");
    const covington = NOVEMBER_30_REPORTS.find((report) => report.shopId === "covington");
    const nateGap = covington?.findings.find((finding) => finding.id === "2026-11-30-covington-nathaniel-graf-01");
    assert.equal(nateGap?.techId, "nathaniel-graf");
    assert.equal(nateGap?.start, "06:59");
    assert.equal(nateGap?.end, "07:10");
    assert.equal(nateGap?.minutes, 11);
    assert.equal(nateGap?.recommendation?.orderId, "C-91894");
    const greenville = NOVEMBER_30_REPORTS.find((report) => report.shopId === "greenville");
    const codyOnDayton = greenville?.findings.find((finding) => finding.id === "2026-11-30-greenville-cody-kester-05");
    assert.equal(codyOnDayton?.notAGap, true);
    assert.equal(codyOnDayton?.start, "07:38");
    assert.equal(codyOnDayton?.end, "10:19");
    assert.equal(codyOnDayton?.minutes, 0);
    assert.equal(codyOnDayton?.suggested, "No edit. Covered on the Dayton shop.");
    const columbus = NOVEMBER_30_REPORTS.find((report) => report.shopId === "columbus");
    const chrisDrive = columbus?.findings.find((finding) => finding.id === "2026-11-30-columbus-chris-clark-01");
    assert.equal(chrisDrive?.nonPro != null, true);
    assert.equal(chrisDrive?.start, "06:44");
    assert.equal(chrisDrive?.end, "08:03");
    assert.equal(chrisDrive?.minutes, 79);
    assert.equal(chrisDrive?.recommendation, null);
    assert.equal(chrisDrive?.detail, "Clocked. Activity: Normal Non Pro. No service order on this punch. Clock In Comment: “drive to Columbus shop”.");
    const chrisReturn = columbus?.findings.find((finding) => finding.id === "2026-11-30-columbus-chris-clark-03");
    assert.equal(chrisReturn?.nonPro != null, true);
    assert.equal(chrisReturn?.start, "17:05");
    assert.equal(chrisReturn?.end, "18:20");
    assert.equal(chrisReturn?.minutes, 75);
    assert.equal(chrisReturn?.detail, "Clocked. Activity: Normal Non Pro. No service order on this punch. Clock In Comment: “drive back to dayton”.");
    assert.deepEqual(requiredDecisionFindingIds(NOVEMBER_30_REPORTS, { day: mondayNovember30, shopId: "dayton" }), [
      "2026-11-30-dayton-brayden-mapp-13",
      "2026-11-30-dayton-jeff-haney-01",
      "2026-11-30-dayton-jeff-haney-05",
      "2026-11-30-dayton-jeff-haney-07",
      "2026-11-30-dayton-jeff-haney-11",
      "2026-11-30-dayton-jeff-haney-13",
      "2026-11-30-dayton-jeff-haney-15",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(NOVEMBER_30_REPORTS, { day: mondayNovember30, shopId: "covington" }), [
      "2026-11-30-covington-matthew-brookey-01",
      "2026-11-30-covington-matthew-brookey-03",
      "2026-11-30-covington-matthew-brookey-17",
      "2026-11-30-covington-matthew-brookey-20",
      "2026-11-30-covington-nathaniel-graf-01",
      "2026-11-30-covington-cline-wirick-02",
      "2026-11-30-covington-cline-wirick-06",
      "2026-11-30-covington-cline-wirick-12",
      "2026-11-30-covington-cline-wirick-13",
      "2026-11-30-covington-dane-shelton-02",
      "2026-11-30-covington-oliver-todd-01",
      "2026-11-30-covington-oliver-todd-11",
      "2026-11-30-covington-oliver-todd-16",
      "2026-11-30-covington-anthony-montgomery-01",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(NOVEMBER_30_REPORTS, { day: mondayNovember30, shopId: "greenville" }), [
      "2026-11-30-greenville-kyle-hickman-01",
      "2026-11-30-greenville-kyle-hickman-09",
      "2026-11-30-greenville-gage-wills-01",
      "2026-11-30-greenville-gage-wills-28",
      "2026-11-30-greenville-seth-wogoman-06",
      "2026-11-30-greenville-seth-wogoman-10",
      "2026-11-30-greenville-seth-wogoman-13",
      "2026-11-30-greenville-seth-wogoman-18",
      "2026-11-30-greenville-cody-kester-01",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(NOVEMBER_30_REPORTS, { day: mondayNovember30, shopId: "springfield" }), [
      "2026-11-30-springfield-chris-queary-01",
      "2026-11-30-springfield-chris-queary-12",
      "2026-11-30-springfield-john-spichty-02",
      "2026-11-30-springfield-john-spichty-05",
      "2026-11-30-springfield-john-spichty-09",
      "2026-11-30-springfield-john-spichty-12",
      "2026-11-30-springfield-john-spichty-13",
      "2026-11-30-springfield-mike-wooten-01",
      "2026-11-30-springfield-mike-wooten-13",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(NOVEMBER_30_REPORTS, { day: mondayNovember30, shopId: "columbus" }), [
      "2026-11-30-columbus-chris-clark-01",
      "2026-11-30-columbus-chris-clark-03",
      "2026-11-30-columbus-derek-roby-01",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(NOVEMBER_30_REPORTS, { day: mondayNovember30, shopId: "mobile" }), []);
  });
});

describe("December 1 download", () => {
  it("keeps the Tuesday December 1 Details List download, including the 24-hour placeholder", () => {
    const csv = readFileSync("data/fullbay-timesheets/timesheets-download-2026-12-01.csv", "utf8");
    assert.equal(csv, TUESDAY_DECEMBER_1_DETAILS_CSV);
    const file = parseDetailsListCsv(csv, tuesdayDecember1);
    assert.equal(file.date, tuesdayDecember1);
    assert.equal(file.rows.length, 331);
    const byShop = new Map<string, number>();
    for (const record of file.rows) byShop.set(record.shop, (byShop.get(record.shop) ?? 0) + 1);
    assert.equal(byShop.get("The Service Company - Dayton (D)"), 96);
    assert.equal(byShop.get("The Service Company - Covington (C)"), 58);
    assert.equal(byShop.get("The Service Company - Greenville (G)"), 106);
    assert.equal(byShop.get("The Service Company - Columbus (CL)"), 53);
    assert.equal(byShop.get("The Service Company - Springfield (S)"), 18);
    assert.equal(byShop.get("The Service Company-Mobile Units (M)"), undefined);
    const travis = file.rows.filter((record) => record.employee === "Travis Hess");
    assert.equal(travis.length, 1);
    assert.equal(travis[0]?.clock_in, "12:00:00AM 12/1/2026");
    assert.equal(travis[0]?.clock_out, "12:00:00AM 12/2/2026");
    assert.equal(travis[0]?.hours, 24);
    assert.equal(travis[0]?.clock_in_activity, "Inactive");
    assert.equal(travis[0]?.so_complaint, "");
    assert.ok(travis[0]?.shop.includes("Covington"));
    const overnight = file.rows.filter((record) => record.clock_out.includes("12/2/2026") || record.clock_in.includes("12/2/2026"));
    assert.deepEqual(
      overnight.map((record) => record.employee),
      ["Travis Hess"],
    );
    const absent = ["Isaac Stockslager", "Jacob Griffith", "Jimmy Shinkle", "Jimmy Shinkle (Full User)", "Nathaniel Graf", "Nate Graf", "Finn Todd", "Matthew Brookey", "Colby Purvis"];
    assert.equal(
      file.rows.some((record) => absent.includes(record.employee)),
      false,
    );
    assert.equal(file.rows.filter((record) => record.employee === "James Benedict").length, 17);
    assert.equal(file.rows.filter((record) => record.employee === "Kevin Neal").length, 4);
    assert.equal(file.rows.filter((record) => record.employee === "Thomas Flora").length, 6);
    assert.equal(file.rows.filter((record) => record.employee === "John Spichty").length, 2);
    assert.equal(file.rows.filter((record) => record.employee === "Mike Wooten").length, 8);
    assert.equal(file.rows.filter((record) => record.employee === "Chris Clark").length, 7);
    assert.equal(file.rows.filter((record) => record.hours === 0).length, 21);
    assert.equal(file.rows.filter((record) => record.open_punch).length, 0);
    assert.equal(
      file.rows.filter((record) => record.clock_in_activity !== "Inactive").length,
      11,
    );
    const prefixes = new Set(
      file.rows.flatMap((record) => {
        const match = /^\s*([A-Za-z]{1,3})-/.exec(record.so_complaint);
        return match ? [match[1]] : [];
      }),
    );
    assert.deepEqual([...prefixes].sort(), ["C", "CL", "D", "G", "S"]);
    assert.equal(
      file.rows.some((record) => record.so_complaint.trim().length > 0 && !/^\s*[A-Za-z]{1,3}-/.test(record.so_complaint)),
      false,
    );
  });

  it("adds Tuesday December 1 without replacing the earlier loaded days", () => {
    assert.equal(SEED.filter((report) => report.day === "2026-10-02").length, OCTOBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === "2026-10-03").length, OCTOBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === monday).length, OCTOBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesday).length, OCTOBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesday).length, OCTOBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursday).length, OCTOBER_8_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober9).length, OCTOBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober10).length, OCTOBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober12).length, OCTOBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober13).length, OCTOBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober14).length, OCTOBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober15).length, OCTOBER_15_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober16).length, OCTOBER_16_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober17).length, OCTOBER_17_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober19).length, OCTOBER_19_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober20).length, OCTOBER_20_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober21).length, OCTOBER_21_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober22).length, OCTOBER_22_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober23).length, OCTOBER_23_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober24).length, OCTOBER_24_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober26).length, OCTOBER_26_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober27).length, OCTOBER_27_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober28).length, OCTOBER_28_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober29).length, OCTOBER_29_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober30).length, OCTOBER_30_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober31).length, OCTOBER_31_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember2).length, NOVEMBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember3).length, NOVEMBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember4).length, NOVEMBER_4_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember5).length, NOVEMBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember6).length, NOVEMBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayNovember7).length, NOVEMBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember9).length, NOVEMBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember10).length, NOVEMBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember11).length, NOVEMBER_11_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember12).length, NOVEMBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember13).length, NOVEMBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayNovember14).length, NOVEMBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember16).length, NOVEMBER_16_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember17).length, NOVEMBER_17_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember18).length, NOVEMBER_18_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember19).length, NOVEMBER_19_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember20).length, NOVEMBER_20_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayNovember21).length, NOVEMBER_21_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember23).length, NOVEMBER_23_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember24).length, NOVEMBER_24_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember25).length, NOVEMBER_25_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember30).length, NOVEMBER_30_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayDecember1).length, DECEMBER_1_REPORTS.length);
    assert.equal(SEED.some((report) => report.day === "2026-10-11"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-18"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-25"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-01"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-08"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-15"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-22"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-26"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-27"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-28"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-29"), false);
  });

  it("builds Tuesday December 1 for the shops with service-order time, without foremen, the placeholder, or zero-SO techs", () => {
    assert.deepEqual(
      DECEMBER_1_REPORTS.map((report) => report.shopId),
      ["dayton", "covington", "greenville", "springfield", "columbus"],
    );
    assert.ok(DECEMBER_1_REPORTS.every((report) => report.day === tuesdayDecember1));
    assert.deepEqual(namesOn(DECEMBER_1_REPORTS, "dayton"), ["Brayden Mapp", "Cody Kester", "Cole Lozan", "Jeff Haney", "Tanveer Dhaliwal", "Zach Spencer"]);
    assert.deepEqual(namesOn(DECEMBER_1_REPORTS, "covington"), ["Anthony Montgomery", "Cline Wirick", "Dane Shelton", "Joe Hueber", "Kody Peters", "Oliver Todd"]);
    assert.deepEqual(namesOn(DECEMBER_1_REPORTS, "greenville"), ["Cody Kester", "David Johnson", "Gage Wills", "Jack Eversole", "Kyle Hickman", "Paul Henry", "Seth Wogoman"]);
    assert.deepEqual(namesOn(DECEMBER_1_REPORTS, "springfield"), ["Chris Queary", "Mike Wooten"]);
    assert.deepEqual(namesOn(DECEMBER_1_REPORTS, "columbus"), ["Chris Clark", "Derek Roby", "Griffin Davis", "Stephen Hill"]);
    assert.equal(namesOn(DECEMBER_1_REPORTS, "mobile").length, 0);
    const techs = DECEMBER_1_REPORTS.flatMap((report) => report.technicians);
    assert.equal(techs.length, 25);
    const dropped = ["Thomas Flora", "James Benedict", "Isaac Stockslager", "Kevin Neal", "Jimmy Shinkle", "Travis Hess", "John Spichty", "Finn Todd"];
    assert.equal(
      techs.some((tech) => dropped.includes(tech.name)),
      false,
    );
    assert.deepEqual(
      techs.filter((tech) => tech.clockedHours >= 14).map((tech) => tech.id),
      [],
    );
    assert.deepEqual(
      techs.filter((tech) => tech.foreignCoveredHours != null).map((tech) => [tech.shopId, tech.id, tech.foreignCoveredHours]),
      [["dayton", "cody-kester", 0.76]],
    );
    assert.deepEqual(
      Object.fromEntries(
        DECEMBER_1_REPORTS.map((report) => [
          report.shopId,
          {
            techs: report.technicians.length,
            findings: report.findings.length,
            suggestions: requiredDecisionFindingIds(DECEMBER_1_REPORTS, { day: report.day, shopId: report.shopId }).length,
          },
        ]),
      ),
      {
        dayton: { techs: 6, findings: 101, suggestions: 11 },
        covington: { techs: 6, findings: 50, suggestions: 4 },
        greenville: { techs: 7, findings: 101, suggestions: 10 },
        springfield: { techs: 2, findings: 17, suggestions: 4 },
        columbus: { techs: 4, findings: 31, suggestions: 2 },
      },
    );
    const hours = Object.fromEntries(techs.map((tech) => [`${tech.shopId}:${tech.id}`, [tech.clockedHours, tech.soHours]]));
    assert.deepEqual(hours, {
      "dayton:brayden-mapp": [9.12, 8.82],
      "dayton:jeff-haney": [9.98, 8.8],
      "dayton:tanveer-dhaliwal": [8.93, 8.51],
      "dayton:zach-spencer": [9.79, 9.67],
      "dayton:cody-kester": [1.4, 1.25],
      "dayton:cole-lozan": [9.33, 9.28],
      "covington:kody-peters": [9.21, 9.19],
      "covington:joe-hueber": [9.07, 8.98],
      "covington:dane-shelton": [9.04, 9.03],
      "covington:oliver-todd": [8.89, 8.84],
      "covington:anthony-montgomery": [8.96, 8.89],
      "covington:cline-wirick": [9.68, 9.46],
      "greenville:kyle-hickman": [9.3, 9.29],
      "greenville:david-johnson": [9, 8.94],
      "greenville:jack-eversole": [9.08, 8.48],
      "greenville:gage-wills": [8.91, 8.71],
      "greenville:seth-wogoman": [8.73, 8.5],
      "greenville:paul-henry": [5.72, 5.5],
      "greenville:cody-kester": [7.21, 7.2],
      "springfield:mike-wooten": [10.14, 6.55],
      "springfield:chris-queary": [9.78, 6.45],
      "columbus:chris-clark": [10.62, 8.24],
      "columbus:derek-roby": [9.18, 9.17],
      "columbus:griffin-davis": [9.37, 9.37],
      "columbus:stephen-hill": [9.46, 9.4],
    });
    const chris = techs.find((tech) => tech.id === "chris-clark");
    assert.equal(chris?.name, "Chris Clark");
    assert.equal(chris?.shopId, "columbus");
    assert.equal(
      techs.every((tech) => tech.clockedHours <= (chris?.clockedHours ?? 0)),
      true,
    );
    assert.equal(
      DECEMBER_1_REPORTS.some((report) => report.findings.some((finding) => finding.minutes >= 24 * 60)),
      false,
    );
    assert.equal(
      DECEMBER_1_REPORTS.flatMap((report) => report.findings).filter((finding) => finding.forgotClockOut).length,
      0,
    );
    const duplicated = techs.map((tech) => tech.name).filter((name, index, all) => all.indexOf(name) !== index);
    assert.deepEqual(duplicated, ["Cody Kester"]);
    assertReportShape(DECEMBER_1_REPORTS);
  });

  it("suggests the uncovered stretches and the Non-Pro reviews, and leaves the covered cross-shop punches off the suggestion list", () => {
    assert.equal(
      DECEMBER_1_REPORTS.some((report) => report.technicians.some((tech) => tech.id === "travis-hess" || tech.id === "john-spichty" || tech.id === "thomas-flora" || tech.id === "kevin-neal" || tech.id === "james-benedict" || tech.id === "isaac-stockslager" || tech.id === "jimmy-shinkle" || tech.id === "finn-todd")),
      false,
    );
    assert.equal(
      DECEMBER_1_REPORTS.some((report) => report.shopId === "mobile"),
      false,
    );
    const springfield = DECEMBER_1_REPORTS.find((report) => report.shopId === "springfield");
    const mikeMorning = springfield?.findings.find((finding) => finding.id === "2026-12-01-springfield-mike-wooten-01");
    assert.equal(mikeMorning?.start, "06:51");
    assert.equal(mikeMorning?.end, "08:28");
    assert.equal(mikeMorning?.minutes, 97);
    assert.equal(mikeMorning?.recommendation?.orderId, "S-91844");
    assert.equal(
      mikeMorning?.recommendation?.summary,
      "Start S-91844 Replace fuel lines that a ... at 6:51 AM instead of 8:28 AM. The timesheet has no service order on this stretch.",
    );
    const mikeTail = springfield?.findings.find((finding) => finding.id === "2026-12-01-springfield-mike-wooten-10");
    assert.equal(mikeTail?.start, "15:14");
    assert.equal(mikeTail?.end, "16:59");
    assert.equal(mikeTail?.minutes, 105);
    assert.equal(mikeTail?.recommendation?.orderId, "S-92330");
    const chrisRide = springfield?.findings.find((finding) => finding.id === "2026-12-01-springfield-chris-queary-02");
    assert.equal(chrisRide?.nonPro != null, true);
    assert.equal(chrisRide?.start, "07:06");
    assert.equal(chrisRide?.end, "10:15");
    assert.equal(chrisRide?.minutes, 189);
    assert.equal(chrisRide?.recommendation, null);
    assert.equal(chrisRide?.detail, "Clocked. Activity: Normal Non Pro. No service order on this punch. Clock In Comment: “riding to dayton”.");
    const dayton = DECEMBER_1_REPORTS.find((report) => report.shopId === "dayton");
    const jeffMeeting = dayton?.findings.find((finding) => finding.id === "2026-12-01-dayton-jeff-haney-01");
    assert.equal(jeffMeeting?.nonPro != null, true);
    assert.equal(jeffMeeting?.start, "07:01");
    assert.equal(jeffMeeting?.end, "07:19");
    assert.equal(jeffMeeting?.minutes, 18);
    assert.equal(jeffMeeting?.recommendation, null);
    assert.equal(jeffMeeting?.detail, "Clocked. Activity: Shop Meeting. No service order on this punch.");
    const codyOnGreenville = dayton?.findings.find((finding) => finding.id === "2026-12-01-dayton-cody-kester-04");
    assert.equal(codyOnGreenville?.notAGap, true);
    assert.equal(codyOnGreenville?.start, "08:51");
    assert.equal(codyOnGreenville?.end, "09:37");
    assert.equal(codyOnGreenville?.minutes, 0);
    assert.equal(codyOnGreenville?.suggested, "No edit. Covered on the Greenville shop.");
    const covington = DECEMBER_1_REPORTS.find((report) => report.shopId === "covington");
    const joeGap = covington?.findings.find((finding) => finding.id === "2026-12-01-covington-joe-hueber-04");
    assert.equal(joeGap?.techId, "joe-hueber");
    assert.equal(joeGap?.start, "08:34");
    assert.equal(joeGap?.end, "08:37");
    assert.equal(joeGap?.minutes, 3);
    assert.equal(joeGap?.recommendation?.orderId, "C-90750");
    const greenville = DECEMBER_1_REPORTS.find((report) => report.shopId === "greenville");
    const codyOnDayton = greenville?.findings.find((finding) => finding.id === "2026-12-01-greenville-cody-kester-05");
    assert.equal(codyOnDayton?.notAGap, true);
    assert.equal(codyOnDayton?.start, "07:29");
    assert.equal(codyOnDayton?.end, "08:44");
    assert.equal(codyOnDayton?.minutes, 0);
    assert.equal(codyOnDayton?.suggested, "No edit. Covered on the Dayton shop.");
    const columbus = DECEMBER_1_REPORTS.find((report) => report.shopId === "columbus");
    const chrisDrive = columbus?.findings.find((finding) => finding.id === "2026-12-01-columbus-chris-clark-01");
    assert.equal(chrisDrive?.nonPro != null, true);
    assert.equal(chrisDrive?.start, "06:41");
    assert.equal(chrisDrive?.end, "07:45");
    assert.equal(chrisDrive?.minutes, 64);
    assert.equal(chrisDrive?.recommendation, null);
    assert.equal(chrisDrive?.detail, "Clocked. Activity: Normal Non Pro. No service order on this punch. Clock In Comment: “drive to Columbus”.");
    const chrisReturn = columbus?.findings.find((finding) => finding.id === "2026-12-01-columbus-chris-clark-05");
    assert.equal(chrisReturn?.nonPro != null, true);
    assert.equal(chrisReturn?.start, "16:53");
    assert.equal(chrisReturn?.end, "18:10");
    assert.equal(chrisReturn?.minutes, 77);
    assert.equal(chrisReturn?.detail, "Clocked. Activity: Normal Non Pro. No service order on this punch. Clock In Comment: “drive back to Dayton”.");
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_1_REPORTS, { day: tuesdayDecember1, shopId: "dayton" }), [
      "2026-12-01-dayton-brayden-mapp-14",
      "2026-12-01-dayton-jeff-haney-01",
      "2026-12-01-dayton-jeff-haney-06",
      "2026-12-01-dayton-jeff-haney-08",
      "2026-12-01-dayton-tanveer-dhaliwal-04",
      "2026-12-01-dayton-tanveer-dhaliwal-16",
      "2026-12-01-dayton-zach-spencer-09",
      "2026-12-01-dayton-zach-spencer-12",
      "2026-12-01-dayton-cody-kester-01",
      "2026-12-01-dayton-cody-kester-03",
      "2026-12-01-dayton-cole-lozan-14",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_1_REPORTS, { day: tuesdayDecember1, shopId: "covington" }), [
      "2026-12-01-covington-joe-hueber-04",
      "2026-12-01-covington-oliver-todd-03",
      "2026-12-01-covington-anthony-montgomery-05",
      "2026-12-01-covington-cline-wirick-03",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_1_REPORTS, { day: tuesdayDecember1, shopId: "greenville" }), [
      "2026-12-01-greenville-david-johnson-06",
      "2026-12-01-greenville-jack-eversole-01",
      "2026-12-01-greenville-jack-eversole-04",
      "2026-12-01-greenville-jack-eversole-09",
      "2026-12-01-greenville-jack-eversole-11",
      "2026-12-01-greenville-gage-wills-01",
      "2026-12-01-greenville-gage-wills-12",
      "2026-12-01-greenville-seth-wogoman-01",
      "2026-12-01-greenville-seth-wogoman-07",
      "2026-12-01-greenville-paul-henry-10",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_1_REPORTS, { day: tuesdayDecember1, shopId: "springfield" }), [
      "2026-12-01-springfield-mike-wooten-01",
      "2026-12-01-springfield-mike-wooten-04",
      "2026-12-01-springfield-mike-wooten-10",
      "2026-12-01-springfield-chris-queary-02",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_1_REPORTS, { day: tuesdayDecember1, shopId: "columbus" }), [
      "2026-12-01-columbus-chris-clark-01",
      "2026-12-01-columbus-chris-clark-05",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_1_REPORTS, { day: tuesdayDecember1, shopId: "mobile" }), []);
  });
});

describe("December 2 download", () => {
  it("keeps the Wednesday December 2 Details List download, including the 24-hour placeholder", () => {
    const csv = readFileSync("data/fullbay-timesheets/timesheets-download-2026-12-02.csv", "utf8");
    assert.equal(csv, WEDNESDAY_DECEMBER_2_DETAILS_CSV);
    const file = parseDetailsListCsv(csv, wednesdayDecember2);
    assert.equal(file.date, wednesdayDecember2);
    assert.equal(file.rows.length, 323);
    const byShop = new Map<string, number>();
    for (const record of file.rows) byShop.set(record.shop, (byShop.get(record.shop) ?? 0) + 1);
    assert.equal(byShop.get("The Service Company - Dayton (D)"), 106);
    assert.equal(byShop.get("The Service Company - Covington (C)"), 72);
    assert.equal(byShop.get("The Service Company - Greenville (G)"), 76);
    assert.equal(byShop.get("The Service Company - Columbus (CL)"), 48);
    assert.equal(byShop.get("The Service Company - Springfield (S)"), 21);
    assert.equal(byShop.get("The Service Company-Mobile Units (M)"), undefined);
    const travis = file.rows.filter((record) => record.employee === "Travis Hess");
    assert.equal(travis.length, 1);
    assert.equal(travis[0]?.clock_in, "12:00:00AM 12/2/2026");
    assert.equal(travis[0]?.clock_out, "12:00:00AM 12/3/2026");
    assert.equal(travis[0]?.hours, 24);
    assert.equal(travis[0]?.clock_in_activity, "Inactive");
    assert.equal(travis[0]?.so_complaint, "");
    assert.ok(travis[0]?.shop.includes("Covington"));
    const overnight = file.rows.filter((record) => record.clock_out.includes("12/3/2026") || record.clock_in.includes("12/3/2026"));
    assert.deepEqual(
      overnight.map((record) => record.employee),
      ["Travis Hess", "Kevin Neal", "Thomas Flora"],
    );
    const absent = ["Isaac Stockslager", "Jacob Griffith", "Jimmy Shinkle", "Jimmy Shinkle (Full User)", "Nathaniel Graf", "Nate Graf", "Finn Todd", "Matthew Brookey"];
    assert.equal(
      file.rows.some((record) => absent.includes(record.employee)),
      false,
    );
    assert.equal(file.rows.filter((record) => record.employee === "James Benedict").length, 12);
    assert.equal(file.rows.filter((record) => record.employee === "Kevin Neal").length, 4);
    assert.equal(file.rows.filter((record) => record.employee === "Thomas Flora").length, 6);
    assert.equal(file.rows.filter((record) => record.employee === "John Spichty").length, 6);
    assert.equal(file.rows.filter((record) => record.employee === "Mike Wooten").length, 9);
    assert.equal(file.rows.filter((record) => record.employee === "Chris Clark").length, 7);
    assert.equal(file.rows.filter((record) => record.employee === "Colby Purvis").length, 19);
    assert.equal(file.rows.filter((record) => record.hours === 0).length, 15);
    assert.equal(file.rows.filter((record) => record.open_punch).length, 0);
    assert.equal(
      file.rows.filter((record) => record.clock_in_activity !== "Inactive").length,
      7,
    );
    const prefixes = new Set(
      file.rows.flatMap((record) => {
        const match = /^\s*([A-Za-z]{1,3})-/.exec(record.so_complaint);
        return match ? [match[1]] : [];
      }),
    );
    assert.deepEqual([...prefixes].sort(), ["C", "CL", "D", "G", "S"]);
    assert.equal(
      file.rows.some((record) => record.so_complaint.trim().length > 0 && !/^\s*[A-Za-z]{1,3}-/.test(record.so_complaint)),
      false,
    );
  });

  it("adds Wednesday December 2 without replacing the earlier loaded days", () => {
    assert.equal(SEED.filter((report) => report.day === "2026-10-02").length, OCTOBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === "2026-10-03").length, OCTOBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === monday).length, OCTOBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesday).length, OCTOBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesday).length, OCTOBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursday).length, OCTOBER_8_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober9).length, OCTOBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober10).length, OCTOBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober12).length, OCTOBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober13).length, OCTOBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober14).length, OCTOBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober15).length, OCTOBER_15_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober16).length, OCTOBER_16_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober17).length, OCTOBER_17_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober19).length, OCTOBER_19_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober20).length, OCTOBER_20_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober21).length, OCTOBER_21_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober22).length, OCTOBER_22_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober23).length, OCTOBER_23_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober24).length, OCTOBER_24_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober26).length, OCTOBER_26_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober27).length, OCTOBER_27_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober28).length, OCTOBER_28_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober29).length, OCTOBER_29_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober30).length, OCTOBER_30_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober31).length, OCTOBER_31_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember2).length, NOVEMBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember3).length, NOVEMBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember4).length, NOVEMBER_4_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember5).length, NOVEMBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember6).length, NOVEMBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayNovember7).length, NOVEMBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember9).length, NOVEMBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember10).length, NOVEMBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember11).length, NOVEMBER_11_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember12).length, NOVEMBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember13).length, NOVEMBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayNovember14).length, NOVEMBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember16).length, NOVEMBER_16_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember17).length, NOVEMBER_17_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember18).length, NOVEMBER_18_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember19).length, NOVEMBER_19_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember20).length, NOVEMBER_20_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayNovember21).length, NOVEMBER_21_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember23).length, NOVEMBER_23_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember24).length, NOVEMBER_24_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember25).length, NOVEMBER_25_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember30).length, NOVEMBER_30_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayDecember1).length, DECEMBER_1_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayDecember2).length, DECEMBER_2_REPORTS.length);
    assert.equal(SEED.some((report) => report.day === "2026-10-11"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-18"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-25"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-01"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-08"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-15"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-22"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-26"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-27"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-28"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-29"), false);
  });

  it("builds Wednesday December 2 for the shops with service-order time, without foremen, the placeholder, or zero-SO techs", () => {
    assert.deepEqual(
      DECEMBER_2_REPORTS.map((report) => report.shopId),
      ["dayton", "covington", "greenville", "springfield", "columbus"],
    );
    assert.ok(DECEMBER_2_REPORTS.every((report) => report.day === wednesdayDecember2));
    assert.deepEqual(namesOn(DECEMBER_2_REPORTS, "dayton"), ["Brayden Mapp", "Colby Purvis", "Cole Lozan", "Jeff Haney", "Tanveer Dhaliwal", "Zach Spencer"]);
    assert.deepEqual(namesOn(DECEMBER_2_REPORTS, "covington"), ["Anthony Montgomery", "Cline Wirick", "Dane Shelton", "Joe Hueber", "Kody Peters", "Oliver Todd"]);
    assert.deepEqual(namesOn(DECEMBER_2_REPORTS, "greenville"), ["Cody Kester", "David Johnson", "Gage Wills", "Jack Eversole", "Kyle Hickman", "Paul Henry", "Seth Wogoman"]);
    assert.deepEqual(namesOn(DECEMBER_2_REPORTS, "springfield"), ["Chris Queary", "John Spichty", "Mike Wooten"]);
    assert.deepEqual(namesOn(DECEMBER_2_REPORTS, "columbus"), ["Chris Clark", "Derek Roby", "Griffin Davis", "Stephen Hill"]);
    assert.equal(namesOn(DECEMBER_2_REPORTS, "mobile").length, 0);
    const techs = DECEMBER_2_REPORTS.flatMap((report) => report.technicians);
    assert.equal(techs.length, 26);
    const dropped = ["Thomas Flora", "James Benedict", "Isaac Stockslager", "Kevin Neal", "Jimmy Shinkle", "Travis Hess", "Finn Todd"];
    assert.equal(
      techs.some((tech) => dropped.includes(tech.name)),
      false,
    );
    assert.deepEqual(
      techs.filter((tech) => tech.clockedHours >= 14).map((tech) => tech.id),
      [],
    );
    assert.deepEqual(
      techs.filter((tech) => tech.foreignCoveredHours != null).map((tech) => [tech.shopId, tech.id, tech.foreignCoveredHours]),
      [],
    );
    assert.deepEqual(
      Object.fromEntries(
        DECEMBER_2_REPORTS.map((report) => [
          report.shopId,
          {
            techs: report.technicians.length,
            findings: report.findings.length,
            suggestions: requiredDecisionFindingIds(DECEMBER_2_REPORTS, { day: report.day, shopId: report.shopId }).length,
          },
        ]),
      ),
      {
        dayton: { techs: 6, findings: 106, suggestions: 8 },
        covington: { techs: 6, findings: 68, suggestions: 7 },
        greenville: { techs: 7, findings: 66, suggestions: 4 },
        springfield: { techs: 3, findings: 24, suggestions: 6 },
        columbus: { techs: 4, findings: 33, suggestions: 4 },
      },
    );
    const hours = Object.fromEntries(techs.map((tech) => [`${tech.shopId}:${tech.id}`, [tech.clockedHours, tech.soHours]]));
    assert.deepEqual(hours, {
      "dayton:zach-spencer": [9.4, 8.99],
      "dayton:brayden-mapp": [9.04, 8.97],
      "dayton:cole-lozan": [9.34, 9.23],
      "dayton:colby-purvis": [9.05, 9.02],
      "dayton:jeff-haney": [9.86, 9.12],
      "dayton:tanveer-dhaliwal": [4.97, 3.57],
      "covington:kody-peters": [9.37, 9.3],
      "covington:anthony-montgomery": [9.19, 9.11],
      "covington:joe-hueber": [9.06, 9.04],
      "covington:cline-wirick": [8.78, 8.53],
      "covington:dane-shelton": [8.99, 8.96],
      "covington:oliver-todd": [8.64, 8.51],
      "greenville:kyle-hickman": [9.26, 9.26],
      "greenville:david-johnson": [9.08, 9.05],
      "greenville:seth-wogoman": [8.9, 8.88],
      "greenville:gage-wills": [8.88, 8.87],
      "greenville:jack-eversole": [8.96, 8.22],
      "greenville:cody-kester": [9, 8.96],
      "greenville:paul-henry": [6.17, 5.81],
      "springfield:chris-queary": [10.08, 9.64],
      "springfield:john-spichty": [8.82, 8.05],
      "springfield:mike-wooten": [9.31, 8.87],
      "columbus:chris-clark": [11.16, 8.98],
      "columbus:griffin-davis": [9.22, 9.2],
      "columbus:derek-roby": [9.24, 9.2],
      "columbus:stephen-hill": [9.37, 9.29],
    });
    const chris = techs.find((tech) => tech.id === "chris-clark");
    assert.equal(chris?.name, "Chris Clark");
    assert.equal(chris?.shopId, "columbus");
    assert.equal(
      techs.every((tech) => tech.clockedHours <= (chris?.clockedHours ?? 0)),
      true,
    );
    assert.equal(
      DECEMBER_2_REPORTS.some((report) => report.findings.some((finding) => finding.minutes >= 24 * 60)),
      false,
    );
    assert.equal(
      DECEMBER_2_REPORTS.flatMap((report) => report.findings).filter((finding) => finding.forgotClockOut).length,
      0,
    );
    const duplicated = techs.map((tech) => tech.name).filter((name, index, all) => all.indexOf(name) !== index);
    assert.deepEqual(duplicated, []);
    assertReportShape(DECEMBER_2_REPORTS);
  });

  it("suggests the uncovered stretches and the Non-Pro reviews, and leaves covered Non-Pro and other shops’ punches off the suggestion list", () => {
    assert.equal(
      DECEMBER_2_REPORTS.some((report) => report.technicians.some((tech) => tech.id === "travis-hess" || tech.id === "thomas-flora" || tech.id === "kevin-neal" || tech.id === "james-benedict" || tech.id === "isaac-stockslager" || tech.id === "jimmy-shinkle" || tech.id === "finn-todd")),
      false,
    );
    assert.equal(
      DECEMBER_2_REPORTS.some((report) => report.shopId === "mobile"),
      false,
    );
    assert.equal(
      DECEMBER_2_REPORTS.some((report) => report.findings.some((finding) => (finding.suggested ?? "").startsWith("No edit. Covered on the"))),
      false,
    );
    const springfield = DECEMBER_2_REPORTS.find((report) => report.shopId === "springfield");
    const mikeMorning = springfield?.findings.find((finding) => finding.id === "2026-12-02-springfield-mike-wooten-01");
    assert.equal(mikeMorning?.start, "07:02");
    assert.equal(mikeMorning?.end, "07:13");
    assert.equal(mikeMorning?.minutes, 11);
    assert.equal(mikeMorning?.recommendation?.orderId, "S-92303");
    assert.equal(
      mikeMorning?.recommendation?.summary,
      "Start S-92303 Diagnose -Check Engine Wa ... at 7:02 AM instead of 7:13 AM. The timesheet has no service order on this stretch.",
    );
    const mikeTail = springfield?.findings.find((finding) => finding.id === "2026-12-02-springfield-mike-wooten-11");
    assert.equal(mikeTail?.start, "16:19");
    assert.equal(mikeTail?.end, "16:21");
    assert.equal(mikeTail?.minutes, 2);
    assert.equal(mikeTail?.recommendation?.orderId, "S-92155");
    const johnCleaning = springfield?.findings.find((finding) => finding.id === "2026-12-02-springfield-john-spichty-02");
    assert.equal(johnCleaning?.nonPro != null, true);
    assert.equal(johnCleaning?.start, "07:20");
    assert.equal(johnCleaning?.end, "07:46");
    assert.equal(johnCleaning?.minutes, 26);
    assert.equal(johnCleaning?.recommendation, null);
    assert.equal(johnCleaning?.detail, "Clocked. Activity: Normal Non Pro. No service order on this punch. Clock In Comment: “cleaning”.");
    const dayton = DECEMBER_2_REPORTS.find((report) => report.shopId === "dayton");
    const jeffMeeting = dayton?.findings.find((finding) => finding.id === "2026-12-02-dayton-jeff-haney-01");
    assert.equal(jeffMeeting?.nonPro != null, true);
    assert.equal(jeffMeeting?.start, "07:03");
    assert.equal(jeffMeeting?.end, "07:42");
    assert.equal(jeffMeeting?.minutes, 39);
    assert.equal(jeffMeeting?.recommendation, null);
    assert.equal(jeffMeeting?.detail, "Clocked. Activity: Shop Meeting. No service order on this punch.");
    const tanveerClean = dayton?.findings.find((finding) => finding.id === "2026-12-02-dayton-tanveer-dhaliwal-03");
    assert.equal(tanveerClean?.notAGap, true);
    assert.equal(tanveerClean?.start, "07:12");
    assert.equal(tanveerClean?.end, "08:32");
    assert.equal(tanveerClean?.minutes, 80);
    assert.equal(tanveerClean?.suggested, "Covered by Non-Pro. No edit.");
    const covington = DECEMBER_2_REPORTS.find((report) => report.shopId === "covington");
    const oliverGap = covington?.findings.find((finding) => finding.id === "2026-12-02-covington-oliver-todd-01");
    assert.equal(oliverGap?.techId, "oliver-todd");
    assert.equal(oliverGap?.start, "07:06");
    assert.equal(oliverGap?.end, "07:14");
    assert.equal(oliverGap?.minutes, 8);
    assert.equal(oliverGap?.recommendation?.orderId, "C-88291");
    const greenville = DECEMBER_2_REPORTS.find((report) => report.shopId === "greenville");
    const jackGap = greenville?.findings.find((finding) => finding.id === "2026-12-02-greenville-jack-eversole-06");
    assert.equal(jackGap?.start, "10:21");
    assert.equal(jackGap?.end, "10:58");
    assert.equal(jackGap?.minutes, 37);
    assert.equal(jackGap?.recommendation?.orderId, "G-92344");
    const paulWaiting = greenville?.findings.find((finding) => finding.id === "2026-12-02-greenville-paul-henry-05");
    assert.equal(paulWaiting?.nonPro == null, true);
    assert.equal(paulWaiting?.start, "11:37");
    assert.equal(paulWaiting?.end, "11:48");
    assert.equal(paulWaiting?.minutes, 11);
    assert.equal(paulWaiting?.suggested, "Non-Pro “Waiting on job”. That stretch stays off billable service-order time.");
    const columbus = DECEMBER_2_REPORTS.find((report) => report.shopId === "columbus");
    const chrisDrive = columbus?.findings.find((finding) => finding.id === "2026-12-02-columbus-chris-clark-01");
    assert.equal(chrisDrive?.nonPro != null, true);
    assert.equal(chrisDrive?.start, "06:37");
    assert.equal(chrisDrive?.end, "07:41");
    assert.equal(chrisDrive?.minutes, 64);
    assert.equal(chrisDrive?.recommendation, null);
    assert.equal(chrisDrive?.detail, "Clocked. Activity: Normal Non Pro. No service order on this punch. Clock In Comment: “drive to Columbus”.");
    const chrisReturn = columbus?.findings.find((finding) => finding.id === "2026-12-02-columbus-chris-clark-05");
    assert.equal(chrisReturn?.nonPro != null, true);
    assert.equal(chrisReturn?.start, "17:09");
    assert.equal(chrisReturn?.end, "18:15");
    assert.equal(chrisReturn?.minutes, 66);
    assert.equal(chrisReturn?.detail, "Clocked. Activity: Normal Non Pro. No service order on this punch. Clock In Comment: “drive back to Dayton”.");
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_2_REPORTS, { day: wednesdayDecember2, shopId: "dayton" }), [
      "2026-12-02-dayton-zach-spencer-10",
      "2026-12-02-dayton-zach-spencer-15",
      "2026-12-02-dayton-brayden-mapp-02",
      "2026-12-02-dayton-brayden-mapp-11",
      "2026-12-02-dayton-cole-lozan-20",
      "2026-12-02-dayton-jeff-haney-01",
      "2026-12-02-dayton-jeff-haney-05",
      "2026-12-02-dayton-tanveer-dhaliwal-01",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_2_REPORTS, { day: wednesdayDecember2, shopId: "covington" }), [
      "2026-12-02-covington-kody-peters-03",
      "2026-12-02-covington-anthony-montgomery-02",
      "2026-12-02-covington-cline-wirick-01",
      "2026-12-02-covington-cline-wirick-11",
      "2026-12-02-covington-cline-wirick-21",
      "2026-12-02-covington-cline-wirick-24",
      "2026-12-02-covington-oliver-todd-01",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_2_REPORTS, { day: wednesdayDecember2, shopId: "greenville" }), [
      "2026-12-02-greenville-seth-wogoman-01",
      "2026-12-02-greenville-jack-eversole-01",
      "2026-12-02-greenville-jack-eversole-06",
      "2026-12-02-greenville-cody-kester-06",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_2_REPORTS, { day: wednesdayDecember2, shopId: "springfield" }), [
      "2026-12-02-springfield-chris-queary-01",
      "2026-12-02-springfield-john-spichty-02",
      "2026-12-02-springfield-john-spichty-06",
      "2026-12-02-springfield-mike-wooten-01",
      "2026-12-02-springfield-mike-wooten-05",
      "2026-12-02-springfield-mike-wooten-11",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_2_REPORTS, { day: wednesdayDecember2, shopId: "columbus" }), [
      "2026-12-02-columbus-chris-clark-01",
      "2026-12-02-columbus-chris-clark-05",
      "2026-12-02-columbus-derek-roby-04",
      "2026-12-02-columbus-stephen-hill-05",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_2_REPORTS, { day: wednesdayDecember2, shopId: "mobile" }), []);
  });
});

describe("December 3 download", () => {
  it("keeps the Thursday December 3 Details List download, including the 24-hour placeholder", () => {
    const csv = readFileSync("data/fullbay-timesheets/timesheets-download-2026-12-03.csv", "utf8");
    assert.equal(csv, THURSDAY_DECEMBER_3_DETAILS_CSV);
    const file = parseDetailsListCsv(csv, thursdayDecember3);
    assert.equal(file.date, thursdayDecember3);
    assert.equal(file.rows.length, 324);
    const byShop = new Map<string, number>();
    for (const record of file.rows) byShop.set(record.shop, (byShop.get(record.shop) ?? 0) + 1);
    assert.equal(byShop.get("The Service Company - Dayton (D)"), 83);
    assert.equal(byShop.get("The Service Company - Covington (C)"), 70);
    assert.equal(byShop.get("The Service Company - Greenville (G)"), 106);
    assert.equal(byShop.get("The Service Company - Columbus (CL)"), 34);
    assert.equal(byShop.get("The Service Company - Springfield (S)"), 31);
    assert.equal(byShop.get("The Service Company-Mobile Units (M)"), undefined);
    const travis = file.rows.filter((record) => record.employee === "Travis Hess");
    assert.equal(travis.length, 1);
    assert.equal(travis[0]?.clock_in, "12:00:00AM 12/3/2026");
    assert.equal(travis[0]?.clock_out, "12:00:00AM 12/4/2026");
    assert.equal(travis[0]?.hours, 24);
    assert.equal(travis[0]?.clock_in_activity, "Inactive");
    assert.equal(travis[0]?.so_complaint, "");
    assert.ok(travis[0]?.shop.includes("Covington"));
    const overnight = file.rows.filter((record) => record.clock_out.includes("12/4/2026") || record.clock_in.includes("12/4/2026"));
    assert.deepEqual(
      overnight.map((record) => record.employee),
      ["Travis Hess"],
    );
    const absent = ["Isaac Stockslager", "Jacob Griffith", "Jimmy Shinkle", "Jimmy Shinkle (Full User)", "Nathaniel Graf", "Nate Graf", "Finn Todd", "Matthew Brookey"];
    assert.equal(
      file.rows.some((record) => absent.includes(record.employee)),
      false,
    );
    assert.equal(file.rows.filter((record) => record.employee === "James Benedict").length, 2);
    assert.equal(file.rows.filter((record) => record.employee === "Kevin Neal").length, 2);
    assert.equal(file.rows.filter((record) => record.employee === "Thomas Flora").length, 9);
    assert.equal(file.rows.filter((record) => record.employee === "John Spichty").length, 4);
    assert.equal(file.rows.filter((record) => record.employee === "Mike Wooten").length, 12);
    assert.equal(file.rows.filter((record) => record.employee === "Chris Clark").length, 10);
    assert.equal(file.rows.filter((record) => record.employee === "Colby Purvis").length, 4);
    assert.equal(file.rows.filter((record) => record.hours === 0).length, 23);
    assert.equal(file.rows.filter((record) => record.open_punch).length, 0);
    assert.equal(
      file.rows.filter((record) => record.clock_in_activity !== "Inactive").length,
      12,
    );
    const prefixes = new Set(
      file.rows.flatMap((record) => {
        const match = /^\s*([A-Za-z]{1,3})-/.exec(record.so_complaint);
        return match ? [match[1]] : [];
      }),
    );
    assert.deepEqual([...prefixes].sort(), ["C", "CL", "D", "G", "S"]);
    assert.equal(
      file.rows.some((record) => record.so_complaint.trim().length > 0 && !/^\s*[A-Za-z]{1,3}-/.test(record.so_complaint)),
      false,
    );
  });

  it("adds Thursday December 3 without replacing the earlier loaded days", () => {
    assert.equal(SEED.filter((report) => report.day === "2026-10-02").length, OCTOBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === "2026-10-03").length, OCTOBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === monday).length, OCTOBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesday).length, OCTOBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesday).length, OCTOBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursday).length, OCTOBER_8_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober9).length, OCTOBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober10).length, OCTOBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober12).length, OCTOBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober13).length, OCTOBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober14).length, OCTOBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober15).length, OCTOBER_15_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober16).length, OCTOBER_16_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober17).length, OCTOBER_17_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober19).length, OCTOBER_19_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober20).length, OCTOBER_20_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober21).length, OCTOBER_21_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober22).length, OCTOBER_22_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober23).length, OCTOBER_23_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober24).length, OCTOBER_24_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober26).length, OCTOBER_26_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober27).length, OCTOBER_27_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober28).length, OCTOBER_28_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober29).length, OCTOBER_29_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober30).length, OCTOBER_30_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober31).length, OCTOBER_31_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember2).length, NOVEMBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember3).length, NOVEMBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember4).length, NOVEMBER_4_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember5).length, NOVEMBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember6).length, NOVEMBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayNovember7).length, NOVEMBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember9).length, NOVEMBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember10).length, NOVEMBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember11).length, NOVEMBER_11_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember12).length, NOVEMBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember13).length, NOVEMBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayNovember14).length, NOVEMBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember16).length, NOVEMBER_16_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember17).length, NOVEMBER_17_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember18).length, NOVEMBER_18_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember19).length, NOVEMBER_19_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember20).length, NOVEMBER_20_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayNovember21).length, NOVEMBER_21_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember23).length, NOVEMBER_23_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember24).length, NOVEMBER_24_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember25).length, NOVEMBER_25_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember30).length, NOVEMBER_30_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayDecember1).length, DECEMBER_1_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayDecember2).length, DECEMBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayDecember3).length, DECEMBER_3_REPORTS.length);
    assert.equal(SEED.some((report) => report.day === "2026-10-11"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-18"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-25"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-01"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-08"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-15"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-22"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-26"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-27"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-28"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-29"), false);
  });

  it("builds Thursday December 3 for the shops with service-order time, without foremen, the placeholder, or zero-SO techs", () => {
    assert.deepEqual(
      DECEMBER_3_REPORTS.map((report) => report.shopId),
      ["dayton", "covington", "greenville", "springfield", "columbus"],
    );
    assert.ok(DECEMBER_3_REPORTS.every((report) => report.day === thursdayDecember3));
    assert.deepEqual(namesOn(DECEMBER_3_REPORTS, "dayton"), ["Brayden Mapp", "Cody Kester", "Colby Purvis", "Cole Lozan", "Jeff Haney", "Tanveer Dhaliwal", "Zach Spencer"]);
    assert.deepEqual(namesOn(DECEMBER_3_REPORTS, "covington"), ["Anthony Montgomery", "Cline Wirick", "Dane Shelton", "Joe Hueber", "Kody Peters", "Oliver Todd"]);
    assert.deepEqual(namesOn(DECEMBER_3_REPORTS, "greenville"), ["Cody Kester", "David Johnson", "Gage Wills", "Jack Eversole", "Kyle Hickman", "Paul Henry", "Seth Wogoman"]);
    assert.deepEqual(namesOn(DECEMBER_3_REPORTS, "springfield"), ["Chris Queary", "John Spichty", "Mike Wooten"]);
    assert.deepEqual(namesOn(DECEMBER_3_REPORTS, "columbus"), ["Chris Clark", "Derek Roby", "Griffin Davis", "Stephen Hill"]);
    assert.equal(namesOn(DECEMBER_3_REPORTS, "mobile").length, 0);
    const techs = DECEMBER_3_REPORTS.flatMap((report) => report.technicians);
    assert.equal(techs.length, 27);
    const dropped = ["Thomas Flora", "James Benedict", "Isaac Stockslager", "Kevin Neal", "Jimmy Shinkle", "Travis Hess", "Finn Todd"];
    assert.equal(
      techs.some((tech) => dropped.includes(tech.name)),
      false,
    );
    assert.deepEqual(
      techs.filter((tech) => tech.clockedHours >= 14).map((tech) => tech.id),
      [],
    );
    assert.deepEqual(
      techs.filter((tech) => tech.foreignCoveredHours != null).map((tech) => [tech.shopId, tech.id, tech.foreignCoveredHours]),
      [["greenville", "cody-kester", 1.08]],
    );
    assert.deepEqual(
      Object.fromEntries(
        DECEMBER_3_REPORTS.map((report) => [
          report.shopId,
          {
            techs: report.technicians.length,
            findings: report.findings.length,
            suggestions: requiredDecisionFindingIds(DECEMBER_3_REPORTS, { day: report.day, shopId: report.shopId }).length,
          },
        ]),
      ),
      {
        dayton: { techs: 7, findings: 85, suggestions: 7 },
        covington: { techs: 6, findings: 69, suggestions: 8 },
        greenville: { techs: 7, findings: 92, suggestions: 9 },
        springfield: { techs: 3, findings: 33, suggestions: 6 },
        columbus: { techs: 4, findings: 26, suggestions: 2 },
      },
    );
    const hours = Object.fromEntries(techs.map((tech) => [`${tech.shopId}:${tech.id}`, [tech.clockedHours, tech.soHours]]));
    assert.deepEqual(hours, {
      "dayton:brayden-mapp": [11.33, 10.28],
      "dayton:jeff-haney": [9.46, 8.32],
      "dayton:colby-purvis": [9.01, 9],
      "dayton:tanveer-dhaliwal": [9.63, 8.87],
      "dayton:zach-spencer": [8.9, 8.88],
      "dayton:cole-lozan": [8.79, 8.75],
      "dayton:cody-kester": [1.08, 1.08],
      "covington:kody-peters": [8.63, 8.63],
      "covington:anthony-montgomery": [9.29, 9.21],
      "covington:joe-hueber": [9.05, 9.04],
      "covington:cline-wirick": [9.02, 8.84],
      "covington:oliver-todd": [9.25, 9.23],
      "covington:dane-shelton": [9.1, 8.6],
      "greenville:david-johnson": [9.05, 8.99],
      "greenville:jack-eversole": [9.05, 8.84],
      "greenville:kyle-hickman": [9.08, 8.96],
      "greenville:gage-wills": [8.94, 8.76],
      "greenville:seth-wogoman": [9.07, 8.66],
      "greenville:cody-kester": [8.12, 8.02],
      "greenville:paul-henry": [5.64, 5.41],
      "springfield:chris-queary": [9.96, 9.5],
      "springfield:john-spichty": [9.11, 9.11],
      "springfield:mike-wooten": [9.16, 7.3],
      "columbus:chris-clark": [10.82, 8.69],
      "columbus:griffin-davis": [9.39, 9.37],
      "columbus:derek-roby": [9.18, 9.16],
      "columbus:stephen-hill": [9.48, 9.46],
    });
    const brayden = techs.find((tech) => tech.id === "brayden-mapp");
    assert.equal(brayden?.name, "Brayden Mapp");
    assert.equal(brayden?.shopId, "dayton");
    assert.equal(
      techs.every((tech) => tech.clockedHours <= (brayden?.clockedHours ?? 0)),
      true,
    );
    assert.equal(
      DECEMBER_3_REPORTS.some((report) => report.findings.some((finding) => finding.minutes >= 24 * 60)),
      false,
    );
    assert.equal(
      DECEMBER_3_REPORTS.flatMap((report) => report.findings).filter((finding) => finding.forgotClockOut).length,
      0,
    );
    const duplicated = techs.map((tech) => tech.name).filter((name, index, all) => all.indexOf(name) !== index);
    assert.deepEqual(duplicated, ["Cody Kester"]);
    assertReportShape(DECEMBER_3_REPORTS);
  });

  it("suggests the uncovered stretches and the Non-Pro reviews, and leaves the covered cross-shop punches off the suggestion list", () => {
    assert.equal(
      DECEMBER_3_REPORTS.some((report) => report.technicians.some((tech) => tech.id === "travis-hess" || tech.id === "thomas-flora" || tech.id === "kevin-neal" || tech.id === "james-benedict" || tech.id === "isaac-stockslager" || tech.id === "jimmy-shinkle" || tech.id === "finn-todd")),
      false,
    );
    assert.equal(
      DECEMBER_3_REPORTS.some((report) => report.shopId === "mobile"),
      false,
    );
    const springfield = DECEMBER_3_REPORTS.find((report) => report.shopId === "springfield");
    const mikeGap = springfield?.findings.find((finding) => finding.id === "2026-12-03-springfield-mike-wooten-02");
    assert.equal(mikeGap?.start, "07:05");
    assert.equal(mikeGap?.end, "07:39");
    assert.equal(mikeGap?.minutes, 34);
    assert.equal(mikeGap?.recommendation?.orderId, "S-92384");
    assert.equal(
      mikeGap?.recommendation?.summary,
      "Start S-92384 Unit info needed (and pic ... at 7:05 AM instead of 7:39 AM. The timesheet has no service order on this stretch.",
    );
    const mikeTail = springfield?.findings.find((finding) => finding.id === "2026-12-03-springfield-mike-wooten-13");
    assert.equal(mikeTail?.start, "12:11");
    assert.equal(mikeTail?.end, "13:23");
    assert.equal(mikeTail?.minutes, 72);
    assert.equal(mikeTail?.recommendation?.orderId, "S-92303");
    const dayton = DECEMBER_3_REPORTS.find((report) => report.shopId === "dayton");
    const jeffMeeting = dayton?.findings.find((finding) => finding.id === "2026-12-03-dayton-jeff-haney-01");
    assert.equal(jeffMeeting?.nonPro != null, true);
    assert.equal(jeffMeeting?.start, "06:59");
    assert.equal(jeffMeeting?.end, "07:48");
    assert.equal(jeffMeeting?.minutes, 49);
    assert.equal(jeffMeeting?.recommendation, null);
    assert.equal(jeffMeeting?.detail, "Clocked. Activity: Shop Meeting. No service order on this punch.");
    const braydenTires = dayton?.findings.find((finding) => finding.id === "2026-12-03-dayton-brayden-mapp-15");
    assert.equal(braydenTires?.notAGap, true);
    assert.equal(braydenTires?.start, "15:17");
    assert.equal(braydenTires?.end, "16:19");
    assert.equal(braydenTires?.minutes, 62);
    assert.equal(braydenTires?.suggested, "Covered by Non-Pro. No edit.");
    assert.equal(braydenTires?.detail, "Clocked. Activity: Normal Non Pro. No service order on this punch. Clock In Comment: “Tires on jeffs truck”.");
    const tanveerClean = dayton?.findings.find((finding) => finding.id === "2026-12-03-dayton-tanveer-dhaliwal-09");
    assert.equal(tanveerClean?.nonPro != null, true);
    assert.equal(tanveerClean?.start, "16:11");
    assert.equal(tanveerClean?.end, "16:55");
    assert.equal(tanveerClean?.minutes, 44);
    assert.equal(tanveerClean?.recommendation, null);
    assert.equal(tanveerClean?.detail, "Clocked. Activity: Normal Non Pro. No service order on this punch. Clock In Comment: “shop clean”.");
    const codyOnGreenville = dayton?.findings.find((finding) => finding.id === "2026-12-03-dayton-cody-kester-03");
    assert.equal(codyOnGreenville?.notAGap, true);
    assert.equal(codyOnGreenville?.start, "07:16");
    assert.equal(codyOnGreenville?.end, "07:37");
    assert.equal(codyOnGreenville?.minutes, 0);
    assert.equal(codyOnGreenville?.suggested, "No edit. Covered on the Greenville shop.");
    const covington = DECEMBER_3_REPORTS.find((report) => report.shopId === "covington");
    const clineGap = covington?.findings.find((finding) => finding.id === "2026-12-03-covington-cline-wirick-01");
    assert.equal(clineGap?.techId, "cline-wirick");
    assert.equal(clineGap?.start, "07:00");
    assert.equal(clineGap?.end, "07:03");
    assert.equal(clineGap?.minutes, 3);
    assert.equal(clineGap?.recommendation?.orderId, "C-91790");
    const greenville = DECEMBER_3_REPORTS.find((report) => report.shopId === "greenville");
    const codyOnDayton = greenville?.findings.find((finding) => finding.id === "2026-12-03-greenville-cody-kester-09");
    assert.equal(codyOnDayton?.notAGap, true);
    assert.equal(codyOnDayton?.start, "07:38");
    assert.equal(codyOnDayton?.end, "08:00");
    assert.equal(codyOnDayton?.minutes, 0);
    assert.equal(codyOnDayton?.suggested, "No edit. Covered on the Dayton shop.");
    const paulWaiting = greenville?.findings.find((finding) => finding.id === "2026-12-03-greenville-paul-henry-05");
    assert.equal(paulWaiting?.nonPro == null, true);
    assert.equal(paulWaiting?.start, "11:43");
    assert.equal(paulWaiting?.end, "11:50");
    assert.equal(paulWaiting?.minutes, 7);
    assert.equal(paulWaiting?.suggested, "Non-Pro “waiting on job”. That stretch stays off billable service-order time.");
    const columbus = DECEMBER_3_REPORTS.find((report) => report.shopId === "columbus");
    const chrisDrive = columbus?.findings.find((finding) => finding.id === "2026-12-03-columbus-chris-clark-01");
    assert.equal(chrisDrive?.nonPro != null, true);
    assert.equal(chrisDrive?.start, "06:40");
    assert.equal(chrisDrive?.end, "07:41");
    assert.equal(chrisDrive?.minutes, 61);
    assert.equal(chrisDrive?.recommendation, null);
    assert.equal(chrisDrive?.detail, "Clocked. Activity: Normal Non Pro. No service order on this punch. Clock In Comment: “drive to Columbus”.");
    const chrisReturn = columbus?.findings.find((finding) => finding.id === "2026-12-03-columbus-chris-clark-07");
    assert.equal(chrisReturn?.nonPro != null, true);
    assert.equal(chrisReturn?.start, "17:15");
    assert.equal(chrisReturn?.end, "18:20");
    assert.equal(chrisReturn?.minutes, 65);
    assert.equal(chrisReturn?.detail, "Clocked. Activity: Normal Non Pro. No service order on this punch. Clock In Comment: “drive back to Dayton”.");
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_3_REPORTS, { day: thursdayDecember3, shopId: "dayton" }), [
      "2026-12-03-dayton-jeff-haney-01",
      "2026-12-03-dayton-jeff-haney-05",
      "2026-12-03-dayton-jeff-haney-12",
      "2026-12-03-dayton-jeff-haney-14",
      "2026-12-03-dayton-jeff-haney-16",
      "2026-12-03-dayton-jeff-haney-18",
      "2026-12-03-dayton-tanveer-dhaliwal-09",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_3_REPORTS, { day: thursdayDecember3, shopId: "covington" }), [
      "2026-12-03-covington-anthony-montgomery-07",
      "2026-12-03-covington-anthony-montgomery-10",
      "2026-12-03-covington-cline-wirick-01",
      "2026-12-03-covington-cline-wirick-04",
      "2026-12-03-covington-dane-shelton-05",
      "2026-12-03-covington-dane-shelton-13",
      "2026-12-03-covington-dane-shelton-19",
      "2026-12-03-covington-dane-shelton-22",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_3_REPORTS, { day: thursdayDecember3, shopId: "greenville" }), [
      "2026-12-03-greenville-jack-eversole-01",
      "2026-12-03-greenville-jack-eversole-04",
      "2026-12-03-greenville-kyle-hickman-05",
      "2026-12-03-greenville-kyle-hickman-06",
      "2026-12-03-greenville-gage-wills-01",
      "2026-12-03-greenville-seth-wogoman-01",
      "2026-12-03-greenville-seth-wogoman-04",
      "2026-12-03-greenville-cody-kester-02",
      "2026-12-03-greenville-cody-kester-04",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_3_REPORTS, { day: thursdayDecember3, shopId: "springfield" }), [
      "2026-12-03-springfield-chris-queary-06",
      "2026-12-03-springfield-chris-queary-12",
      "2026-12-03-springfield-mike-wooten-02",
      "2026-12-03-springfield-mike-wooten-04",
      "2026-12-03-springfield-mike-wooten-10",
      "2026-12-03-springfield-mike-wooten-13",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_3_REPORTS, { day: thursdayDecember3, shopId: "columbus" }), [
      "2026-12-03-columbus-chris-clark-01",
      "2026-12-03-columbus-chris-clark-07",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_3_REPORTS, { day: thursdayDecember3, shopId: "mobile" }), []);
  });
});

describe("December 4 download", () => {
  it("keeps the Friday December 4 Details List download, including both 24-hour placeholders", () => {
    const csv = readFileSync("data/fullbay-timesheets/timesheets-download-2026-12-04.csv", "utf8");
    assert.equal(csv, FRIDAY_DECEMBER_4_DETAILS_CSV);
    const file = parseDetailsListCsv(csv, fridayDecember4);
    assert.equal(file.date, fridayDecember4);
    assert.equal(file.rows.length, 306);
    const byShop = new Map<string, number>();
    for (const record of file.rows) byShop.set(record.shop, (byShop.get(record.shop) ?? 0) + 1);
    assert.equal(byShop.get("The Service Company - Dayton (D)"), 71);
    assert.equal(byShop.get("The Service Company - Covington (C)"), 88);
    assert.equal(byShop.get("The Service Company - Greenville (G)"), 94);
    assert.equal(byShop.get("The Service Company - Columbus (CL)"), 24);
    assert.equal(byShop.get("The Service Company - Springfield (S)"), 29);
    assert.equal(byShop.get("The Service Company-Mobile Units (M)"), undefined);
    const travis = file.rows.filter((record) => record.employee === "Travis Hess");
    assert.equal(travis.length, 1);
    assert.equal(travis[0]?.clock_in, "12:00:00AM 12/4/2026");
    assert.equal(travis[0]?.clock_out, "12:00:00AM 12/5/2026");
    assert.equal(travis[0]?.hours, 24);
    assert.equal(travis[0]?.clock_in_activity, "Inactive");
    assert.equal(travis[0]?.so_complaint, "");
    assert.ok(travis[0]?.shop.includes("Covington"));
    const jacob = file.rows.filter((record) => record.employee === "Jacob Griffith");
    assert.equal(jacob.length, 1);
    assert.equal(jacob[0]?.clock_in, "12:00:00AM 12/4/2026");
    assert.equal(jacob[0]?.clock_out, "12:00:00AM 12/5/2026");
    assert.equal(jacob[0]?.hours, 24);
    assert.equal(jacob[0]?.clock_in_activity, "Inactive");
    assert.equal(jacob[0]?.so_complaint, "");
    assert.ok(jacob[0]?.shop.includes("Dayton"));
    const overnight = file.rows.filter((record) => record.clock_out.includes("12/5/2026") || record.clock_in.includes("12/5/2026"));
    assert.deepEqual(
      overnight.map((record) => `${record.employee}|${record.hours}`),
      ["Travis Hess|24", "Jacob Griffith|24"],
    );
    const brayden = file.rows.filter((record) => record.employee === "Brayden Mapp");
    assert.equal(brayden.length, 7);
    assert.equal(brayden[0]?.clock_in, "5:48:28AM 12/4/2026");
    assert.equal(brayden[0]?.clock_out, "3:01:30PM 12/4/2026");
    assert.equal(brayden[0]?.hours, 9.22);
    assert.equal(brayden.filter((record) => record.so_complaint === "").length, 1);
    assert.equal(
      brayden.some((record) => record.clock_out.includes("12/5/2026") || record.hours >= 14),
      false,
    );
    const absent = ["James Benedict", "Isaac Stockslager", "Jimmy Shinkle (Full User)", "Griffin Davis", "Finn Todd", "Nate Graf"];
    assert.equal(
      file.rows.some((record) => absent.includes(record.employee)),
      false,
    );
    assert.equal(file.rows.filter((record) => record.employee === "Jimmy Shinkle").length, 6);
    assert.equal(file.rows.filter((record) => record.employee === "Kevin Neal").length, 2);
    assert.equal(file.rows.filter((record) => record.employee === "Thomas Flora").length, 11);
    assert.equal(file.rows.filter((record) => record.employee === "John Spichty").length, 7);
    assert.equal(file.rows.filter((record) => record.employee === "Mike Wooten").length, 12);
    assert.equal(file.rows.filter((record) => record.employee === "Chris Clark").length, 6);
    assert.equal(file.rows.filter((record) => record.employee === "Matthew Brookey").length, 12);
    assert.equal(file.rows.filter((record) => record.employee === "Nathaniel Graf").length, 9);
    assert.equal(file.rows.filter((record) => record.hours === 0).length, 21);
    assert.equal(file.rows.filter((record) => record.open_punch).length, 0);
    assert.equal(
      file.rows.filter((record) => record.clock_in_activity !== "Inactive").length,
      15,
    );
    const prefixes = new Set(
      file.rows.flatMap((record) => {
        const match = /^\s*([A-Za-z]{1,3})-/.exec(record.so_complaint);
        return match ? [match[1]] : [];
      }),
    );
    assert.deepEqual([...prefixes].sort(), ["C", "CL", "D", "G", "S"]);
    assert.equal(
      file.rows.some((record) => record.so_complaint.trim().length > 0 && !/^\s*[A-Za-z]{1,3}-/.test(record.so_complaint)),
      false,
    );
  });

  it("adds Friday December 4 without replacing the earlier loaded days", () => {
    assert.equal(SEED.filter((report) => report.day === "2026-10-02").length, OCTOBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === "2026-10-03").length, OCTOBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === monday).length, OCTOBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesday).length, OCTOBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesday).length, OCTOBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursday).length, OCTOBER_8_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober9).length, OCTOBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober10).length, OCTOBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober12).length, OCTOBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober13).length, OCTOBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober14).length, OCTOBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober15).length, OCTOBER_15_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober16).length, OCTOBER_16_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober17).length, OCTOBER_17_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober19).length, OCTOBER_19_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober20).length, OCTOBER_20_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober21).length, OCTOBER_21_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober22).length, OCTOBER_22_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober23).length, OCTOBER_23_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober24).length, OCTOBER_24_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober26).length, OCTOBER_26_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober27).length, OCTOBER_27_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober28).length, OCTOBER_28_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober29).length, OCTOBER_29_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober30).length, OCTOBER_30_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober31).length, OCTOBER_31_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember2).length, NOVEMBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember3).length, NOVEMBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember4).length, NOVEMBER_4_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember5).length, NOVEMBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember6).length, NOVEMBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayNovember7).length, NOVEMBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember9).length, NOVEMBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember10).length, NOVEMBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember11).length, NOVEMBER_11_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember12).length, NOVEMBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember13).length, NOVEMBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayNovember14).length, NOVEMBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember16).length, NOVEMBER_16_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember17).length, NOVEMBER_17_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember18).length, NOVEMBER_18_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember19).length, NOVEMBER_19_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember20).length, NOVEMBER_20_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayNovember21).length, NOVEMBER_21_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember23).length, NOVEMBER_23_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember24).length, NOVEMBER_24_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember25).length, NOVEMBER_25_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember30).length, NOVEMBER_30_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayDecember1).length, DECEMBER_1_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayDecember2).length, DECEMBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayDecember3).length, DECEMBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayDecember4).length, DECEMBER_4_REPORTS.length);
    assert.equal(SEED.some((report) => report.day === "2026-10-11"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-18"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-25"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-01"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-08"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-15"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-22"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-26"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-27"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-28"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-29"), false);
  });

  it("builds Friday December 4 for the shops with service-order time, without foremen, the placeholders, or zero-SO techs", () => {
    assert.deepEqual(
      DECEMBER_4_REPORTS.map((report) => report.shopId),
      ["dayton", "covington", "greenville", "springfield", "columbus"],
    );
    assert.ok(DECEMBER_4_REPORTS.every((report) => report.day === fridayDecember4));
    assert.deepEqual(namesOn(DECEMBER_4_REPORTS, "dayton"), ["Brayden Mapp", "Colby Purvis", "Cole Lozan", "Jeff Haney", "Tanveer Dhaliwal", "Zach Spencer"]);
    assert.deepEqual(namesOn(DECEMBER_4_REPORTS, "covington"), ["Anthony Montgomery", "Cline Wirick", "Dane Shelton", "Joe Hueber", "Kody Peters", "Matthew Brookey", "Nathaniel Graf", "Oliver Todd"]);
    assert.deepEqual(namesOn(DECEMBER_4_REPORTS, "greenville"), ["Cody Kester", "David Johnson", "Gage Wills", "Jack Eversole", "Kyle Hickman", "Paul Henry", "Seth Wogoman"]);
    assert.deepEqual(namesOn(DECEMBER_4_REPORTS, "springfield"), ["Chris Queary", "John Spichty", "Mike Wooten"]);
    assert.deepEqual(namesOn(DECEMBER_4_REPORTS, "columbus"), ["Chris Clark", "Derek Roby", "Stephen Hill"]);
    assert.equal(namesOn(DECEMBER_4_REPORTS, "mobile").length, 0);
    const techs = DECEMBER_4_REPORTS.flatMap((report) => report.technicians);
    assert.equal(techs.length, 27);
    const dropped = ["Thomas Flora", "James Benedict", "Isaac Stockslager", "Kevin Neal", "Jimmy Shinkle", "Travis Hess", "Jacob Griffith", "Finn Todd"];
    assert.equal(
      techs.some((tech) => dropped.includes(tech.name)),
      false,
    );
    assert.deepEqual(
      techs.filter((tech) => tech.clockedHours >= 14).map((tech) => `${tech.shopId}:${tech.id}`),
      [],
    );
    assert.deepEqual(
      techs.filter((tech) => tech.foreignCoveredHours != null).map((tech) => tech.id),
      [],
    );
    assert.deepEqual(
      Object.fromEntries(
        DECEMBER_4_REPORTS.map((report) => [
          report.shopId,
          {
            techs: report.technicians.length,
            findings: report.findings.length,
            suggestions: requiredDecisionFindingIds(DECEMBER_4_REPORTS, { day: report.day, shopId: report.shopId }).length,
          },
        ]),
      ),
      {
        dayton: { techs: 6, findings: 63, suggestions: 8 },
        covington: { techs: 8, findings: 80, suggestions: 9 },
        greenville: { techs: 7, findings: 82, suggestions: 10 },
        springfield: { techs: 3, findings: 26, suggestions: 3 },
        columbus: { techs: 3, findings: 20, suggestions: 2 },
      },
    );
    const hours = Object.fromEntries(techs.map((tech) => [`${tech.shopId}:${tech.id}`, [tech.clockedHours, tech.soHours]]));
    assert.deepEqual(hours, {
      "dayton:brayden-mapp": [9.22, 9.12],
      "dayton:cole-lozan": [6.9, 6.85],
      "dayton:jeff-haney": [9.53, 8.8],
      "dayton:zach-spencer": [8.94, 8.91],
      "dayton:colby-purvis": [7.1, 7.01],
      "dayton:tanveer-dhaliwal": [5.06, 4.88],
      "covington:kody-peters": [7.64, 7.35],
      "covington:cline-wirick": [7.4, 7.22],
      "covington:joe-hueber": [7.11, 6.96],
      "covington:oliver-todd": [7.12, 6.82],
      "covington:anthony-montgomery": [7.64, 7.46],
      "covington:dane-shelton": [7.1, 6.54],
      "covington:matthew-brookey": [7.4, 7.37],
      "covington:nathaniel-graf": [7.55, 7.47],
      "greenville:david-johnson": [7.44, 7.24],
      "greenville:kyle-hickman": [7.17, 7.1],
      "greenville:paul-henry": [6.85, 6.64],
      "greenville:gage-wills": [6.92, 6.91],
      "greenville:jack-eversole": [7.7, 7.47],
      "greenville:seth-wogoman": [7.15, 6.99],
      "greenville:cody-kester": [7.2, 6.82],
      "springfield:mike-wooten": [7.52, 5.28],
      "springfield:chris-queary": [7.06, 7.04],
      "springfield:john-spichty": [6.45, 5.71],
      "columbus:chris-clark": [9.17, 6.43],
      "columbus:derek-roby": [6.86, 6.83],
      "columbus:stephen-hill": [6.2, 6.18],
    });
    const brayden = techs.find((tech) => tech.id === "brayden-mapp");
    assert.equal(brayden?.name, "Brayden Mapp");
    assert.equal(brayden?.shopId, "dayton");
    assert.equal(brayden?.clockedHours, 9.22);
    assert.equal(brayden?.soHours, 9.12);
    assert.equal(
      DECEMBER_4_REPORTS.some((report) => report.findings.some((finding) => finding.minutes >= 24 * 60)),
      false,
    );
    assert.equal(
      DECEMBER_4_REPORTS.flatMap((report) => report.findings).filter((finding) => finding.forgotClockOut).length,
      0,
    );
    const duplicated = techs.map((tech) => tech.name).filter((name, index, all) => all.indexOf(name) !== index);
    assert.deepEqual(duplicated, []);
    assertReportShape(DECEMBER_4_REPORTS);
  });

  it("suggests the uncovered stretches and the Non-Pro reviews, and keeps Brayden Mapp inside his corrected Friday clock-out", () => {
    assert.equal(
      DECEMBER_4_REPORTS.some((report) => report.technicians.some((tech) => tech.id === "travis-hess" || tech.id === "jacob-griffith" || tech.id === "thomas-flora" || tech.id === "kevin-neal" || tech.id === "james-benedict" || tech.id === "isaac-stockslager" || tech.id === "jimmy-shinkle" || tech.id === "finn-todd")),
      false,
    );
    assert.equal(
      DECEMBER_4_REPORTS.some((report) => report.shopId === "mobile"),
      false,
    );
    assert.equal(
      DECEMBER_4_REPORTS.some((report) => report.findings.some((finding) => (finding.suggested ?? "").startsWith("No edit. Covered on the"))),
      false,
    );
    const springfield = DECEMBER_4_REPORTS.find((report) => report.shopId === "springfield");
    const mikeGap = springfield?.findings.find((finding) => finding.id === "2026-12-04-springfield-mike-wooten-01");
    assert.equal(mikeGap?.start, "06:57");
    assert.equal(mikeGap?.end, "07:48");
    assert.equal(mikeGap?.minutes, 51);
    assert.equal(mikeGap?.recommendation?.orderId, "S-92374");
    assert.equal(
      mikeGap?.recommendation?.summary,
      "Start S-92374 Center Steering Wheel at 6:57 AM instead of 7:48 AM. The timesheet has no service order on this stretch.",
    );
    const mikeTail = springfield?.findings.find((finding) => finding.id === "2026-12-04-springfield-mike-wooten-11");
    assert.equal(mikeTail?.start, "14:02");
    assert.equal(mikeTail?.end, "14:28");
    assert.equal(mikeTail?.minutes, 26);
    assert.equal(mikeTail?.recommendation?.orderId, "S-92433");
    const johnCleaning = springfield?.findings.find((finding) => finding.id === "2026-12-04-springfield-john-spichty-06");
    assert.equal(johnCleaning?.nonPro != null, true);
    assert.equal(johnCleaning?.start, "13:46");
    assert.equal(johnCleaning?.end, "14:29");
    assert.equal(johnCleaning?.minutes, 43);
    assert.equal(johnCleaning?.recommendation, null);
    assert.equal(johnCleaning?.detail, "Clocked. Activity: Normal Non Pro. No service order on this punch. Clock In Comment: “taking out the trash and cleaning up”.");
    const dayton = DECEMBER_4_REPORTS.find((report) => report.shopId === "dayton");
    const jeffMeeting = dayton?.findings.find((finding) => finding.id === "2026-12-04-dayton-jeff-haney-01");
    assert.equal(jeffMeeting?.nonPro != null, true);
    assert.equal(jeffMeeting?.start, "06:57");
    assert.equal(jeffMeeting?.end, "07:38");
    assert.equal(jeffMeeting?.minutes, 41);
    assert.equal(jeffMeeting?.recommendation, null);
    assert.equal(jeffMeeting?.detail, "Clocked. Activity: Shop Meeting. No service order on this punch.");
    const tanveerClean = dayton?.findings.find((finding) => finding.id === "2026-12-04-dayton-tanveer-dhaliwal-01");
    assert.equal(tanveerClean?.nonPro != null, true);
    assert.equal(tanveerClean?.start, "07:02");
    assert.equal(tanveerClean?.end, "07:13");
    assert.equal(tanveerClean?.minutes, 11);
    assert.equal(tanveerClean?.recommendation, null);
    assert.equal(tanveerClean?.detail, "Clocked. Activity: Normal Non Pro. No service order on this punch. Clock In Comment: “shop clean”.");
    const braydenGap = dayton?.findings.find((finding) => finding.id === "2026-12-04-dayton-brayden-mapp-04");
    assert.equal(braydenGap?.start, "11:37");
    assert.equal(braydenGap?.end, "11:38");
    assert.equal(braydenGap?.minutes, 1);
    assert.equal(braydenGap?.recommendation?.orderId, "D-91454");
    assert.equal(
      braydenGap?.recommendation?.summary,
      "Start D-91454 Replace Steer TPMS sensor ... at 11:37 AM instead of 11:38 AM. The timesheet has no service order on this stretch.",
    );
    const kingPins = dayton?.findings.find((finding) => finding.id === "2026-12-04-dayton-brayden-mapp-07");
    assert.equal(kingPins?.start, "13:58");
    assert.equal(kingPins?.end, "15:00");
    assert.equal(kingPins?.minutes, 0);
    assert.equal(kingPins?.suggested, "Leave as is.");
    assert.equal(kingPins?.recommendation, null);
    assert.equal(kingPins?.detail, "D-90154 / Replace king pins.");
    const braydenTail = dayton?.findings.find((finding) => finding.id === "2026-12-04-dayton-brayden-mapp-08");
    assert.equal(braydenTail?.start, "15:00");
    assert.equal(braydenTail?.end, "15:02");
    assert.equal(braydenTail?.minutes, 2);
    assert.equal(braydenTail?.recommendation?.orderId, "D-90154");
    assert.equal(
      braydenTail?.recommendation?.summary,
      "Keep D-90154 Replace king pins until 3:02 PM. The timesheet has no service order on this stretch.",
    );
    assert.equal(
      dayton?.findings.some((finding) => finding.techId === "brayden-mapp" && (finding.forgotClockOut != null || finding.end === "23:59")),
      false,
    );
    const brayden = dayton?.technicians.find((tech) => tech.id === "brayden-mapp");
    assert.ok(dayton);
    assert.ok(brayden);
    const pending = countedHoursForTech(dayton, brayden, {});
    assert.equal(pending.clockedHours, 9.22);
    assert.equal(pending.soHours, 9.12);
    assert.equal(pending.pendingClockedHours, 0);
    assert.equal(pending.pendingSoHours, 0);
    const covington = DECEMBER_4_REPORTS.find((report) => report.shopId === "covington");
    const kodyMeeting = covington?.findings.find((finding) => finding.id === "2026-12-04-covington-kody-peters-01");
    assert.equal(kodyMeeting?.nonPro != null, true);
    assert.equal(kodyMeeting?.start, "06:56");
    assert.equal(kodyMeeting?.end, "07:10");
    assert.equal(kodyMeeting?.minutes, 14);
    assert.equal(kodyMeeting?.recommendation, null);
    assert.equal(kodyMeeting?.detail, "Clocked. Activity: Shop Meeting. No service order on this punch.");
    const greenville = DECEMBER_4_REPORTS.find((report) => report.shopId === "greenville");
    const paulWaiting = greenville?.findings.find((finding) => finding.id === "2026-12-04-greenville-paul-henry-01");
    assert.equal(paulWaiting?.nonPro == null, true);
    assert.equal(paulWaiting?.start, "07:03");
    assert.equal(paulWaiting?.end, "07:12");
    assert.equal(paulWaiting?.minutes, 9);
    assert.equal(paulWaiting?.suggested, "Non-Pro “waiting on job”. That stretch stays off billable service-order time.");
    const codyDrive = greenville?.findings.find((finding) => finding.id === "2026-12-04-greenville-cody-kester-06");
    assert.equal(codyDrive?.nonPro != null, true);
    assert.equal(codyDrive?.start, "13:18");
    assert.equal(codyDrive?.end, "13:37");
    assert.equal(codyDrive?.minutes, 19);
    assert.equal(codyDrive?.recommendation, null);
    assert.equal(codyDrive?.detail, "Clocked. Activity: Normal Non Pro. No service order on this punch. Clock In Comment: “Test drive Puckett truck to make sure there is no more popping in the front end.”.");
    const columbus = DECEMBER_4_REPORTS.find((report) => report.shopId === "columbus");
    const chrisDrive = columbus?.findings.find((finding) => finding.id === "2026-12-04-columbus-chris-clark-01");
    assert.equal(chrisDrive?.nonPro != null, true);
    assert.equal(chrisDrive?.start, "06:40");
    assert.equal(chrisDrive?.end, "08:18");
    assert.equal(chrisDrive?.minutes, 98);
    assert.equal(chrisDrive?.recommendation, null);
    assert.equal(chrisDrive?.detail, "Clocked. Activity: Normal Non Pro. No service order on this punch. Clock In Comment: “drive to Columbus”.");
    const chrisReturn = columbus?.findings.find((finding) => finding.id === "2026-12-04-columbus-chris-clark-04");
    assert.equal(chrisReturn?.nonPro != null, true);
    assert.equal(chrisReturn?.start, "14:44");
    assert.equal(chrisReturn?.end, "15:50");
    assert.equal(chrisReturn?.minutes, 66);
    assert.equal(chrisReturn?.detail, "Clocked. Activity: Normal Non Pro. No service order on this punch. Clock In Comment: “drive back to dayton”.");
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_4_REPORTS, { day: fridayDecember4, shopId: "dayton" }), [
      "2026-12-04-dayton-brayden-mapp-04",
      "2026-12-04-dayton-brayden-mapp-08",
      "2026-12-04-dayton-cole-lozan-08",
      "2026-12-04-dayton-jeff-haney-01",
      "2026-12-04-dayton-jeff-haney-05",
      "2026-12-04-dayton-jeff-haney-10",
      "2026-12-04-dayton-colby-purvis-04",
      "2026-12-04-dayton-tanveer-dhaliwal-01",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_4_REPORTS, { day: fridayDecember4, shopId: "covington" }), [
      "2026-12-04-covington-kody-peters-01",
      "2026-12-04-covington-kody-peters-09",
      "2026-12-04-covington-cline-wirick-01",
      "2026-12-04-covington-joe-hueber-01",
      "2026-12-04-covington-oliver-todd-01",
      "2026-12-04-covington-anthony-montgomery-01",
      "2026-12-04-covington-dane-shelton-01",
      "2026-12-04-covington-dane-shelton-17",
      "2026-12-04-covington-nathaniel-graf-07",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_4_REPORTS, { day: fridayDecember4, shopId: "greenville" }), [
      "2026-12-04-greenville-david-johnson-01",
      "2026-12-04-greenville-david-johnson-09",
      "2026-12-04-greenville-kyle-hickman-04",
      "2026-12-04-greenville-paul-henry-07",
      "2026-12-04-greenville-paul-henry-11",
      "2026-12-04-greenville-jack-eversole-01",
      "2026-12-04-greenville-jack-eversole-07",
      "2026-12-04-greenville-jack-eversole-13",
      "2026-12-04-greenville-seth-wogoman-12",
      "2026-12-04-greenville-cody-kester-06",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_4_REPORTS, { day: fridayDecember4, shopId: "springfield" }), [
      "2026-12-04-springfield-mike-wooten-01",
      "2026-12-04-springfield-mike-wooten-11",
      "2026-12-04-springfield-john-spichty-06",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_4_REPORTS, { day: fridayDecember4, shopId: "columbus" }), [
      "2026-12-04-columbus-chris-clark-01",
      "2026-12-04-columbus-chris-clark-04",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_4_REPORTS, { day: fridayDecember4, shopId: "mobile" }), []);
  });
});

describe("December 5 download", () => {
  it("keeps the Saturday December 5 Details List download, including the midnight-to-midnight placeholders", () => {
    const csv = readFileSync("data/fullbay-timesheets/timesheets-download-2026-12-05.csv", "utf8");
    assert.equal(csv, SATURDAY_DECEMBER_5_DETAILS_CSV);
    const file = parseDetailsListCsv(csv, saturdayDecember5);
    assert.equal(file.date, saturdayDecember5);
    assert.equal(file.rows.length, 42);
    const byShop = new Map<string, number>();
    for (const record of file.rows) byShop.set(record.shop, (byShop.get(record.shop) ?? 0) + 1);
    assert.equal(byShop.get("The Service Company - Dayton (D)"), 4);
    assert.equal(byShop.get("The Service Company - Covington (C)"), 21);
    assert.equal(byShop.get("The Service Company - Greenville (G)"), 16);
    assert.equal(byShop.get("The Service Company - Columbus (CL)"), 1);
    assert.equal(byShop.get("The Service Company - Springfield (S)"), undefined);
    assert.equal(byShop.get("The Service Company-Mobile Units (M)"), undefined);
    const travis = file.rows.filter((record) => record.employee === "Travis Hess");
    assert.equal(travis.length, 1);
    assert.equal(travis[0]?.clock_in, "12:00:00AM 12/5/2026");
    assert.equal(travis[0]?.clock_out, "12:00:00AM 12/6/2026");
    assert.equal(travis[0]?.hours, 24);
    assert.equal(travis[0]?.clock_in_activity, "Inactive");
    assert.equal(travis[0]?.so_complaint, "");
    assert.ok(travis[0]?.shop.includes("Covington"));
    const jacob = file.rows.filter((record) => record.employee === "Jacob Griffith");
    assert.equal(jacob.length, 1);
    assert.equal(jacob[0]?.clock_in, "12:00:00AM 12/5/2026");
    assert.equal(jacob[0]?.clock_out, "12:00:00AM 12/6/2026");
    assert.equal(jacob[0]?.hours, 24);
    assert.equal(jacob[0]?.clock_in_activity, "Inactive");
    assert.equal(jacob[0]?.so_complaint, "");
    assert.ok(jacob[0]?.shop.includes("Dayton"));
    assert.equal(file.rows.some((record) => record.employee === "Brayden Mapp"), false);
    const overnight = file.rows.filter((record) => record.clock_out.includes("12/6/2026") || record.clock_in.includes("12/6/2026"));
    assert.deepEqual(
      overnight.map((record) => `${record.employee}|${record.hours}`),
      ["Travis Hess|24", "Jacob Griffith|24"],
    );
    const absent = ["Thomas Flora", "James Benedict", "Isaac Stockslager", "Kevin Neal", "Jimmy Shinkle", "Jimmy Shinkle (Full User)", "Griffin Davis", "Finn Todd"];
    assert.equal(
      file.rows.some((record) => absent.includes(record.employee)),
      false,
    );
    assert.equal(file.rows.filter((record) => record.employee === "Chris Clark").length, 4);
    assert.equal(file.rows.filter((record) => record.hours === 0).length, 5);
    assert.equal(file.rows.filter((record) => record.open_punch).length, 0);
    assert.equal(file.rows.filter((record) => record.clock_in_activity !== "Inactive").length, 0);
    const prefixes = new Set(
      file.rows.flatMap((record) => {
        const match = /^\s*([A-Za-z]{1,3})-/.exec(record.so_complaint);
        return match ? [match[1]] : [];
      }),
    );
    assert.deepEqual([...prefixes].sort(), ["C", "D", "G"]);
    assert.equal(
      file.rows.some((record) => record.so_complaint.trim().length > 0 && !/^\s*[A-Za-z]{1,3}-/.test(record.so_complaint)),
      false,
    );
  });

  it("adds Saturday December 5 without replacing the earlier loaded days", () => {
    assert.equal(SEED.filter((report) => report.day === "2026-10-02").length, OCTOBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === "2026-10-03").length, OCTOBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === monday).length, OCTOBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesday).length, OCTOBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesday).length, OCTOBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursday).length, OCTOBER_8_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober9).length, OCTOBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober10).length, OCTOBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober12).length, OCTOBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober13).length, OCTOBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober14).length, OCTOBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober15).length, OCTOBER_15_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober16).length, OCTOBER_16_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober17).length, OCTOBER_17_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober19).length, OCTOBER_19_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober20).length, OCTOBER_20_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober21).length, OCTOBER_21_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober22).length, OCTOBER_22_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober23).length, OCTOBER_23_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober24).length, OCTOBER_24_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober26).length, OCTOBER_26_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober27).length, OCTOBER_27_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober28).length, OCTOBER_28_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober29).length, OCTOBER_29_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober30).length, OCTOBER_30_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober31).length, OCTOBER_31_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember2).length, NOVEMBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember3).length, NOVEMBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember4).length, NOVEMBER_4_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember5).length, NOVEMBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember6).length, NOVEMBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayNovember7).length, NOVEMBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember9).length, NOVEMBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember10).length, NOVEMBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember11).length, NOVEMBER_11_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember12).length, NOVEMBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember13).length, NOVEMBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayNovember14).length, NOVEMBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember16).length, NOVEMBER_16_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember17).length, NOVEMBER_17_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember18).length, NOVEMBER_18_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember19).length, NOVEMBER_19_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember20).length, NOVEMBER_20_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayNovember21).length, NOVEMBER_21_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember23).length, NOVEMBER_23_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember24).length, NOVEMBER_24_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember25).length, NOVEMBER_25_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember30).length, NOVEMBER_30_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayDecember1).length, DECEMBER_1_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayDecember2).length, DECEMBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayDecember3).length, DECEMBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayDecember4).length, DECEMBER_4_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayDecember5).length, DECEMBER_5_REPORTS.length);
    assert.equal(SEED.some((report) => report.day === "2026-10-11"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-18"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-25"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-01"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-08"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-15"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-22"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-26"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-27"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-28"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-29"), false);
  });

  it("builds Saturday December 5 for the shops with service-order time, without foremen, the clock placeholders, or zero-SO techs", () => {
    assert.deepEqual(
      DECEMBER_5_REPORTS.map((report) => report.shopId),
      ["dayton", "covington", "greenville"],
    );
    assert.ok(DECEMBER_5_REPORTS.every((report) => report.day === saturdayDecember5));
    assert.deepEqual(namesOn(DECEMBER_5_REPORTS, "dayton"), ["Chris Clark"]);
    assert.deepEqual(namesOn(DECEMBER_5_REPORTS, "covington"), ["Cline Wirick", "Kody Peters", "Matthew Brookey"]);
    assert.deepEqual(namesOn(DECEMBER_5_REPORTS, "greenville"), ["Cody Kester", "David Johnson", "Kyle Hickman"]);
    assert.equal(namesOn(DECEMBER_5_REPORTS, "springfield").length, 0);
    assert.equal(namesOn(DECEMBER_5_REPORTS, "columbus").length, 0);
    assert.equal(namesOn(DECEMBER_5_REPORTS, "mobile").length, 0);
    const techs = DECEMBER_5_REPORTS.flatMap((report) => report.technicians);
    assert.equal(techs.length, 7);
    const dropped = ["Thomas Flora", "James Benedict", "Isaac Stockslager", "Kevin Neal", "Jimmy Shinkle", "Travis Hess", "Jacob Griffith", "Finn Todd"];
    assert.equal(
      techs.some((tech) => dropped.includes(tech.name)),
      false,
    );
    assert.deepEqual(
      techs.filter((tech) => tech.clockedHours >= 14).map((tech) => `${tech.shopId}:${tech.id}`),
      [],
    );
    assert.deepEqual(
      techs.filter((tech) => tech.foreignCoveredHours != null).map((tech) => tech.id),
      [],
    );
    assert.deepEqual(
      Object.fromEntries(
        DECEMBER_5_REPORTS.map((report) => [
          report.shopId,
          {
            techs: report.technicians.length,
            findings: report.findings.length,
            suggestions: requiredDecisionFindingIds(DECEMBER_5_REPORTS, { day: report.day, shopId: report.shopId }).length,
          },
        ]),
      ),
      {
        dayton: { techs: 1, findings: 3, suggestions: 0 },
        covington: { techs: 3, findings: 21, suggestions: 4 },
        greenville: { techs: 3, findings: 14, suggestions: 1 },
      },
    );
    const hours = Object.fromEntries(techs.map((tech) => [`${tech.shopId}:${tech.id}`, [tech.clockedHours, tech.soHours]]));
    assert.deepEqual(hours, {
      "dayton:chris-clark": [1.62, 1.62],
      "covington:kody-peters": [5.76, 5.76],
      "covington:cline-wirick": [5.11, 5.09],
      "covington:matthew-brookey": [4.44, 3.91],
      "greenville:david-johnson": [3.74, 3.73],
      "greenville:kyle-hickman": [3.37, 3.34],
      "greenville:cody-kester": [3.54, 3.52],
    });
    assert.equal(
      DECEMBER_5_REPORTS.some((report) => report.findings.some((finding) => finding.minutes >= 24 * 60)),
      false,
    );
    assert.equal(
      DECEMBER_5_REPORTS.flatMap((report) => report.findings).filter((finding) => finding.forgotClockOut).length,
      0,
    );
    const duplicated = techs.map((tech) => tech.name).filter((name, index, all) => all.indexOf(name) !== index);
    assert.deepEqual(duplicated, []);
    assertReportShape(DECEMBER_5_REPORTS);
  });

  it("leaves Brayden Mapp off Saturday after the open punch was closed and puts Chris Clark’s Dayton orders on Dayton", () => {
    assert.equal(
      DECEMBER_5_REPORTS.some((report) => report.technicians.some((tech) => tech.id === "travis-hess" || tech.id === "jacob-griffith" || tech.id === "thomas-flora" || tech.id === "kevin-neal" || tech.id === "james-benedict" || tech.id === "isaac-stockslager" || tech.id === "jimmy-shinkle")),
      false,
    );
    assert.equal(
      DECEMBER_5_REPORTS.some((report) => report.shopId === "columbus" || report.shopId === "springfield" || report.shopId === "mobile"),
      false,
    );
    assert.equal(
      DECEMBER_5_REPORTS.some((report) => report.findings.some((finding) => (finding.suggested ?? "").startsWith("No edit. Covered on the"))),
      false,
    );
    const dayton = DECEMBER_5_REPORTS.find((report) => report.shopId === "dayton");
    assert.ok(dayton);
    assert.equal(dayton.technicians.some((tech) => tech.id === "brayden-mapp"), false);
    assert.equal(dayton.findings.some((finding) => finding.techId === "brayden-mapp"), false);
    const chris = dayton.technicians.find((tech) => tech.id === "chris-clark");
    assert.equal(chris?.clockedHours, 1.62);
    assert.equal(chris?.soHours, 1.62);
    assert.equal(chris?.foreignCoveredHours, undefined);
    const chrisOrders = dayton?.findings.filter((finding) => finding.techId === "chris-clark") ?? [];
    assert.equal(chrisOrders.length, 3);
    assert.ok(chrisOrders.every((finding) => finding.suggested === "Leave as is." && finding.recommendation == null && finding.detail.startsWith("D-92467")));
    const covington = DECEMBER_5_REPORTS.find((report) => report.shopId === "covington");
    const matthewOpen = covington?.findings.find((finding) => finding.id === "2026-12-05-covington-matthew-brookey-01");
    assert.equal(matthewOpen?.start, "07:54");
    assert.equal(matthewOpen?.end, "07:57");
    assert.equal(matthewOpen?.minutes, 3);
    assert.equal(matthewOpen?.recommendation?.orderId, "C-92372");
    assert.equal(
      matthewOpen?.recommendation?.summary,
      "Start C-92372 *12/5 (They need this for ... at 7:54 AM instead of 7:57 AM. The timesheet has no service order on this stretch.",
    );
    const greenville = DECEMBER_5_REPORTS.find((report) => report.shopId === "greenville");
    const davidGap = greenville?.findings.find((finding) => finding.id === "2026-12-05-greenville-david-johnson-01");
    assert.equal(davidGap?.start, "06:49");
    assert.equal(davidGap?.end, "06:50");
    assert.equal(davidGap?.minutes, 1);
    assert.equal(davidGap?.recommendation?.orderId, "G-92461");
    assert.equal(
      davidGap?.recommendation?.summary,
      "Start G-92461 Service Call to Arcanum S ... at 6:49 AM instead of 6:50 AM. The timesheet has no service order on this stretch.",
    );
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_5_REPORTS, { day: saturdayDecember5, shopId: "dayton" }), []);
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_5_REPORTS, { day: saturdayDecember5, shopId: "covington" }), [
      "2026-12-05-covington-matthew-brookey-01",
      "2026-12-05-covington-matthew-brookey-03",
      "2026-12-05-covington-matthew-brookey-10",
      "2026-12-05-covington-matthew-brookey-12",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_5_REPORTS, { day: saturdayDecember5, shopId: "greenville" }), [
      "2026-12-05-greenville-david-johnson-01",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_5_REPORTS, { day: saturdayDecember5, shopId: "springfield" }), []);
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_5_REPORTS, { day: saturdayDecember5, shopId: "columbus" }), []);
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_5_REPORTS, { day: saturdayDecember5, shopId: "mobile" }), []);
  });
});

describe("December 7 download", () => {
  it("keeps the Monday December 7 Details List download, including the midnight placeholders, with Gage Wills clocked out", () => {
    const csv = readFileSync("data/fullbay-timesheets/timesheets-download-2026-12-07.csv", "utf8");
    assert.equal(csv, MONDAY_DECEMBER_7_DETAILS_CSV);
    const file = parseDetailsListCsv(csv, mondayDecember7);
    assert.equal(file.date, mondayDecember7);
    assert.equal(file.rows.length, 318);
    const byShop = new Map<string, number>();
    for (const record of file.rows) byShop.set(record.shop, (byShop.get(record.shop) ?? 0) + 1);
    assert.equal(byShop.get("The Service Company - Dayton (D)"), 65);
    assert.equal(byShop.get("The Service Company - Covington (C)"), 86);
    assert.equal(byShop.get("The Service Company - Greenville (G)"), 107);
    assert.equal(byShop.get("The Service Company - Columbus (CL)"), 36);
    assert.equal(byShop.get("The Service Company - Springfield (S)"), 24);
    assert.equal(byShop.get("The Service Company-Mobile Units (M)"), undefined);
    const travis = file.rows.filter((record) => record.employee === "Travis Hess");
    assert.equal(travis.length, 1);
    assert.equal(travis[0]?.clock_in, "12:00:00AM 12/7/2026");
    assert.equal(travis[0]?.clock_out, "12:00:00AM 12/8/2026");
    assert.equal(travis[0]?.hours, 24);
    assert.equal(travis[0]?.clock_in_activity, "Inactive");
    assert.equal(travis[0]?.so_complaint, "");
    assert.ok(travis[0]?.shop.includes("Covington"));
    const jacob = file.rows.filter((record) => record.employee === "Jacob Griffith");
    assert.equal(jacob.length, 1);
    assert.equal(jacob[0]?.clock_in, "12:00:00AM 12/7/2026");
    assert.equal(jacob[0]?.clock_out, "12:00:00AM 12/8/2026");
    assert.equal(jacob[0]?.hours, 24);
    assert.equal(jacob[0]?.clock_in_activity, "Inactive");
    assert.equal(jacob[0]?.so_complaint, "");
    assert.ok(jacob[0]?.shop.includes("Dayton"));
    const gage = file.rows.filter((record) => record.employee === "Gage Wills");
    assert.equal(gage.length, 19);
    const gageShift = gage.find((record) => record.clock_in === "12:43:00PM 12/7/2026");
    assert.equal(gageShift?.clock_out, "5:00:50PM 12/7/2026");
    assert.equal(gageShift?.hours, 4.3);
    assert.equal(gageShift?.so_complaint, "");
    assert.equal(gageShift?.open_punch, false);
    const gageOrder = gage.find((record) => record.clock_in === "3:09:24PM 12/7/2026");
    assert.equal(gageOrder?.clock_out, "5:00:46PM 12/7/2026");
    assert.equal(gageOrder?.hours, 1.86);
    assert.equal(gageOrder?.open_punch, false);
    assert.match(gageOrder?.so_complaint ?? "", /^G-92199 /);
    const overnight = file.rows.filter((record) => record.clock_out.includes("12/8/2026") || record.clock_in.includes("12/8/2026"));
    assert.deepEqual(
      overnight.map((record) => `${record.employee}|${record.hours}`),
      ["Travis Hess|24", "Jacob Griffith|24"],
    );
    const absent = ["Isaac Stockslager", "Jimmy Shinkle (Full User)", "Finn Todd", "Chris Clark", "Cole Lozan", "Kody Peters"];
    assert.equal(
      file.rows.some((record) => absent.includes(record.employee)),
      false,
    );
    assert.equal(file.rows.filter((record) => record.employee === "Jimmy Shinkle").length, 6);
    assert.equal(file.rows.filter((record) => record.employee === "Kevin Neal").length, 2);
    assert.equal(file.rows.filter((record) => record.employee === "Thomas Flora").length, 7);
    assert.equal(file.rows.filter((record) => record.employee === "James Benedict").length, 7);
    assert.equal(file.rows.filter((record) => record.hours === 0).length, 14);
    assert.equal(file.rows.filter((record) => record.open_punch).length, 0);
    assert.equal(file.rows.filter((record) => record.clock_in_activity !== "Inactive").length, 12);
    const prefixes = new Set(
      file.rows.flatMap((record) => {
        const match = /^\s*([A-Za-z]{1,3})-/.exec(record.so_complaint);
        return match ? [match[1]] : [];
      }),
    );
    assert.deepEqual([...prefixes].sort(), ["C", "CL", "D", "G", "S"]);
    assert.equal(
      file.rows.some((record) => record.so_complaint.trim().length > 0 && !/^\s*[A-Za-z]{1,3}-/.test(record.so_complaint)),
      false,
    );
  });

  it("adds Monday December 7 without replacing the earlier loaded days", () => {
    assert.equal(SEED.filter((report) => report.day === "2026-10-02").length, OCTOBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === "2026-10-03").length, OCTOBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === monday).length, OCTOBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesday).length, OCTOBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesday).length, OCTOBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursday).length, OCTOBER_8_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober9).length, OCTOBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober10).length, OCTOBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober12).length, OCTOBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober13).length, OCTOBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober14).length, OCTOBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober15).length, OCTOBER_15_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober16).length, OCTOBER_16_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober17).length, OCTOBER_17_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober19).length, OCTOBER_19_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober20).length, OCTOBER_20_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober21).length, OCTOBER_21_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober22).length, OCTOBER_22_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober23).length, OCTOBER_23_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober24).length, OCTOBER_24_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober26).length, OCTOBER_26_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober27).length, OCTOBER_27_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober28).length, OCTOBER_28_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober29).length, OCTOBER_29_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober30).length, OCTOBER_30_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober31).length, OCTOBER_31_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember2).length, NOVEMBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember3).length, NOVEMBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember4).length, NOVEMBER_4_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember5).length, NOVEMBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember6).length, NOVEMBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayNovember7).length, NOVEMBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember9).length, NOVEMBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember10).length, NOVEMBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember11).length, NOVEMBER_11_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember12).length, NOVEMBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember13).length, NOVEMBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayNovember14).length, NOVEMBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember16).length, NOVEMBER_16_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember17).length, NOVEMBER_17_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember18).length, NOVEMBER_18_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember19).length, NOVEMBER_19_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember20).length, NOVEMBER_20_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayNovember21).length, NOVEMBER_21_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember23).length, NOVEMBER_23_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember24).length, NOVEMBER_24_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember25).length, NOVEMBER_25_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember30).length, NOVEMBER_30_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayDecember1).length, DECEMBER_1_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayDecember2).length, DECEMBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayDecember3).length, DECEMBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayDecember4).length, DECEMBER_4_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayDecember5).length, DECEMBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayDecember7).length, DECEMBER_7_REPORTS.length);
    assert.equal(SEED.some((report) => report.day === "2026-10-11"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-18"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-25"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-01"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-08"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-15"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-22"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-26"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-27"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-28"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-29"), false);
    assert.equal(SEED.some((report) => report.day === "2026-12-06"), false);
  });

  it("builds Monday December 7 for the shops with service-order time, without foremen, the clock placeholders, or zero-SO techs", () => {
    assert.deepEqual(
      DECEMBER_7_REPORTS.map((report) => report.shopId),
      ["dayton", "covington", "greenville", "springfield", "columbus"],
    );
    assert.ok(DECEMBER_7_REPORTS.every((report) => report.day === mondayDecember7));
    assert.deepEqual(namesOn(DECEMBER_7_REPORTS, "dayton"), ["Brayden Mapp", "Colby Purvis", "Jeff Haney", "Tanveer Dhaliwal", "Zach Spencer"]);
    assert.deepEqual(namesOn(DECEMBER_7_REPORTS, "covington"), ["Anthony Montgomery", "Cline Wirick", "Dane Shelton", "Joe Hueber", "Matthew Brookey", "Nathaniel Graf", "Oliver Todd"]);
    assert.deepEqual(namesOn(DECEMBER_7_REPORTS, "greenville"), ["Cody Kester", "David Johnson", "Gage Wills", "Jack Eversole", "Kyle Hickman", "Paul Henry", "Seth Wogoman"]);
    assert.deepEqual(namesOn(DECEMBER_7_REPORTS, "springfield"), ["Chris Queary", "John Spichty", "Mike Wooten"]);
    assert.deepEqual(namesOn(DECEMBER_7_REPORTS, "columbus"), ["Derek Roby", "Griffin Davis", "Stephen Hill"]);
    assert.equal(namesOn(DECEMBER_7_REPORTS, "mobile").length, 0);
    const techs = DECEMBER_7_REPORTS.flatMap((report) => report.technicians);
    assert.equal(techs.length, 25);
    const dropped = ["Thomas Flora", "James Benedict", "Isaac Stockslager", "Kevin Neal", "Jimmy Shinkle", "Travis Hess", "Jacob Griffith", "Finn Todd"];
    assert.equal(
      techs.some((tech) => dropped.includes(tech.name)),
      false,
    );
    assert.deepEqual(
      techs.filter((tech) => tech.clockedHours >= 14).map((tech) => `${tech.shopId}:${tech.id}`),
      [],
    );
    assert.deepEqual(
      techs.filter((tech) => tech.foreignCoveredHours != null).map((tech) => tech.id),
      [],
    );
    assert.deepEqual(
      Object.fromEntries(
        DECEMBER_7_REPORTS.map((report) => [
          report.shopId,
          {
            techs: report.technicians.length,
            findings: report.findings.length,
            suggestions: requiredDecisionFindingIds(DECEMBER_7_REPORTS, { day: report.day, shopId: report.shopId }).length,
          },
        ]),
      ),
      {
        dayton: { techs: 5, findings: 54, suggestions: 7 },
        covington: { techs: 7, findings: 82, suggestions: 9 },
        greenville: { techs: 7, findings: 99, suggestions: 12 },
        springfield: { techs: 3, findings: 25, suggestions: 5 },
        columbus: { techs: 3, findings: 29, suggestions: 3 },
      },
    );
    const hours = Object.fromEntries(techs.map((tech) => [`${tech.shopId}:${tech.id}`, [tech.clockedHours, tech.soHours]]));
    assert.deepEqual(hours, {
      "dayton:jeff-haney": [10.39, 9.35],
      "dayton:zach-spencer": [9.43, 9.44],
      "dayton:colby-purvis": [9.05, 8.67],
      "dayton:tanveer-dhaliwal": [4.95, 4.07],
      "dayton:brayden-mapp": [9.1, 8.45],
      "covington:anthony-montgomery": [9.22, 9.16],
      "covington:joe-hueber": [9.04, 8.99],
      "covington:nathaniel-graf": [9.04, 8.63],
      "covington:matthew-brookey": [9.19, 8.65],
      "covington:cline-wirick": [9.04, 8.84],
      "covington:dane-shelton": [9.07, 8.98],
      "covington:oliver-todd": [9.01, 9],
      "greenville:seth-wogoman": [8.94, 8.5],
      "greenville:kyle-hickman": [4.55, 4.54],
      "greenville:david-johnson": [9.01, 8.98],
      "greenville:jack-eversole": [9.1, 8.55],
      "greenville:gage-wills": [9.04, 8.71],
      "greenville:cody-kester": [9.13, 9.09],
      "greenville:paul-henry": [6.29, 3.09],
      "springfield:chris-queary": [10.01, 9.47],
      "springfield:john-spichty": [9.02, 7.44],
      "springfield:mike-wooten": [7.73, 4.95],
      "columbus:griffin-davis": [9.25, 9.15],
      "columbus:derek-roby": [9.1, 8.77],
      "columbus:stephen-hill": [9.3, 9.29],
    });
    assert.equal(
      DECEMBER_7_REPORTS.some((report) => report.findings.some((finding) => finding.minutes >= 24 * 60)),
      false,
    );
    assert.equal(
      DECEMBER_7_REPORTS.flatMap((report) => report.findings).filter((finding) => finding.forgotClockOut).length,
      0,
    );
    const duplicated = techs.map((tech) => tech.name).filter((name, index, all) => all.indexOf(name) !== index);
    assert.deepEqual(duplicated, []);
    assertReportShape(DECEMBER_7_REPORTS);
  });

  it("does not flag Gage Wills for a forgotten clock-out and lists the uncovered stretches", () => {
    assert.equal(
      DECEMBER_7_REPORTS.some((report) => report.technicians.some((tech) => tech.id === "travis-hess" || tech.id === "jacob-griffith" || tech.id === "thomas-flora" || tech.id === "kevin-neal" || tech.id === "james-benedict" || tech.id === "isaac-stockslager" || tech.id === "jimmy-shinkle")),
      false,
    );
    assert.equal(
      DECEMBER_7_REPORTS.some((report) => report.shopId === "mobile"),
      false,
    );
    assert.equal(
      DECEMBER_7_REPORTS.some((report) => report.findings.some((finding) => (finding.suggested ?? "").startsWith("No edit. Covered on the"))),
      false,
    );
    const greenville = DECEMBER_7_REPORTS.find((report) => report.shopId === "greenville");
    assert.equal(
      greenville?.findings.some((finding) => finding.techId === "gage-wills" && (finding.forgotClockOut || finding.detail.includes(OPEN_PUNCH_NOTE))),
      false,
    );
    const gage = greenville?.technicians.find((tech) => tech.id === "gage-wills");
    assert.ok(gage);
    assert.equal(gage.clockedHours, 9.04);
    assert.equal(gage.soHours, 8.71);
    assert.deepEqual(countedHoursForTech(greenville!, gage, {}), {
      clockedHours: 9.04,
      soHours: 8.71,
      pendingClockedHours: 0,
      pendingSoHours: 0,
    });
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_7_REPORTS, { day: mondayDecember7, shopId: "dayton" }), [
      "2026-12-07-dayton-jeff-haney-01",
      "2026-12-07-dayton-jeff-haney-13",
      "2026-12-07-dayton-jeff-haney-16",
      "2026-12-07-dayton-jeff-haney-18",
      "2026-12-07-dayton-tanveer-dhaliwal-01",
      "2026-12-07-dayton-tanveer-dhaliwal-07",
      "2026-12-07-dayton-brayden-mapp-08",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_7_REPORTS, { day: mondayDecember7, shopId: "covington" }), [
      "2026-12-07-covington-anthony-montgomery-07",
      "2026-12-07-covington-joe-hueber-03",
      "2026-12-07-covington-nathaniel-graf-17",
      "2026-12-07-covington-matthew-brookey-02",
      "2026-12-07-covington-matthew-brookey-04",
      "2026-12-07-covington-matthew-brookey-09",
      "2026-12-07-covington-cline-wirick-05",
      "2026-12-07-covington-dane-shelton-09",
      "2026-12-07-covington-dane-shelton-13",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_7_REPORTS, { day: mondayDecember7, shopId: "greenville" }), [
      "2026-12-07-greenville-seth-wogoman-05",
      "2026-12-07-greenville-seth-wogoman-11",
      "2026-12-07-greenville-seth-wogoman-14",
      "2026-12-07-greenville-seth-wogoman-17",
      "2026-12-07-greenville-seth-wogoman-22",
      "2026-12-07-greenville-jack-eversole-01",
      "2026-12-07-greenville-jack-eversole-09",
      "2026-12-07-greenville-jack-eversole-11",
      "2026-12-07-greenville-paul-henry-01",
      "2026-12-07-greenville-paul-henry-03",
      "2026-12-07-greenville-paul-henry-07",
      "2026-12-07-greenville-paul-henry-09",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_7_REPORTS, { day: mondayDecember7, shopId: "springfield" }), [
      "2026-12-07-springfield-chris-queary-01",
      "2026-12-07-springfield-john-spichty-01",
      "2026-12-07-springfield-john-spichty-03",
      "2026-12-07-springfield-mike-wooten-01",
      "2026-12-07-springfield-mike-wooten-06",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_7_REPORTS, { day: mondayDecember7, shopId: "columbus" }), [
      "2026-12-07-columbus-griffin-davis-09",
      "2026-12-07-columbus-derek-roby-01",
      "2026-12-07-columbus-derek-roby-04",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_7_REPORTS, { day: mondayDecember7, shopId: "mobile" }), []);
  });
});


describe("December 8 download", () => {
  it("keeps the Tuesday December 8 Details List download, including the midnight placeholders", () => {
    const csv = readFileSync("data/fullbay-timesheets/timesheets-download-2026-12-08.csv", "utf8");
    assert.equal(csv, TUESDAY_DECEMBER_8_DETAILS_CSV);
    const file = parseDetailsListCsv(csv, tuesdayDecember8);
    assert.equal(file.date, tuesdayDecember8);
    assert.equal(file.rows.length, 390);
    assert.equal(new Set(file.rows.map((record) => record.employee)).size, 33);
    const byShop = new Map<string, number>();
    for (const record of file.rows) byShop.set(record.shop, (byShop.get(record.shop) ?? 0) + 1);
    assert.equal(byShop.get("The Service Company - Dayton (D)"), 105);
    assert.equal(byShop.get("The Service Company - Covington (C)"), 102);
    assert.equal(byShop.get("The Service Company - Greenville (G)"), 93);
    assert.equal(byShop.get("The Service Company - Columbus (CL)"), 45);
    assert.equal(byShop.get("The Service Company - Springfield (S)"), 45);
    assert.equal(byShop.get("The Service Company-Mobile Units (M)"), undefined);
    const travis = file.rows.filter((record) => record.employee === "Travis Hess");
    assert.equal(travis.length, 1);
    assert.equal(travis[0]?.clock_in, "12:00:00AM 12/8/2026");
    assert.equal(travis[0]?.clock_out, "12:00:00AM 12/9/2026");
    assert.equal(travis[0]?.hours, 24);
    assert.equal(travis[0]?.clock_in_activity, "Inactive");
    assert.equal(travis[0]?.so_complaint, "");
    assert.ok(travis[0]?.shop.includes("Covington"));
    const jacob = file.rows.filter((record) => record.employee === "Jacob Griffith");
    assert.equal(jacob.length, 1);
    assert.equal(jacob[0]?.clock_in, "12:00:00AM 12/8/2026");
    assert.equal(jacob[0]?.clock_out, "12:00:00AM 12/9/2026");
    assert.equal(jacob[0]?.hours, 24);
    assert.equal(jacob[0]?.clock_in_activity, "Inactive");
    assert.equal(jacob[0]?.so_complaint, "");
    assert.ok(jacob[0]?.shop.includes("Dayton"));
    const overnight = file.rows.filter((record) => record.clock_out.includes("12/9/2026") || record.clock_in.includes("12/9/2026"));
    assert.deepEqual(
      overnight.map((record) => `${record.employee}|${record.hours}`),
      ["Travis Hess|24", "Jacob Griffith|24"],
    );
    assert.equal(file.rows.some((record) => record.employee === "Kyle Hickman" || record.employee === "Jimmy Shinkle (Full User)"), false);
    assert.equal(file.rows.filter((record) => record.employee === "Jimmy Shinkle").length, 5);
    assert.equal(file.rows.filter((record) => record.employee === "Kevin Neal").length, 4);
    assert.equal(file.rows.filter((record) => record.employee === "Thomas Flora").length, 3);
    assert.equal(file.rows.filter((record) => record.employee === "James Benedict").length, 9);
    assert.equal(file.rows.filter((record) => record.employee === "Isaac Stockslager").length, 8);
    assert.equal(file.rows.filter((record) => record.hours === 0).length, 21);
    assert.equal(file.rows.filter((record) => record.open_punch).length, 0);
    assert.equal(file.rows.filter((record) => record.clock_in_activity !== "Inactive").length, 7);
    const prefixes = new Set(
      file.rows.flatMap((record) => {
        const match = /^\s*([A-Za-z]{1,3})-/.exec(record.so_complaint);
        return match ? [match[1]] : [];
      }),
    );
    assert.deepEqual([...prefixes].sort(), ["C", "CL", "D", "G", "S"]);
    assert.equal(
      file.rows.some((record) => record.so_complaint.trim().length > 0 && !/^\s*[A-Za-z]{1,3}-/.test(record.so_complaint)),
      false,
    );
  });

  it("adds Tuesday December 8 without replacing the earlier loaded days", () => {
    assert.equal(SEED.filter((report) => report.day === "2026-10-02").length, OCTOBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === "2026-10-03").length, OCTOBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === monday).length, OCTOBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesday).length, OCTOBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesday).length, OCTOBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursday).length, OCTOBER_8_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober9).length, OCTOBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober10).length, OCTOBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober12).length, OCTOBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober13).length, OCTOBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober14).length, OCTOBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober15).length, OCTOBER_15_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober16).length, OCTOBER_16_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober17).length, OCTOBER_17_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober19).length, OCTOBER_19_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober20).length, OCTOBER_20_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober21).length, OCTOBER_21_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober22).length, OCTOBER_22_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober23).length, OCTOBER_23_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober24).length, OCTOBER_24_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober26).length, OCTOBER_26_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober27).length, OCTOBER_27_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober28).length, OCTOBER_28_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober29).length, OCTOBER_29_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober30).length, OCTOBER_30_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober31).length, OCTOBER_31_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember2).length, NOVEMBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember3).length, NOVEMBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember4).length, NOVEMBER_4_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember5).length, NOVEMBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember6).length, NOVEMBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayNovember7).length, NOVEMBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember9).length, NOVEMBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember10).length, NOVEMBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember11).length, NOVEMBER_11_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember12).length, NOVEMBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember13).length, NOVEMBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayNovember14).length, NOVEMBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember16).length, NOVEMBER_16_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember17).length, NOVEMBER_17_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember18).length, NOVEMBER_18_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember19).length, NOVEMBER_19_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember20).length, NOVEMBER_20_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayNovember21).length, NOVEMBER_21_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember23).length, NOVEMBER_23_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember24).length, NOVEMBER_24_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember25).length, NOVEMBER_25_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember30).length, NOVEMBER_30_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayDecember1).length, DECEMBER_1_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayDecember2).length, DECEMBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayDecember3).length, DECEMBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayDecember4).length, DECEMBER_4_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayDecember5).length, DECEMBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayDecember7).length, DECEMBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayDecember8).length, DECEMBER_8_REPORTS.length);
    assert.equal(SEED.some((report) => report.day === "2026-10-11"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-18"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-25"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-01"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-08"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-15"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-22"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-26"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-27"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-28"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-29"), false);
    assert.equal(SEED.some((report) => report.day === "2026-12-06"), false);
  });

  it("builds Tuesday December 8 for the shops with service-order time, without foremen, the clock placeholders, or zero-SO techs", () => {
    assert.deepEqual(
      DECEMBER_8_REPORTS.map((report) => report.shopId),
      ["dayton", "covington", "greenville", "springfield", "columbus"],
    );
    assert.ok(DECEMBER_8_REPORTS.every((report) => report.day === tuesdayDecember8));
    assert.deepEqual(namesOn(DECEMBER_8_REPORTS, "dayton"), ["Brayden Mapp", "Colby Purvis", "Jeff Haney", "Stephen Hill", "Tanveer Dhaliwal", "Zach Spencer"]);
    assert.deepEqual(namesOn(DECEMBER_8_REPORTS, "covington"), ["Anthony Montgomery", "Cline Wirick", "Dane Shelton", "Joe Hueber", "Kody Peters", "Matthew Brookey", "Nathaniel Graf", "Oliver Todd"]);
    assert.deepEqual(namesOn(DECEMBER_8_REPORTS, "greenville"), ["Cody Kester", "David Johnson", "Gage Wills", "Jack Eversole", "Paul Henry", "Seth Wogoman"]);
    assert.deepEqual(namesOn(DECEMBER_8_REPORTS, "springfield"), ["Chris Queary", "John Spichty", "Mike Wooten"]);
    assert.deepEqual(namesOn(DECEMBER_8_REPORTS, "columbus"), ["Chris Clark", "Derek Roby", "Griffin Davis"]);
    assert.equal(namesOn(DECEMBER_8_REPORTS, "mobile").length, 0);
    const techs = DECEMBER_8_REPORTS.flatMap((report) => report.technicians);
    assert.equal(techs.length, 26);
    const dropped = ["Thomas Flora", "James Benedict", "Isaac Stockslager", "Kevin Neal", "Jimmy Shinkle", "Travis Hess", "Jacob Griffith", "Kyle Hickman"];
    assert.equal(
      techs.some((tech) => dropped.includes(tech.name)),
      false,
    );
    assert.deepEqual(
      techs.filter((tech) => tech.clockedHours >= 14).map((tech) => `${tech.shopId}:${tech.id}`),
      [],
    );
    assert.deepEqual(
      techs.filter((tech) => tech.foreignCoveredHours != null).map((tech) => tech.id),
      [],
    );
    assert.deepEqual(
      Object.fromEntries(
        DECEMBER_8_REPORTS.map((report) => [
          report.shopId,
          {
            techs: report.technicians.length,
            findings: report.findings.length,
            suggestions: requiredDecisionFindingIds(DECEMBER_8_REPORTS, { day: report.day, shopId: report.shopId }).length,
          },
        ]),
      ),
      {
        dayton: { techs: 6, findings: 93, suggestions: 12 },
        covington: { techs: 8, findings: 89, suggestions: 0 },
        greenville: { techs: 6, findings: 91, suggestions: 7 },
        springfield: { techs: 3, findings: 51, suggestions: 10 },
        columbus: { techs: 3, findings: 32, suggestions: 2 },
      },
    );
    const hours = Object.fromEntries(techs.map((tech) => [`${tech.shopId}:${tech.id}`, [tech.clockedHours, tech.soHours]]));
    assert.deepEqual(hours, {
      "dayton:stephen-hill": [10.88, 8.07],
      "dayton:zach-spencer": [9.13, 8.63],
      "dayton:brayden-mapp": [9.25, 9.18],
      "dayton:jeff-haney": [10.64, 10.08],
      "dayton:tanveer-dhaliwal": [8.98, 8.61],
      "dayton:colby-purvis": [9.14, 9.13],
      "covington:kody-peters": [9.15, 9.1],
      "covington:anthony-montgomery": [9.37, 9.36],
      "covington:joe-hueber": [9.05, 9.04],
      "covington:cline-wirick": [9.02, 9.01],
      "covington:nathaniel-graf": [9.07, 9.04],
      "covington:matthew-brookey": [9.07, 9.06],
      "covington:oliver-todd": [9.16, 9.16],
      "covington:dane-shelton": [5.53, 5.51],
      "greenville:david-johnson": [9.02, 8.98],
      "greenville:gage-wills": [8.97, 8.72],
      "greenville:cody-kester": [9.11, 8.7],
      "greenville:jack-eversole": [8.9, 8.41],
      "greenville:seth-wogoman": [8.77, 8.61],
      "greenville:paul-henry": [6.33, 6.3],
      "springfield:chris-queary": [9.67, 9.22],
      "springfield:mike-wooten": [9.08, 7.31],
      "springfield:john-spichty": [5.04, 4.07],
      "columbus:chris-clark": [11.74, 9.19],
      "columbus:derek-roby": [9.36, 9.32],
      "columbus:griffin-davis": [8.78, 8.76],
    });
    assert.equal(
      DECEMBER_8_REPORTS.some((report) => report.findings.some((finding) => finding.minutes >= 24 * 60)),
      false,
    );
    assert.equal(
      DECEMBER_8_REPORTS.flatMap((report) => report.findings).filter((finding) => finding.forgotClockOut).length,
      0,
    );
    const duplicated = techs.map((tech) => tech.name).filter((name, index, all) => all.indexOf(name) !== index);
    assert.deepEqual(duplicated, []);
    assertReportShape(DECEMBER_8_REPORTS);
  });

  it("leaves the placeholders and foremen out and lists the uncovered stretches", () => {
    assert.equal(
      DECEMBER_8_REPORTS.some((report) => report.technicians.some((tech) => tech.id === "travis-hess" || tech.id === "jacob-griffith" || tech.id === "thomas-flora" || tech.id === "kevin-neal" || tech.id === "james-benedict" || tech.id === "isaac-stockslager" || tech.id === "jimmy-shinkle")),
      false,
    );
    assert.equal(
      DECEMBER_8_REPORTS.some((report) => report.shopId === "mobile"),
      false,
    );
    assert.equal(
      DECEMBER_8_REPORTS.some((report) => report.findings.some((finding) => (finding.suggested ?? "").startsWith("No edit. Covered on the"))),
      false,
    );
    const dayton = DECEMBER_8_REPORTS.find((report) => report.shopId === "dayton");
    const driveOver = dayton?.findings.find((finding) => finding.id === "2026-12-08-dayton-stephen-hill-02");
    assert.equal(driveOver?.start, "06:30");
    assert.equal(driveOver?.end, "07:47");
    assert.equal(driveOver?.minutes, 77);
    assert.equal(driveOver?.nonPro != null, true);
    assert.equal(driveOver?.recommendation, null);
    assert.equal(driveOver?.detail, "Clocked. Activity: Normal Non Pro. No service order on this punch. Clock In Comment: “Drive to Dayton”.");
    const driveBack = dayton?.findings.find((finding) => finding.id === "2026-12-08-dayton-stephen-hill-17");
    assert.equal(driveBack?.start, "16:47");
    assert.equal(driveBack?.end, "18:05");
    assert.equal(driveBack?.minutes, 78);
    assert.equal(driveBack?.detail, "Clocked. Activity: Normal Non Pro. No service order on this punch. Clock In Comment: “Drive to Columbus”.");
    const steerGap = dayton?.findings.find((finding) => finding.id === "2026-12-08-dayton-stephen-hill-10");
    assert.equal(steerGap?.start, "11:49");
    assert.equal(steerGap?.end, "11:51");
    assert.equal(steerGap?.minutes, 2);
    assert.equal(steerGap?.recommendation?.orderId, "D-91656");
    assert.equal(
      steerGap?.recommendation?.summary,
      "Start D-91656 Replace passenger steer b ... at 11:49 AM instead of 11:51 AM. The timesheet has no service order on this stretch.",
    );
    const shopClean = dayton?.findings.find((finding) => finding.id === "2026-12-08-dayton-tanveer-dhaliwal-14");
    assert.equal(shopClean?.nonPro != null, true);
    assert.equal(shopClean?.start, "16:37");
    assert.equal(shopClean?.end, "16:57");
    assert.equal(shopClean?.minutes, 20);
    assert.equal(shopClean?.detail, "Clocked. Activity: Normal Non Pro. No service order on this punch. Clock In Comment: “shop clean”.");
    const springfield = DECEMBER_8_REPORTS.find((report) => report.shopId === "springfield");
    const runningHome = springfield?.findings.find((finding) => finding.id === "2026-12-08-springfield-john-spichty-05");
    assert.equal(runningHome?.start, "12:27");
    assert.equal(runningHome?.end, "13:03");
    assert.equal(runningHome?.minutes, 36);
    assert.equal(runningHome?.recommendation, null);
    assert.equal(runningHome?.suggested, "Covered by Non-Pro. No edit.");
    assert.equal(runningHome?.detail, "Clocked. Activity: Normal Non Pro. No service order on this punch. Clock In Comment: “running home”.");
    const columbus = DECEMBER_8_REPORTS.find((report) => report.shopId === "columbus");
    const toColumbus = columbus?.findings.find((finding) => finding.id === "2026-12-08-columbus-chris-clark-01");
    assert.equal(toColumbus?.start, "06:47");
    assert.equal(toColumbus?.end, "07:52");
    assert.equal(toColumbus?.minutes, 65);
    assert.equal(toColumbus?.detail, "Clocked. Activity: Normal Non Pro. No service order on this punch. Clock In Comment: “drive to Columbus”.");
    const backToDayton = columbus?.findings.find((finding) => finding.id === "2026-12-08-columbus-chris-clark-06");
    assert.equal(backToDayton?.start, "17:59");
    assert.equal(backToDayton?.end, "19:27");
    assert.equal(backToDayton?.minutes, 88);
    assert.equal(backToDayton?.detail, "Clocked. Activity: Normal Non Pro. No service order on this punch. Clock In Comment: “drive back to dayton”.");
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_8_REPORTS, { day: tuesdayDecember8, shopId: "dayton" }), [
      "2026-12-08-dayton-stephen-hill-02",
      "2026-12-08-dayton-stephen-hill-10",
      "2026-12-08-dayton-stephen-hill-14",
      "2026-12-08-dayton-stephen-hill-16",
      "2026-12-08-dayton-stephen-hill-17",
      "2026-12-08-dayton-zach-spencer-11",
      "2026-12-08-dayton-zach-spencer-14",
      "2026-12-08-dayton-brayden-mapp-03",
      "2026-12-08-dayton-jeff-haney-01",
      "2026-12-08-dayton-jeff-haney-12",
      "2026-12-08-dayton-jeff-haney-18",
      "2026-12-08-dayton-tanveer-dhaliwal-14",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_8_REPORTS, { day: tuesdayDecember8, shopId: "covington" }), []);
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_8_REPORTS, { day: tuesdayDecember8, shopId: "greenville" }), [
      "2026-12-08-greenville-gage-wills-18",
      "2026-12-08-greenville-cody-kester-05",
      "2026-12-08-greenville-cody-kester-23",
      "2026-12-08-greenville-jack-eversole-06",
      "2026-12-08-greenville-jack-eversole-09",
      "2026-12-08-greenville-seth-wogoman-08",
      "2026-12-08-greenville-seth-wogoman-10",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_8_REPORTS, { day: tuesdayDecember8, shopId: "springfield" }), [
      "2026-12-08-springfield-chris-queary-01",
      "2026-12-08-springfield-chris-queary-04",
      "2026-12-08-springfield-chris-queary-12",
      "2026-12-08-springfield-mike-wooten-01",
      "2026-12-08-springfield-mike-wooten-04",
      "2026-12-08-springfield-mike-wooten-08",
      "2026-12-08-springfield-mike-wooten-10",
      "2026-12-08-springfield-mike-wooten-17",
      "2026-12-08-springfield-john-spichty-01",
      "2026-12-08-springfield-john-spichty-08",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_8_REPORTS, { day: tuesdayDecember8, shopId: "columbus" }), [
      "2026-12-08-columbus-chris-clark-01",
      "2026-12-08-columbus-chris-clark-06",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_8_REPORTS, { day: tuesdayDecember8, shopId: "mobile" }), []);
  });
});

describe("December 9 download", () => {
  it("keeps the Wednesday December 9 Details List download, including the midnight placeholders", () => {
    const csv = readFileSync("data/fullbay-timesheets/timesheets-download-2026-12-09.csv", "utf8");
    assert.equal(csv, WEDNESDAY_DECEMBER_9_DETAILS_CSV);
    const file = parseDetailsListCsv(csv, wednesdayDecember9);
    assert.equal(file.date, wednesdayDecember9);
    assert.equal(file.rows.length, 375);
    assert.equal(new Set(file.rows.map((record) => record.employee)).size, 34);
    const byShop = new Map<string, number>();
    for (const record of file.rows) byShop.set(record.shop, (byShop.get(record.shop) ?? 0) + 1);
    assert.equal(byShop.get("The Service Company - Dayton (D)"), 92);
    assert.equal(byShop.get("The Service Company - Covington (C)"), 100);
    assert.equal(byShop.get("The Service Company - Greenville (G)"), 122);
    assert.equal(byShop.get("The Service Company - Columbus (CL)"), 31);
    assert.equal(byShop.get("The Service Company - Springfield (S)"), 30);
    assert.equal(byShop.get("The Service Company-Mobile Units (M)"), undefined);
    const travis = file.rows.filter((record) => record.employee === "Travis Hess");
    assert.equal(travis.length, 1);
    assert.equal(travis[0]?.clock_in, "12:00:00AM 12/9/2026");
    assert.equal(travis[0]?.clock_out, "12:00:00AM 12/10/2026");
    assert.equal(travis[0]?.hours, 24);
    assert.equal(travis[0]?.clock_in_activity, "Inactive");
    assert.equal(travis[0]?.so_complaint, "");
    assert.ok(travis[0]?.shop.includes("Covington"));
    const jacob = file.rows.filter((record) => record.employee === "Jacob Griffith");
    assert.equal(jacob.length, 1);
    assert.equal(jacob[0]?.clock_in, "12:00:00AM 12/9/2026");
    assert.equal(jacob[0]?.clock_out, "12:00:00AM 12/10/2026");
    assert.equal(jacob[0]?.hours, 24);
    assert.equal(jacob[0]?.clock_in_activity, "Inactive");
    assert.equal(jacob[0]?.so_complaint, "");
    assert.ok(jacob[0]?.shop.includes("Dayton"));
    const overnight = file.rows.filter((record) => record.clock_out.includes("12/10/2026") || record.clock_in.includes("12/10/2026"));
    assert.deepEqual(
      overnight.map((record) => `${record.employee}|${record.hours}`),
      ["Travis Hess|24", "Jacob Griffith|24"],
    );
    assert.equal(file.rows.filter((record) => record.employee === "Kyle Hickman").length, 15);
    assert.equal(file.rows.some((record) => record.employee === "Jimmy Shinkle (Full User)"), false);
    assert.equal(file.rows.filter((record) => record.employee === "Jimmy Shinkle").length, 13);
    assert.equal(file.rows.filter((record) => record.employee === "Kevin Neal").length, 2);
    assert.equal(file.rows.filter((record) => record.employee === "Thomas Flora").length, 10);
    assert.equal(file.rows.filter((record) => record.employee === "James Benedict").length, 4);
    assert.equal(file.rows.filter((record) => record.employee === "Isaac Stockslager").length, 5);
    assert.equal(file.rows.filter((record) => record.hours === 0).length, 36);
    assert.equal(file.rows.filter((record) => record.open_punch).length, 0);
    assert.equal(file.rows.filter((record) => record.clock_in_activity !== "Inactive").length, 10);
    const prefixes = new Set(
      file.rows.flatMap((record) => {
        const match = /^\s*([A-Za-z]{1,3})-/.exec(record.so_complaint);
        return match ? [match[1]] : [];
      }),
    );
    assert.deepEqual([...prefixes].sort(), ["C", "CL", "D", "G", "S"]);
    assert.equal(
      file.rows.some((record) => record.so_complaint.trim().length > 0 && !/^\s*[A-Za-z]{1,3}-/.test(record.so_complaint)),
      false,
    );
  });

  it("adds Wednesday December 9 without replacing the earlier loaded days", () => {
    assert.equal(SEED.filter((report) => report.day === "2026-10-02").length, OCTOBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === "2026-10-03").length, OCTOBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === monday).length, OCTOBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesday).length, OCTOBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesday).length, OCTOBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursday).length, OCTOBER_8_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober9).length, OCTOBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober10).length, OCTOBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober12).length, OCTOBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober13).length, OCTOBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober14).length, OCTOBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober15).length, OCTOBER_15_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober16).length, OCTOBER_16_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober17).length, OCTOBER_17_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober19).length, OCTOBER_19_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober20).length, OCTOBER_20_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober21).length, OCTOBER_21_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober22).length, OCTOBER_22_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober23).length, OCTOBER_23_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober24).length, OCTOBER_24_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober26).length, OCTOBER_26_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober27).length, OCTOBER_27_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober28).length, OCTOBER_28_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober29).length, OCTOBER_29_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober30).length, OCTOBER_30_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober31).length, OCTOBER_31_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember2).length, NOVEMBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember3).length, NOVEMBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember4).length, NOVEMBER_4_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember5).length, NOVEMBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember6).length, NOVEMBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayNovember7).length, NOVEMBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember9).length, NOVEMBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember10).length, NOVEMBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember11).length, NOVEMBER_11_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember12).length, NOVEMBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember13).length, NOVEMBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayNovember14).length, NOVEMBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember16).length, NOVEMBER_16_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember17).length, NOVEMBER_17_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember18).length, NOVEMBER_18_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember19).length, NOVEMBER_19_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember20).length, NOVEMBER_20_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayNovember21).length, NOVEMBER_21_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember23).length, NOVEMBER_23_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember24).length, NOVEMBER_24_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember25).length, NOVEMBER_25_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember30).length, NOVEMBER_30_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayDecember1).length, DECEMBER_1_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayDecember2).length, DECEMBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayDecember3).length, DECEMBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayDecember4).length, DECEMBER_4_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayDecember5).length, DECEMBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayDecember7).length, DECEMBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayDecember8).length, DECEMBER_8_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayDecember9).length, DECEMBER_9_REPORTS.length);
    assert.equal(SEED.some((report) => report.day === "2026-10-11"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-18"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-25"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-01"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-08"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-15"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-22"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-26"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-27"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-28"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-29"), false);
    assert.equal(SEED.some((report) => report.day === "2026-12-06"), false);
  });

  it("builds Wednesday December 9 for the shops with service-order time, without foremen, the clock placeholders, or zero-SO techs", () => {
    assert.deepEqual(
      DECEMBER_9_REPORTS.map((report) => report.shopId),
      ["dayton", "covington", "greenville", "springfield", "columbus"],
    );
    assert.ok(DECEMBER_9_REPORTS.every((report) => report.day === wednesdayDecember9));
    assert.deepEqual(namesOn(DECEMBER_9_REPORTS, "dayton"), ["Brayden Mapp", "Chris Clark", "Colby Purvis", "Jeff Haney", "Tanveer Dhaliwal", "Zach Spencer"]);
    assert.deepEqual(namesOn(DECEMBER_9_REPORTS, "covington"), ["Anthony Montgomery", "Cline Wirick", "Dane Shelton", "Joe Hueber", "Kody Peters", "Matthew Brookey", "Nathaniel Graf", "Oliver Todd"]);
    assert.deepEqual(namesOn(DECEMBER_9_REPORTS, "greenville"), ["Cody Kester", "David Johnson", "Gage Wills", "Jack Eversole", "Kyle Hickman", "Paul Henry", "Seth Wogoman"]);
    assert.deepEqual(namesOn(DECEMBER_9_REPORTS, "springfield"), ["Chris Queary", "John Spichty", "Mike Wooten"]);
    assert.deepEqual(namesOn(DECEMBER_9_REPORTS, "columbus"), ["Derek Roby", "Griffin Davis", "Stephen Hill"]);
    assert.equal(namesOn(DECEMBER_9_REPORTS, "mobile").length, 0);
    const techs = DECEMBER_9_REPORTS.flatMap((report) => report.technicians);
    assert.equal(techs.length, 27);
    const dropped = ["Thomas Flora", "James Benedict", "Isaac Stockslager", "Kevin Neal", "Jimmy Shinkle", "Travis Hess", "Jacob Griffith"];
    assert.equal(
      techs.some((tech) => dropped.includes(tech.name)),
      false,
    );
    assert.deepEqual(
      techs.filter((tech) => tech.clockedHours >= 14).map((tech) => `${tech.shopId}:${tech.id}`),
      [],
    );
    assert.deepEqual(
      techs.filter((tech) => tech.foreignCoveredHours != null).map((tech) => tech.id),
      [],
    );
    assert.deepEqual(
      Object.fromEntries(
        DECEMBER_9_REPORTS.map((report) => [
          report.shopId,
          {
            techs: report.technicians.length,
            findings: report.findings.length,
            suggestions: requiredDecisionFindingIds(DECEMBER_9_REPORTS, { day: report.day, shopId: report.shopId }).length,
          },
        ]),
      ),
      {
        dayton: { techs: 6, findings: 70, suggestions: 9 },
        covington: { techs: 8, findings: 99, suggestions: 10 },
        greenville: { techs: 7, findings: 105, suggestions: 9 },
        springfield: { techs: 3, findings: 32, suggestions: 5 },
        columbus: { techs: 3, findings: 25, suggestions: 1 },
      },
    );
    const hours = Object.fromEntries(techs.map((tech) => [`${tech.shopId}:${tech.id}`, [tech.clockedHours, tech.soHours]]));
    assert.deepEqual(hours, {
      "dayton:chris-clark": [9.7, 8.64],
      "dayton:zach-spencer": [9.08, 9.02],
      "dayton:brayden-mapp": [9.15, 9.08],
      "dayton:colby-purvis": [9.01, 9.01],
      "dayton:tanveer-dhaliwal": [4.96, 4.93],
      "dayton:jeff-haney": [9.7, 7.45],
      "covington:anthony-montgomery": [9.17, 9.14],
      "covington:joe-hueber": [9.03, 8.98],
      "covington:cline-wirick": [9.05, 8.91],
      "covington:matthew-brookey": [9.07, 8.91],
      "covington:dane-shelton": [9.25, 8.88],
      "covington:nathaniel-graf": [9.04, 8.98],
      "covington:oliver-todd": [8.94, 8.9],
      "covington:kody-peters": [8.67, 8.6],
      "greenville:kyle-hickman": [8.62, 7.42],
      "greenville:jack-eversole": [9.07, 8.56],
      "greenville:seth-wogoman": [8.51, 7.24],
      "greenville:david-johnson": [9.78, 9.72],
      "greenville:gage-wills": [9.13, 8.95],
      "greenville:cody-kester": [8.24, 8.15],
      "greenville:paul-henry": [6.8, 6.76],
      "springfield:mike-wooten": [9.26, 7.71],
      "springfield:chris-queary": [9.63, 8.49],
      "springfield:john-spichty": [7.17, 7.17],
      "columbus:griffin-davis": [9.57, 9.53],
      "columbus:derek-roby": [9.02, 9.01],
      "columbus:stephen-hill": [9.1, 8.99],
    });
    assert.equal(
      DECEMBER_9_REPORTS.some((report) => report.findings.some((finding) => finding.minutes >= 24 * 60)),
      false,
    );
    assert.equal(
      DECEMBER_9_REPORTS.flatMap((report) => report.findings).filter((finding) => finding.forgotClockOut).length,
      0,
    );
    const duplicated = techs.map((tech) => tech.name).filter((name, index, all) => all.indexOf(name) !== index);
    assert.deepEqual(duplicated, []);
    assertReportShape(DECEMBER_9_REPORTS);
  });

  it("leaves the placeholders and foremen out and lists the uncovered stretches", () => {
    assert.equal(
      DECEMBER_9_REPORTS.some((report) => report.technicians.some((tech) => tech.id === "travis-hess" || tech.id === "jacob-griffith" || tech.id === "thomas-flora" || tech.id === "kevin-neal" || tech.id === "james-benedict" || tech.id === "isaac-stockslager" || tech.id === "jimmy-shinkle")),
      false,
    );
    assert.equal(
      DECEMBER_9_REPORTS.some((report) => report.shopId === "mobile"),
      false,
    );
    assert.equal(
      DECEMBER_9_REPORTS.some((report) => report.findings.some((finding) => (finding.suggested ?? "").startsWith("No edit. Covered on the"))),
      false,
    );
    const dayton = DECEMBER_9_REPORTS.find((report) => report.shopId === "dayton");
    const jeffMeeting = dayton?.findings.find((finding) => finding.id === "2026-12-09-dayton-jeff-haney-06");
    assert.equal(jeffMeeting?.start, "10:15");
    assert.equal(jeffMeeting?.end, "11:42");
    assert.equal(jeffMeeting?.minutes, 87);
    assert.equal(jeffMeeting?.recommendation, null);
    assert.equal(jeffMeeting?.suggested, "Covered by Non-Pro. No edit.");
    assert.equal(jeffMeeting?.detail, "Clocked. Activity: Shop Meeting. No service order on this punch.");
    const greenville = DECEMBER_9_REPORTS.find((report) => report.shopId === "greenville");
    const waiting = greenville?.findings.find((finding) => finding.id === "2026-12-09-greenville-gage-wills-19");
    assert.equal(waiting?.nonPro != null, true);
    assert.equal(waiting?.start, "13:09");
    assert.equal(waiting?.end, "13:15");
    assert.equal(waiting?.minutes, 6);
    assert.equal(waiting?.detail, "Clocked. Activity: Normal Non Pro. No service order on this punch. Clock In Comment: “waiting for job”.");
    const cleaning = greenville?.findings.find((finding) => finding.id === "2026-12-09-greenville-seth-wogoman-10");
    assert.equal(cleaning?.start, "16:15");
    assert.equal(cleaning?.end, "16:27");
    assert.equal(cleaning?.minutes, 12);
    assert.equal(cleaning?.detail, "Clocked. Activity: Normal Non Pro. No service order on this punch. Clock In Comment: “cleaning”.");
    const kyleMeeting = greenville?.findings.find((finding) => finding.id === "2026-12-09-greenville-kyle-hickman-02");
    assert.equal(kyleMeeting?.start, "07:03");
    assert.equal(kyleMeeting?.end, "08:15");
    assert.equal(kyleMeeting?.minutes, 72);
    assert.equal(kyleMeeting?.suggested, "Covered by Non-Pro. No edit.");
    const columbus = DECEMBER_9_REPORTS.find((report) => report.shopId === "columbus");
    const stephen = columbus?.findings.find((finding) => finding.id === "2026-12-09-columbus-stephen-hill-01");
    assert.equal(stephen?.start, "07:02");
    assert.equal(stephen?.end, "07:06");
    assert.equal(stephen?.minutes, 4);
    assert.equal(stephen?.recommendation?.orderId, "CL-92529");
    assert.equal(
      stephen?.recommendation?.summary,
      "Start CL-92529 B service Straight Truck at 7:02 AM instead of 7:06 AM. The timesheet has no service order on this stretch.",
    );
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_9_REPORTS, { day: wednesdayDecember9, shopId: "dayton" }), [
      "2026-12-09-dayton-chris-clark-01",
      "2026-12-09-dayton-chris-clark-06",
      "2026-12-09-dayton-chris-clark-12",
      "2026-12-09-dayton-chris-clark-13",
      "2026-12-09-dayton-chris-clark-15",
      "2026-12-09-dayton-zach-spencer-01",
      "2026-12-09-dayton-brayden-mapp-01",
      "2026-12-09-dayton-jeff-haney-01",
      "2026-12-09-dayton-jeff-haney-11",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_9_REPORTS, { day: wednesdayDecember9, shopId: "covington" }), [
      "2026-12-09-covington-joe-hueber-10",
      "2026-12-09-covington-cline-wirick-03",
      "2026-12-09-covington-cline-wirick-11",
      "2026-12-09-covington-cline-wirick-13",
      "2026-12-09-covington-matthew-brookey-01",
      "2026-12-09-covington-matthew-brookey-11",
      "2026-12-09-covington-dane-shelton-02",
      "2026-12-09-covington-dane-shelton-06",
      "2026-12-09-covington-oliver-todd-07",
      "2026-12-09-covington-kody-peters-08",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_9_REPORTS, { day: wednesdayDecember9, shopId: "greenville" }), [
      "2026-12-09-greenville-jack-eversole-01",
      "2026-12-09-greenville-jack-eversole-06",
      "2026-12-09-greenville-jack-eversole-08",
      "2026-12-09-greenville-seth-wogoman-01",
      "2026-12-09-greenville-seth-wogoman-10",
      "2026-12-09-greenville-gage-wills-19",
      "2026-12-09-greenville-cody-kester-04",
      "2026-12-09-greenville-cody-kester-16",
      "2026-12-09-greenville-paul-henry-04",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_9_REPORTS, { day: wednesdayDecember9, shopId: "springfield" }), [
      "2026-12-09-springfield-mike-wooten-02",
      "2026-12-09-springfield-mike-wooten-06",
      "2026-12-09-springfield-mike-wooten-08",
      "2026-12-09-springfield-mike-wooten-10",
      "2026-12-09-springfield-chris-queary-14",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_9_REPORTS, { day: wednesdayDecember9, shopId: "columbus" }), [
      "2026-12-09-columbus-stephen-hill-01",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_9_REPORTS, { day: wednesdayDecember9, shopId: "mobile" }), []);
  });
});

describe("December 10 download", () => {
  it("keeps the Thursday December 10 Details List download, including the midnight placeholders", () => {
    const csv = readFileSync("data/fullbay-timesheets/timesheets-download-2026-12-10.csv", "utf8");
    assert.equal(csv, THURSDAY_DECEMBER_10_DETAILS_CSV);
    const file = parseDetailsListCsv(csv, thursdayDecember10);
    assert.equal(file.date, thursdayDecember10);
    assert.equal(file.rows.length, 361);
    assert.equal(new Set(file.rows.map((record) => record.employee)).size, 31);
    const byShop = new Map<string, number>();
    for (const record of file.rows) byShop.set(record.shop, (byShop.get(record.shop) ?? 0) + 1);
    assert.equal(byShop.get("The Service Company - Dayton (D)"), 97);
    assert.equal(byShop.get("The Service Company - Covington (C)"), 91);
    assert.equal(byShop.get("The Service Company - Greenville (G)"), 104);
    assert.equal(byShop.get("The Service Company - Columbus (CL)"), 52);
    assert.equal(byShop.get("The Service Company - Springfield (S)"), 17);
    assert.equal(byShop.get("The Service Company-Mobile Units (M)"), undefined);
    const travis = file.rows.filter((record) => record.employee === "Travis Hess");
    assert.equal(travis.length, 1);
    assert.equal(travis[0]?.clock_in, "12:00:00AM 12/10/2026");
    assert.equal(travis[0]?.clock_out, "12:00:00AM 12/11/2026");
    assert.equal(travis[0]?.hours, 24);
    assert.equal(travis[0]?.clock_in_activity, "Inactive");
    assert.equal(travis[0]?.so_complaint, "");
    assert.ok(travis[0]?.shop.includes("Covington"));
    const jacob = file.rows.filter((record) => record.employee === "Jacob Griffith");
    assert.equal(jacob.length, 1);
    assert.equal(jacob[0]?.clock_in, "12:00:00AM 12/10/2026");
    assert.equal(jacob[0]?.clock_out, "12:00:00AM 12/11/2026");
    assert.equal(jacob[0]?.hours, 24);
    assert.equal(jacob[0]?.clock_in_activity, "Inactive");
    assert.equal(jacob[0]?.so_complaint, "");
    assert.ok(jacob[0]?.shop.includes("Dayton"));
    const overnight = file.rows.filter((record) => record.clock_out.includes("12/11/2026") || record.clock_in.includes("12/11/2026"));
    assert.deepEqual(
      overnight.map((record) => `${record.employee}|${record.hours}`),
      ["Travis Hess|24", "Jacob Griffith|24"],
    );
    assert.equal(file.rows.filter((record) => record.employee === "Kyle Hickman").length, 21);
    assert.equal(file.rows.some((record) => record.employee === "Jimmy Shinkle (Full User)"), false);
    assert.equal(file.rows.filter((record) => record.employee === "Jimmy Shinkle").length, 8);
    assert.equal(file.rows.filter((record) => record.employee === "Kevin Neal").length, 5);
    assert.equal(file.rows.filter((record) => record.employee === "Thomas Flora").length, 10);
    assert.equal(file.rows.filter((record) => record.employee === "James Benedict").length, 13);
    assert.equal(file.rows.filter((record) => record.employee === "Isaac Stockslager").length, 0);
    assert.equal(file.rows.filter((record) => record.hours === 0).length, 31);
    assert.equal(file.rows.filter((record) => record.open_punch).length, 0);
    assert.equal(file.rows.filter((record) => record.clock_in_activity !== "Inactive").length, 18);
    const prefixes = new Set(
      file.rows.flatMap((record) => {
        const match = /^\s*([A-Za-z]{1,3})-/.exec(record.so_complaint);
        return match ? [match[1]] : [];
      }),
    );
    assert.deepEqual([...prefixes].sort(), ["C", "CL", "D", "G", "S"]);
    assert.equal(
      file.rows.some((record) => record.so_complaint.trim().length > 0 && !/^\s*[A-Za-z]{1,3}-/.test(record.so_complaint)),
      false,
    );
  });

  it("adds Thursday December 10 without replacing the earlier loaded days", () => {
    assert.equal(SEED.filter((report) => report.day === "2026-10-02").length, OCTOBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === "2026-10-03").length, OCTOBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === monday).length, OCTOBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesday).length, OCTOBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesday).length, OCTOBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursday).length, OCTOBER_8_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober9).length, OCTOBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober10).length, OCTOBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober12).length, OCTOBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober13).length, OCTOBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober14).length, OCTOBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober15).length, OCTOBER_15_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober16).length, OCTOBER_16_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober17).length, OCTOBER_17_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober19).length, OCTOBER_19_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober20).length, OCTOBER_20_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober21).length, OCTOBER_21_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober22).length, OCTOBER_22_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober23).length, OCTOBER_23_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober24).length, OCTOBER_24_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober26).length, OCTOBER_26_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober27).length, OCTOBER_27_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober28).length, OCTOBER_28_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober29).length, OCTOBER_29_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober30).length, OCTOBER_30_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober31).length, OCTOBER_31_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember2).length, NOVEMBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember3).length, NOVEMBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember4).length, NOVEMBER_4_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember5).length, NOVEMBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember6).length, NOVEMBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayNovember7).length, NOVEMBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember9).length, NOVEMBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember10).length, NOVEMBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember11).length, NOVEMBER_11_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember12).length, NOVEMBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember13).length, NOVEMBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayNovember14).length, NOVEMBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember16).length, NOVEMBER_16_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember17).length, NOVEMBER_17_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember18).length, NOVEMBER_18_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember19).length, NOVEMBER_19_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember20).length, NOVEMBER_20_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayNovember21).length, NOVEMBER_21_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember23).length, NOVEMBER_23_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember24).length, NOVEMBER_24_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember25).length, NOVEMBER_25_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember30).length, NOVEMBER_30_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayDecember1).length, DECEMBER_1_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayDecember2).length, DECEMBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayDecember3).length, DECEMBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayDecember4).length, DECEMBER_4_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayDecember5).length, DECEMBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayDecember7).length, DECEMBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayDecember8).length, DECEMBER_8_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayDecember9).length, DECEMBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayDecember10).length, DECEMBER_10_REPORTS.length);
    assert.equal(SEED.some((report) => report.day === "2026-10-11"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-18"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-25"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-01"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-08"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-15"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-22"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-26"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-27"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-28"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-29"), false);
    assert.equal(SEED.some((report) => report.day === "2026-12-06"), false);
  });

  it("builds Thursday December 10 for the shops with service-order time, without foremen, the clock placeholders, or zero-SO techs", () => {
    assert.deepEqual(
      DECEMBER_10_REPORTS.map((report) => report.shopId),
      ["dayton", "covington", "greenville", "springfield", "columbus"],
    );
    assert.ok(DECEMBER_10_REPORTS.every((report) => report.day === thursdayDecember10));
    assert.deepEqual(namesOn(DECEMBER_10_REPORTS, "dayton"), ["Brayden Mapp", "Chris Clark", "Colby Purvis", "Jeff Haney", "Tanveer Dhaliwal", "Zach Spencer"]);
    assert.deepEqual(namesOn(DECEMBER_10_REPORTS, "covington"), ["Anthony Montgomery", "Cline Wirick", "Dane Shelton", "Joe Hueber", "Kody Peters", "Matthew Brookey", "Nathaniel Graf", "Oliver Todd"]);
    assert.deepEqual(namesOn(DECEMBER_10_REPORTS, "greenville"), ["Cody Kester", "David Johnson", "Gage Wills", "Kyle Hickman", "Paul Henry", "Seth Wogoman"]);
    assert.deepEqual(namesOn(DECEMBER_10_REPORTS, "springfield"), ["Chris Queary", "John Spichty"]);
    assert.deepEqual(namesOn(DECEMBER_10_REPORTS, "columbus"), ["Derek Roby", "Griffin Davis", "Stephen Hill"]);
    assert.equal(namesOn(DECEMBER_10_REPORTS, "mobile").length, 0);
    const techs = DECEMBER_10_REPORTS.flatMap((report) => report.technicians);
    assert.equal(techs.length, 25);
    const dropped = ["Thomas Flora", "James Benedict", "Isaac Stockslager", "Kevin Neal", "Jimmy Shinkle", "Travis Hess", "Jacob Griffith"];
    assert.equal(
      techs.some((tech) => dropped.includes(tech.name)),
      false,
    );
    assert.deepEqual(
      techs.filter((tech) => tech.clockedHours >= 14).map((tech) => `${tech.shopId}:${tech.id}`),
      [],
    );
    assert.deepEqual(
      techs.filter((tech) => tech.foreignCoveredHours != null).map((tech) => tech.id),
      [],
    );
    assert.deepEqual(
      Object.fromEntries(
        DECEMBER_10_REPORTS.map((report) => [
          report.shopId,
          {
            techs: report.technicians.length,
            findings: report.findings.length,
            suggestions: requiredDecisionFindingIds(DECEMBER_10_REPORTS, { day: report.day, shopId: report.shopId }).length,
          },
        ]),
      ),
      {
        dayton: { techs: 6, findings: 87, suggestions: 18 },
        covington: { techs: 8, findings: 79, suggestions: 6 },
        greenville: { techs: 6, findings: 84, suggestions: 6 },
        springfield: { techs: 2, findings: 21, suggestions: 9 },
        columbus: { techs: 3, findings: 40, suggestions: 4 },
      },
    );
    const hours = Object.fromEntries(techs.map((tech) => [`${tech.shopId}:${tech.id}`, [tech.clockedHours, tech.soHours]]));
    assert.deepEqual(hours, {
      "dayton:brayden-mapp": [9.07, 9.04],
      "dayton:colby-purvis": [9.04, 8.78],
      "dayton:jeff-haney": [8.96, 7.01],
      "dayton:tanveer-dhaliwal": [9, 8.15],
      "dayton:chris-clark": [10.47, 9.68],
      "dayton:zach-spencer": [8.78, 8.64],
      "covington:anthony-montgomery": [9.08, 9.02],
      "covington:dane-shelton": [9.08, 8.34],
      "covington:joe-hueber": [9.02, 8.95],
      "covington:matthew-brookey": [9.15, 9.15],
      "covington:kody-peters": [9.08, 9.06],
      "covington:cline-wirick": [9.06, 8.62],
      "covington:oliver-todd": [8.89, 8.59],
      "covington:nathaniel-graf": [8.98, 8.95],
      "greenville:david-johnson": [9.11, 8.76],
      "greenville:seth-wogoman": [9.23, 8.97],
      "greenville:gage-wills": [9.05, 8.78],
      "greenville:kyle-hickman": [9.04, 8.77],
      "greenville:cody-kester": [8.94, 8.79],
      "greenville:paul-henry": [6.39, 6.32],
      "springfield:chris-queary": [7.44, 6.57],
      "springfield:john-spichty": [9.68, 1.57],
      "columbus:griffin-davis": [9.08, 9],
      "columbus:derek-roby": [9.31, 9.22],
      "columbus:stephen-hill": [9.1, 9.05],
    });
    assert.equal(
      DECEMBER_10_REPORTS.some((report) => report.findings.some((finding) => finding.minutes >= 24 * 60)),
      false,
    );
    assert.equal(
      DECEMBER_10_REPORTS.flatMap((report) => report.findings).filter((finding) => finding.forgotClockOut).length,
      0,
    );
    const duplicated = techs.map((tech) => tech.name).filter((name, index, all) => all.indexOf(name) !== index);
    assert.deepEqual(duplicated, []);
    assertReportShape(DECEMBER_10_REPORTS);
  });

  it("leaves the placeholders and foremen out and lists the uncovered stretches", () => {
    assert.equal(
      DECEMBER_10_REPORTS.some((report) => report.technicians.some((tech) => tech.id === "travis-hess" || tech.id === "jacob-griffith" || tech.id === "thomas-flora" || tech.id === "kevin-neal" || tech.id === "james-benedict" || tech.id === "isaac-stockslager" || tech.id === "jimmy-shinkle")),
      false,
    );
    assert.equal(
      DECEMBER_10_REPORTS.some((report) => report.shopId === "mobile"),
      false,
    );
    assert.equal(
      DECEMBER_10_REPORTS.some((report) => report.findings.some((finding) => (finding.suggested ?? "").startsWith("No edit. Covered on the"))),
      false,
    );
    const dayton = DECEMBER_10_REPORTS.find((report) => report.shopId === "dayton");
    const jeffMeeting = dayton?.findings.find((finding) => finding.id === "2026-12-10-dayton-jeff-haney-06");
    assert.equal(jeffMeeting?.start, "07:05");
    assert.equal(jeffMeeting?.end, "07:33");
    assert.equal(jeffMeeting?.minutes, 28);
    assert.equal(jeffMeeting?.recommendation, null);
    assert.equal(jeffMeeting?.suggested, "Review. Non-Pro attendance may or may not be valid.");
    assert.equal(jeffMeeting?.detail, "Clocked. Activity: Shop Meeting. No service order on this punch.");
    const shopClean = dayton?.findings.find((finding) => finding.id === "2026-12-10-dayton-tanveer-dhaliwal-01");
    assert.equal(shopClean?.nonPro != null, true);
    assert.equal(shopClean?.start, "07:02");
    assert.equal(shopClean?.end, "07:07");
    assert.equal(shopClean?.minutes, 5);
    assert.equal(shopClean?.detail, "Clocked. Activity: Normal Non Pro. No service order on this punch. Clock In Comment: “shop clean”.");
    const benefits = DECEMBER_10_REPORTS.find((report) => report.shopId === "covington")?.findings.find((finding) => finding.id === "2026-12-10-covington-cline-wirick-02");
    assert.equal(benefits?.start, "07:16");
    assert.equal(benefits?.end, "07:18");
    assert.equal(benefits?.minutes, 2);
    assert.equal(benefits?.suggested, "Covered by Non-Pro. No edit.");
    assert.equal(benefits?.detail, "Clocked. Activity: Normal Non Pro. No service order on this punch. Clock In Comment: “Setting up benefits.”.");
    const greenville = DECEMBER_10_REPORTS.find((report) => report.shopId === "greenville");
    const waiting = greenville?.findings.find((finding) => finding.id === "2026-12-10-greenville-paul-henry-11");
    assert.equal(waiting?.start, "16:46");
    assert.equal(waiting?.end, "16:48");
    assert.equal(waiting?.minutes, 2);
    assert.equal(waiting?.suggested, "Non-Pro “Waiting on job”. That stretch stays off billable service-order time.");
    assert.equal(waiting?.detail, "Clocked. Activity: Normal Non Pro. No service order on this punch. Clock In Comment: “Waiting on job”.");
    const springfield = DECEMBER_10_REPORTS.find((report) => report.shopId === "springfield");
    const cleaning = springfield?.findings.find((finding) => finding.id === "2026-12-10-springfield-john-spichty-03");
    assert.equal(cleaning?.nonPro != null, true);
    assert.equal(cleaning?.start, "08:47");
    assert.equal(cleaning?.end, "12:25");
    assert.equal(cleaning?.minutes, 218);
    assert.equal(cleaning?.detail, "Clocked. Activity: Normal Non Pro. No service order on this punch. Clock In Comment: “cleaning up and moving parts in the warehouse”.");
    const columbus = DECEMBER_10_REPORTS.find((report) => report.shopId === "columbus");
    const stephen = columbus?.findings.find((finding) => finding.id === "2026-12-10-columbus-stephen-hill-03");
    assert.equal(stephen?.start, "12:40");
    assert.equal(stephen?.end, "12:41");
    assert.equal(stephen?.minutes, 1);
    assert.equal(stephen?.recommendation?.orderId, "CL-92529");
    assert.equal(
      stephen?.recommendation?.summary,
      "Start CL-92529 Replace front marker ligh ... at 12:40 PM instead of 12:41 PM. The timesheet has no service order on this stretch.",
    );
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_10_REPORTS, { day: thursdayDecember10, shopId: "dayton" }), [
      "2026-12-10-dayton-jeff-haney-01",
      "2026-12-10-dayton-jeff-haney-05",
      "2026-12-10-dayton-jeff-haney-06",
      "2026-12-10-dayton-jeff-haney-13",
      "2026-12-10-dayton-jeff-haney-17",
      "2026-12-10-dayton-jeff-haney-21",
      "2026-12-10-dayton-jeff-haney-24",
      "2026-12-10-dayton-tanveer-dhaliwal-01",
      "2026-12-10-dayton-tanveer-dhaliwal-02",
      "2026-12-10-dayton-chris-clark-01",
      "2026-12-10-dayton-chris-clark-04",
      "2026-12-10-dayton-chris-clark-06",
      "2026-12-10-dayton-chris-clark-09",
      "2026-12-10-dayton-chris-clark-11",
      "2026-12-10-dayton-chris-clark-16",
      "2026-12-10-dayton-chris-clark-17",
      "2026-12-10-dayton-zach-spencer-01",
      "2026-12-10-dayton-zach-spencer-04",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_10_REPORTS, { day: thursdayDecember10, shopId: "covington" }), [
      "2026-12-10-covington-anthony-montgomery-01",
      "2026-12-10-covington-joe-hueber-01",
      "2026-12-10-covington-cline-wirick-04",
      "2026-12-10-covington-cline-wirick-11",
      "2026-12-10-covington-oliver-todd-03",
      "2026-12-10-covington-oliver-todd-06",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_10_REPORTS, { day: thursdayDecember10, shopId: "greenville" }), [
      "2026-12-10-greenville-david-johnson-01",
      "2026-12-10-greenville-seth-wogoman-01",
      "2026-12-10-greenville-gage-wills-01",
      "2026-12-10-greenville-kyle-hickman-01",
      "2026-12-10-greenville-cody-kester-10",
      "2026-12-10-greenville-paul-henry-10",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_10_REPORTS, { day: thursdayDecember10, shopId: "springfield" }), [
      "2026-12-10-springfield-chris-queary-01",
      "2026-12-10-springfield-chris-queary-03",
      "2026-12-10-springfield-chris-queary-06",
      "2026-12-10-springfield-chris-queary-12",
      "2026-12-10-springfield-john-spichty-01",
      "2026-12-10-springfield-john-spichty-03",
      "2026-12-10-springfield-john-spichty-05",
      "2026-12-10-springfield-john-spichty-06",
      "2026-12-10-springfield-john-spichty-07",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_10_REPORTS, { day: thursdayDecember10, shopId: "columbus" }), [
      "2026-12-10-columbus-griffin-davis-10",
      "2026-12-10-columbus-derek-roby-04",
      "2026-12-10-columbus-derek-roby-09",
      "2026-12-10-columbus-stephen-hill-03",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_10_REPORTS, { day: thursdayDecember10, shopId: "mobile" }), []);
  });
});

describe("December 11 download", () => {
  it("keeps the Friday December 11 Details List download, including the midnight placeholder", () => {
    const csv = readFileSync("data/fullbay-timesheets/timesheets-download-2026-12-11.csv", "utf8");
    assert.equal(csv, FRIDAY_DECEMBER_11_DETAILS_CSV);
    const file = parseDetailsListCsv(csv, fridayDecember11);
    assert.equal(file.date, fridayDecember11);
    assert.equal(file.rows.length, 377);
    assert.equal(new Set(file.rows.map((record) => record.employee)).size, 27);
    const byShop = new Map<string, number>();
    for (const record of file.rows) byShop.set(record.shop, (byShop.get(record.shop) ?? 0) + 1);
    assert.equal(byShop.get("The Service Company - Dayton (D)"), 109);
    assert.equal(byShop.get("The Service Company - Covington (C)"), 99);
    assert.equal(byShop.get("The Service Company - Greenville (G)"), 96);
    assert.equal(byShop.get("The Service Company - Columbus (CL)"), 31);
    assert.equal(byShop.get("The Service Company - Springfield (S)"), 42);
    assert.equal(byShop.get("The Service Company-Mobile Units (M)"), undefined);
    const travis = file.rows.filter((record) => record.employee === "Travis Hess");
    assert.equal(travis.length, 1);
    assert.equal(travis[0]?.clock_in, "12:00:00AM 12/11/2026");
    assert.equal(travis[0]?.clock_out, "12:00:00AM 12/12/2026");
    assert.equal(travis[0]?.hours, 24);
    assert.equal(travis[0]?.clock_in_activity, "Inactive");
    assert.equal(travis[0]?.so_complaint, "");
    assert.ok(travis[0]?.shop.includes("Covington"));
    assert.equal(file.rows.filter((record) => record.employee === "Jacob Griffith").length, 0);
    const overnight = file.rows.filter((record) => record.clock_out.includes("12/12/2026") || record.clock_in.includes("12/12/2026"));
    assert.deepEqual(
      overnight.map((record) => `${record.employee}|${record.hours}`),
      ["Travis Hess|24"],
    );
    assert.equal(file.rows.filter((record) => record.employee === "Kyle Hickman").length, 24);
    assert.equal(file.rows.some((record) => record.employee === "Jimmy Shinkle (Full User)"), false);
    assert.equal(file.rows.filter((record) => record.employee === "Jimmy Shinkle").length, 0);
    assert.equal(file.rows.filter((record) => record.employee === "Kevin Neal").length, 3);
    assert.equal(file.rows.filter((record) => record.employee === "Thomas Flora").length, 6);
    assert.equal(file.rows.filter((record) => record.employee === "James Benedict").length, 0);
    assert.equal(file.rows.filter((record) => record.employee === "Isaac Stockslager").length, 0);
    assert.equal(file.rows.filter((record) => record.hours === 0).length, 33);
    assert.equal(file.rows.filter((record) => record.open_punch).length, 0);
    assert.equal(file.rows.filter((record) => record.clock_in_activity !== "Inactive").length, 13);
    const prefixes = new Set(
      file.rows.flatMap((record) => {
        const match = /^\s*([A-Za-z]{1,3})-/.exec(record.so_complaint);
        return match ? [match[1]] : [];
      }),
    );
    assert.deepEqual([...prefixes].sort(), ["C", "CL", "D", "G", "S"]);
    assert.equal(
      file.rows.some((record) => record.so_complaint.trim().length > 0 && !/^\s*[A-Za-z]{1,3}-/.test(record.so_complaint)),
      false,
    );
  });

  it("adds Friday December 11 without replacing the earlier loaded days", () => {
    assert.equal(SEED.filter((report) => report.day === "2026-10-02").length, OCTOBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === "2026-10-03").length, OCTOBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === monday).length, OCTOBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesday).length, OCTOBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesday).length, OCTOBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursday).length, OCTOBER_8_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober9).length, OCTOBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober10).length, OCTOBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober12).length, OCTOBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober13).length, OCTOBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober14).length, OCTOBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober15).length, OCTOBER_15_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober16).length, OCTOBER_16_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober17).length, OCTOBER_17_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober19).length, OCTOBER_19_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober20).length, OCTOBER_20_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober21).length, OCTOBER_21_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober22).length, OCTOBER_22_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober23).length, OCTOBER_23_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober24).length, OCTOBER_24_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober26).length, OCTOBER_26_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober27).length, OCTOBER_27_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober28).length, OCTOBER_28_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober29).length, OCTOBER_29_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober30).length, OCTOBER_30_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober31).length, OCTOBER_31_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember2).length, NOVEMBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember3).length, NOVEMBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember4).length, NOVEMBER_4_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember5).length, NOVEMBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember6).length, NOVEMBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayNovember7).length, NOVEMBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember9).length, NOVEMBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember10).length, NOVEMBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember11).length, NOVEMBER_11_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember12).length, NOVEMBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember13).length, NOVEMBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayNovember14).length, NOVEMBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember16).length, NOVEMBER_16_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember17).length, NOVEMBER_17_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember18).length, NOVEMBER_18_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember19).length, NOVEMBER_19_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember20).length, NOVEMBER_20_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayNovember21).length, NOVEMBER_21_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember23).length, NOVEMBER_23_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember24).length, NOVEMBER_24_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember25).length, NOVEMBER_25_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember30).length, NOVEMBER_30_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayDecember1).length, DECEMBER_1_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayDecember2).length, DECEMBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayDecember3).length, DECEMBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayDecember4).length, DECEMBER_4_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayDecember5).length, DECEMBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayDecember7).length, DECEMBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayDecember8).length, DECEMBER_8_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayDecember9).length, DECEMBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayDecember10).length, DECEMBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayDecember11).length, DECEMBER_11_REPORTS.length);
    assert.equal(SEED.some((report) => report.day === "2026-10-11"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-18"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-25"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-01"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-08"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-15"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-22"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-26"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-27"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-28"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-29"), false);
    assert.equal(SEED.some((report) => report.day === "2026-12-06"), false);
  });

  it("builds Friday December 11 for the shops with service-order time, without foremen, the clock placeholder, or zero-SO techs", () => {
    assert.deepEqual(
      DECEMBER_11_REPORTS.map((report) => report.shopId),
      ["dayton", "covington", "greenville", "springfield", "columbus"],
    );
    assert.ok(DECEMBER_11_REPORTS.every((report) => report.day === fridayDecember11));
    assert.deepEqual(namesOn(DECEMBER_11_REPORTS, "dayton"), ["Brayden Mapp", "Chris Clark", "Colby Purvis", "Jeff Haney", "Tanveer Dhaliwal", "Zach Spencer"]);
    assert.deepEqual(namesOn(DECEMBER_11_REPORTS, "covington"), ["Anthony Montgomery", "Cline Wirick", "Dane Shelton", "Joe Hueber", "Kody Peters", "Oliver Todd"]);
    assert.deepEqual(namesOn(DECEMBER_11_REPORTS, "greenville"), ["Cody Kester", "David Johnson", "Gage Wills", "Kyle Hickman", "Paul Henry", "Seth Wogoman"]);
    assert.deepEqual(namesOn(DECEMBER_11_REPORTS, "springfield"), ["Chris Queary", "John Spichty", "Mike Wooten"]);
    assert.deepEqual(namesOn(DECEMBER_11_REPORTS, "columbus"), ["Derek Roby", "Griffin Davis", "Stephen Hill"]);
    assert.equal(namesOn(DECEMBER_11_REPORTS, "mobile").length, 0);
    const techs = DECEMBER_11_REPORTS.flatMap((report) => report.technicians);
    assert.equal(techs.length, 24);
    const dropped = ["Thomas Flora", "James Benedict", "Isaac Stockslager", "Kevin Neal", "Jimmy Shinkle", "Travis Hess", "Jacob Griffith"];
    assert.equal(
      techs.some((tech) => dropped.includes(tech.name)),
      false,
    );
    assert.deepEqual(
      techs.filter((tech) => tech.clockedHours >= 14).map((tech) => `${tech.shopId}:${tech.id}`),
      [],
    );
    assert.deepEqual(
      techs.filter((tech) => tech.foreignCoveredHours != null).map((tech) => tech.id),
      [],
    );
    assert.deepEqual(
      Object.fromEntries(
        DECEMBER_11_REPORTS.map((report) => [
          report.shopId,
          {
            techs: report.technicians.length,
            findings: report.findings.length,
            suggestions: requiredDecisionFindingIds(DECEMBER_11_REPORTS, { day: report.day, shopId: report.shopId }).length,
          },
        ]),
      ),
      {
        dayton: { techs: 6, findings: 106, suggestions: 11 },
        covington: { techs: 6, findings: 94, suggestions: 12 },
        greenville: { techs: 6, findings: 91, suggestions: 7 },
        springfield: { techs: 3, findings: 42, suggestions: 3 },
        columbus: { techs: 3, findings: 31, suggestions: 3 },
      },
    );
    const hours = Object.fromEntries(techs.map((tech) => [`${tech.shopId}:${tech.id}`, [tech.clockedHours, tech.soHours]]));
    assert.deepEqual(hours, {
      "dayton:zach-spencer": [9.12, 8.77],
      "dayton:chris-clark": [8.21, 7.11],
      "dayton:brayden-mapp": [9.99, 9.11],
      "dayton:colby-purvis": [9.19, 9.17],
      "dayton:jeff-haney": [10.3, 9.16],
      "dayton:tanveer-dhaliwal": [5.1, 5.1],
      "covington:kody-peters": [9.02, 8.79],
      "covington:oliver-todd": [9.1, 8.73],
      "covington:cline-wirick": [9.06, 8.48],
      "covington:joe-hueber": [9.03, 8.62],
      "covington:dane-shelton": [9.11, 8.52],
      "covington:anthony-montgomery": [9.32, 9.16],
      "greenville:paul-henry": [9.56, 9.55],
      "greenville:kyle-hickman": [8.63, 8.59],
      "greenville:david-johnson": [9.01, 8.85],
      "greenville:gage-wills": [8.79, 8.75],
      "greenville:cody-kester": [8.85, 8.57],
      "greenville:seth-wogoman": [9.14, 9.09],
      "springfield:mike-wooten": [9.61, 9.45],
      "springfield:chris-queary": [9.59, 9.4],
      "springfield:john-spichty": [6.65, 6.56],
      "columbus:griffin-davis": [8.74, 8.62],
      "columbus:derek-roby": [9.17, 8.81],
      "columbus:stephen-hill": [9.21, 9.2],
    });
    assert.equal(
      DECEMBER_11_REPORTS.some((report) => report.findings.some((finding) => finding.minutes >= 24 * 60)),
      false,
    );
    assert.equal(
      DECEMBER_11_REPORTS.flatMap((report) => report.findings).filter((finding) => finding.forgotClockOut).length,
      0,
    );
    const duplicated = techs.map((tech) => tech.name).filter((name, index, all) => all.indexOf(name) !== index);
    assert.deepEqual(duplicated, []);
    assertReportShape(DECEMBER_11_REPORTS);
  });

  it("leaves the placeholder and foremen out and lists the uncovered stretches", () => {
    assert.equal(
      DECEMBER_11_REPORTS.some((report) => report.technicians.some((tech) => tech.id === "travis-hess" || tech.id === "jacob-griffith" || tech.id === "thomas-flora" || tech.id === "kevin-neal" || tech.id === "james-benedict" || tech.id === "isaac-stockslager" || tech.id === "jimmy-shinkle")),
      false,
    );
    assert.equal(
      DECEMBER_11_REPORTS.some((report) => report.shopId === "mobile"),
      false,
    );
    assert.equal(
      DECEMBER_11_REPORTS.some((report) => report.findings.some((finding) => (finding.suggested ?? "").startsWith("No edit. Covered on the"))),
      false,
    );
    const dayton = DECEMBER_11_REPORTS.find((report) => report.shopId === "dayton");
    const jeffMeeting = dayton?.findings.find((finding) => finding.id === "2026-12-11-dayton-jeff-haney-01");
    assert.equal(jeffMeeting?.start, "07:01");
    assert.equal(jeffMeeting?.end, "07:03");
    assert.equal(jeffMeeting?.minutes, 2);
    assert.equal(jeffMeeting?.recommendation, null);
    assert.equal(jeffMeeting?.suggested, "Review. Non-Pro attendance may or may not be valid.");
    assert.equal(jeffMeeting?.detail, "Clocked. Activity: Shop Meeting. No service order on this punch.");
    const drive = dayton?.findings.find((finding) => finding.id === "2026-12-11-dayton-brayden-mapp-23");
    assert.equal(drive?.start, "15:52");
    assert.equal(drive?.end, "16:23");
    assert.equal(drive?.minutes, 31);
    assert.equal(drive?.suggested, "Covered by Non-Pro. No edit.");
    assert.equal(drive?.detail, "Clocked. Activity: Normal Non Pro. No service order on this punch. Clock In Comment: “drive to kendall”.");
    const coveredMeeting = dayton?.findings.find((finding) => finding.id === "2026-12-11-dayton-chris-clark-03");
    assert.equal(coveredMeeting?.start, "07:23");
    assert.equal(coveredMeeting?.end, "07:44");
    assert.equal(coveredMeeting?.minutes, 21);
    assert.equal(coveredMeeting?.suggested, "Covered by Non-Pro. No edit.");
    assert.equal(coveredMeeting?.detail, "Clocked. Activity: Shop Meeting. No service order on this punch.");
    const reseal = dayton?.findings.find((finding) => finding.id === "2026-12-11-dayton-zach-spencer-13");
    assert.equal(reseal?.start, "13:34");
    assert.equal(reseal?.end, "13:40");
    assert.equal(reseal?.minutes, 6);
    assert.equal(reseal?.recommendation?.orderId, "D-91153");
    assert.equal(
      reseal?.recommendation?.summary,
      "Start D-91153 Reseal front and rear of  ... at 1:34 PM instead of 1:40 PM. The timesheet has no service order on this stretch.",
    );
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_11_REPORTS, { day: fridayDecember11, shopId: "dayton" }), [
      "2026-12-11-dayton-zach-spencer-13",
      "2026-12-11-dayton-zach-spencer-15",
      "2026-12-11-dayton-zach-spencer-22",
      "2026-12-11-dayton-chris-clark-01",
      "2026-12-11-dayton-brayden-mapp-01",
      "2026-12-11-dayton-brayden-mapp-06",
      "2026-12-11-dayton-brayden-mapp-09",
      "2026-12-11-dayton-brayden-mapp-21",
      "2026-12-11-dayton-colby-purvis-11",
      "2026-12-11-dayton-jeff-haney-01",
      "2026-12-11-dayton-jeff-haney-19",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_11_REPORTS, { day: fridayDecember11, shopId: "covington" }), [
      "2026-12-11-covington-kody-peters-01",
      "2026-12-11-covington-oliver-todd-01",
      "2026-12-11-covington-cline-wirick-01",
      "2026-12-11-covington-cline-wirick-03",
      "2026-12-11-covington-cline-wirick-09",
      "2026-12-11-covington-joe-hueber-01",
      "2026-12-11-covington-joe-hueber-13",
      "2026-12-11-covington-joe-hueber-18",
      "2026-12-11-covington-dane-shelton-01",
      "2026-12-11-covington-dane-shelton-15",
      "2026-12-11-covington-dane-shelton-17",
      "2026-12-11-covington-anthony-montgomery-01",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_11_REPORTS, { day: fridayDecember11, shopId: "greenville" }), [
      "2026-12-11-greenville-kyle-hickman-05",
      "2026-12-11-greenville-david-johnson-08",
      "2026-12-11-greenville-gage-wills-01",
      "2026-12-11-greenville-cody-kester-08",
      "2026-12-11-greenville-cody-kester-15",
      "2026-12-11-greenville-cody-kester-20",
      "2026-12-11-greenville-seth-wogoman-01",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_11_REPORTS, { day: fridayDecember11, shopId: "springfield" }), [
      "2026-12-11-springfield-mike-wooten-10",
      "2026-12-11-springfield-chris-queary-01",
      "2026-12-11-springfield-john-spichty-02",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_11_REPORTS, { day: fridayDecember11, shopId: "columbus" }), [
      "2026-12-11-columbus-griffin-davis-06",
      "2026-12-11-columbus-griffin-davis-08",
      "2026-12-11-columbus-derek-roby-12",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_11_REPORTS, { day: fridayDecember11, shopId: "mobile" }), []);
  });
});

describe("December 12 download", () => {
  it("keeps the Saturday December 12 Details List download, including the midnight placeholder and Paul Todd’s midnight clock-out", () => {
    const csv = readFileSync("data/fullbay-timesheets/timesheets-download-2026-12-12.csv", "utf8");
    assert.equal(csv, SATURDAY_DECEMBER_12_DETAILS_CSV);
    const file = parseDetailsListCsv(csv, saturdayDecember12);
    assert.equal(file.date, saturdayDecember12);
    assert.equal(file.rows.length, 11);
    assert.equal(new Set(file.rows.map((record) => record.employee)).size, 5);
    const byShop = new Map<string, number>();
    for (const record of file.rows) byShop.set(record.shop, (byShop.get(record.shop) ?? 0) + 1);
    assert.equal(byShop.get("The Service Company - Covington (C)"), 11);
    assert.equal(byShop.get("The Service Company - Dayton (D)"), undefined);
    assert.equal(byShop.get("The Service Company - Greenville (G)"), undefined);
    assert.equal(byShop.get("The Service Company - Columbus (CL)"), undefined);
    assert.equal(byShop.get("The Service Company - Springfield (S)"), undefined);
    assert.equal(byShop.get("The Service Company-Mobile Units (M)"), undefined);
    const travis = file.rows.filter((record) => record.employee === "Travis Hess");
    assert.equal(travis.length, 1);
    assert.equal(travis[0]?.clock_in, "12:00:00AM 12/12/2026");
    assert.equal(travis[0]?.clock_out, "12:00:00AM 12/13/2026");
    assert.equal(travis[0]?.hours, 24);
    assert.equal(travis[0]?.clock_in_activity, "Inactive");
    assert.equal(travis[0]?.so_complaint, "");
    assert.ok(travis[0]?.shop.includes("Covington"));
    const paul = file.rows.filter((record) => record.employee === "Paul Todd");
    assert.equal(paul.length, 1);
    assert.equal(paul[0]?.clock_in, "3:05:49PM 12/12/2026");
    assert.equal(paul[0]?.clock_out, "12:00:00AM 12/13/2026");
    assert.equal(paul[0]?.hours, 8.9);
    assert.equal(paul[0]?.clock_in_activity, "Inactive");
    assert.equal(paul[0]?.so_complaint, "");
    assert.ok(paul[0]?.shop.includes("Covington"));
    assert.equal(file.rows.filter((record) => record.employee === "Jacob Griffith").length, 0);
    const overnight = file.rows.filter((record) => record.clock_out.includes("12/13/2026") || record.clock_in.includes("12/13/2026"));
    assert.deepEqual(
      overnight.map((record) => `${record.employee}|${record.hours}`),
      ["Travis Hess|24", "Paul Todd|8.9"],
    );
    assert.equal(file.rows.filter((record) => record.employee === "Joe Hueber").length, 2);
    assert.equal(file.rows.filter((record) => record.employee === "Kody Peters").length, 4);
    assert.equal(file.rows.filter((record) => record.employee === "Oliver Todd").length, 3);
    assert.equal(file.rows.some((record) => record.employee === "Jimmy Shinkle (Full User)"), false);
    assert.equal(file.rows.filter((record) => record.employee === "Jimmy Shinkle").length, 0);
    assert.equal(file.rows.filter((record) => record.employee === "Kevin Neal").length, 0);
    assert.equal(file.rows.filter((record) => record.employee === "Thomas Flora").length, 0);
    assert.equal(file.rows.filter((record) => record.employee === "James Benedict").length, 0);
    assert.equal(file.rows.filter((record) => record.employee === "Isaac Stockslager").length, 0);
    assert.equal(file.rows.filter((record) => record.hours === 0).length, 0);
    assert.equal(file.rows.filter((record) => record.open_punch).length, 0);
    assert.equal(file.rows.filter((record) => record.clock_in_activity !== "Inactive").length, 0);
    const prefixes = new Set(
      file.rows.flatMap((record) => {
        const match = /^\s*([A-Za-z]{1,3})-/.exec(record.so_complaint);
        return match ? [match[1]] : [];
      }),
    );
    assert.deepEqual([...prefixes].sort(), ["C"]);
    assert.equal(
      file.rows.some((record) => record.so_complaint.trim().length > 0 && !/^\s*[A-Za-z]{1,3}-/.test(record.so_complaint)),
      false,
    );
  });

  it("adds Saturday December 12 without replacing the earlier loaded days", () => {
    assert.equal(SEED.filter((report) => report.day === "2026-10-02").length, OCTOBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === "2026-10-03").length, OCTOBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === monday).length, OCTOBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesday).length, OCTOBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesday).length, OCTOBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursday).length, OCTOBER_8_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober9).length, OCTOBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober10).length, OCTOBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober12).length, OCTOBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober13).length, OCTOBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober14).length, OCTOBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober15).length, OCTOBER_15_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober16).length, OCTOBER_16_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober17).length, OCTOBER_17_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober19).length, OCTOBER_19_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober20).length, OCTOBER_20_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober21).length, OCTOBER_21_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober22).length, OCTOBER_22_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober23).length, OCTOBER_23_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober24).length, OCTOBER_24_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober26).length, OCTOBER_26_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober27).length, OCTOBER_27_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober28).length, OCTOBER_28_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober29).length, OCTOBER_29_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober30).length, OCTOBER_30_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober31).length, OCTOBER_31_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember2).length, NOVEMBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember3).length, NOVEMBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember4).length, NOVEMBER_4_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember5).length, NOVEMBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember6).length, NOVEMBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayNovember7).length, NOVEMBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember9).length, NOVEMBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember10).length, NOVEMBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember11).length, NOVEMBER_11_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember12).length, NOVEMBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember13).length, NOVEMBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayNovember14).length, NOVEMBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember16).length, NOVEMBER_16_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember17).length, NOVEMBER_17_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember18).length, NOVEMBER_18_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember19).length, NOVEMBER_19_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember20).length, NOVEMBER_20_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayNovember21).length, NOVEMBER_21_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember23).length, NOVEMBER_23_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember24).length, NOVEMBER_24_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember25).length, NOVEMBER_25_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember30).length, NOVEMBER_30_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayDecember1).length, DECEMBER_1_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayDecember2).length, DECEMBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayDecember3).length, DECEMBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayDecember4).length, DECEMBER_4_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayDecember5).length, DECEMBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayDecember7).length, DECEMBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayDecember8).length, DECEMBER_8_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayDecember9).length, DECEMBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayDecember10).length, DECEMBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayDecember11).length, DECEMBER_11_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayDecember12).length, DECEMBER_12_REPORTS.length);
    assert.equal(SEED.some((report) => report.day === "2026-10-11"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-18"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-25"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-01"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-08"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-15"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-22"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-26"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-27"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-28"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-29"), false);
    assert.equal(SEED.some((report) => report.day === "2026-12-06"), false);
  });

  it("builds Saturday December 12 for the shops with service-order time, without foremen, the clock placeholder, or zero-SO techs", () => {
    assert.deepEqual(
      DECEMBER_12_REPORTS.map((report) => report.shopId),
      ["covington"],
    );
    assert.ok(DECEMBER_12_REPORTS.every((report) => report.day === saturdayDecember12));
    assert.deepEqual(namesOn(DECEMBER_12_REPORTS, "covington"), ["Joe Hueber", "Kody Peters", "Oliver Todd"]);
    assert.equal(namesOn(DECEMBER_12_REPORTS, "dayton").length, 0);
    assert.equal(namesOn(DECEMBER_12_REPORTS, "greenville").length, 0);
    assert.equal(namesOn(DECEMBER_12_REPORTS, "springfield").length, 0);
    assert.equal(namesOn(DECEMBER_12_REPORTS, "columbus").length, 0);
    assert.equal(namesOn(DECEMBER_12_REPORTS, "mobile").length, 0);
    const techs = DECEMBER_12_REPORTS.flatMap((report) => report.technicians);
    assert.equal(techs.length, 3);
    const dropped = ["Thomas Flora", "James Benedict", "Isaac Stockslager", "Kevin Neal", "Jimmy Shinkle", "Travis Hess", "Jacob Griffith", "Paul Todd"];
    assert.equal(
      techs.some((tech) => dropped.includes(tech.name)),
      false,
    );
    assert.deepEqual(
      techs.filter((tech) => tech.clockedHours >= 14).map((tech) => `${tech.shopId}:${tech.id}`),
      [],
    );
    assert.deepEqual(
      techs.filter((tech) => tech.foreignCoveredHours != null).map((tech) => tech.id),
      [],
    );
    assert.deepEqual(
      Object.fromEntries(
        DECEMBER_12_REPORTS.map((report) => [
          report.shopId,
          {
            techs: report.technicians.length,
            findings: report.findings.length,
            suggestions: requiredDecisionFindingIds(DECEMBER_12_REPORTS, { day: report.day, shopId: report.shopId }).length,
          },
        ]),
      ),
      {
        covington: { techs: 3, findings: 8, suggestions: 2 },
      },
    );
    const hours = Object.fromEntries(techs.map((tech) => [`${tech.shopId}:${tech.id}`, [tech.clockedHours, tech.soHours]]));
    assert.deepEqual(hours, {
      "covington:joe-hueber": [1.48, 1.45],
      "covington:kody-peters": [3.81, 3.79],
      "covington:oliver-todd": [1.53, 1.36],
    });
    assert.equal(
      DECEMBER_12_REPORTS.some((report) => report.findings.some((finding) => finding.minutes >= 24 * 60)),
      false,
    );
    assert.equal(
      DECEMBER_12_REPORTS.flatMap((report) => report.findings).filter((finding) => finding.forgotClockOut).length,
      0,
    );
    const duplicated = techs.map((tech) => tech.name).filter((name, index, all) => all.indexOf(name) !== index);
    assert.deepEqual(duplicated, []);
    assertReportShape(DECEMBER_12_REPORTS);
  });

  it("leaves the placeholder and Paul Todd out and lists the uncovered Covington stretches", () => {
    assert.equal(
      DECEMBER_12_REPORTS.some((report) => report.technicians.some((tech) => tech.id === "travis-hess" || tech.id === "jacob-griffith" || tech.id === "paul-todd" || tech.id === "thomas-flora" || tech.id === "kevin-neal" || tech.id === "james-benedict" || tech.id === "isaac-stockslager" || tech.id === "jimmy-shinkle")),
      false,
    );
    assert.equal(
      DECEMBER_12_REPORTS.some((report) => report.shopId === "dayton" || report.shopId === "greenville" || report.shopId === "springfield" || report.shopId === "columbus" || report.shopId === "mobile"),
      false,
    );
    assert.equal(
      DECEMBER_12_REPORTS.some((report) => report.findings.some((finding) => (finding.suggested ?? "").startsWith("No edit. Covered on the"))),
      false,
    );
    const covington = DECEMBER_12_REPORTS.find((report) => report.shopId === "covington");
    const joeStart = covington?.findings.find((finding) => finding.id === "2026-12-12-covington-joe-hueber-01");
    assert.equal(joeStart?.start, "07:05");
    assert.equal(joeStart?.end, "07:07");
    assert.equal(joeStart?.minutes, 2);
    assert.equal(joeStart?.recommendation?.orderId, "C-92671");
    assert.equal(
      joeStart?.recommendation?.summary,
      "Start C-92671 *12/12 (7:00am) B Service ... at 7:05 AM instead of 7:07 AM. The timesheet has no service order on this stretch.",
    );
    const joeOrder = covington?.findings.find((finding) => finding.id === "2026-12-12-covington-joe-hueber-02");
    assert.equal(joeOrder?.suggested, "Leave as is.");
    assert.equal(joeOrder?.recommendation, null);
    const kody = covington?.findings.filter((finding) => finding.techId === "kody-peters") ?? [];
    assert.equal(kody.length, 3);
    assert.ok(kody.every((finding) => finding.suggested === "Leave as is." && finding.recommendation == null && finding.detail.startsWith("C-92585")));
    const oliverEnd = covington?.findings.find((finding) => finding.id === "2026-12-12-covington-oliver-todd-03");
    assert.equal(oliverEnd?.start, "08:34");
    assert.equal(oliverEnd?.end, "08:43");
    assert.equal(oliverEnd?.minutes, 9);
    assert.equal(oliverEnd?.recommendation?.orderId, "C-92671");
    assert.equal(
      oliverEnd?.recommendation?.summary,
      "Keep C-92671 *12/12 (7:00am) B Service ... until 8:43 AM. The timesheet has no service order on this stretch.",
    );
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_12_REPORTS, { day: saturdayDecember12, shopId: "dayton" }), []);
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_12_REPORTS, { day: saturdayDecember12, shopId: "covington" }), [
      "2026-12-12-covington-joe-hueber-01",
      "2026-12-12-covington-oliver-todd-03",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_12_REPORTS, { day: saturdayDecember12, shopId: "greenville" }), []);
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_12_REPORTS, { day: saturdayDecember12, shopId: "springfield" }), []);
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_12_REPORTS, { day: saturdayDecember12, shopId: "columbus" }), []);
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_12_REPORTS, { day: saturdayDecember12, shopId: "mobile" }), []);
  });
});

describe("December 14 download", () => {
  it("keeps the Monday December 14 Details List download, including the midnight placeholders", () => {
    const csv = readFileSync("data/fullbay-timesheets/timesheets-download-2026-12-14.csv", "utf8");
    assert.equal(csv, MONDAY_DECEMBER_14_DETAILS_CSV);
    const file = parseDetailsListCsv(csv, mondayDecember14);
    assert.equal(file.date, mondayDecember14);
    assert.equal(file.rows.length, 244);
    assert.equal(new Set(file.rows.map((record) => record.employee)).size, 27);
    const byShop = new Map<string, number>();
    for (const record of file.rows) byShop.set(record.shop, (byShop.get(record.shop) ?? 0) + 1);
    assert.equal(byShop.get("The Service Company - Dayton (D)"), 64);
    assert.equal(byShop.get("The Service Company - Covington (C)"), 49);
    assert.equal(byShop.get("The Service Company - Greenville (G)"), 64);
    assert.equal(byShop.get("The Service Company - Columbus (CL)"), 28);
    assert.equal(byShop.get("The Service Company - Springfield (S)"), 39);
    assert.equal(byShop.get("The Service Company-Mobile Units (M)"), undefined);
    const travis = file.rows.filter((record) => record.employee === "Travis Hess");
    assert.equal(travis.length, 1);
    assert.equal(travis[0]?.clock_in, "12:00:00AM 12/14/2026");
    assert.equal(travis[0]?.clock_out, "12:00:00AM 12/15/2026");
    assert.equal(travis[0]?.hours, 24);
    assert.equal(travis[0]?.clock_in_activity, "Inactive");
    assert.equal(travis[0]?.so_complaint, "");
    assert.ok(travis[0]?.shop.includes("Covington"));
    const paul = file.rows.filter((record) => record.employee === "Paul Todd");
    assert.equal(paul.length, 1);
    assert.equal(paul[0]?.clock_in, "12:00:00AM 12/14/2026");
    assert.equal(paul[0]?.clock_out, "12:00:00AM 12/15/2026");
    assert.equal(paul[0]?.hours, 24);
    assert.equal(paul[0]?.clock_in_activity, "Inactive");
    assert.equal(paul[0]?.so_complaint, "");
    assert.ok(paul[0]?.shop.includes("Covington"));
    assert.equal(file.rows.filter((record) => record.employee === "Jacob Griffith").length, 0);
    const overnight = file.rows.filter((record) => record.clock_out.includes("12/15/2026") || record.clock_in.includes("12/15/2026"));
    assert.deepEqual(
      overnight.map((record) => `${record.employee}|${record.hours}`),
      ["Paul Todd|24", "Travis Hess|24"],
    );
    assert.equal(file.rows.filter((record) => record.employee === "Cole Lozan").length, 12);
    assert.equal(file.rows.some((record) => record.employee === "Jimmy Shinkle (Full User)"), false);
    assert.equal(file.rows.filter((record) => record.employee === "Jimmy Shinkle").length, 0);
    assert.equal(file.rows.filter((record) => record.employee === "Kevin Neal").length, 2);
    assert.equal(file.rows.filter((record) => record.employee === "Thomas Flora").length, 9);
    assert.equal(file.rows.filter((record) => record.employee === "James Benedict").length, 3);
    assert.equal(file.rows.filter((record) => record.employee === "Isaac Stockslager").length, 0);
    assert.equal(file.rows.filter((record) => record.hours === 0).length, 15);
    assert.equal(file.rows.filter((record) => record.open_punch).length, 0);
    assert.equal(file.rows.filter((record) => record.clock_in_activity !== "Inactive").length, 9);
    const prefixes = new Set(
      file.rows.flatMap((record) => {
        const match = /^\s*([A-Za-z]{1,3})-/.exec(record.so_complaint);
        return match ? [match[1]] : [];
      }),
    );
    assert.deepEqual([...prefixes].sort(), ["C", "CL", "D", "G", "S"]);
    assert.equal(
      file.rows.some((record) => record.so_complaint.trim().length > 0 && !/^\s*[A-Za-z]{1,3}-/.test(record.so_complaint)),
      false,
    );
  });

  it("adds Monday December 14 without replacing the earlier loaded days", () => {
    assert.equal(SEED.filter((report) => report.day === "2026-10-02").length, OCTOBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === "2026-10-03").length, OCTOBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === monday).length, OCTOBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesday).length, OCTOBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesday).length, OCTOBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursday).length, OCTOBER_8_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober9).length, OCTOBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober10).length, OCTOBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober12).length, OCTOBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober13).length, OCTOBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober14).length, OCTOBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober15).length, OCTOBER_15_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober16).length, OCTOBER_16_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober17).length, OCTOBER_17_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober19).length, OCTOBER_19_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober20).length, OCTOBER_20_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober21).length, OCTOBER_21_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober22).length, OCTOBER_22_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober23).length, OCTOBER_23_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober24).length, OCTOBER_24_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober26).length, OCTOBER_26_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober27).length, OCTOBER_27_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober28).length, OCTOBER_28_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober29).length, OCTOBER_29_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober30).length, OCTOBER_30_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober31).length, OCTOBER_31_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember2).length, NOVEMBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember3).length, NOVEMBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember4).length, NOVEMBER_4_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember5).length, NOVEMBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember6).length, NOVEMBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayNovember7).length, NOVEMBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember9).length, NOVEMBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember10).length, NOVEMBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember11).length, NOVEMBER_11_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember12).length, NOVEMBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember13).length, NOVEMBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayNovember14).length, NOVEMBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember16).length, NOVEMBER_16_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember17).length, NOVEMBER_17_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember18).length, NOVEMBER_18_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember19).length, NOVEMBER_19_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember20).length, NOVEMBER_20_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayNovember21).length, NOVEMBER_21_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember23).length, NOVEMBER_23_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember24).length, NOVEMBER_24_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember25).length, NOVEMBER_25_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember30).length, NOVEMBER_30_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayDecember1).length, DECEMBER_1_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayDecember2).length, DECEMBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayDecember3).length, DECEMBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayDecember4).length, DECEMBER_4_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayDecember5).length, DECEMBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayDecember7).length, DECEMBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayDecember8).length, DECEMBER_8_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayDecember9).length, DECEMBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayDecember10).length, DECEMBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayDecember11).length, DECEMBER_11_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayDecember12).length, DECEMBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayDecember14).length, DECEMBER_14_REPORTS.length);
    assert.equal(SEED.some((report) => report.day === "2026-10-11"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-18"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-25"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-01"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-08"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-15"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-22"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-26"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-27"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-28"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-29"), false);
    assert.equal(SEED.some((report) => report.day === "2026-12-06"), false);
    assert.equal(SEED.some((report) => report.day === "2026-12-13"), false);
  });

  it("builds Monday December 14 for the shops with service-order time, without foremen, the clock placeholders, or zero-SO techs", () => {
    assert.deepEqual(
      DECEMBER_14_REPORTS.map((report) => report.shopId),
      ["dayton", "covington", "greenville", "springfield", "columbus"],
    );
    assert.ok(DECEMBER_14_REPORTS.every((report) => report.day === mondayDecember14));
    assert.deepEqual(namesOn(DECEMBER_14_REPORTS, "dayton"), ["Brayden Mapp", "Chris Clark", "Colby Purvis", "Cole Lozan", "Tanveer Dhaliwal", "Zach Spencer"]);
    assert.deepEqual(namesOn(DECEMBER_14_REPORTS, "covington"), ["Anthony Montgomery", "Cline Wirick", "Dane Shelton", "Joe Hueber", "Oliver Todd"]);
    assert.deepEqual(namesOn(DECEMBER_14_REPORTS, "greenville"), ["Cody Kester", "Gage Wills", "Kyle Hickman", "Paul Henry", "Seth Wogoman"]);
    assert.deepEqual(namesOn(DECEMBER_14_REPORTS, "springfield"), ["Chris Queary", "John Spichty", "Mike Wooten"]);
    assert.deepEqual(namesOn(DECEMBER_14_REPORTS, "columbus"), ["Derek Roby", "Griffin Davis", "Stephen Hill"]);
    assert.equal(namesOn(DECEMBER_14_REPORTS, "mobile").length, 0);
    const techs = DECEMBER_14_REPORTS.flatMap((report) => report.technicians);
    assert.equal(techs.length, 22);
    const dropped = ["Thomas Flora", "James Benedict", "Isaac Stockslager", "Kevin Neal", "Jimmy Shinkle", "Travis Hess", "Jacob Griffith", "Paul Todd"];
    assert.equal(
      techs.some((tech) => dropped.includes(tech.name)),
      false,
    );
    assert.deepEqual(
      techs.filter((tech) => tech.clockedHours >= 14).map((tech) => `${tech.shopId}:${tech.id}`),
      [],
    );
    assert.deepEqual(
      techs.filter((tech) => tech.soHours > tech.clockedHours).map((tech) => `${tech.shopId}:${tech.id}`),
      ["dayton:brayden-mapp"],
    );
    assert.deepEqual(
      techs.filter((tech) => tech.foreignCoveredHours != null).map((tech) => tech.id),
      [],
    );
    assert.deepEqual(
      Object.fromEntries(
        DECEMBER_14_REPORTS.map((report) => [
          report.shopId,
          {
            techs: report.technicians.length,
            findings: report.findings.length,
            suggestions: requiredDecisionFindingIds(DECEMBER_14_REPORTS, { day: report.day, shopId: report.shopId }).length,
          },
        ]),
      ),
      {
        dayton: { techs: 6, findings: 55, suggestions: 5 },
        covington: { techs: 5, findings: 49, suggestions: 9 },
        greenville: { techs: 5, findings: 49, suggestions: 1 },
        springfield: { techs: 3, findings: 48, suggestions: 12 },
        columbus: { techs: 3, findings: 23, suggestions: 1 },
      },
    );
    const hours = Object.fromEntries(techs.map((tech) => [`${tech.shopId}:${tech.id}`, [tech.clockedHours, tech.soHours]]));
    assert.deepEqual(hours, {
      "dayton:cole-lozan": [10.24, 10.21],
      "dayton:brayden-mapp": [9.15, 9.16],
      "dayton:colby-purvis": [9.1, 9.1],
      "dayton:tanveer-dhaliwal": [9.02, 8.57],
      "dayton:chris-clark": [8.85, 7.53],
      "dayton:zach-spencer": [8.88, 8.86],
      "covington:joe-hueber": [9.25, 8.53],
      "covington:cline-wirick": [9.13, 8.89],
      "covington:anthony-montgomery": [9.14, 9.13],
      "covington:dane-shelton": [9.06, 8.52],
      "covington:oliver-todd": [9.05, 8.99],
      "greenville:seth-wogoman": [8.92, 8.92],
      "greenville:kyle-hickman": [9.32, 8.76],
      "greenville:gage-wills": [9.23, 8.97],
      "greenville:cody-kester": [9.03, 9.03],
      "greenville:paul-henry": [6.12, 5.88],
      "springfield:chris-queary": [9.7, 9.18],
      "springfield:mike-wooten": [8.33, 7.31],
      "springfield:john-spichty": [9.49, 9.33],
      "columbus:griffin-davis": [9.04, 8.99],
      "columbus:derek-roby": [9.28, 9.28],
      "columbus:stephen-hill": [9.28, 9.26],
    });
    assert.equal(
      DECEMBER_14_REPORTS.some((report) => report.findings.some((finding) => finding.minutes >= 24 * 60)),
      false,
    );
    assert.equal(
      DECEMBER_14_REPORTS.flatMap((report) => report.findings).filter((finding) => finding.forgotClockOut).length,
      0,
    );
    const duplicated = techs.map((tech) => tech.name).filter((name, index, all) => all.indexOf(name) !== index);
    assert.deepEqual(duplicated, []);
    assertReportShape(DECEMBER_14_REPORTS);
  });

  it("leaves the placeholders and foremen out and lists the uncovered stretches", () => {
    assert.equal(
      DECEMBER_14_REPORTS.some((report) => report.technicians.some((tech) => tech.id === "travis-hess" || tech.id === "jacob-griffith" || tech.id === "paul-todd" || tech.id === "thomas-flora" || tech.id === "kevin-neal" || tech.id === "james-benedict" || tech.id === "isaac-stockslager" || tech.id === "jimmy-shinkle")),
      false,
    );
    assert.equal(
      DECEMBER_14_REPORTS.some((report) => report.shopId === "mobile"),
      false,
    );
    assert.equal(
      DECEMBER_14_REPORTS.some((report) => report.findings.some((finding) => (finding.suggested ?? "").startsWith("No edit. Covered on the"))),
      false,
    );
    const dayton = DECEMBER_14_REPORTS.find((report) => report.shopId === "dayton");
    const meeting = dayton?.findings.find((finding) => finding.id === "2026-12-14-dayton-chris-clark-01");
    assert.equal(meeting?.start, "07:01");
    assert.equal(meeting?.end, "07:12");
    assert.equal(meeting?.minutes, 11);
    assert.equal(meeting?.recommendation, null);
    assert.equal(meeting?.suggested, "Review. Non-Pro attendance may or may not be valid.");
    assert.equal(meeting?.detail, "Clocked. Activity: Shop Meeting. No service order on this punch.");
    const drive = dayton?.findings.find((finding) => finding.id === "2026-12-14-dayton-chris-clark-07");
    assert.equal(drive?.start, "10:45");
    assert.equal(drive?.end, "10:46");
    assert.equal(drive?.minutes, 1);
    assert.equal(drive?.recommendation?.orderId, "D-92427");
    assert.equal(
      drive?.recommendation?.summary,
      "Start D-92427 Drive to unit (Service Ca ... at 10:45 AM instead of 10:46 AM. The timesheet has no service order on this stretch.",
    );
    const shopClean = dayton?.findings.find((finding) => finding.id === "2026-12-14-dayton-tanveer-dhaliwal-05");
    assert.equal(shopClean?.suggested, "Covered by Non-Pro. No edit.");
    assert.equal(shopClean?.detail, "Clocked. Activity: Normal Non Pro. No service order on this punch. Clock In Comment: “shop clean”.");
    const covington = DECEMBER_14_REPORTS.find((report) => report.shopId === "covington");
    const joeStart = covington?.findings.find((finding) => finding.id === "2026-12-14-covington-joe-hueber-01");
    assert.equal(joeStart?.start, "07:00");
    assert.equal(joeStart?.end, "07:07");
    assert.equal(joeStart?.minutes, 7);
    assert.equal(joeStart?.recommendation?.orderId, "C-91557");
    assert.equal(
      joeStart?.recommendation?.summary,
      "Start C-91557 *12/14 Replace engine sen ... at 7:00 AM instead of 7:07 AM. The timesheet has no service order on this stretch.",
    );
    const greenville = DECEMBER_14_REPORTS.find((report) => report.shopId === "greenville");
    const waiting = greenville?.findings.find((finding) => finding.id === "2026-12-14-greenville-paul-henry-01");
    assert.equal(waiting?.start, "10:01");
    assert.equal(waiting?.end, "10:15");
    assert.equal(waiting?.minutes, 14);
    assert.equal(waiting?.recommendation, null);
    assert.equal(waiting?.suggested, "Non-Pro “Waiting on a job”. That stretch stays off billable service-order time.");
    const gageStart = greenville?.findings.find((finding) => finding.id === "2026-12-14-greenville-gage-wills-01");
    assert.equal(gageStart?.start, "07:01");
    assert.equal(gageStart?.end, "07:05");
    assert.equal(gageStart?.minutes, 4);
    assert.equal(gageStart?.recommendation?.orderId, "G-92598");
    assert.equal(
      gageStart?.recommendation?.summary,
      "Start G-92598 Alignment (3-axle) at 7:01 AM instead of 7:05 AM. The timesheet has no service order on this stretch.",
    );
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_14_REPORTS, { day: mondayDecember14, shopId: "dayton" }), [
      "2026-12-14-dayton-chris-clark-01",
      "2026-12-14-dayton-chris-clark-06",
      "2026-12-14-dayton-chris-clark-07",
      "2026-12-14-dayton-chris-clark-10",
      "2026-12-14-dayton-chris-clark-18",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_14_REPORTS, { day: mondayDecember14, shopId: "covington" }), [
      "2026-12-14-covington-joe-hueber-01",
      "2026-12-14-covington-joe-hueber-11",
      "2026-12-14-covington-joe-hueber-13",
      "2026-12-14-covington-cline-wirick-09",
      "2026-12-14-covington-cline-wirick-11",
      "2026-12-14-covington-cline-wirick-14",
      "2026-12-14-covington-dane-shelton-05",
      "2026-12-14-covington-dane-shelton-10",
      "2026-12-14-covington-oliver-todd-03",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_14_REPORTS, { day: mondayDecember14, shopId: "greenville" }), [
      "2026-12-14-greenville-gage-wills-01",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_14_REPORTS, { day: mondayDecember14, shopId: "springfield" }), [
      "2026-12-14-springfield-chris-queary-01",
      "2026-12-14-springfield-chris-queary-08",
      "2026-12-14-springfield-chris-queary-12",
      "2026-12-14-springfield-chris-queary-14",
      "2026-12-14-springfield-chris-queary-17",
      "2026-12-14-springfield-mike-wooten-01",
      "2026-12-14-springfield-mike-wooten-06",
      "2026-12-14-springfield-mike-wooten-09",
      "2026-12-14-springfield-mike-wooten-11",
      "2026-12-14-springfield-mike-wooten-14",
      "2026-12-14-springfield-mike-wooten-18",
      "2026-12-14-springfield-john-spichty-02",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_14_REPORTS, { day: mondayDecember14, shopId: "columbus" }), [
      "2026-12-14-columbus-griffin-davis-06",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_14_REPORTS, { day: mondayDecember14, shopId: "mobile" }), []);
  });
});

describe("December 15 download", () => {
  it("keeps the Tuesday December 15 Details List download, including the midnight placeholders", () => {
    const csv = readFileSync("data/fullbay-timesheets/timesheets-download-2026-12-15.csv", "utf8");
    assert.equal(csv, TUESDAY_DECEMBER_15_DETAILS_CSV);
    const file = parseDetailsListCsv(csv, tuesdayDecember15);
    assert.equal(file.date, tuesdayDecember15);
    assert.equal(file.rows.length, 371);
    assert.equal(new Set(file.rows.map((record) => record.employee)).size, 37);
    const byShop = new Map<string, number>();
    for (const record of file.rows) byShop.set(record.shop, (byShop.get(record.shop) ?? 0) + 1);
    assert.equal(byShop.get("The Service Company - Dayton (D)"), 126);
    assert.equal(byShop.get("The Service Company - Covington (C)"), 75);
    assert.equal(byShop.get("The Service Company - Greenville (G)"), 97);
    assert.equal(byShop.get("The Service Company - Columbus (CL)"), 48);
    assert.equal(byShop.get("The Service Company - Springfield (S)"), 25);
    assert.equal(byShop.get("The Service Company-Mobile Units (M)"), undefined);
    const jacob = file.rows.filter((record) => record.employee === "Jacob Griffith");
    assert.equal(jacob.length, 1);
    assert.equal(jacob[0]?.clock_in, "12:00:00AM 12/15/2026");
    assert.equal(jacob[0]?.clock_out, "12:00:00AM 12/16/2026");
    assert.equal(jacob[0]?.hours, 24);
    assert.equal(jacob[0]?.clock_in_activity, "Inactive");
    assert.equal(jacob[0]?.so_complaint, "");
    assert.ok(jacob[0]?.shop.includes("Dayton"));
    const paul = file.rows.filter((record) => record.employee === "Paul Todd");
    assert.equal(paul.length, 1);
    assert.equal(paul[0]?.clock_in, "12:00:00AM 12/15/2026");
    assert.equal(paul[0]?.clock_out, "12:00:00AM 12/16/2026");
    assert.equal(paul[0]?.hours, 24);
    assert.equal(paul[0]?.clock_in_activity, "Inactive");
    assert.equal(paul[0]?.so_complaint, "");
    assert.ok(paul[0]?.shop.includes("Covington"));
    const travis = file.rows.filter((record) => record.employee === "Travis Hess");
    assert.equal(travis.length, 1);
    assert.equal(travis[0]?.clock_in, "12:00:00AM 12/15/2026");
    assert.equal(travis[0]?.clock_out, "8:12:33AM 12/15/2026");
    assert.equal(travis[0]?.hours, 8.21);
    assert.equal(travis[0]?.clock_in_activity, "Inactive");
    assert.equal(travis[0]?.so_complaint, "");
    assert.ok(travis[0]?.shop.includes("Covington"));
    const overnight = file.rows.filter((record) => record.clock_out.includes("12/16/2026") || record.clock_in.includes("12/16/2026"));
    assert.deepEqual(
      overnight.map((record) => `${record.employee}|${record.hours}`),
      ["Paul Todd|24", "Jacob Griffith|24", "Andrew Stoner|7.44"],
    );
    assert.equal(file.rows.filter((record) => record.employee === "Cole Lozan").length, 18);
    assert.equal(file.rows.some((record) => record.employee === "Jimmy Shinkle (Full User)"), false);
    assert.equal(file.rows.filter((record) => record.employee === "Jimmy Shinkle").length, 3);
    assert.equal(file.rows.filter((record) => record.employee === "Kevin Neal").length, 2);
    assert.equal(file.rows.filter((record) => record.employee === "Thomas Flora").length, 9);
    assert.equal(file.rows.filter((record) => record.employee === "James Benedict").length, 18);
    assert.equal(file.rows.filter((record) => record.employee === "Isaac Stockslager").length, 0);
    assert.equal(file.rows.filter((record) => record.hours === 0).length, 18);
    assert.equal(file.rows.filter((record) => record.open_punch).length, 0);
    assert.equal(file.rows.filter((record) => record.clock_in_activity !== "Inactive").length, 9);
    const prefixes = new Set(
      file.rows.flatMap((record) => {
        const match = /^\s*([A-Za-z]{1,3})-/.exec(record.so_complaint);
        return match ? [match[1]] : [];
      }),
    );
    assert.deepEqual([...prefixes].sort(), ["C", "CL", "D", "G", "S"]);
    assert.equal(
      file.rows.some((record) => record.so_complaint.trim().length > 0 && !/^\s*[A-Za-z]{1,3}-/.test(record.so_complaint)),
      false,
    );
  });

  it("adds Tuesday December 15 without replacing the earlier loaded days", () => {
    assert.equal(SEED.filter((report) => report.day === "2026-10-02").length, OCTOBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === "2026-10-03").length, OCTOBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === monday).length, OCTOBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesday).length, OCTOBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesday).length, OCTOBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursday).length, OCTOBER_8_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober9).length, OCTOBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober10).length, OCTOBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober12).length, OCTOBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober13).length, OCTOBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober14).length, OCTOBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober15).length, OCTOBER_15_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober16).length, OCTOBER_16_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober17).length, OCTOBER_17_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober19).length, OCTOBER_19_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober20).length, OCTOBER_20_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober21).length, OCTOBER_21_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober22).length, OCTOBER_22_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober23).length, OCTOBER_23_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober24).length, OCTOBER_24_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober26).length, OCTOBER_26_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober27).length, OCTOBER_27_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober28).length, OCTOBER_28_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober29).length, OCTOBER_29_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober30).length, OCTOBER_30_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober31).length, OCTOBER_31_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember2).length, NOVEMBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember3).length, NOVEMBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember4).length, NOVEMBER_4_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember5).length, NOVEMBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember6).length, NOVEMBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayNovember7).length, NOVEMBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember9).length, NOVEMBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember10).length, NOVEMBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember11).length, NOVEMBER_11_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember12).length, NOVEMBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember13).length, NOVEMBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayNovember14).length, NOVEMBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember16).length, NOVEMBER_16_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember17).length, NOVEMBER_17_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember18).length, NOVEMBER_18_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember19).length, NOVEMBER_19_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember20).length, NOVEMBER_20_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayNovember21).length, NOVEMBER_21_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember23).length, NOVEMBER_23_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember24).length, NOVEMBER_24_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember25).length, NOVEMBER_25_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember30).length, NOVEMBER_30_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayDecember1).length, DECEMBER_1_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayDecember2).length, DECEMBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayDecember3).length, DECEMBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayDecember4).length, DECEMBER_4_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayDecember5).length, DECEMBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayDecember7).length, DECEMBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayDecember8).length, DECEMBER_8_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayDecember9).length, DECEMBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayDecember10).length, DECEMBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayDecember11).length, DECEMBER_11_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayDecember12).length, DECEMBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayDecember14).length, DECEMBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayDecember15).length, DECEMBER_15_REPORTS.length);
    assert.equal(SEED.some((report) => report.day === "2026-10-11"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-18"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-25"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-01"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-08"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-15"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-22"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-26"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-27"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-28"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-29"), false);
    assert.equal(SEED.some((report) => report.day === "2026-12-06"), false);
    assert.equal(SEED.some((report) => report.day === "2026-12-13"), false);
  });

  it("builds Tuesday December 15 for the shops with service-order time, without foremen, the clock placeholders, or zero-SO techs", () => {
    assert.deepEqual(
      DECEMBER_15_REPORTS.map((report) => report.shopId),
      ["dayton", "covington", "greenville", "springfield", "columbus"],
    );
    assert.ok(DECEMBER_15_REPORTS.every((report) => report.day === tuesdayDecember15));
    assert.deepEqual(namesOn(DECEMBER_15_REPORTS, "dayton"), ["Andrew Stoner", "Brayden Mapp", "Chris Clark", "Colby Purvis", "Cole Lozan", "Jeff Haney", "Parker Helton", "Tanveer Dhaliwal", "Zach Spencer"]);
    assert.deepEqual(namesOn(DECEMBER_15_REPORTS, "covington"), ["Anthony Montgomery", "Cline Wirick", "Dane Shelton", "Joe Hueber", "Kody Peters", "Matthew Brookey", "Nathaniel Graf", "Oliver Todd"]);
    assert.deepEqual(namesOn(DECEMBER_15_REPORTS, "greenville"), ["Cody Kester", "David Johnson", "Gage Wills", "Jack Eversole", "Kyle Hickman", "Paul Henry", "Seth Wogoman"]);
    assert.deepEqual(namesOn(DECEMBER_15_REPORTS, "springfield"), ["Chris Queary", "John Spichty", "Mike Wooten"]);
    assert.deepEqual(namesOn(DECEMBER_15_REPORTS, "columbus"), ["Derek Roby", "Griffin Davis", "Stephen Hill"]);
    assert.equal(namesOn(DECEMBER_15_REPORTS, "mobile").length, 0);
    const techs = DECEMBER_15_REPORTS.flatMap((report) => report.technicians);
    assert.equal(techs.length, 30);
    const dropped = ["Thomas Flora", "James Benedict", "Isaac Stockslager", "Kevin Neal", "Jimmy Shinkle", "Travis Hess", "Jacob Griffith", "Paul Todd"];
    assert.equal(
      techs.some((tech) => dropped.includes(tech.name)),
      false,
    );
    assert.deepEqual(
      techs.filter((tech) => tech.clockedHours >= 14).map((tech) => `${tech.shopId}:${tech.id}`),
      ["dayton:andrew-stoner"],
    );
    assert.deepEqual(
      techs.filter((tech) => tech.soHours > tech.clockedHours).map((tech) => `${tech.shopId}:${tech.id}`),
      ["greenville:seth-wogoman", "columbus:derek-roby"],
    );
    assert.deepEqual(
      techs.filter((tech) => tech.foreignCoveredHours != null).map((tech) => tech.id),
      [],
    );
    assert.deepEqual(
      Object.fromEntries(
        DECEMBER_15_REPORTS.map((report) => [
          report.shopId,
          {
            techs: report.technicians.length,
            findings: report.findings.length,
            suggestions: requiredDecisionFindingIds(DECEMBER_15_REPORTS, { day: report.day, shopId: report.shopId }).length,
          },
        ]),
      ),
      {
        dayton: { techs: 9, findings: 125, suggestions: 20 },
        covington: { techs: 8, findings: 71, suggestions: 8 },
        greenville: { techs: 7, findings: 87, suggestions: 7 },
        springfield: { techs: 3, findings: 28, suggestions: 6 },
        columbus: { techs: 3, findings: 28, suggestions: 1 },
      },
    );
    const hours = Object.fromEntries(techs.map((tech) => [`${tech.shopId}:${tech.id}`, [tech.clockedHours, tech.soHours]]));
    assert.deepEqual(hours, {
      "dayton:zach-spencer": [9, 8.84],
      "dayton:cole-lozan": [10.16, 10.12],
      "dayton:parker-helton": [9.17, 9.15],
      "dayton:brayden-mapp": [9.21, 8.97],
      "dayton:tanveer-dhaliwal": [9.19, 9.17],
      "dayton:colby-purvis": [9.16, 9.13],
      "dayton:jeff-haney": [9.69, 8.07],
      "dayton:chris-clark": [9.11, 8.02],
      "dayton:andrew-stoner": [14.93, 3.99],
      "covington:kody-peters": [9.05, 8.95],
      "covington:dane-shelton": [9.32, 8.71],
      "covington:joe-hueber": [9.06, 9.03],
      "covington:anthony-montgomery": [9.16, 9.12],
      "covington:cline-wirick": [8.97, 8.89],
      "covington:matthew-brookey": [9.02, 9.01],
      "covington:oliver-todd": [9.06, 9.05],
      "covington:nathaniel-graf": [5.21, 5.18],
      "greenville:gage-wills": [8.93, 8.88],
      "greenville:kyle-hickman": [9.14, 9.13],
      "greenville:jack-eversole": [9.07, 8.7],
      "greenville:david-johnson": [8.94, 8.93],
      "greenville:seth-wogoman": [8.82, 8.83],
      "greenville:cody-kester": [8.6, 8.5],
      "greenville:paul-henry": [5.68, 5.06],
      "springfield:john-spichty": [8.13, 6.83],
      "springfield:mike-wooten": [9.04, 6.73],
      "springfield:chris-queary": [9.58, 8.13],
      "columbus:griffin-davis": [9.15, 9.04],
      "columbus:derek-roby": [9.31, 9.32],
      "columbus:stephen-hill": [9.29, 9.28],
    });
    assert.equal(
      DECEMBER_15_REPORTS.some((report) => report.findings.some((finding) => finding.minutes >= 24 * 60)),
      false,
    );
    assert.deepEqual(
      DECEMBER_15_REPORTS.flatMap((report) => report.findings).filter((finding) => finding.forgotClockOut).map((finding) => finding.id),
      ["2026-12-15-dayton-andrew-stoner-09"],
    );
    const duplicated = techs.map((tech) => tech.name).filter((name, index, all) => all.indexOf(name) !== index);
    assert.deepEqual(duplicated, []);
    assertReportShape(DECEMBER_15_REPORTS);
  });

  it("leaves the placeholders and foremen out and lists the uncovered stretches", () => {
    assert.equal(
      DECEMBER_15_REPORTS.some((report) => report.technicians.some((tech) => tech.id === "travis-hess" || tech.id === "jacob-griffith" || tech.id === "paul-todd" || tech.id === "thomas-flora" || tech.id === "kevin-neal" || tech.id === "james-benedict" || tech.id === "isaac-stockslager" || tech.id === "jimmy-shinkle")),
      false,
    );
    assert.equal(
      DECEMBER_15_REPORTS.some((report) => report.shopId === "mobile"),
      false,
    );
    assert.equal(
      DECEMBER_15_REPORTS.some((report) => report.findings.some((finding) => (finding.suggested ?? "").startsWith("No edit. Covered on the"))),
      false,
    );
    const dayton = DECEMBER_15_REPORTS.find((report) => report.shopId === "dayton");
    const meeting = dayton?.findings.find((finding) => finding.id === "2026-12-15-dayton-jeff-haney-01");
    assert.equal(meeting?.start, "07:05");
    assert.equal(meeting?.end, "08:05");
    assert.equal(meeting?.minutes, 60);
    assert.equal(meeting?.recommendation, null);
    assert.equal(meeting?.suggested, "Review. Non-Pro attendance may or may not be valid.");
    assert.equal(meeting?.detail, "Clocked. Activity: Shop Meeting. No service order on this punch.");
    const onboarding = dayton?.findings.find((finding) => finding.id === "2026-12-15-dayton-andrew-stoner-01");
    assert.equal(onboarding?.start, "09:05");
    assert.equal(onboarding?.end, "12:55");
    assert.equal(onboarding?.minutes, 230);
    assert.equal(onboarding?.recommendation, null);
    assert.equal(onboarding?.suggested, "Review. Non-Pro attendance may or may not be valid.");
    assert.equal(onboarding?.detail, "Clocked. Activity: Normal Non Pro. No service order on this punch. Clock In Comment: “on boarding and training”.");
    const placement = dayton?.findings.find((finding) => finding.id === "2026-12-15-dayton-andrew-stoner-06");
    assert.equal(placement?.suggested, "Covered by Non-Pro. No edit.");
    assert.equal(placement?.detail, "Clocked. Activity: Normal Non Pro. No service order on this punch. Clock In Comment: “placement test”.");
    const forgot = dayton?.findings.find((finding) => finding.id === "2026-12-15-dayton-andrew-stoner-09");
    assert.equal(forgot?.start, "16:34");
    assert.equal(forgot?.end, "23:59");
    assert.equal(forgot?.minutes, 0);
    assert.equal(forgot?.suggested, "Likely forgot to clock out");
    assert.equal(forgot?.forgotClockOut?.suggestedEnd, "16:57");
    assert.equal(forgot?.forgotClockOut?.shift?.clockIn, "16:34");
    assert.equal(forgot?.forgotClockOut?.shift?.clockOut, "23:59");
    assert.equal(forgot?.forgotClockOut?.shift?.hours, 7.44);
    assert.equal(forgot?.forgotClockOut?.order, null);
    const midnightGap = dayton?.findings.find((finding) => finding.id === "2026-12-15-dayton-andrew-stoner-08");
    assert.equal(midnightGap?.start, "16:57");
    assert.equal(midnightGap?.end, "23:59");
    assert.equal(midnightGap?.minutes, 423);
    assert.equal(midnightGap?.recommendation?.orderId, "D-92774");
    assert.equal(
      midnightGap?.recommendation?.summary,
      "Keep D-92774 Replace all tires until 11:59 PM. The timesheet has no service order on this stretch.",
    );
    const lights = dayton?.findings.find((finding) => finding.id === "2026-12-15-dayton-zach-spencer-05");
    assert.equal(lights?.start, "10:55");
    assert.equal(lights?.end, "11:05");
    assert.equal(lights?.minutes, 10);
    assert.equal(lights?.recommendation?.orderId, "D-92197");
    assert.equal(
      lights?.recommendation?.summary,
      "Start D-92197 Repair lights and wiring at 10:55 AM instead of 11:05 AM. The timesheet has no service order on this stretch.",
    );
    const greenville = DECEMBER_15_REPORTS.find((report) => report.shopId === "greenville");
    const waiting = greenville?.findings.find((finding) => finding.id === "2026-12-15-greenville-jack-eversole-13");
    assert.equal(waiting?.start, "12:01");
    assert.equal(waiting?.end, "12:08");
    assert.equal(waiting?.minutes, 7);
    assert.equal(waiting?.recommendation, null);
    assert.equal(waiting?.suggested, "Non-Pro “Waiting on job.”. That stretch stays off billable service-order time.");
    const columbus = DECEMBER_15_REPORTS.find((report) => report.shopId === "columbus");
    const horn = columbus?.findings.find((finding) => finding.id === "2026-12-15-columbus-griffin-davis-08");
    assert.equal(horn?.start, "10:40");
    assert.equal(horn?.end, "10:44");
    assert.equal(horn?.minutes, 4);
    assert.equal(horn?.recommendation?.orderId, "CL-92629");
    assert.equal(
      horn?.recommendation?.summary,
      "Start CL-92629 Replace city horn at 10:40 AM instead of 10:44 AM. The timesheet has no service order on this stretch.",
    );
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_15_REPORTS, { day: tuesdayDecember15, shopId: "dayton" }), [
      "2026-12-15-dayton-zach-spencer-05",
      "2026-12-15-dayton-brayden-mapp-01",
      "2026-12-15-dayton-brayden-mapp-04",
      "2026-12-15-dayton-brayden-mapp-09",
      "2026-12-15-dayton-brayden-mapp-11",
      "2026-12-15-dayton-colby-purvis-01",
      "2026-12-15-dayton-jeff-haney-01",
      "2026-12-15-dayton-jeff-haney-13",
      "2026-12-15-dayton-jeff-haney-17",
      "2026-12-15-dayton-jeff-haney-20",
      "2026-12-15-dayton-jeff-haney-22",
      "2026-12-15-dayton-jeff-haney-24",
      "2026-12-15-dayton-chris-clark-01",
      "2026-12-15-dayton-chris-clark-03",
      "2026-12-15-dayton-chris-clark-05",
      "2026-12-15-dayton-chris-clark-07",
      "2026-12-15-dayton-chris-clark-11",
      "2026-12-15-dayton-andrew-stoner-01",
      "2026-12-15-dayton-andrew-stoner-08",
      "2026-12-15-dayton-andrew-stoner-09",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_15_REPORTS, { day: tuesdayDecember15, shopId: "covington" }), [
      "2026-12-15-covington-kody-peters-01",
      "2026-12-15-covington-dane-shelton-02",
      "2026-12-15-covington-dane-shelton-04",
      "2026-12-15-covington-dane-shelton-06",
      "2026-12-15-covington-dane-shelton-08",
      "2026-12-15-covington-dane-shelton-10",
      "2026-12-15-covington-cline-wirick-02",
      "2026-12-15-covington-nathaniel-graf-01",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_15_REPORTS, { day: tuesdayDecember15, shopId: "greenville" }), [
      "2026-12-15-greenville-jack-eversole-01",
      "2026-12-15-greenville-jack-eversole-08",
      "2026-12-15-greenville-jack-eversole-19",
      "2026-12-15-greenville-cody-kester-10",
      "2026-12-15-greenville-cody-kester-13",
      "2026-12-15-greenville-cody-kester-20",
      "2026-12-15-greenville-paul-henry-09",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_15_REPORTS, { day: tuesdayDecember15, shopId: "springfield" }), [
      "2026-12-15-springfield-john-spichty-04",
      "2026-12-15-springfield-john-spichty-11",
      "2026-12-15-springfield-john-spichty-13",
      "2026-12-15-springfield-mike-wooten-01",
      "2026-12-15-springfield-mike-wooten-06",
      "2026-12-15-springfield-chris-queary-06",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_15_REPORTS, { day: tuesdayDecember15, shopId: "columbus" }), [
      "2026-12-15-columbus-griffin-davis-08",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_15_REPORTS, { day: tuesdayDecember15, shopId: "mobile" }), []);
  });
});

describe("December 16 download", () => {
  it("keeps the Wednesday December 16 Details List download, including the midnight placeholder", () => {
    const csv = readFileSync("data/fullbay-timesheets/timesheets-download-2026-12-16.csv", "utf8");
    assert.equal(csv, WEDNESDAY_DECEMBER_16_DETAILS_CSV);
    const file = parseDetailsListCsv(csv, wednesdayDecember16);
    assert.equal(file.date, wednesdayDecember16);
    assert.equal(file.rows.length, 334);
    assert.equal(new Set(file.rows.map((record) => record.employee)).size, 29);
    const byShop = new Map<string, number>();
    for (const record of file.rows) byShop.set(record.shop, (byShop.get(record.shop) ?? 0) + 1);
    assert.equal(byShop.get("The Service Company - Dayton (D)"), 101);
    assert.equal(byShop.get("The Service Company - Covington (C)"), 67);
    assert.equal(byShop.get("The Service Company - Greenville (G)"), 86);
    assert.equal(byShop.get("The Service Company - Columbus (CL)"), 51);
    assert.equal(byShop.get("The Service Company - Springfield (S)"), 29);
    assert.equal(byShop.get("The Service Company-Mobile Units (M)"), undefined);
    const paul = file.rows.filter((record) => record.employee === "Paul Todd");
    assert.equal(paul.length, 1);
    assert.equal(paul[0]?.clock_in, "12:00:00AM 12/16/2026");
    assert.equal(paul[0]?.clock_out, "12:00:00AM 12/17/2026");
    assert.equal(paul[0]?.hours, 24);
    assert.equal(paul[0]?.clock_in_activity, "Inactive");
    assert.equal(paul[0]?.so_complaint, "");
    assert.ok(paul[0]?.shop.includes("Covington"));
    const overnight = file.rows.filter((record) => record.clock_out.includes("12/17/2026") || record.clock_in.includes("12/17/2026"));
    assert.deepEqual(
      overnight.map((record) => `${record.employee}|${record.hours}`),
      ["Paul Todd|24"],
    );
    assert.equal(file.rows.some((record) => record.employee === "Travis Hess" || record.employee === "Jacob Griffith"), false);
    assert.equal(file.rows.some((record) => record.employee === "Jimmy Shinkle (Full User)"), false);
    assert.equal(file.rows.filter((record) => record.employee === "Jimmy Shinkle").length, 0);
    assert.equal(file.rows.filter((record) => record.employee === "Kevin Neal").length, 0);
    assert.equal(file.rows.filter((record) => record.employee === "Thomas Flora").length, 8);
    assert.equal(file.rows.filter((record) => record.employee === "James Benedict").length, 16);
    assert.equal(file.rows.filter((record) => record.employee === "Isaac Stockslager").length, 0);
    assert.equal(file.rows.filter((record) => record.hours === 0).length, 14);
    assert.equal(file.rows.filter((record) => record.open_punch).length, 0);
    assert.equal(file.rows.filter((record) => record.clock_in_activity !== "Inactive").length, 8);
    const prefixes = new Set(
      file.rows.flatMap((record) => {
        const match = /^\s*([A-Za-z]{1,3})-/.exec(record.so_complaint);
        return match ? [match[1]] : [];
      }),
    );
    assert.deepEqual([...prefixes].sort(), ["C", "CL", "D", "G", "S"]);
    assert.equal(
      file.rows.some((record) => record.so_complaint.trim().length > 0 && !/^\s*[A-Za-z]{1,3}-/.test(record.so_complaint)),
      false,
    );
  });

  it("adds Wednesday December 16 without replacing the earlier loaded days", () => {
    assert.equal(SEED.filter((report) => report.day === "2026-10-02").length, OCTOBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === "2026-10-03").length, OCTOBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === monday).length, OCTOBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesday).length, OCTOBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesday).length, OCTOBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursday).length, OCTOBER_8_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober9).length, OCTOBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober10).length, OCTOBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober12).length, OCTOBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober13).length, OCTOBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober14).length, OCTOBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober15).length, OCTOBER_15_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober16).length, OCTOBER_16_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober17).length, OCTOBER_17_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober19).length, OCTOBER_19_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober20).length, OCTOBER_20_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober21).length, OCTOBER_21_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober22).length, OCTOBER_22_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober23).length, OCTOBER_23_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober24).length, OCTOBER_24_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayOctober26).length, OCTOBER_26_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayOctober27).length, OCTOBER_27_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayOctober28).length, OCTOBER_28_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayOctober29).length, OCTOBER_29_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayOctober30).length, OCTOBER_30_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayOctober31).length, OCTOBER_31_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember2).length, NOVEMBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember3).length, NOVEMBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember4).length, NOVEMBER_4_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember5).length, NOVEMBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember6).length, NOVEMBER_6_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayNovember7).length, NOVEMBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember9).length, NOVEMBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember10).length, NOVEMBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember11).length, NOVEMBER_11_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember12).length, NOVEMBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember13).length, NOVEMBER_13_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayNovember14).length, NOVEMBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember16).length, NOVEMBER_16_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember17).length, NOVEMBER_17_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember18).length, NOVEMBER_18_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayNovember19).length, NOVEMBER_19_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayNovember20).length, NOVEMBER_20_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayNovember21).length, NOVEMBER_21_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember23).length, NOVEMBER_23_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayNovember24).length, NOVEMBER_24_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayNovember25).length, NOVEMBER_25_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayNovember30).length, NOVEMBER_30_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayDecember1).length, DECEMBER_1_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayDecember2).length, DECEMBER_2_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayDecember3).length, DECEMBER_3_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayDecember4).length, DECEMBER_4_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayDecember5).length, DECEMBER_5_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayDecember7).length, DECEMBER_7_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayDecember8).length, DECEMBER_8_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayDecember9).length, DECEMBER_9_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === thursdayDecember10).length, DECEMBER_10_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === fridayDecember11).length, DECEMBER_11_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === saturdayDecember12).length, DECEMBER_12_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === mondayDecember14).length, DECEMBER_14_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === tuesdayDecember15).length, DECEMBER_15_REPORTS.length);
    assert.equal(SEED.filter((report) => report.day === wednesdayDecember16).length, DECEMBER_16_REPORTS.length);
    assert.equal(SEED.some((report) => report.day === "2026-10-11"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-18"), false);
    assert.equal(SEED.some((report) => report.day === "2026-10-25"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-01"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-08"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-15"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-22"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-26"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-27"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-28"), false);
    assert.equal(SEED.some((report) => report.day === "2026-11-29"), false);
    assert.equal(SEED.some((report) => report.day === "2026-12-06"), false);
    assert.equal(SEED.some((report) => report.day === "2026-12-13"), false);
  });

  it("builds Wednesday December 16 for the shops with service-order time, without foremen, the clock placeholder, or zero-SO techs", () => {
    assert.deepEqual(
      DECEMBER_16_REPORTS.map((report) => report.shopId),
      ["dayton", "covington", "greenville", "springfield", "columbus"],
    );
    assert.ok(DECEMBER_16_REPORTS.every((report) => report.day === wednesdayDecember16));
    assert.deepEqual(namesOn(DECEMBER_16_REPORTS, "dayton"), ["Brayden Mapp", "Chris Clark", "Colby Purvis", "Cole Lozan", "Jeff Haney", "Tanveer Dhaliwal", "Zach Spencer"]);
    assert.deepEqual(namesOn(DECEMBER_16_REPORTS, "covington"), ["Anthony Montgomery", "Cline Wirick", "Dane Shelton", "Joe Hueber", "Kody Peters", "Oliver Todd"]);
    assert.deepEqual(namesOn(DECEMBER_16_REPORTS, "greenville"), ["Cody Kester", "David Johnson", "Gage Wills", "Jack Eversole", "Kyle Hickman", "Paul Henry", "Seth Wogoman"]);
    assert.deepEqual(namesOn(DECEMBER_16_REPORTS, "springfield"), ["Chris Queary", "John Spichty", "Mike Wooten"]);
    assert.deepEqual(namesOn(DECEMBER_16_REPORTS, "columbus"), ["Derek Roby", "Griffin Davis", "Stephen Hill"]);
    assert.equal(namesOn(DECEMBER_16_REPORTS, "mobile").length, 0);
    const techs = DECEMBER_16_REPORTS.flatMap((report) => report.technicians);
    assert.equal(techs.length, 26);
    const dropped = ["Thomas Flora", "James Benedict", "Isaac Stockslager", "Kevin Neal", "Jimmy Shinkle", "Travis Hess", "Jacob Griffith", "Paul Todd"];
    assert.equal(
      techs.some((tech) => dropped.includes(tech.name)),
      false,
    );
    assert.deepEqual(
      techs.filter((tech) => tech.clockedHours >= 14).map((tech) => `${tech.shopId}:${tech.id}`),
      [],
    );
    assert.deepEqual(
      techs.filter((tech) => tech.soHours > tech.clockedHours).map((tech) => `${tech.shopId}:${tech.id}`),
      ["greenville:kyle-hickman"],
    );
    assert.deepEqual(
      techs.filter((tech) => tech.foreignCoveredHours != null).map((tech) => tech.id),
      [],
    );
    assert.deepEqual(
      Object.fromEntries(
        DECEMBER_16_REPORTS.map((report) => [
          report.shopId,
          {
            techs: report.technicians.length,
            findings: report.findings.length,
            suggestions: requiredDecisionFindingIds(DECEMBER_16_REPORTS, { day: report.day, shopId: report.shopId }).length,
          },
        ]),
      ),
      {
        dayton: { techs: 7, findings: 99, suggestions: 11 },
        covington: { techs: 6, findings: 68, suggestions: 8 },
        greenville: { techs: 7, findings: 70, suggestions: 4 },
        springfield: { techs: 3, findings: 32, suggestions: 7 },
        columbus: { techs: 3, findings: 35, suggestions: 3 },
      },
    );
    const hours = Object.fromEntries(techs.map((tech) => [`${tech.shopId}:${tech.id}`, [tech.clockedHours, tech.soHours]]));
    assert.deepEqual(hours, {
      "dayton:zach-spencer": [9.6, 9.58],
      "dayton:cole-lozan": [9.4, 9.35],
      "dayton:brayden-mapp": [9.05, 9.02],
      "dayton:colby-purvis": [9.19, 9.19],
      "dayton:chris-clark": [9.16, 8.25],
      "dayton:tanveer-dhaliwal": [9.06, 9.05],
      "dayton:jeff-haney": [9.31, 7.91],
      "covington:kody-peters": [5.05, 5.04],
      "covington:cline-wirick": [8.97, 7.9],
      "covington:joe-hueber": [9.09, 9.08],
      "covington:anthony-montgomery": [9.22, 9.22],
      "covington:dane-shelton": [9.02, 8.98],
      "covington:oliver-todd": [8.96, 8.93],
      "greenville:kyle-hickman": [8.66, 8.67],
      "greenville:david-johnson": [8.98, 8.95],
      "greenville:cody-kester": [9.14, 9.12],
      "greenville:jack-eversole": [8.97, 8.9],
      "greenville:seth-wogoman": [8.81, 8.78],
      "greenville:gage-wills": [7.06, 7.01],
      "greenville:paul-henry": [5.88, 4.53],
      "springfield:mike-wooten": [8.98, 6.1],
      "springfield:chris-queary": [9.79, 9.6],
      "springfield:john-spichty": [6.28, 4.62],
      "columbus:griffin-davis": [10.91, 10.7],
      "columbus:stephen-hill": [10.37, 10.37],
      "columbus:derek-roby": [9.34, 9.33],
    });
    assert.equal(
      DECEMBER_16_REPORTS.some((report) => report.findings.some((finding) => finding.minutes >= 24 * 60)),
      false,
    );
    assert.deepEqual(
      DECEMBER_16_REPORTS.flatMap((report) => report.findings).filter((finding) => finding.forgotClockOut).map((finding) => finding.id),
      [],
    );
    const duplicated = techs.map((tech) => tech.name).filter((name, index, all) => all.indexOf(name) !== index);
    assert.deepEqual(duplicated, []);
    assertReportShape(DECEMBER_16_REPORTS);
  });

  it("leaves the placeholder and foremen out and lists the uncovered stretches", () => {
    assert.equal(
      DECEMBER_16_REPORTS.some((report) => report.technicians.some((tech) => tech.id === "travis-hess" || tech.id === "jacob-griffith" || tech.id === "paul-todd" || tech.id === "thomas-flora" || tech.id === "kevin-neal" || tech.id === "james-benedict" || tech.id === "isaac-stockslager" || tech.id === "jimmy-shinkle")),
      false,
    );
    assert.equal(
      DECEMBER_16_REPORTS.some((report) => report.shopId === "mobile"),
      false,
    );
    assert.equal(
      DECEMBER_16_REPORTS.some((report) => report.findings.some((finding) => (finding.suggested ?? "").startsWith("No edit. Covered on the"))),
      false,
    );
    const dayton = DECEMBER_16_REPORTS.find((report) => report.shopId === "dayton");
    const meeting = dayton?.findings.find((finding) => finding.id === "2026-12-16-dayton-jeff-haney-01");
    assert.equal(meeting?.start, "07:11");
    assert.equal(meeting?.end, "07:53");
    assert.equal(meeting?.minutes, 42);
    assert.equal(meeting?.recommendation, null);
    assert.equal(meeting?.suggested, "Review. Non-Pro attendance may or may not be valid.");
    assert.equal(meeting?.detail, "Clocked. Activity: Shop Meeting. No service order on this punch.");
    const clarkMeeting = dayton?.findings.find((finding) => finding.id === "2026-12-16-dayton-chris-clark-01");
    assert.equal(clarkMeeting?.start, "07:04");
    assert.equal(clarkMeeting?.end, "07:41");
    assert.equal(clarkMeeting?.minutes, 37);
    assert.equal(clarkMeeting?.recommendation, null);
    assert.equal(clarkMeeting?.suggested, "Review. Non-Pro attendance may or may not be valid.");
    const lights = dayton?.findings.find((finding) => finding.id === "2026-12-16-dayton-cole-lozan-11");
    assert.equal(lights?.start, "15:23");
    assert.equal(lights?.end, "15:24");
    assert.equal(lights?.minutes, 1);
    assert.equal(lights?.recommendation?.orderId, "D-92764");
    assert.equal(
      lights?.recommendation?.summary,
      "Start D-92764 Front lights are not work ... at 3:23 PM instead of 3:24 PM. The timesheet has no service order on this stretch.",
    );
    const greenville = DECEMBER_16_REPORTS.find((report) => report.shopId === "greenville");
    const cleaning = greenville?.findings.find((finding) => finding.id === "2026-12-16-greenville-paul-henry-01");
    assert.equal(cleaning?.start, "10:03");
    assert.equal(cleaning?.end, "10:42");
    assert.equal(cleaning?.minutes, 39);
    assert.equal(cleaning?.recommendation, null);
    assert.equal(cleaning?.suggested, "Review. Non-Pro attendance may or may not be valid.");
    assert.equal(cleaning?.detail, "Clocked. Activity: Normal Non Pro. No service order on this punch. Clock In Comment: “Cleaning service truck”.");
    const waiting = greenville?.findings.find((finding) => finding.id === "2026-12-16-greenville-paul-henry-03");
    assert.equal(waiting?.start, "10:43");
    assert.equal(waiting?.end, "11:14");
    assert.equal(waiting?.minutes, 31);
    assert.equal(waiting?.suggested, "Non-Pro “Waiting on job”. That stretch stays off billable service-order time.");
    const covered = greenville?.findings.find((finding) => finding.id === "2026-12-16-greenville-paul-henry-11");
    assert.equal(covered?.suggested, "Covered by Non-Pro. No edit.");
    assert.equal(covered?.detail, "Clocked. Activity: Normal Non Pro. No service order on this punch. Clock In Comment: “waiting on authorazation”.");
    const springfield = DECEMBER_16_REPORTS.find((report) => report.shopId === "springfield");
    const stock = springfield?.findings.find((finding) => finding.id === "2026-12-16-springfield-john-spichty-04");
    assert.equal(stock?.start, "14:23");
    assert.equal(stock?.end, "16:02");
    assert.equal(stock?.minutes, 99);
    assert.equal(stock?.recommendation, null);
    assert.equal(stock?.suggested, "Review. Non-Pro attendance may or may not be valid.");
    assert.equal(stock?.detail, "Clocked. Activity: Normal Non Pro. No service order on this punch. Clock In Comment: “putting u bolts and stock away”.");
    const injector = springfield?.findings.find((finding) => finding.id === "2026-12-16-springfield-mike-wooten-12");
    assert.equal(injector?.start, "13:43");
    assert.equal(injector?.end, "15:56");
    assert.equal(injector?.minutes, 133);
    assert.equal(injector?.recommendation?.orderId, "S-92384");
    assert.equal(
      injector?.recommendation?.summary,
      "Keep S-92384 Remove number 8 injector  ... until 3:56 PM. The timesheet has no service order on this stretch.",
    );
    const columbus = DECEMBER_16_REPORTS.find((report) => report.shopId === "columbus");
    const drive = columbus?.findings.find((finding) => finding.id === "2026-12-16-columbus-griffin-davis-01");
    assert.equal(drive?.start, "06:59");
    assert.equal(drive?.end, "07:05");
    assert.equal(drive?.minutes, 6);
    assert.equal(drive?.recommendation?.orderId, "CL-92382");
    assert.equal(
      drive?.recommendation?.summary,
      "Start CL-92382 Drive to unit (Service Ca ... at 6:59 AM instead of 7:05 AM. The timesheet has no service order on this stretch.",
    );
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_16_REPORTS, { day: wednesdayDecember16, shopId: "dayton" }), [
      "2026-12-16-dayton-cole-lozan-11",
      "2026-12-16-dayton-brayden-mapp-01",
      "2026-12-16-dayton-chris-clark-01",
      "2026-12-16-dayton-chris-clark-07",
      "2026-12-16-dayton-chris-clark-11",
      "2026-12-16-dayton-jeff-haney-01",
      "2026-12-16-dayton-jeff-haney-05",
      "2026-12-16-dayton-jeff-haney-11",
      "2026-12-16-dayton-jeff-haney-14",
      "2026-12-16-dayton-jeff-haney-15",
      "2026-12-16-dayton-jeff-haney-19",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_16_REPORTS, { day: wednesdayDecember16, shopId: "covington" }), [
      "2026-12-16-covington-cline-wirick-06",
      "2026-12-16-covington-cline-wirick-09",
      "2026-12-16-covington-cline-wirick-11",
      "2026-12-16-covington-cline-wirick-19",
      "2026-12-16-covington-cline-wirick-21",
      "2026-12-16-covington-cline-wirick-23",
      "2026-12-16-covington-dane-shelton-04",
      "2026-12-16-covington-oliver-todd-01",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_16_REPORTS, { day: wednesdayDecember16, shopId: "greenville" }), [
      "2026-12-16-greenville-cody-kester-02",
      "2026-12-16-greenville-jack-eversole-09",
      "2026-12-16-greenville-seth-wogoman-08",
      "2026-12-16-greenville-paul-henry-01",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_16_REPORTS, { day: wednesdayDecember16, shopId: "springfield" }), [
      "2026-12-16-springfield-mike-wooten-01",
      "2026-12-16-springfield-mike-wooten-03",
      "2026-12-16-springfield-mike-wooten-08",
      "2026-12-16-springfield-mike-wooten-10",
      "2026-12-16-springfield-mike-wooten-12",
      "2026-12-16-springfield-chris-queary-16",
      "2026-12-16-springfield-john-spichty-04",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_16_REPORTS, { day: wednesdayDecember16, shopId: "columbus" }), [
      "2026-12-16-columbus-griffin-davis-01",
      "2026-12-16-columbus-griffin-davis-15",
      "2026-12-16-columbus-griffin-davis-20",
    ]);
    assert.deepEqual(requiredDecisionFindingIds(DECEMBER_16_REPORTS, { day: wednesdayDecember16, shopId: "mobile" }), []);
  });
});

function namesOn(reports: DayReport[], shopId: string): string[] {
  return (reports.find((report) => report.shopId === shopId)?.technicians ?? []).map((tech) => tech.name).sort();
}

function assertReportShape(reports: DayReport[]) {
  const techs = reports.flatMap((report) => report.technicians);
  for (const tech of techs) {
    assert.equal(isForeman(tech.name), false);
    assert.ok(tech.soHours > 0);
    assert.ok(tech.clockedHours + 0.05 >= tech.soHours);
  }
  for (const report of reports) {
    const ids = report.orders.map((order) => order.id);
    assert.equal(new Set(ids).size, ids.length);
    assert.ok(report.orders.every((order) => order.status === "priorities" && order.shopId === report.shopId));
    assert.ok(report.findings.length > 0);
    for (const finding of report.findings) {
      assert.ok(report.technicians.some((tech) => tech.id === finding.techId));
      assert.ok(finding.start <= finding.end);
      if (!finding.recommendation) continue;
      assert.equal(finding.recommendation.start, finding.start);
      assert.equal(finding.recommendation.end, finding.end);
      assert.equal(finding.recommendation.minutes, finding.minutes);
      assert.ok(report.orders.some((order) => order.id === finding.recommendation?.orderId));
    }
  }
}

describe("October 2 and October 3 downloads", () => {
  it("keeps the Friday and Saturday Details List downloads", () => {
    const fridayCsv = readFileSync("data/fullbay-timesheets/timesheets-download-2026-10-02.csv", "utf8");
    const saturdayCsv = readFileSync("data/fullbay-timesheets/timesheets-download-2026-10-03.csv", "utf8");
    assert.equal(fridayCsv, FRIDAY_DETAILS_CSV);
    assert.equal(saturdayCsv, SATURDAY_DETAILS_CSV);
    const friday = parseDetailsListCsv(fridayCsv, "2026-10-02");
    assert.equal(friday.rows.length, 344);
    const cole = friday.rows.find(
      (row) => row.employee === "Cole Lozan" && row.clock_in.startsWith("7:27:38AM") && row.clock_in_activity === "Normal Non Pro",
    );
    assert.equal(cole?.clock_in_comment, "Help Nick");
    assert.equal(cole?.comment, "");
    assert.equal(cole?.so_complaint, "");
    const saturday = parseDetailsListCsv(saturdayCsv, "2026-10-03");
    assert.equal(saturday.rows.length, 31);
    assert.equal(
      saturday.rows.filter((row) => (row.clock_in_comment ?? "").length > 0).length,
      0,
    );
    assert.equal(
      saturday.rows.some((row) => row.employee === "Jacob Griffith" && row.hours === 24),
      true,
    );
  });

  it("sends Help Nick to the named coworker’s overlapping service order", () => {
    const reports = timesheetToDayReports({
      date: monday,
      rows: [
        row({
          employee: "Cole Lozan",
          clock_in: "7:09:00AM 10/5/2026",
          clock_out: "7:26:00AM 10/5/2026",
          hours: 0.28,
        }),
        row({
          employee: "Cole Lozan",
          clock_in: "7:09:00AM 10/5/2026",
          clock_out: "7:26:00AM 10/5/2026",
          hours: 0.28,
          so_complaint: "D-90394 / Unit is in derate",
        }),
        row({
          employee: "Cole Lozan",
          clock_in: "7:27:00AM 10/5/2026",
          clock_out: "8:03:00AM 10/5/2026",
          clock_in_activity: "Normal Non Pro",
          hours: 0.6,
          clock_in_comment: "Help Nick",
        }),
        row({
          employee: "Cole Lozan",
          clock_in: "8:03:00AM 10/5/2026",
          clock_out: "9:23:00AM 10/5/2026",
          hours: 1.33,
        }),
        row({
          employee: "Cole Lozan",
          clock_in: "8:03:00AM 10/5/2026",
          clock_out: "9:23:00AM 10/5/2026",
          hours: 1.33,
          so_complaint: "D-90394 / Unit is in derate",
        }),
        row({
          employee: "Nick Sontag",
          clock_in: "7:08:00AM 10/5/2026",
          clock_out: "11:40:00AM 10/5/2026",
          hours: 4.53,
        }),
        row({
          employee: "Nick Sontag",
          clock_in: "7:08:00AM 10/5/2026",
          clock_out: "9:35:00AM 10/5/2026",
          hours: 2.45,
          so_complaint: "D-89637 / Replace injectors",
        }),
      ],
    });
    const help = reports[0]?.findings.find((finding) => finding.detail.includes("Help Nick"));
    assert.equal(help?.kind, "gap");
    assert.equal(help?.recommendation?.orderId, "D-89637");
    assert.equal(help?.recommendation?.work, "Replace injectors");
    assert.match(help?.detail ?? "", /Clock In Comment: “Help Nick”/);
    assert.match(help?.detail ?? "", /Nick Sontag/);
    assert.match(help?.recommendation?.summary ?? "", /D-89637 Replace injectors/);
  });

  it("keeps a trailing Comment of Help Nick on this tech’s nearest order", () => {
    const reports = timesheetToDayReports({
      date: monday,
      rows: [
        row({
          employee: "Cole Lozan",
          clock_in: "7:09:00AM 10/5/2026",
          clock_out: "7:26:00AM 10/5/2026",
          hours: 0.28,
          so_complaint: "D-90394 / Unit is in derate",
        }),
        row({
          employee: "Cole Lozan",
          clock_in: "7:27:00AM 10/5/2026",
          clock_out: "8:03:00AM 10/5/2026",
          clock_in_activity: "Normal Non Pro",
          hours: 0.6,
          comment: "Help Nick",
        }),
        row({
          employee: "Nick Sontag",
          clock_in: "7:08:00AM 10/5/2026",
          clock_out: "9:35:00AM 10/5/2026",
          hours: 2.45,
          so_complaint: "D-89637 / Replace injectors",
        }),
      ],
    });
    const help = reports[0]?.findings.find((finding) => finding.techId === "cole-lozan" && finding.detail.includes("Help Nick"));
    assert.equal(help?.kind, "gap");
    assert.equal(help?.recommendation?.orderId, "D-90394");
    assert.match(help?.detail ?? "", /Comment: “Help Nick”/);
    assert.doesNotMatch(help?.detail ?? "", /Clock In Comment/);
  });

  it("builds Friday from the Details List download for every shop that has service-order time", () => {
    assert.deepEqual(
      OCTOBER_2_REPORTS.map((report) => report.shopId),
      ["dayton", "covington", "greenville", "springfield", "mobile", "columbus"],
    );
    assert.ok(OCTOBER_2_REPORTS.every((report) => report.day === "2026-10-02"));
    assert.deepEqual(namesOn(OCTOBER_2_REPORTS, "dayton"), [
      "Brayden Mapp",
      "Colby Purvis",
      "Cole Lozan",
      "Nick Sontag",
      "Tanveer Dhaliwal",
      "Zach Spencer",
    ]);
    assert.deepEqual(namesOn(OCTOBER_2_REPORTS, "covington"), [
      "Anthony Montgomery",
      "Cline Wirick",
      "Dane Shelton",
      "Joe Hueber",
      "Kody Peters",
      "Oliver Todd",
    ]);
    assert.deepEqual(namesOn(OCTOBER_2_REPORTS, "greenville"), [
      "Cody Kester",
      "David Johnson",
      "Gage Wills",
      "Jack Eversole",
      "Kyle Hickman",
      "Paul Henry",
    ]);
    assert.deepEqual(namesOn(OCTOBER_2_REPORTS, "springfield"), ["Gary Evans", "John Spichty", "Mike Wooten"]);
    assert.deepEqual(namesOn(OCTOBER_2_REPORTS, "mobile"), ["Chris Clark", "Jeff Haney"]);
    assert.deepEqual(namesOn(OCTOBER_2_REPORTS, "columbus"), ["Derek Roby", "Justin Winner", "Stephen Hill"]);
    assert.equal(OCTOBER_2_REPORTS.reduce((sum, report) => sum + report.technicians.length, 0), 26);
    assert.equal(OCTOBER_2_REPORTS.reduce((sum, report) => sum + report.findings.length, 0), 287);
    const springfield = OCTOBER_2_REPORTS.find((report) => report.shopId === "springfield");
    const gary = springfield?.findings.filter((finding) => finding.techId === "gary-evans" && finding.kind === "gap") ?? [];
    const john = springfield?.findings.filter((finding) => finding.techId === "john-spichty" && finding.kind === "gap") ?? [];
    assert.deepEqual(
      gary.map((finding) => [finding.start, finding.end, finding.recommendation?.orderId]),
      [["06:54", "06:57", "S-90485"]],
    );
    assert.deepEqual(
      john.map((finding) => [finding.start, finding.end, finding.recommendation?.orderId]),
      [["11:44", "11:45", "S-90541"]],
    );
    assert.ok(springfield?.findings.some((finding) => finding.techId === "gary-evans" && finding.kind === "as_is" && finding.detail.includes("S-90507 / Check AC") && finding.start === "13:51"));
    assert.ok(springfield?.findings.some((finding) => finding.techId === "gary-evans" && finding.kind === "as_is" && finding.detail.includes("S-90512") && finding.end === "16:30"));
    assert.ok(springfield?.findings.some((finding) => finding.techId === "john-spichty" && finding.kind === "as_is" && finding.detail.includes("install drive line") && finding.start === "07:03" && finding.end === "08:08"));
    assert.ok(springfield?.findings.some((finding) => finding.techId === "john-spichty" && finding.kind === "as_is" && finding.detail.includes("S-90480 / Alignment") && finding.start === "08:09"));
    assert.ok(springfield?.findings.some((finding) => finding.techId === "john-spichty" && finding.kind === "as_is" && finding.detail.includes("S-90541") && finding.start === "11:45"));
    assert.ok(springfield?.findings.some((finding) => finding.techId === "john-spichty" && finding.kind === "as_is" && finding.detail.includes("B service light duty") && finding.start === "13:51"));
    const mobile = OCTOBER_2_REPORTS.find((report) => report.shopId === "mobile");
    const clarkGaps = mobile?.findings.filter((finding) => finding.techId === "chris-clark" && finding.kind === "gap") ?? [];
    assert.deepEqual(
      clarkGaps.map((finding) => [finding.start, finding.end, finding.minutes, finding.recommendation?.orderId]),
      [["07:26", "07:36", 10, "M-90534"]],
    );
    assert.equal(
      mobile?.findings.some((finding) => finding.techId === "chris-clark" && finding.kind === "gap" && finding.start === "07:05" && finding.end === "07:26"),
      false,
    );
    assert.ok(
      mobile?.findings.some(
        (finding) =>
          finding.techId === "chris-clark" &&
          finding.kind === "as_is" &&
          finding.detail.includes("M-90534 / Onsite Travel") &&
          finding.start === "07:05" &&
          finding.end === "07:26",
      ),
    );
    assertReportShape(OCTOBER_2_REPORTS);
    const cole = OCTOBER_2_REPORTS.find((report) => report.shopId === "dayton")?.findings.find(
      (finding) => finding.techId === "cole-lozan" && finding.detail.includes("Help Nick"),
    );
    assert.equal(cole?.kind, "gap");
    assert.equal(cole?.start, "07:28");
    assert.equal(cole?.end, "08:03");
    assert.equal(cole?.minutes, 35);
    assert.equal(cole?.recommendation?.orderId, "D-89637");
    assert.match(cole?.detail ?? "", /Clock In Comment: “Help Nick”/);
    assert.match(cole?.detail ?? "", /Nick Sontag’s overlapping order is D-89637/);
    assert.match(cole?.recommendation?.summary ?? "", /Put this on D-89637/);
    assert.match(cole?.recommendation?.summary ?? "", /Nick Sontag/);
    const tire = OCTOBER_2_REPORTS.find((report) => report.shopId === "dayton")?.findings.find(
      (finding) => finding.techId === "zach-spencer" && finding.detail.includes("plugging tire"),
    );
    assert.equal(tire?.kind, "flag");
    assert.equal(tire?.recommendation, null);
    assert.match(tire?.detail ?? "", /Clock In Comment: “plugging tire for mansfeild”/);
    const loaded = OCTOBER_2_REPORTS.flatMap((report) => report.technicians.map((tech) => tech.name));
    for (const name of ["Thomas Flora", "James Benedict", "Isaac Stockslager", "Kevin Neal", "Jacob Griffith", "Josh Silva-holley", "Travis Hess"]) {
      assert.equal(loaded.includes(name), false);
    }
    assert.equal(
      SEED.some((report) => report.day === "2026-10-02" && report.findings.some((finding) => finding.id === "zach-0629")),
      false,
    );
  });

  it("builds Saturday from the Details List download only for shops with service-order time", () => {
    assert.deepEqual(
      OCTOBER_3_REPORTS.map((report) => report.shopId),
      ["covington", "greenville"],
    );
    assert.ok(OCTOBER_3_REPORTS.every((report) => report.day === "2026-10-03"));
    assert.deepEqual(namesOn(OCTOBER_3_REPORTS, "covington"), ["Cline Wirick", "Kody Peters", "Paul Henry"]);
    assert.deepEqual(namesOn(OCTOBER_3_REPORTS, "greenville"), ["Gage Wills", "Jack Eversole", "Paul Henry"]);
    assert.equal(OCTOBER_3_REPORTS.reduce((sum, report) => sum + report.technicians.length, 0), 6);
    assert.equal(OCTOBER_3_REPORTS.reduce((sum, report) => sum + report.findings.length, 0), 28);
    assertReportShape(OCTOBER_3_REPORTS);
    const loaded = OCTOBER_3_REPORTS.flatMap((report) => report.technicians.map((tech) => tech.name));
    for (const name of ["Thomas Flora", "James Benedict", "Isaac Stockslager", "Kevin Neal", "Jacob Griffith", "Josh Silva-holley", "Travis Hess"]) {
      assert.equal(loaded.includes(name), false);
    }
  });
});

function clockMinutes(value: string): number {
  const [hours, minutes] = value.split(":").map(Number);
  return hours * 60 + minutes;
}

/** Half-open minute windows. Touching at an endpoint is not an overlap. */
function windowsOverlap(start: string, end: string, otherStart: string, otherEnd: string): boolean {
  return clockMinutes(start) < clockMinutes(otherEnd) && clockMinutes(otherStart) < clockMinutes(end);
}

describe("cross-shop service orders", () => {
  it("lists a tech on every shop with their own SO punches, not on a single home shop", () => {
    const reports = timesheetToDayReports({
      date: tuesday,
      rows: [
        row({
          employee: "Split Tech",
          shop: "The Service Company-Mobile Units (M)",
          clock_in: "7:00:00AM 10/6/2026",
          clock_out: "11:00:00AM 10/6/2026",
          hours: 4,
        }),
        row({
          employee: "Split Tech",
          shop: "The Service Company-Mobile Units (M)",
          clock_in: "7:00:00AM 10/6/2026",
          clock_out: "9:00:00AM 10/6/2026",
          hours: 2,
          so_complaint: "M-10 / Onsite",
        }),
        row({
          employee: "Split Tech",
          shop: "The Service Company - Dayton (D)",
          clock_in: "9:00:00AM 10/6/2026",
          clock_out: "5:00:00PM 10/6/2026",
          hours: 8,
          so_complaint: "D-80 / Axle",
        }),
      ],
    });
    const mobile = reports.find((report) => report.shopId === "mobile");
    const dayton = reports.find((report) => report.shopId === "dayton");
    const mobileTech = mobile?.technicians.find((tech) => tech.name === "Split Tech");
    const daytonTech = dayton?.technicians.find((tech) => tech.name === "Split Tech");
    assert.ok(mobileTech);
    assert.ok(daytonTech);
    assert.equal(mobileTech?.soHours, 2);
    assert.equal(mobileTech?.clockedHours, 2);
    assert.equal(mobileTech?.foreignCoveredHours, 2);
    assert.equal(daytonTech?.soHours, 8);
    assert.equal(daytonTech?.clockedHours, 8);
    assert.equal(daytonTech?.foreignCoveredHours, undefined);
    assert.deepEqual(mobile?.orders.map((order) => order.id), ["M-10"]);
    assert.deepEqual(dayton?.orders.map((order) => order.id), ["D-80"]);

    const mobileFindings = mobile?.findings.filter((finding) => finding.techId === "split-tech") ?? [];
    const daytonFindings = dayton?.findings.filter((finding) => finding.techId === "split-tech") ?? [];
    const mobileOwn = mobileFindings.find((finding) => finding.detail.startsWith("M-10 / Onsite"));
    const daytonOwn = daytonFindings.find((finding) => finding.detail.startsWith("D-80 / Axle"));
    assert.equal(mobileOwn?.kind, "as_is");
    assert.equal(mobileOwn?.notAGap, undefined);
    assert.equal(mobileOwn?.recommendation, null);
    assert.equal(daytonOwn?.kind, "as_is");
    assert.equal(daytonOwn?.recommendation, null);

    const mobileContext = mobileFindings.find((finding) => finding.detail.includes("D-80"));
    const daytonContext = daytonFindings.find((finding) => finding.detail.includes("M-10"));
    assert.equal(mobileContext?.notAGap, true);
    assert.equal(mobileContext?.recommendation, null);
    assert.match(mobileContext?.detail ?? "", /Dayton/);
    assert.match(mobileContext?.suggested ?? "", /No edit/);
    assert.equal(daytonContext?.notAGap, true);
    assert.equal(daytonContext?.recommendation, null);
    assert.match(daytonContext?.detail ?? "", /Mobile/);

    assert.equal(
      mobileFindings.some(
        (finding) =>
          finding.recommendation != null &&
          windowsOverlap(finding.recommendation.start, finding.recommendation.end, "09:00", "17:00"),
      ),
      false,
    );
    assert.equal(
      daytonFindings.some((finding) => finding.recommendation != null),
      false,
    );
  });

  it("does not suggest Tuesday edits that overlap another shop's service-order punch", () => {
    const mobile = OCTOBER_6_REPORTS.find((report) => report.shopId === "mobile");
    const springfield = OCTOBER_6_REPORTS.find((report) => report.shopId === "springfield");
    const dayton = OCTOBER_6_REPORTS.find((report) => report.shopId === "dayton");
    const clark = mobile?.findings.filter((finding) => finding.techId === "chris-clark") ?? [];
    const wooten = springfield?.findings.filter((finding) => finding.techId === "mike-wooten") ?? [];

    assert.ok(mobile?.technicians.some((tech) => tech.name === "Chris Clark"));
    assert.ok(dayton?.technicians.some((tech) => tech.name === "Chris Clark"));
    assert.ok(springfield?.technicians.some((tech) => tech.name === "Mike Wooten"));
    assert.ok(dayton?.technicians.some((tech) => tech.name === "Mike Wooten"));
    assert.equal(mobile?.technicians.find((tech) => tech.id === "chris-clark")?.soHours, 7.33);
    assert.equal(mobile?.technicians.find((tech) => tech.id === "chris-clark")?.clockedHours, 8.43);
    assert.equal(mobile?.technicians.find((tech) => tech.id === "chris-clark")?.foreignCoveredHours, 1.06);
    assert.equal(dayton?.technicians.find((tech) => tech.id === "chris-clark")?.soHours, 1.05);
    assert.equal(dayton?.technicians.find((tech) => tech.id === "chris-clark")?.clockedHours, 1.05);
    assert.equal(dayton?.technicians.find((tech) => tech.id === "chris-clark")?.foreignCoveredHours, undefined);
    assert.equal(springfield?.technicians.find((tech) => tech.id === "mike-wooten")?.soHours, 2.16);
    assert.equal(dayton?.technicians.find((tech) => tech.id === "mike-wooten")?.soHours, 5.63);

    const clarkMorning = clark.find((finding) => finding.id === "2026-10-06-mobile-chris-clark-17");
    const clarkAfternoon = clark.find((finding) => finding.id === "2026-10-06-mobile-chris-clark-21");
    const wootenAfternoon = wooten.find((finding) => finding.id === "2026-10-06-springfield-mike-wooten-17");
    assert.equal(clarkMorning?.recommendation?.orderId, "M-90508");
    assert.equal(clarkMorning?.start, "11:52");
    assert.equal(clarkMorning?.end, "12:02");
    assert.equal(
      windowsOverlap(clarkMorning?.start ?? "", clarkMorning?.end ?? "", "12:02", "12:43"),
      false,
    );
    assert.equal(clarkAfternoon?.recommendation?.orderId, "M-90534");
    assert.equal(clarkAfternoon?.start, "14:09");
    assert.equal(clarkAfternoon?.end, "14:17");
    assert.equal(
      windowsOverlap(clarkAfternoon?.start ?? "", clarkAfternoon?.end ?? "", "14:17", "14:39"),
      false,
    );
    assert.equal(
      clark.some((finding) => finding.recommendation != null && finding.start === "11:52" && finding.end === "12:44"),
      false,
    );
    assert.equal(
      clark.some((finding) => finding.recommendation != null && finding.start === "14:09" && finding.end === "14:41"),
      false,
    );
    assert.equal(wootenAfternoon?.recommendation, null);
    assert.equal(wootenAfternoon?.notAGap, true);
    assert.match(wootenAfternoon?.detail ?? "", /Dayton D-89514/);
    assert.equal(
      wooten.some((finding) => finding.recommendation != null && finding.start === "11:31" && finding.end === "17:10"),
      false,
    );
    assert.ok(clark.some((finding) => finding.notAGap && finding.detail.includes("Dayton D-90273") && finding.recommendation == null));

    for (const reports of [OCTOBER_2_REPORTS, OCTOBER_3_REPORTS, OCTOBER_5_REPORTS, OCTOBER_6_REPORTS, OCTOBER_7_REPORTS]) {
      const byTech = new Map<string, { shopId: string; start: string; end: string }[]>();
      for (const report of reports) {
        for (const finding of report.findings) {
          if (finding.kind !== "as_is" || finding.notAGap) continue;
          const key = `${report.day}\0${finding.techId}`;
          const list = byTech.get(key) ?? [];
          list.push({ shopId: report.shopId, start: finding.start, end: finding.end });
          byTech.set(key, list);
        }
      }
      for (const report of reports) {
        for (const finding of report.findings) {
          const recommendation = finding.recommendation;
          if (!recommendation) continue;
          const others = (byTech.get(`${report.day}\0${finding.techId}`) ?? []).filter((span) => span.shopId !== report.shopId);
          const overlap = others.some((span) => windowsOverlap(recommendation.start, recommendation.end, span.start, span.end));
          assert.equal(overlap, false, `${finding.id} overlaps another shop`);
        }
      }
    }
  });
});

describe("Non-Pro review and cross-shop utilization", () => {
  it("scopes Chris Clark’s Thursday Dayton percentage to this shop and does not double-count the day", () => {
    const dayton = OCTOBER_8_REPORTS.find((report) => report.shopId === "dayton");
    const mobile = OCTOBER_8_REPORTS.find((report) => report.shopId === "mobile");
    const daytonTech = dayton?.technicians.find((tech) => tech.id === "chris-clark");
    const mobileTech = mobile?.technicians.find((tech) => tech.id === "chris-clark");
    assert.ok(daytonTech && mobileTech);
    assert.equal(daytonTech.soHours, 1.88);
    assert.equal(daytonTech.clockedHours, 2.46);
    assert.equal(daytonTech.foreignCoveredHours, 10.1);
    assert.equal(formatPercent(daytonTech.soHours / daytonTech.clockedHours), "76.4%");
    assert.equal(mobileTech.soHours, 10.63);
    assert.equal(mobileTech.clockedHours, 11.38);
    assert.equal(mobileTech.foreignCoveredHours, undefined);
    assert.equal(Math.round((daytonTech.clockedHours + mobileTech.clockedHours) * 100) / 100, 13.84);

    const review = dayton?.findings.find((finding) => finding.id === "2026-10-08-dayton-chris-clark-01");
    const unchanged = dayton?.findings.find((finding) => finding.id === "2026-10-08-dayton-chris-clark-04");
    assert.equal(review?.start, "07:00");
    assert.equal(review?.end, "07:18");
    assert.equal(review?.recommendation, null);
    assert.equal(review?.nonPro?.previous, null);
    assert.equal(review?.nonPro?.next?.orderId, "M-90566");
    assert.equal(review?.nonPro?.canSplit, false);
    assert.equal(unchanged?.start, "09:22");
    assert.equal(unchanged?.recommendation?.orderId, "D-90151");
    assert.equal(unchanged?.nonPro, undefined);

    const meeting = mobile?.findings.find((finding) => finding.id === "2026-10-08-mobile-chris-clark-02");
    assert.equal(meeting?.start, "07:50");
    assert.equal(meeting?.nonPro?.canSplit, true);
    assert.equal(meeting?.nonPro?.previous?.orderId, "M-90566");
    assert.equal(meeting?.nonPro?.next?.orderId, "D-90273");
    assert.match(meeting?.nonPro?.next?.work ?? "", /Remove and replace broken/);
  });

  it("offers only the neighbors that exist and hides a side that would overlap", () => {
    const reports = timesheetToDayReports({
      date: thursday,
      rows: [
        row({
          employee: "Overlap Tech",
          shop: "The Service Company - Dayton (D)",
          clock_in: "6:50:00AM 10/8/2026",
          clock_out: "7:30:00AM 10/8/2026",
          hours: 0.67,
          so_complaint: "D-1 / Early",
        }),
        row({
          employee: "Overlap Tech",
          shop: "The Service Company - Dayton (D)",
          clock_in: "7:00:00AM 10/8/2026",
          clock_out: "8:00:00AM 10/8/2026",
          hours: 1,
          so_complaint: "D-2 / Brakes",
        }),
        row({
          employee: "Overlap Tech",
          shop: "The Service Company - Dayton (D)",
          clock_in: "8:00:00AM 10/8/2026",
          clock_out: "8:50:00AM 10/8/2026",
          clock_in_activity: "Normal Non Pro",
          hours: 0.83,
        }),
        row({
          employee: "Overlap Tech",
          shop: "The Service Company - Dayton (D)",
          clock_in: "9:00:00AM 10/8/2026",
          clock_out: "10:00:00AM 10/8/2026",
          hours: 1,
          so_complaint: "D-3 / QC",
        }),
      ],
    });
    const review = reports[0]?.findings.find((finding) => finding.detail.includes("Normal Non Pro"));
    assert.equal(review?.nonPro?.previous, null);
    assert.equal(review?.nonPro?.next?.orderId, "D-3");
    assert.equal(review?.nonPro?.canSplit, false);
    assert.ok(review?.nonPro?.orders.some((order) => order.orderId === "D-2"));
  });
});
