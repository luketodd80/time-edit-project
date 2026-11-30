"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { managerCallContext } from "@/lib/manager-decision";
import { shopName } from "@/lib/review";
import type { FullbayQueueEdit, ManagerCall } from "@/lib/fullbay-edit-queue";
import type { DayReport, Finding } from "@/lib/types";
import { formatClock } from "@/lib/time";

export function ManagerCallPanel({
  report,
  finding,
  failed,
  rejecting,
  rejectError,
  deciding,
  decisionError,
  rejectButtonId,
  onReject,
  onDecide,
}: {
  report: DayReport;
  finding: Finding;
  failed: FullbayQueueEdit;
  rejecting: boolean;
  rejectError: string | null;
  deciding: boolean;
  decisionError: string | null;
  rejectButtonId?: string;
  onReject: () => void;
  onDecide: (call: ManagerCall) => void;
}) {
  const context = managerCallContext(report, finding);
  const suggestion = context.suggestion;
  const note = failed.applyNote?.trim() || "Fullbay did not say why.";
  const [timeOut, setTimeOut] = useState(context.span.end);
  const [attendance, setAttendance] = useState<"delete" | "trim">("delete");
  const [timeIn, setTimeIn] = useState(attendanceStart(context));
  const [orderId, setOrderId] = useState("");
  const [text, setText] = useState("");
  const busy = rejecting || deciding;
  const previous = context.previous;
  const next = context.next;
  const attendanceLabel = context.attendance ? `${context.attendance.label} ${formatClock(context.attendance.start)}–${formatClock(context.attendance.end)}` : "the Non-Pro, Shop Meeting, or attendance punch";

  return (
    <div className="mt-3 flex flex-col gap-3 rounded-lg border border-red-300 bg-white p-3">
      <p className="w-fit rounded-full bg-red-700 px-2 py-0.5 text-xs font-semibold text-white">Needs your call</p>
      <p>
        <span className="font-medium">Fullbay shows: </span>
        {note}
      </p>
      <p>
        <span className="font-medium">Original suggestion: </span>
        {suggestion}
      </p>
      <div className="flex flex-col gap-3" role="group" aria-label={`Manager call for ${formatClock(finding.start)}`}>
        <div className="flex flex-col gap-2">
          <p className="text-sm font-medium">
            {previous
              ? `Extend ${previous.orderId}'s Out to close the gap`
              : "Extend the previous service order's Out to close the gap"}
          </p>
          <div className="flex flex-wrap items-end gap-2">
            <div className="flex flex-col gap-1">
              <Label htmlFor={`${finding.id}-call-out`}>New Out</Label>
              <Input
                id={`${finding.id}-call-out`}
                type="time"
                step={60}
                value={timeOut}
                onChange={(event) => setTimeOut(event.target.value)}
                className="h-10 bg-white text-base md:text-base"
              />
            </div>
            <Button type="button" size="sm" disabled={busy || timeOut.length === 0} onClick={() => onDecide({ type: "extend_prev_out", time: timeOut })}>
              {deciding ? "Sending…" : "Send this Out"}
            </Button>
          </div>
          {previous ? (
            <p className="text-sm text-muted-foreground">
              {previous.orderId} is out at {formatClock(previous.clockOut)}. The new Out has to stay clear of the other punches.
            </p>
          ) : (
            <p className="text-sm text-muted-foreground">This line has no earlier service order. Use a custom instruction if the Out lives on another row.</p>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <p className="text-sm font-medium">
            {next ? `Delete or trim ${attendanceLabel} and move ${next.orderId}'s Clock In` : `Delete or trim ${attendanceLabel} and move the next job's Clock In`}
          </p>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Delete or trim">
            <Button type="button" size="sm" variant={attendance === "delete" ? "default" : "outline"} aria-pressed={attendance === "delete"} onClick={() => setAttendance("delete")}>
              Delete the punch
            </Button>
            <Button type="button" size="sm" variant={attendance === "trim" ? "default" : "outline"} aria-pressed={attendance === "trim"} onClick={() => setAttendance("trim")}>
              Trim the punch
            </Button>
          </div>
          <div className="flex flex-wrap items-end gap-2">
            <div className="flex flex-col gap-1">
              <Label htmlFor={`${finding.id}-call-in`}>New Clock In</Label>
              <Input
                id={`${finding.id}-call-in`}
                type="time"
                step={60}
                value={timeIn}
                onChange={(event) => setTimeIn(event.target.value)}
                className="h-10 bg-white text-base md:text-base"
              />
            </div>
            <Button
              type="button"
              size="sm"
              disabled={busy || timeIn.length === 0}
              onClick={() => onDecide({ type: "trim_attendance_move_next_in", time: timeIn, attendance })}
            >
              {deciding ? "Sending…" : "Send this Clock In"}
            </Button>
          </div>
          <p className="text-sm text-muted-foreground">
            {attendance === "delete"
              ? "Delete removes the punch. Trim keeps at least one minute and moves the next Clock In to the time you set."
              : "Trim keeps the start of the punch and moves the next Clock In to this time."}
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <p className="text-sm font-medium">Move the Non-Pro punch onto a service order</p>
          {context.orders.length > 0 ? (
            <select
              id={`${finding.id}-call-order`}
              aria-label="Service order"
              value={context.orders.some((order) => order.orderId === orderId) ? orderId : ""}
              onChange={(event) => setOrderId(event.target.value)}
              className="h-10 max-w-xl rounded-lg border bg-white px-3 text-base"
            >
              <option value="">Choose a service order</option>
              {context.orders.map((order) => (
                <option key={order.orderId} value={order.orderId}>
                  {shopName(order.shopId)} · {order.orderId}
                  {order.work ? ` / ${order.work}` : ""}
                </option>
              ))}
            </select>
          ) : null}
          <div className="flex flex-wrap items-end gap-2">
            <div className="flex flex-col gap-1">
              <Label htmlFor={`${finding.id}-call-typed`}>Service order</Label>
              <Input
                id={`${finding.id}-call-typed`}
                value={orderId}
                onChange={(event) => setOrderId(event.target.value)}
                placeholder="D-90273"
                className="h-10 max-w-48 bg-white text-base md:text-base"
              />
            </div>
            <Button type="button" size="sm" disabled={busy || orderId.trim().length === 0} onClick={() => onDecide({ type: "move_nonpro_to_so", orderId })}>
              {deciding ? "Sending…" : "Move onto this SO"}
            </Button>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor={`${finding.id}-call-text`}>Custom instruction</Label>
          <textarea
            id={`${finding.id}-call-text`}
            value={text}
            onChange={(event) => setText(event.target.value)}
            rows={3}
            className="w-full rounded-lg border bg-white px-3 py-2 text-base"
            placeholder="Tell the operator exactly what to change in Fullbay."
          />
          <Button type="button" size="sm" className="w-fit" disabled={busy || text.trim().length === 0} onClick={() => onDecide({ type: "custom", text })}>
            {deciding ? "Sending…" : "Send instruction"}
          </Button>
        </div>

        <div className="flex flex-col items-start gap-2">
          <Button
            id={rejectButtonId}
            type="button"
            size="sm"
            variant="outline"
            disabled={busy}
            className="focus:border-amber-700 focus:ring-2 focus:ring-amber-700 focus:ring-offset-2"
            onClick={onReject}
          >
            {rejecting ? "Saving rejection…" : "Reject / leave as is"}
          </Button>
          <p className="text-sm text-muted-foreground">Leaves Fullbay unchanged. The day can sign off once nothing else is waiting.</p>
        </div>
      </div>
      {decisionError ? <p role="alert" className="text-destructive">{decisionError}</p> : null}
      {rejectError ? <p role="alert" className="text-destructive">{rejectError}</p> : null}
      <p className="text-sm text-muted-foreground">A choice other than reject sends a new line. The operator applies it and confirms it like any other edit.</p>
    </div>
  );
}

function attendanceStart(context: ReturnType<typeof managerCallContext>): string {
  return context.attendance?.start ?? context.span.start;
}
