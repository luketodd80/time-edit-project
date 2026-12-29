import type { Decision, Recommendation } from "@/lib/types";

export function parseClock(value: string): number | null {
  const match = /^(\d{2}):(\d{2})$/.exec(value.trim());
  if (!match) return null;
  const hours = Number(match[1]);
  const minutes = Number(match[2]);
  if (hours > 23 || minutes > 59) return null;
  return hours * 60 + minutes;
}

/** 24-hour HH:MM from minutes since midnight. */
export function clockFromMinutes(totalMinutes: number): string {
  const capped = Math.min(23 * 60 + 59, Math.max(0, Math.round(totalMinutes)));
  const hour = Math.floor(capped / 60);
  const minute = capped % 60;
  return `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
}

export function formatClock(value: string): string {
  const minutes = parseClock(value);
  if (minutes == null) return value;
  const hour24 = Math.floor(minutes / 60);
  const minute = minutes % 60;
  const suffix = hour24 >= 12 ? "PM" : "AM";
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  return `${hour12}:${String(minute).padStart(2, "0")} ${suffix}`;
}

export function formatDuration(minutes: number): string {
  const whole = Math.max(0, Math.round(minutes));
  const hours = Math.floor(whole / 60);
  const mins = whole % 60;
  if (hours === 0) return `${mins}m`;
  if (mins === 0) return `${hours}h`;
  return `${hours}h ${mins}m`;
}

export function formatHours(hours: number): string {
  return `${hours.toFixed(2)} h`;
}

export function formatPercent(ratio: number): string {
  return `${(ratio * 100).toFixed(1)}%`;
}

/** Half a minute. Hours rounded to 2 decimals can sit this far past 100% with no real overlap. */
export const UTILIZATION_ROUNDING_MINUTES = 0.5;

export const OVER_UTILIZATION_LABEL = "Over 100%: data error";

export interface UtilizationDisplay {
  ratio: number | null;
  /** Ratio capped at 100% when the excess is only rounding. Null when there are no clocked hours. */
  displayRatio: number | null;
  text: string;
  overLimit: boolean;
}

/**
 * Utilization text for the board and admin.
 * Anything within rounding of 100% shows as 100.0%. A real excess past half a minute is a data error.
 */
export function utilizationDisplay(soHours: number, clockedHours: number): UtilizationDisplay {
  if (!(clockedHours > 0)) {
    return { ratio: null, displayRatio: null, text: "—", overLimit: false };
  }
  const ratio = soHours / clockedHours;
  const excessMinutes = (soHours - clockedHours) * 60;
  if (excessMinutes > UTILIZATION_ROUNDING_MINUTES) {
    return { ratio, displayRatio: ratio, text: OVER_UTILIZATION_LABEL, overLimit: true };
  }
  const displayRatio = ratio > 1 ? 1 : ratio;
  return { ratio, displayRatio, text: formatPercent(displayRatio), overLimit: false };
}

/** Minutes of SO time past clocked time. Zero when SO is within clocked time. */
export function utilizationExcessMinutes(soHours: number, clockedHours: number): number {
  if (!(clockedHours > 0)) return 0;
  return Math.max(0, (soHours - clockedHours) * 60);
}

export interface AppliedWindow {
  start: string;
  end: string;
  minutes: number;
  valid: boolean;
  error: string | null;
}

/**
 * Minutes credited for a decision.
 * A blank or unchanged override side keeps the recommended clock time.
 * An unchanged window uses the report's stated minutes.
 */
export function appliedWindow(recommendation: Recommendation, decision: Decision): AppliedWindow {
  if (decision.kind === "reject") {
    return {
      start: recommendation.start,
      end: recommendation.end,
      minutes: 0,
      valid: true,
      error: null,
    };
  }

  if (decision.kind === "accept") {
    return {
      start: recommendation.start,
      end: recommendation.end,
      minutes: creditedMinutesOf(decision) ?? recommendation.minutes,
      valid: true,
      error: null,
    };
  }

  const start = decision.start.trim() === "" ? recommendation.start : decision.start.trim();
  const end = decision.end.trim() === "" ? recommendation.end : decision.end.trim();
  const startMinutes = parseClock(start);
  const endMinutes = parseClock(end);
  if (startMinutes == null || endMinutes == null) {
    return { start, end, minutes: 0, valid: false, error: "Enter a valid start and end." };
  }
  if (endMinutes <= startMinutes) {
    return { start, end, minutes: 0, valid: false, error: "End must be after start." };
  }
  const credited = creditedMinutesOf(decision);
  const unchanged = start === recommendation.start && end === recommendation.end;
  return {
    start,
    end,
    minutes: credited ?? (unchanged ? recommendation.minutes : endMinutes - startMinutes),
    valid: true,
    error: null,
  };
}

/** Stored gap minutes on a recorded decision, when the clock window is not the credited span. */
export function creditedMinutesOf(decision: Decision | undefined): number | null {
  if (!decision || decision.kind === "reject") return null;
  const minutes = decision.creditedMinutes;
  if (typeof minutes !== "number" || !Number.isFinite(minutes) || minutes < 0) return null;
  return minutes;
}
