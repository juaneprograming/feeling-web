import { prisma } from "@/lib/prisma";
import { ProductForm } from "../../product-form";

export default async function NuevoProductoPage() {
  const categoryOptions = await prisma.category.findMany({
    orderBy: [{ parentId: "asc" }, { orden: "asc" }],
    select: { id: true, nombre: true, parent: { select: { nombre: true } } },
  });

  return (
    <div>
      <h1 className="text-2xl font-bold text-secondary mb-6">Nuevo producto</h1>
      <ProductForm categoryOptions={categoryOptions} />
    </div>
  );
}