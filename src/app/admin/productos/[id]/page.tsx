import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { ProductForm } from "../../product-form";

export default async function EditarProductoPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const [product, categoryOptions] = await Promise.all([
    prisma.product.findUnique({
      where: { id },
      include: {
        images: { orderBy: { orden: "asc" } },
        variants: true,
      },
    }),
    prisma.category.findMany({
      orderBy: [{ parentId: "asc" }, { orden: "asc" }],
      select: { id: true, nombre: true, parent: { select: { nombre: true } } },
    }),
  ]);

  if (!product) notFound();

  return (
    <div>
      <h1 className="text-2xl font-bold text-secondary mb-6">Editar producto</h1>
      <ProductForm
        productId={product.id}
        categoryOptions={categoryOptions}
        defaultValues={{
          nombre: product.nombre,
          slug: product.slug,
          descripcion: product.descripcion ?? "",
          genero: product.genero ?? "",
          categoryId: product.categoryId,
          activo: product.activo,
          destacado: product.destacado,
          images: product.images.map((img) => ({ url: img.url })),
          variants: product.variants.map((v) => ({
            tamano: v.tamano,
            precio: v.precio,
            precioOferta: v.precioOferta,
            stock: v.stock,
          })),
        }}
      />
    </div>
  );
}