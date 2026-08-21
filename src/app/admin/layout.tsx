import Link from "next/link";
import { LayoutDashboard, Package, FolderTree, ShoppingBag } from "lucide-react";

const adminLinks = [
  { href: "/admin", label: "Resumen", icon: LayoutDashboard },
  { href: "/admin/categorias", label: "Categorías", icon: FolderTree },
  { href: "/admin/productos", label: "Productos", icon: Package },
  { href: "/admin/pedidos", label: "Pedidos", icon: ShoppingBag },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="max-w-7xl mx-auto px-6 py-8 grid md:grid-cols-[220px_1fr] gap-8">
      <aside className="flex md:flex-col gap-1 overflow-x-auto md:overflow-visible">
        {adminLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="flex items-center gap-2 px-3 py-2 rounded-md text-sm text-secondary hover:bg-muted transition-colors whitespace-nowrap"
          >
            <link.icon size={16} />
            {link.label}
          </Link>
        ))}
      </aside>

      <div>{children}</div>
    </div>
  );
}