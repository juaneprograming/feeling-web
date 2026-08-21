import { prisma } from "@/lib/prisma";

export default async function AdminDashboard() {
  const [totalProductos, totalCategorias, totalPedidos, totalUsuarios] = await Promise.all([
    prisma.product.count(),
    prisma.category.count(),
    prisma.order.count(),
    prisma.user.count(),
  ]);

  const stats = [
    { label: "Productos", value: totalProductos },
    { label: "Categorías", value: totalCategorias },
    { label: "Pedidos", value: totalPedidos },
    { label: "Usuarios", value: totalUsuarios },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-secondary mb-6">Panel de administración</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="border rounded-lg p-5">
            <p className="text-sm text-muted-foreground">{stat.label}</p>
            <p className="text-3xl font-bold text-secondary mt-1">{stat.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}