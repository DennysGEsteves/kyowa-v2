"use client";

import { useOrderDetailQuery } from "@/api/Orders/orders.query";
import { AdminFormLoading, AdminFormNotFound } from "@/components/Form";
import { routes } from "@routes";
import { useParams } from "next/navigation";
import { UpsertOrderForm } from "./components/Form/UpsertOrderForm";

export function UpsertOrderView() {
  const params = useParams();
  const id = params.id as string | undefined;

  const {
    data: order,
    isLoading,
    isError,
  } = useOrderDetailQuery(id ?? null, {
    enabled: Boolean(id),
  });

  if (!id) {
    return <UpsertOrderForm />;
  }

  if (isLoading) {
    return <AdminFormLoading />;
  }

  if (isError || !order) {
    return (
      <AdminFormNotFound
        backHref={routes.orders.href}
        backLabel="Voltar aos pedidos"
        message="Pedido não encontrado."
      />
    );
  }

  return <UpsertOrderForm order={order} />;
}