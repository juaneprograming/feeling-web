import { prisma } from "@/lib/prisma";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatCOP } from "@/lib/format";
import { OrderStatusSelect } from "@/app/components/admin/order-status-select";

export default async function AdminPedidosPage() {
  const orders = await prisma.order.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      user: true,
      items: { include: { variant: { include: { product: true } } } },
    },
  });

  return (
    <div>
      <h1 className="text-2xl font-bold text-secondary mb-6">Pedidos</h1>

      {orders.length === 0 ? (
        <p className="text-muted-foreground">Todavía no hay pedidos.</p>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Pedido</TableHead>
              <TableHead>Cliente</TableHead>
              <TableHead>Fecha</TableHead>
              <TableHead>Items</TableHead>
              <TableHead>Total</TableHead>
              <TableHead>Estado</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orders.map((order) => (
              <TableRow key={order.id}>
                <TableCell className="font-medium">
                  #{order.id.slice(-8).toUpperCase()}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {order.user?.nombre ?? order.user?.email ?? "Invitado"}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {new Intl.DateTimeFormat("es-CO", { dateStyle: "short" }).format(order.createdAt)}
                </TableCell>
                <TableCell>{order.items.length}</TableCell>
                <TableCell className="font-medium">{formatCOP(order.total)}</TableCell>
                <TableCell>
                  <OrderStatusSelect orderId={order.id} estadoActual={order.estado} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </div>
  );
}