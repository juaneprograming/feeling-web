import Link from "next/link";
import { Plus } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { DeleteCategoryButton } from "../delete-category-button";

export default async function AdminCategoriasPage() {
  const categories = await prisma.category.findMany({
    orderBy: [{ parentId: "asc" }, { orden: "asc" }],
    include: { parent: true, _count: { select: { products: true } } },
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-secondary">Categorías</h1>
        <Button asChild>
          <Link href="/admin/categorias/nueva">
            <Plus size={16} className="mr-2" /> Nueva categoría
          </Link>
        </Button>
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Nombre</TableHead>
            <TableHead>Slug</TableHead>
            <TableHead>Tipo</TableHead>
            <TableHead>Padre</TableHead>
            <TableHead>Productos</TableHead>
            <TableHead className="text-right">Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {categories.map((category) => (
            <TableRow key={category.id}>
              <TableCell className="font-medium">{category.nombre}</TableCell>
              <TableCell className="text-muted-foreground">{category.slug}</TableCell>
              <TableCell>{category.tipo}</TableCell>
              <TableCell className="text-muted-foreground">
                {category.parent?.nombre ?? "—"}
              </TableCell>
              <TableCell>{category._count.products}</TableCell>
              <TableCell className="text-right space-x-2">
                <Button asChild variant="outline" size="sm">
                  <Link href={`/admin/categorias/${category.id}`}>Editar</Link>
                </Button>
                <DeleteCategoryButton id={category.id} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}