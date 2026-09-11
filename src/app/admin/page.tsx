import { prisma } from "@/lib/prisma";
import { getDashboardStats } from "@/lib/queries";
import { formatCOP } from "@/lib/format";
import { SalesChart } from "../components/admin/sales-chart";

export default async function AdminDashboard() {
  const [totalProductos, totalCategorias, totalUsuarios, stats] = await Promise.all([
    prisma.product.count(),
    prisma.category.count(),
    prisma.user.count(),
    getDashboardStats(),
  ]);

  const cards = [
    { label: "Ventas (6 meses)", value: formatCOP(stats.totalVentas) },
    { label: "Ticket promedio", value: formatCOP(stats.ticketPromedio) },
    { label: "Pedidos pendientes", value: stats.pendientes },
    { label: "Usuarios nuevos este mes", value: stats.usuariosEsteMes },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-secondary mb-6">Panel de administración</h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {cards.map((card) => (
          <div key={card.label} className="border rounded-lg p-5">
            <p className="text-sm text-muted-foreground">{card.label}</p>
            <p className="text-2xl font-bold text-secondary mt-1">{card.value}</p>
          </div>
        ))}
      </div>

      <div className="border rounded-lg p-6 mb-8">
        <h2 className="font-semibold text-secondary mb-4">Ventas mensuales</h2>
        <SalesChart data={stats.ventasPorMes} />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="border rounded-lg p-6">
          <h2 className="font-semibold text-secondary mb-4">Productos más vendidos</h2>
          {stats.topProductos.length === 0 ? (
            <p className="text-sm text-muted-foreground">Todavía no hay ventas registradas.</p>
          ) : (
            <div className="flex flex-col gap-3">
              {stats.topProductos.map((p, i) => (
                <div key={i} className="flex items-center justify-between text-sm">
                  <span className="text-secondary">{p.nombre}</span>
                  <span className="text-muted-foreground">{p.cantidad} vendidos</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="border rounded-lg p-6">
          <h2 className="font-semibold text-secondary mb-4">Resumen general</h2>
          <div className="flex flex-col gap-3 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Productos activos</span>
              <span className="text-secondary font-medium">{totalProductos}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Categorías</span>
              <span className="text-secondary font-medium">{totalCategorias}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Usuarios registrados</span>
              <span className="text-secondary font-medium">{totalUsuarios}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}