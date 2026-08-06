"use client";

import Link from "next/link";
import { Search, User, ShoppingCart, Menu } from "lucide-react";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const links = [
  { href: "/", label: "Inicio" },
  { href: "/categorias/artistas", label: "Artistas" },
  { href: "/categorias/cine-tv", label: "Cine & TV" },
  { href: "/categorias/deportistas", label: "Deportistas" },
  { href: "/categorias/mini-cd", label: "Mini CD" },
  { href: "/categorias/soy-noticia", label: "Soy Noticia" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50">
      {/* Barra de promo */}
      {/* <div className="bg-primary text-primary-foreground text-center text-sm py-2 px-4">
        Pide tu PROMO Paga 2 Lleva 3 por WhatsApp!
      </div> */}

      {/* Nav principal */}
      <div className="bg-secondary text-secondary-foreground">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-4 md:px-6 py-4">
          {/* Menú móvil */}
          <Sheet>
            <SheetTrigger>
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden text-secondary-foreground hover:bg-white/10"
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
                {links.map((link) => (
                  <Link key={link.href} href={link.href} className="hover:text-accent transition-colors">
                    {link.label}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>

          {/* Buscar (desktop) */}
          <Button
            variant="ghost"
            size="icon"
            className="hidden md:inline-flex text-secondary-foreground hover:bg-white/10"
            aria-label="Buscar"
          >
            <Search size={20} />
          </Button>

          <Link href="/" className="text-xl font-bold tracking-tight">
            Feeling
          </Link>

          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              asChild
              className="text-secondary-foreground hover:bg-white/10"
            >
              <Link href="/cuenta" aria-label="Cuenta">
                <User size={20} />
              </Link>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              asChild
              className="relative text-secondary-foreground hover:bg-white/10"
            >
              <Link href="/carrito" aria-label="Carrito">
                <ShoppingCart size={20} />
                <Badge className="absolute -top-1 -right-1 h-4 w-4 p-0 flex items-center justify-center text-[10px] bg-primary text-primary-foreground">
                  0
                </Badge>
              </Link>
            </Button>
          </div>
        </div>

        {/* Links (desktop) */}
        <NavigationMenu className="max-w-none justify-center pb-4 hidden md:flex">
          <NavigationMenuList className="gap-8">
            {links.map((link) => (
              <NavigationMenuItem key={link.href}>
                <NavigationMenuLink asChild className="text-sm hover:text-accent transition-colors bg-transparent">
                  <Link href={link.href}>{link.label}</Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>
      </div>
    </header>
  );
}