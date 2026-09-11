"use server";

import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

const checkoutItemSchema = z.object({
  variantId: z.string(),
  cantidad: z.number().int().positive(),
  precioUnitario: z.number().int().positive(),
});

const checkoutSchema = z.object({
  nombre: z.string().min(2, "Nombre muy corto"),
  direccion: z.string().min(5, "Dirección muy corta"),
  telefono: z.string().min(7, "Teléfono inválido"),
  notas: z.string().optional(),
  items: z.array(checkoutItemSchema).min(1),
  total: z.number().int().positive(),
});

export type CheckoutFormValues = z.infer<typeof checkoutSchema>;

export async function createOrderForWhatsapp(values: CheckoutFormValues) {
  const parsed = checkoutSchema.safeParse(values);
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const session = await auth();
  const { items, ...data } = parsed.data;

  // Revalida stock disponible antes de confirmar, por si cambió desde que se agregó al carrito
  for (const item of items) {
    const variant = await prisma.variant.findUnique({ where: { id: item.variantId } });
    if (!variant || variant.stock < item.cantidad) {
      return { error: `Ya no hay suficiente stock para uno de los productos. Actualiza tu carrito.` };
    }
  }

  const order = await prisma.order.create({
    data: {
      direccion: data.direccion,
      telefono: data.telefono,
      notas: data.notas,
      total: data.total,
      userId: session?.user?.id,
      items: {
        create: items.map((item) => ({
          variantId: item.variantId,
          cantidad: item.cantidad,
          precioUnitario: item.precioUnitario,
        })),
      },
    },
  });

  return { success: true, orderId: order.id };
}

export async function claimGuestOrder(orderId: string) {
  const session = await auth();
  if (!session?.user?.id) return { error: "No hay sesión activa" };

  const order = await prisma.order.findUnique({ where: { id: orderId } });
  if (!order) return { error: "Pedido no encontrado" };
  if (order.userId) return { error: "Este pedido ya está asociado a una cuenta" };

  await prisma.order.update({
    where: { id: orderId },
    data: { userId: session.user.id },
  });

  return { success: true };
}