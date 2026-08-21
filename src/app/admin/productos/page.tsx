import Link from "next/link";
import { Plus } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatCOP } from "@/lib/format";
import { DeleteProductButton } from "../delete-product-button";

export default async function AdminProductosPage() {
  const products = await prisma.product.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      category: true,
      variants: { orderBy: { precio: "asc" }, take: 1 },
      _count: { select: { variants: true } },
    },
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-secondary">Productos</h1>
        <Button asChild>
          <Link href="/admin/productos/nuevo">
            <Plus size={16} className="mr-2" /> Nuevo producto
          </Link>
        </Button>
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Nombre</TableHead>
            <TableHead>Categoría</TableHead>
            <TableHead>Desde</TableHead>
            <TableHead>Variantes</TableHead>
            <TableHead>Estado</TableHead>
            <TableHead className="text-right">Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {products.map((product) => (
            <TableRow key={product.id}>
              <TableCell className="font-medium">{product.nombre}</TableCell>
              <TableCell className="text-muted-foreground">{product.category.nombre}</TableCell>
              <TableCell>{formatCOP(product.variants[0]?.precio ?? 0)}</TableCell>
              <TableCell>{product._count.variants}</TableCell>
              <TableCell>
                <div className="flex gap-1">
                  {product.activo ? (
                    <Badge variant="outline" className="text-accent border-accent">Activo</Badge>
                  ) : (
                    <Badge variant="outline" className="text-muted-foreground">Inactivo</Badge>
                  )}
                  {product.destacado && <Badge>Destacado</Badge>}
                </div>
              </TableCell>
              <TableCell className="text-right space-x-2">
                <Button asChild variant="outline" size="sm">
                  <Link href={`/admin/productos/${product.id}`}>Editar</Link>
                </Button>
                <DeleteProductButton id={product.id} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}