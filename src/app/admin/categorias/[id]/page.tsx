import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { CategoryForm } from "../../category-form";

export default async function EditarCategoriaPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const [category, parentOptions] = await Promise.all([
    prisma.category.findUnique({ where: { id } }),
    prisma.category.findMany({
      where: { parentId: null },
      select: { id: true, nombre: true },
      orderBy: { orden: "asc" },
    }),
  ]);

  if (!category) notFound();

  return (
    <div>
      <h1 className="text-2xl font-bold text-secondary mb-6">Editar categoría</h1>
      <CategoryForm
        categoryId={category.id}
        parentOptions={parentOptions}
        defaultValues={{
          nombre: category.nombre,
          slug: category.slug,
          tipo: category.tipo,
          imagenUrl: category.imagenUrl ?? "",
          orden: category.orden,
          parentId: category.parentId ?? "",
        }}
      />
    </div>
  );
}