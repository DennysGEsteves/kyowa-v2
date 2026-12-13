import type { CreateOrderDTO, UpdateOrderDTO } from "@/api/Orders";
import type { Order } from "@entities";
import {
  formMoneyValueToStoredString,
  storedMoneyStringToFormValue,
} from "@/utils/currency";
import type { OrderFormSchema } from "./UpsertOrder.schema";

export function orderToFormValues(order: Order): OrderFormSchema {
  return {
    name: order.name,
    application: [...order.application],
    categoryId: order.categoryId,
    clientId: order.clientId,
    storeId: order.storeId,
    sellerId: order.sellerId,
    step: String(order.step),
    totalService: storedMoneyStringToFormValue(order.totalService),
    totalProduct: storedMoneyStringToFormValue(order.totalProduct),
    newObsText: "",
  };
}

export function formValuesToCreateOrderDTO(
  values: OrderFormSchema,
): CreateOrderDTO {
  return {
    name: values.name.trim(),
    application: values.application.map((item) => item.trim()).filter(Boolean),
    categoryId: values.categoryId,
    clientId: values.clientId,
    storeId: values.storeId,
    sellerId: values.sellerId,
    step: Number(values.step),
    totalService: formMoneyValueToStoredString(values.totalService),
    totalProduct: formMoneyValueToStoredString(values.totalProduct),
  };
}

export function formValuesToUpdateOrderDTO(
  values: OrderFormSchema,
): UpdateOrderDTO {
  return {
    name: values.name.trim(),
    application: values.application.map((item) => item.trim()).filter(Boolean),
    categoryId: values.categoryId,
    clientId: values.clientId,
    storeId: values.storeId,
    sellerId: values.sellerId,
    totalService: formMoneyValueToStoredString(values.totalService),
    totalProduct: formMoneyValueToStoredString(values.totalProduct),
  };
}