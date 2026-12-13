import type { ProductLookup, User } from "@entities";
import type { ClientStoreArchitectLookups } from "@/hooks/useClientStoreArchitectLookups";
import { buildSalesLookups, type SalesTableLookups } from "../Sales/Sales.lookups";

export type OrdersTableLookups = SalesTableLookups & {
  getCategoryName: (id: string | undefined) => string;
};

export function buildOrdersLookups(
  base: ClientStoreArchitectLookups,
  users: User[],
  categories: ProductLookup[],
): OrdersTableLookups {
  const salesLookups = buildSalesLookups(base, users);
  const categoryById = new Map(categories.map((item) => [item.id, item.name]));

  return {
    ...salesLookups,
    getCategoryName: (id) => (id ? (categoryById.get(id) ?? "—") : "—"),
  };
}