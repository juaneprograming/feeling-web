"use client";

import Link from "next/link";
import { Search, User, ShoppingCart, Menu, LayoutDashboard } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useCartStore } from "@/lib/cart-store";
import { useSession, signOut } from "next-auth/react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { LogOut, Package } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useRouter } from "next/navigation";

const links = [
  { href: "/", label: "Inicio" },
  { href: "/categorias/artistas", label: "Artistas" },
  {
    href: "/categorias/cine-tv",
    label: "Cine & TV",
    children: [
      { href: "/categorias/cine-tv/peliculas", label: "Películas" },
      { href: "/categorias/cine-tv/series", label: "Series" },
      { href: "/categorias/cine-tv/animes", label: "Animes" },
    ],
  },
  {
    href: "/categorias/deportistas", label: "Deportistas",
    children: [
      { href: "/categorias/deportistas/futbol", label: "Futbolistas ⚽" },
      { href: "/categorias/deportistas/basketball", label: "NBA 🏀" },
      { href: "/categorias/deportistas/ufc", label: "UFC 🥊" },
      { href: "/categorias/deportistas/formula1", label: "Formula 1 🏎" },
      { href: "/categorias/deportistas/tenis", label: "Tenisistas 🏃" },
    ]
  },
  { href: "/categorias/mini-cd", label: "Mini CD" },
  { href: "/categorias/soy-noticia", label: "Soy Noticia" },
];



export function Navbar() {

   const router = useRouter();
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

 function handleSearchSubmit(e: React.FormEvent) {
  e.preventDefault();
  if (searchQuery.trim()) {
    router.push(`/buscar?q=${encodeURIComponent(searchQuery.trim())}`);
    setSearchOpen(false);
    setSearchQuery("");
  }
}

  const [mounted, setMounted] = useState(false);
  const totalItems = useCartStore((state) => state.totalItems());
  const openCart = useCartStore((state) => state.openCart);

  useEffect(() => {
    setMounted(true);
  }, []);

  const { data: session, status } = useSession();

  return (
    <header className="sticky top-0 z-50">
      {/* Barra de promo */}
      {/* <div className="bg-primary text-primary-foreground text-center text-sm py-2 px-4">
        Pide tu PROMO Paga 2 Lleva 3 por WhatsApp!
      </div> */}

      {/* Nav principal */}
      <nav className="bg-primary-foreground text-secondary">
        <div className="max-w-7xl mx-auto grid grid-cols-3 items-center px-6 py-4">
          {/* Columna izquierda: menú móvil + buscar */}
          <div className="flex items-center justify-self-start">
            <Sheet>
              <SheetTrigger>
                <Button
                  variant="ghost"
                  size="icon"
                  className="md:hidden text-secondary hover:bg-muted"
                  aria-label="Abrir menú"
                >
                  <Menu size={20} />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="bg-secondary text-secondary-foreground border-none">
                <SheetHeader>
                  <SheetTitle className="text-secondary-foreground">Menú</SheetTitle>
                </SheetHeader>
                <nav className="flex flex-col gap-4 px-4">
                  {links.map((link, idx) => (
                    "children" in link ? (
                      <div key={`${link.label}-${idx}`} className="flex flex-col gap-2">
                        <span className="font-medium">{link.label}</span>
                        <div className="flex flex-col gap-2 pl-4">
                          {link.children?.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              className="hover:text-accent transition-colors text-sm"
                            >
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="hover:text-accent transition-colors"
                      >
                        {link.label}
                      </Link>
                    )
                  ))}
                </nav>
              </SheetContent>
            </Sheet>

            <Button
              variant="ghost"
              size="icon"
              className="hidden md:inline-flex text-secondary hover:bg-muted"
              aria-label="Buscar"
              onClick={() => setSearchOpen((v) => !v)}
            >
              <Search size={30} />
            </Button>
          </div>

          {/* Columna centro: logo */}
          <Link href="/" className="justify-self-center">
            <Image src="/logos/LOGO FEELING-01.png" alt="Feeling" width={180} height={180} priority />
          </Link>

          {/* Columna derecha: cuenta + carrito */}
          <div className="flex items-center gap-1 justify-self-end">
            {status === "authenticated" ? (
              <DropdownMenu>
                <DropdownMenuTrigger className="text-secondary hover:bg-muted p-2 rounded-md transition-colors">
                  <User size={20} />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <div className="px-2 py-1.5 text-sm font-medium text-secondary">
                    Hola, {session.user?.name}
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuSeparator />
                  {session.user?.role === "ADMIN" && (
                    <DropdownMenuItem render={<Link href="/admin" />}>
                      <LayoutDashboard size={16} className="mr-2" /> Panel admin
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuItem render={<Link href="/pedidos" />}>
                    <Package size={16} className="mr-2" /> Mis pedidos
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => signOut({ callbackUrl: "/" })}>
                    <LogOut size={16} className="mr-2" /> Cerrar sesión
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button
                variant="ghost"
                size="icon"
                asChild
                className="text-secondary hover:bg-muted"
              >
                <Link href="/login" aria-label="Iniciar sesión">
                  <User size={30} />
                </Link>
              </Button>
            )}
            {/* carrito de compras */}
            <Button
              variant="ghost"
              size="icon"
              className="relative text-secondary hover:bg-muted"
              onClick={openCart}
              aria-label="Carrito"
            >
              <ShoppingCart size={30} />
              {mounted && totalItems > 0 && (
                <Badge className="absolute -top-1 -right-1 h-4 w-4 p-0 flex items-center justify-center text-[10px] bg-primary text-primary-foreground">
                  {totalItems}
                </Badge>
              )}
            </Button>
          </div>
        </div>

        {/* Links (desktop) */}
        <div className="hidden md:flex items-center justify-center gap-8 pb-4">
          {links.map((link, idx) =>
            "children" in link ? (
              <div key={`${link.label}-${idx}`} className="relative group">
                <Link
                  href={link.href ?? "#"}
                  className="text-sm hover:text-accent transition-colors flex items-center gap-1"
                >
                  {link.label}
                  <svg
                    width="10"
                    height="10"
                    viewBox="0 0 10 10"
                    fill="none"
                    className="mt-0.5 transition-transform group-hover:rotate-180"
                  >
                    <path d="M1 3L5 7L9 3" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                </Link>

                <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150 z-50">
                  <ul className="w-48 p-2 flex flex-col gap-1 bg-white rounded-md border shadow-lg">
                    {link.children?.map((child) => (
                      <li key={child.href}>
                        <Link
                          href={child.href}
                          className="block w-full rounded-md px-3 py-2 text-sm text-secondary hover:bg-muted hover:text-accent transition-colors"
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm hover:text-accent transition-colors"
              >
                {link.label}
              </Link>
            )
          )}
        </div>
      </nav>
      {searchOpen && (
        <div
          className="fixed inset-0 z-[60] flex items-start justify-center pt-32 bg-black/40 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setSearchOpen(false)}
        >
          <form
            onSubmit={handleSearchSubmit}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg mx-6 animate-in fade-in slide-in-from-top-4 duration-200"
          >
            <div className="bg-white rounded-lg shadow-2xl p-2 flex items-center gap-2">
              <Search size={20} className="text-muted-foreground ml-2 shrink-0" />
              <Input
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar productos..."
                className="border-none shadow-none focus-visible:ring-0"
              />
            </div>
          </form>
        </div>
      )}
    </header>
  );
}