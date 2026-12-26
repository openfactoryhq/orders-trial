const DAYS = 30;
const GIFT_DAYS = 90;

/** The last day an order may be sent back. A gift counts from the day it arrived at the recipient; any other order counts from the day it arrived. All are written as 2026-03-09. */
export function lastDay(order) {
  const days = order.gift ? GIFT_DAYS : DAYS;
  const day = new Date(`${order.arrived}T00:00:00Z`);
  day.setUTCDate(day.getUTCDate() + days);
  return day.toISOString().slice(0, 10);
}
