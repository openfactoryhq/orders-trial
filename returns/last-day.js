const DAYS = 30;

/** The last day an order may be sent back, from the day it arrived. Both are written as 2026-03-09. */
export function lastDay(arrived) {
  const day = new Date(`${arrived}T00:00:00Z`);
  day.setUTCDate(day.getUTCDate() + DAYS);
  return day.toISOString().slice(0, 10);
}
