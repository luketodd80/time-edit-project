import { OVER_UTILIZATION_LABEL, utilizationDisplay } from "@/lib/time";

/** Utilization percent, capped at 100.0%, or a red data-error badge when SO time really exceeds clocked time. */
export function UtilizationValue({ soHours, clockedHours }: { soHours: number; clockedHours: number }) {
  const shown = utilizationDisplay(soHours, clockedHours);
  if (shown.ratio == null) return "—";
  if (shown.overLimit) {
    return <span className="inline-flex rounded-full bg-red-700 px-2 py-0.5 text-xs font-semibold text-white">{OVER_UTILIZATION_LABEL}</span>;
  }
  return shown.text;
}
