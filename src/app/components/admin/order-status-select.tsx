"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { updateOrderStatus } from "@/lib/actions/orders";

const ESTADO_LABELS: Record<string, string> = {
  PENDIENTE: "Pendiente",
  CONFIRMADO: "Confirmado",
  ENVIADO: "Enviado",
  ENTREGADO: "Entregado",
  CANCELADO: "Cancelado",
};

export function OrderStatusSelect({ orderId, estadoActual }: { orderId: string; estadoActual: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

async function handleChange(nuevoEstado: string | null) {
  if (!nuevoEstado) return;

  setLoading(true);
  const resultado = await updateOrderStatus(orderId, nuevoEstado);
  setLoading(false);

  if (resultado.error) {
    alert(resultado.error);
    return;
  }

  router.refresh();
}

  return (
    <Select value={estadoActual} onValueChange={handleChange} disabled={loading}>
      <SelectTrigger className="w-36">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {Object.entries(ESTADO_LABELS).map(([value, label]) => (
          <SelectItem key={value} value={value}>{label}</SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}