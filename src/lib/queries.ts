import { prisma } from "@/lib/prisma";

export async function getCategories() {
  return prisma.category.findMany({
    orderBy: { orden: "asc" },
  });
}

export async function getFeaturedProducts() {
  return prisma.product.findMany({
    where: { destacado: true, activo: true },
    include: {
      images: { orderBy: { orden: "asc" }, take: 1 },
      variants: { orderBy: { precio: "asc" }, take: 1 },
      category: true,
    },
    orderBy: { createdAt: "desc" },
  });
}

export async function getCategoryWithProducts(slug: string) {
  return prisma.category.findUnique({
    where: { slug },
    include: {
      products: {
        where: { activo: true },
        include: {
          images: { orderBy: { orden: "asc" }, take: 1 },
          variants: { orderBy: { precio: "asc" }, take: 1 },
        },
        orderBy: { createdAt: "desc" },
      },
    },
  });
}

export async function getProductBySlug(slug: string) {
  return prisma.product.findUnique({
    where: { slug, activo: true },
    include: {
      images: { orderBy: { orden: "asc" } },
      variants: { orderBy: { precio: "asc" } },
      category: true,
    },
  });
}