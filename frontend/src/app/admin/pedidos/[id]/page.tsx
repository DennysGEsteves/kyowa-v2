"use client";

import { AdminPageShell } from "@/app/(layout)/PageShell";
import { UpsertOrderView } from "@/views/Admin/Comercial/Orders/UpsertOrder";

export default function EditarPedidoPage() {
  return (
    <AdminPageShell title="Editar pedido">
      <UpsertOrderView />
    </AdminPageShell>
  );
}