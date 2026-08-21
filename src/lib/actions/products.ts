"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { productSchema, type ProductFormValues } from "@/lib/schemas/product";



export async function createProduct(values: ProductFormValues) {
  const parsed = productSchema.safeParse(values);
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const { images, variants, ...data } = parsed.data;

  const existente = await prisma.product.findUnique({ where: { slug: data.slug } });
  if (existente) return { error: "Ya existe un producto con ese slug" };

  await prisma.product.create({
    data: {
      ...data,
      images: { create: images.map((img, i) => ({ url: img.url, orden: i })) },
      variants: { create: variants },
    },
  });

  revalidatePath("/admin/productos");
  return { success: true };
}

export async function updateProduct(id: string, values: ProductFormValues) {
  const parsed = productSchema.safeParse(values);
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const { images, variants, ...data } = parsed.data;

  const existente = await prisma.product.findFirst({
    where: { slug: data.slug, NOT: { id } },
  });
  if (existente) return { error: "Ya existe otro producto con ese slug" };

  // Reemplaza imágenes y variantes por completo (más simple y confiable que
  // intentar hacer un diff fino de qué se agregó/quitó/editó)
  await prisma.$transaction([
    prisma.image.deleteMany({ where: { productId: id } }),
    prisma.variant.deleteMany({ where: { productId: id } }),
    prisma.product.update({
      where: { id },
      data: {
        ...data,
        images: { create: images.map((img, i) => ({ url: img.url, orden: i })) },
        variants: { create: variants },
      },
    }),
  ]);

  revalidatePath("/admin/productos");
  return { success: true };
}

export async function deleteProduct(id: string) {
  const orderItemCount = await prisma.orderItem.count({
    where: { variant: { productId: id } },
  });
  if (orderItemCount > 0) {
    return { error: "No puedes borrar: este producto tiene pedidos asociados" };
  }

  await prisma.product.delete({ where: { id } });
  revalidatePath("/admin/productos");
  return { success: true };
}