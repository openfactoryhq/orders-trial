const DAYS = 30;
const GIFT_DAYS = 90;

/** The last day an order may be sent back: 30 days from the day it arrived, or 90 days for a gift. `arrived` is the delivery date, written as 2026-03-09. */
export function lastDay(order) {
  const days = order.gift ? GIFT_DAYS : DAYS;
  const day = new Date(`${order.arrived}T00:00:00Z`);
  day.setUTCDate(day.getUTCDate() + days);
  return day.toISOString().slice(0, 10);
}
