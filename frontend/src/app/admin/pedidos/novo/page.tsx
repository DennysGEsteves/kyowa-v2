"use client";

import { AdminPageShell } from "@/app/(layout)/PageShell";
import { UpsertOrderView } from "@/views/Admin/Comercial/Orders/UpsertOrder";

export default function NovoPedidoPage() {
  return (
    <AdminPageShell title="Novo pedido">
      <UpsertOrderView />
    </AdminPageShell>
  );
}