import { lastDay } from "../returns/last-day.js";

/** The page of one order, as its customer sees it. */
export function orderPage(order) {
  const returns = order.arrived === null ? "It is on its way." : `You can send it back until ${lastDay(order.arrived, order.gift)}.`;
  return `<!doctype html>\n<title>Order ${order.number}</title>\n<h1>Order ${order.number}</h1>\n<p>${order.item}</p>\n<p>${returns}</p>\n`;
}
