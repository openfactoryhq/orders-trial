const DAYS = 30;
const GIFT_DAYS = 60;

/** The last day an order may be sent back, from the day it arrived. Gifts get 60 days, everything else 30. Both are written as 2026-03-09. */
export function lastDay(arrived, gift = false) {
  const day = new Date(`${arrived}T00:00:00Z`);
  day.setUTCDate(day.getUTCDate() + (gift ? GIFT_DAYS : DAYS));
  return day.toISOString().slice(0, 10);
}
