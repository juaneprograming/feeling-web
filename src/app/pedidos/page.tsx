import Link from "next/link";
import Image from "next/image";
import { Package } from "lucide-react";
import { auth } from "@/auth";
import { getOrdersByUserId } from "@/lib/queries";
import { formatCOP } from "@/lib/format";
import { Badge } from "@/components/ui/badge";
import { redirect } from "next/navigation";

const ESTADO_LABELS: Record<string, string> = {
  PENDIENTE: "Pendiente",
  CONFIRMADO: "Confirmado",
  ENVIADO: "Enviado",
  ENTREGADO: "Entregado",
  CANCELADO: "Cancelado",
};

export default async function PedidosPage() {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/login?callbackUrl=/pedidos");
  }

  const orders = await getOrdersByUserId(session.user.id);

  return (
    <main className="max-w-4xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold text-secondary mb-8">Mis pedidos</h1>

      {orders.length === 0 ? (
        <div className="text-center py-16">
          <Package size={40} className="mx-auto text-muted-foreground" strokeWidth={1} />
          <p className="text-muted-foreground mt-4">Todavía no tienes pedidos.</p>
          <Link href="/" className="text-accent hover:underline text-sm mt-2 inline-block">
            Ver diseños
          </Link>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {orders.map((order) => (
            <div key={order.id} className="border rounded-lg p-5">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-sm text-muted-foreground">
                    Pedido #{order.id.slice(-8).toUpperCase()}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {new Intl.DateTimeFormat("es-CO", { dateStyle: "long" }).format(order.createdAt)}
                  </p>
                </div>
                <Badge variant="outline">{ESTADO_LABELS[order.estado] ?? order.estado}</Badge>
              </div>

              <div className="flex flex-col gap-3">
                {order.items.map((item) => (
                  <div key={item.id} className="flex items-center gap-3">
                    <div className="relative w-12 h-14 shrink-0 rounded-md overflow-hidden bg-muted">
                      {item.variant.product.images[0] ? (
                        <Image
                          src={item.variant.product.images[0].url}
                          alt={item.variant.product.nombre}
                          fill
                          className="object-cover"
                        />
                      ) : null}
                    </div>
                    <div className="flex-1 text-sm">
                      <p className="text-secondary font-medium">{item.variant.product.nombre}</p>
                      <p className="text-muted-foreground">Cantidad: {item.cantidad}</p>
                    </div>
                    <span className="text-sm font-medium text-secondary">
                      {formatCOP(item.precioUnitario * item.cantidad)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between border-t mt-4 pt-4">
                <span className="text-sm text-muted-foreground">Total</span>
                <span className="font-bold text-primary">{formatCOP(order.total)}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}