import { useApi } from "@/api/api.hook";
import {
  ordersQueryKeys,
  useInvalidateOrdersQuery,
} from "@/api/Orders/orders.query";
import { useUsersQuery } from "@/api/Users/users.query";
import { useClientStoreArchitectLookups } from "@/hooks/useClientStoreArchitectLookups";
import { useProductCategories } from "@/hooks/useProductCategories";
import { buildOrdersLookups } from "../Orders.lookups";
import { buildOrderHistoryItems } from "./buildOrderHistoryItems";
import { routes } from "@routes";
import type { Order, OrderHistoryItem, OrderObsItem } from "@entities";
import { clampOrderStep, ORDER_STEP_MIN } from "@entities";
import { getSessionUser } from "@/utils";
import { useFormik } from "formik";
import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  emptyOrderFormValues,
  orderValidationSchema,
  type OrderFormSchema,
} from "./UpsertOrder.schema";
import {
  formValuesToCreateOrderDTO,
  formValuesToUpdateOrderDTO,
  orderToFormValues,
} from "./UpsertOrder.transform";

type UseUpsertOrderLogicParams = {
  order?: Order;
  listHref?: string;
};

function buildCreateInitialValues(
  sellerOptions: { value: string; label: string }[],
): OrderFormSchema {
  const sessionUserId = getSessionUser()?.id ?? "";
  const sellerDefault = sellerOptions.some(
    (option) => option.value === sessionUserId,
  )
    ? sessionUserId
    : "";

  return {
    ...emptyOrderFormValues,
    sellerId: sellerDefault,
  };
}

export function useUpsertOrderLogic({
  order,
  listHref = routes.orders.href,
}: UseUpsertOrderLogicParams) {
  const { ordersApi } = useApi();
  const invalidateOrders = useInvalidateOrdersQuery();
  const queryClient = useQueryClient();
  const router = useRouter();
  const { clients, stores, lookups: clientStoreLookups } =
    useClientStoreArchitectLookups();
  const { data: users = [] } = useUsersQuery();
  const { categories } = useProductCategories();

  const historyLookups = useMemo(
    () => buildOrdersLookups(clientStoreLookups, users, categories),
    [clientStoreLookups, users, categories],
  );

  const navigateBack = useCallback(() => {
    router.push(listHref);
  }, [router, listHref]);

  const storeOptions = useMemo(
    () =>
      stores.map((store) => ({
        value: store.id,
        label: store.name,
      })),
    [stores],
  );

  const sellerOptions = useMemo(
    () =>
      users
        .filter((user) => user.active !== false)
        .sort((a, b) => a.name.localeCompare(b.name, "pt-BR"))
        .map((user) => ({
          value: user.id,
          label: user.name,
        })),
    [users],
  );

  const [formSeed, setFormSeed] = useState<Order | undefined>(order);
  const [currentStep, setCurrentStep] = useState(
    order?.step ?? ORDER_STEP_MIN,
  );
  const [isSavingObservation, setIsSavingObservation] = useState(false);
  const [isSavingStep, setIsSavingStep] = useState(false);
  const [observations, setObservations] = useState<OrderObsItem[]>(
    order?.obs ?? [],
  );
  const [orderHistory, setOrderHistory] = useState<OrderHistoryItem[]>(
    order?.history ?? [],
  );

  useEffect(() => {
    if (!order?.id) {
      return;
    }
    setFormSeed(order);
    setCurrentStep(order.step);
    setObservations(order.obs ?? []);
    setOrderHistory(order.history ?? []);
  }, [order?.id]);

  const editInitialValues = useMemo(
    () => (formSeed ? orderToFormValues(formSeed) : null),
    [formSeed],
  );

  const createInitialValues = useMemo(
    () => buildCreateInitialValues(sellerOptions),
    [sellerOptions],
  );

  const initialValues = editInitialValues ?? createInitialValues;

  const clientDisplayValue = useMemo(() => {
    const clientId = formSeed?.clientId ?? initialValues.clientId;
    if (!clientId) {
      return "";
    }
    return clients.find((client) => client.id === clientId)?.name ?? "";
  }, [formSeed, clients, initialValues.clientId]);

  const applyOrderSideEffects = useCallback(
    (updated: Order, options?: { syncFormSeed?: boolean }) => {
      setCurrentStep(updated.step);
      setObservations(updated.obs);
      setOrderHistory(updated.history);
      if (options?.syncFormSeed) {
        setFormSeed(updated);
      }
      queryClient.setQueryData(ordersQueryKeys.detail(updated.id), updated);
    },
    [queryClient],
  );

  const onSubmit = useCallback(
    (values: OrderFormSchema) => {
      if (order) {
        const payload = formValuesToUpdateOrderDTO(values);
        ordersApi.update(order.id, payload).then((updated) => {
          invalidateOrders();
          applyOrderSideEffects(updated, { syncFormSeed: true });
        });
      } else {
        const payload = formValuesToCreateOrderDTO(values);
        ordersApi.create(payload).then(() => {
          invalidateOrders();
          navigateBack();
        });
      }
    },
    [order, ordersApi, invalidateOrders, applyOrderSideEffects, navigateBack],
  );

  const formik = useFormik<OrderFormSchema>({
    enableReinitialize: true,
    initialValues,
    validationSchema: orderValidationSchema,
    onSubmit,
  });

  const changeOrderStep = useCallback(
    async (nextStep: number) => {
      if (!order) {
        return;
      }

      const step = clampOrderStep(nextStep);
      if (step === currentStep) {
        return;
      }

      const previousStep = currentStep;
      setCurrentStep(step);
      setIsSavingStep(true);
      try {
        const updated = await ordersApi.updateStep(order.id, { step });
        invalidateOrders();
        applyOrderSideEffects(updated);
        await formik.setFieldValue("newObsText", "");
      } catch (error) {
        setCurrentStep(previousStep);
        throw error;
      } finally {
        setIsSavingStep(false);
      }
    },
    [
      order,
      currentStep,
      ordersApi,
      invalidateOrders,
      applyOrderSideEffects,
      formik,
    ],
  );

  const saveObservation = useCallback(async () => {
    if (!order) {
      return;
    }

    const text = formik.values.newObsText.trim();
    if (!text) {
      return;
    }

    setIsSavingObservation(true);
    try {
      const updated = await ordersApi.appendObservation(order.id, {
        text,
        step: currentStep,
      });
      invalidateOrders();
      applyOrderSideEffects(updated);
      await formik.setFieldValue("newObsText", "");
    } finally {
      setIsSavingObservation(false);
    }
  }, [
    order,
    currentStep,
    ordersApi,
    invalidateOrders,
    applyOrderSideEffects,
    formik,
  ]);

  const orderForDisplay = useMemo(() => {
    if (!formSeed) {
      return undefined;
    }
    return {
      ...formSeed,
      step: currentStep,
      obs: observations,
      history: orderHistory,
    };
  }, [formSeed, currentStep, observations, orderHistory]);

  const historyItems = useMemo(
    () => buildOrderHistoryItems(orderForDisplay),
    [orderForDisplay],
  );

  return {
    formik,
    saveObservation,
    changeOrderStep,
    isSavingObservation,
    isSavingStep,
    orderForDisplay,
    historyLookups,
    historyItems,
    storeOptions,
    sellerOptions,
    clientDisplayValue,
    navigateBack,
    listHref,
    title: order ? "Editar pedido" : "Novo pedido",
    backLabel: "Voltar aos pedidos",
    order: formSeed,
  };
}