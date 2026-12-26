import { lastDay } from "../returns/last-day.js";

/** The page of one order, as its customer sees it. */
export function orderPage(order) {
  const returns = order.arrived === null ? "It is on its way." : `You can send it back until ${lastDay(order.arrived, order.gift)}.`;
  const why = order.gift && order.arrived !== null ? "\n<p>This is a gift, so it can be sent back for longer: 60 days from arrival.</p>" : "";
  return `<!doctype html>\n<title>Order ${order.number}</title>\n<h1>Order ${order.number}</h1>\n<p>${order.item}</p>\n<p>${returns}</p>${why}\n`;
}
