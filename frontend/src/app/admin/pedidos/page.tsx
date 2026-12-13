"use client";

import { AdminPageShell } from "@/app/(layout)/PageShell";
import { OrdersView } from "@/views/Admin/Comercial/Orders";

export default function PedidosPage() {
  return (
    <AdminPageShell title="Pedidos">
      <OrdersView />
    </AdminPageShell>
  );
}