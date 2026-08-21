"use server";


import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { categorySchema, type CategoryFormValues } from "@/lib/schemas/category";


export async function createCategory(values: CategoryFormValues) {
  const parsed = categorySchema.safeParse(values);
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const { parentId, imagenUrl, ...data } = parsed.data;

  const existente = await prisma.category.findUnique({ where: { slug: data.slug } });
  if (existente) return { error: "Ya existe una categoría con ese slug" };

  await prisma.category.create({
    data: {
      ...data,
      imagenUrl: imagenUrl || null,
      parentId: parentId || null,
    },
  });

  revalidatePath("/admin/categorias");
  return { success: true };
}

export async function updateCategory(id: string, values: CategoryFormValues) {
  const parsed = categorySchema.safeParse(values);
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const { parentId, imagenUrl, ...data } = parsed.data;

  const existente = await prisma.category.findFirst({
    where: { slug: data.slug, NOT: { id } },
  });
  if (existente) return { error: "Ya existe otra categoría con ese slug" };

  await prisma.category.update({
    where: { id },
    data: {
      ...data,
      imagenUrl: imagenUrl || null,
      parentId: parentId || null,
    },
  });

  revalidatePath("/admin/categorias");
  return { success: true };
}

export async function deleteCategory(id: string) {
  const productCount = await prisma.product.count({ where: { categoryId: id } });
  if (productCount > 0) {
    return { error: `No puedes borrar: tiene ${productCount} producto(s) asociado(s)` };
  }

  const childrenCount = await prisma.category.count({ where: { parentId: id } });
  if (childrenCount > 0) {
    return { error: `No puedes borrar: tiene ${childrenCount} subcategoría(s)` };
  }

  await prisma.category.delete({ where: { id } });
  revalidatePath("/admin/categorias");
  return { success: true };
}