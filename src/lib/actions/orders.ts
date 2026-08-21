"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";

const ESTADOS_VALIDOS = ["PENDIENTE", "CONFIRMADO", "ENVIADO", "ENTREGADO", "CANCELADO"] as const;

export async function updateOrderStatus(orderId: string, estado: string) {
  if (!ESTADOS_VALIDOS.includes(estado as (typeof ESTADOS_VALIDOS)[number])) {
    return { error: "Estado inválido" };
  }

  await prisma.order.update({
    where: { id: orderId },
    data: { estado: estado as (typeof ESTADOS_VALIDOS)[number] },
  });

  revalidatePath("/admin/pedidos");
  return { success: true };
}