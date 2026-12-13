import {
  tableActionIconClass,
  tableActionIconLinkClass,
  type TableColumn,
} from "@/components/Table";
import { getOrderStepLabel, type Order } from "@entities";
import { formatStoredMoneyString } from "@/utils/currency";
import { formatDateTimeShort } from "@/utils/date";
import { currencyFieldLabel } from "@/utils/masks";
import { routes } from "@routes";
import { Pencil } from "lucide-react";
import Link from "next/link";
import type { OrdersTableLookups } from "./Orders.lookups";

export const getOrdersTableColumns = (
  lookups: OrdersTableLookups,
): TableColumn<Order>[] => [
  {
    id: "sequentialId",
    header: "#",
    align: "center",
    className: "whitespace-nowrap text-center tabular-nums",
    mobile: { role: "field", label: "#" },
    render: (order) =>
      order.sequentialId != null ? String(order.sequentialId) : "—",
  },
  {
    id: "name",
    header: "Produto",
    accessorKey: "name",
    className: "min-w-[8rem] font-medium",
    mobile: { role: "title" },
  },
  {
    id: "createdAt",
    header: "Criado em",
    accessorKey: "createdAt",
    className: "whitespace-nowrap",
    mobile: { role: "subtitle" },
    cell: ({ value }) => formatDateTimeShort(String(value)),
  },
  {
    id: "client",
    header: "Cliente",
    mobile: { role: "field", label: "Cliente" },
    render: (order) => lookups.getClientName(order.clientId),
  },
  {
    id: "store",
    header: "Loja",
    mobile: { role: "field", label: "Loja" },
    render: (order) => lookups.getStoreName(order.storeId),
  },
  {
    id: "seller",
    header: "Vendedor",
    mobile: { role: "field", label: "Vendedor" },
    render: (order) => lookups.getSellerName(order.sellerId),
  },
  {
    id: "category",
    header: "Categoria",
    mobile: { role: "field", label: "Categoria" },
    render: (order) => lookups.getCategoryName(order.categoryId),
  },
  {
    id: "step",
    header: "Etapa",
    align: "center",
    className: "whitespace-nowrap text-center tabular-nums",
    mobile: { role: "field", label: "Etapa" },
    render: (order) => getOrderStepLabel(order.step),
  },
  {
    id: "totals",
    header: `${currencyFieldLabel("Prod.")} / ${currencyFieldLabel("Serv.")}`,
    mobile: { role: "field", label: "Totais" },
    render: (order) => (
      <span className="whitespace-nowrap text-sm">
        {formatStoredMoneyString(order.totalProduct)} /{" "}
        {formatStoredMoneyString(order.totalService)}
      </span>
    ),
  },
  {
    id: "actions",
    header: "Ações",
    align: "right",
    mobile: { role: "actions" },
    render: (order) => {
      const label =
        order.sequentialId != null
          ? `Editar pedido #${order.sequentialId}`
          : "Editar pedido";

      return (
        <div className="flex items-center justify-end gap-1">
          <Link
            href={routes.orders.edit(order.id)}
            className={tableActionIconLinkClass}
            aria-label={label}
          >
            <Pencil
              className={`${tableActionIconClass} text-kyowa-gold`}
              strokeWidth={1.75}
            />
          </Link>
        </div>
      );
    },
  },
];