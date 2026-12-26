const DAYS = 30;
const GIFT_DAYS = 60;

/**
 * The last day an order may be sent back, from the day it arrived. Both are written as 2026-03-09.
 * Gift returns get 60 days; everything else gets 30.
 */
export function lastDay(arrived, gift = false) {
  const days = gift ? GIFT_DAYS : DAYS;
  const day = new Date(`${arrived}T00:00:00Z`);
  day.setUTCDate(day.getUTCDate() + days);
  return day.toISOString().slice(0, 10);
}
