import type { Order, OrderHistoryItem } from "@entities";

export function buildOrderHistoryItems(
  order: Order | undefined,
): OrderHistoryItem[] {
  if (!order) {
    return [];
  }

  const entries: OrderHistoryItem[] = [...(order.history ?? [])];

  if (!entries.some((entry) => entry.action === "create")) {
    entries.push({
      action: "create",
      createdAt: order.createdAt,
    });
  }

  return entries.sort(
    (a, b) =>
      new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
  );
}