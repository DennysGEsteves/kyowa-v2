import {
  getOrderStepLabel,
  orderHistoryActionLabels,
  type OrderHistoryAction,
  type OrderHistoryDataField,
  type OrderHistoryFieldChange,
  type OrderHistoryItem,
  type OrderHistoryStoredValue,
} from "@entities";
import { formatStoredMoneyString } from "@/utils/currency";
import type { OrdersTableLookups } from "../../../Orders.lookups";

const orderHistoryFieldLabels: Record<OrderHistoryDataField, string> = {
  name: "Produto",
  application: "Aplicações",
  categoryId: "Categoria",
  clientId: "Cliente",
  storeId: "Loja",
  sellerId: "Vendedor",
  saleId: "Venda",
  totalService: "Total serviços",
  totalProduct: "Total produtos",
};

function formatScalarValue(
  field: OrderHistoryDataField,
  value: OrderHistoryStoredValue,
  lookups: OrdersTableLookups,
): string {
  if (value === null || value === undefined) {
    return "—";
  }

  if (Array.isArray(value)) {
    const items = value.map((item) => item.trim()).filter(Boolean);
    return items.length > 0 ? items.join(", ") : "—";
  }

  const text = String(value).trim();
  if (!text) {
    return "—";
  }

  switch (field) {
    case "clientId":
      return lookups.getClientName(text);
    case "storeId":
      return lookups.getStoreName(text);
    case "sellerId":
      return lookups.getSellerName(text);
    case "categoryId":
      return lookups.getCategoryName(text);
    case "totalService":
    case "totalProduct":
      return formatStoredMoneyString(text);
    case "saleId":
      return text;
    default:
      return text;
  }
}

function formatFieldChangeLine(
  change: OrderHistoryFieldChange,
  lookups: OrdersTableLookups,
): string {
  const label = orderHistoryFieldLabels[change.field] ?? change.field;
  const previous = formatScalarValue(change.field, change.previous, lookups);
  const next = formatScalarValue(change.field, change.next, lookups);
  return `${label}: ${previous} → ${next}`;
}

function formatStepDetail(
  fromStep: number | undefined,
  toStep: number | undefined,
): string {
  if (toStep == null) {
    return "Etapa atualizada";
  }

  const toLabel = `${getOrderStepLabel(toStep)} (${toStep})`;

  if (fromStep == null || fromStep === toStep) {
    return `Nova etapa: ${toLabel}`;
  }

  const fromLabel = `${getOrderStepLabel(fromStep)} (${fromStep})`;
  return `${fromLabel} → ${toLabel}`;
}

export function getOrderHistoryTitle(entry: OrderHistoryItem): string {
  const action = entry.action as OrderHistoryAction;
  return orderHistoryActionLabels[action] ?? entry.action;
}

export function formatOrderHistoryDetails(
  entry: OrderHistoryItem,
  lookups: OrdersTableLookups,
): string[] {
  const action = entry.action as OrderHistoryAction;
  const data = entry.data;

  switch (action) {
    case "create":
      return ["Pedido criado"];
    case "step":
      return [formatStepDetail(data?.fromStep, data?.toStep)];
    case "update": {
      const changes = data?.changes;
      if (changes?.length) {
        return changes.map((change) => formatFieldChangeLine(change, lookups));
      }
      const fields = data?.fields;
      if (fields?.length) {
        const labels = fields.map(
          (field) => orderHistoryFieldLabels[field] ?? field,
        );
        return [`Campos alterados: ${labels.join(", ")}`];
      }
      return [];
    }
    case "observation": {
      if (data?.observationStep == null) {
        return ["Registro de observação"];
      }
      return [
        `Etapa ${getOrderStepLabel(data.observationStep)} (${data.observationStep})`,
      ];
    }
    case "sale":
      return ["Venda vinculada ao pedido"];
    case "delete":
      return ["Pedido excluído"];
    default:
      return [];
  }
}