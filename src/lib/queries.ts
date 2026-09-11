import { prisma } from "@/lib/prisma";

export async function getCategories() {
  return prisma.category.findMany({
    where: { parentId: null },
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

export async function getHeroImages() {
  const images = await prisma.image.findMany({
    where: { product: { activo: true } },
    orderBy: { product: { createdAt: "desc" } },
    take: 6,
    select: { id: true, url: true },
  });
  return images;
}

export async function getCategoriesWithProducts(limitPorCategoria = 8) {
  const categories = await prisma.category.findMany({
    orderBy: { orden: "asc" },
    include: {
      products: {
        where: { activo: true },
        take: limitPorCategoria,
        orderBy: { createdAt: "desc" },
        include: {
          images: { orderBy: { orden: "asc" }, take: 1 },
          variants: { orderBy: { precio: "asc" }, take: 1 },
        },
      },
    },
  });

  // Solo devolvemos categorías que ya tienen al menos un producto
  return categories.filter((c) => c.products.length > 0);
}

export async function getSubcategory(parentSlug: string, subSlug: string) {
  const subcategory = await prisma.category.findFirst({
    where: { slug: subSlug, parent: { slug: parentSlug } },
    include: {
      parent: true,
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

  if (!subcategory) return null;

  // Agrupa los productos por género (Animación, Clásicos, Acción...)
  const grupos = new Map<string, typeof subcategory.products>();
  for (const product of subcategory.products) {
    const key = product.genero ?? "Otros";
    if (!grupos.has(key)) grupos.set(key, []);
    grupos.get(key)!.push(product);
  }

  return {
    ...subcategory,
    gruposPorGenero: Array.from(grupos.entries()).map(([genero, products]) => ({
      genero,
      products,
    })),
  };
}

export async function getCategoryWithChildren(slug: string) {
  return prisma.category.findUnique({
    where: { slug },
    include: {
      children: { orderBy: { orden: "asc" } },
    },
  });
}

//pedidos
export async function getOrdersByUserId(userId: string) {
  return prisma.order.findMany({
    where: { userId },
    include: {
      items: {
        include: {
          variant: {
            include: {
              product: {
                include: {
                  images: { orderBy: { orden: "asc" }, take: 1 },
                },
              },
            },
          },
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });
}


// busqueda 

export async function searchProducts(query: string) {
  if (!query.trim()) return [];

  return prisma.product.findMany({
    where: {
      activo: true,
      nombre: { contains: query, mode: "insensitive" },
    },
    include: {
      images: { orderBy: { orden: "asc" }, take: 1 },
      variants: { orderBy: { precio: "asc" }, take: 1 },
      category: true,
    },
    take: 24,
  });
}

export async function getPersonalizationTemplates() {
  return prisma.personalizationTemplate.findMany({
    where: { activo: true },
    orderBy: { orden: "asc" },
  });
}

//traer plantilla por slug 
export async function getTemplateBySlug(slug: string) {
  return prisma.personalizationTemplate.findUnique({
    where: { slug, activo: true },
  });
}

export async function getRelatedTemplates(excludeId: string, take = 4) {
  return prisma.personalizationTemplate.findMany({
    where: { activo: true, NOT: { id: excludeId } },
    orderBy: { orden: "asc" },
    take,
  });
}

export async function getDashboardStats() {
  const now = new Date();
  const seisAtras = new Date(now.getFullYear(), now.getMonth() - 5, 1);

  const [orders, pendientes, usuariosEsteMes, topVariantes] = await Promise.all([
    prisma.order.findMany({
      where: { createdAt: { gte: seisAtras }, estado: { not: "CANCELADO" } },
      select: { total: true, createdAt: true },
    }),
    prisma.order.count({ where: { estado: "PENDIENTE" } }),
    prisma.user.count({
      where: { createdAt: { gte: new Date(now.getFullYear(), now.getMonth(), 1) } },
    }),
    prisma.orderItem.groupBy({
      by: ["variantId"],
      _sum: { cantidad: true },
      orderBy: { _sum: { cantidad: "desc" } },
      take: 5,
    }),
  ]);

  // Agrupa ventas por mes (últimos 6 meses)
  const ventasPorMes = new Map<string, number>();
  for (let i = 5; i >= 0; i--) {
    const fecha = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const key = fecha.toLocaleDateString("es-CO", { month: "short", year: "2-digit" });
    ventasPorMes.set(key, 0);
  }
  for (const order of orders) {
    const key = order.createdAt.toLocaleDateString("es-CO", { month: "short", year: "2-digit" });
    if (ventasPorMes.has(key)) {
      ventasPorMes.set(key, (ventasPorMes.get(key) ?? 0) + order.total);
    }
  }

  const totalVentas = orders.reduce((sum, o) => sum + o.total, 0);
  const ticketPromedio = orders.length > 0 ? Math.round(totalVentas / orders.length) : 0;

  // Trae los nombres de los productos más vendidos
  const topProductos = await Promise.all(
    topVariantes.map(async (v) => {
      const variant = await prisma.variant.findUnique({
        where: { id: v.variantId },
        include: { product: true },
      });
      return { nombre: variant?.product.nombre ?? "—", cantidad: v._sum.cantidad ?? 0 };
    })
  );

  return {
    ventasPorMes: Array.from(ventasPorMes.entries()).map(([mes, total]) => ({ mes, total })),
    totalVentas,
    ticketPromedio,
    pendientes,
    usuariosEsteMes,
    topProductos,
  };
}