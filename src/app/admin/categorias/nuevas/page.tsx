import { prisma } from "@/lib/prisma";
import { CategoryForm } from "../../category-form";

export default async function NuevaCategoriaPage() {
  const parentOptions = await prisma.category.findMany({
    where: { parentId: null },
    select: { id: true, nombre: true },
    orderBy: { orden: "asc" },
  });

  return (
    <div>
      <h1 className="text-2xl font-bold text-secondary mb-6">Nueva categoría</h1>
      <CategoryForm parentOptions={parentOptions} />
    </div>
  );
}