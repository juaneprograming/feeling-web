"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { X, Minus, Plus, ShoppingBag } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/lib/cart-store";
import { formatCOP } from "@/lib/format";

const TAMANO_LABELS: Record<string, string> = {
  T20x30: "20x30 cm",
  T28x35: "28x35 cm",
  T35x45: "35x45 cm",
  T40x50: "40x50 cm",
  T50x70: "50x70 cm",
};

export function CartSheet() {
  const isOpen = useCartStore((state) => state.isOpen);
  const closeCart = useCartStore((state) => state.closeCart);
  const items = useCartStore((state) => state.items);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const totalPrice = useCartStore((state) => state.totalPrice());

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && closeCart()}>
      <SheetContent side="right" className="w-full sm:max-w-md flex flex-col p-0">
        <SheetHeader className="border-b px-6 py-4">
          <SheetTitle className="text-secondary flex items-center gap-2">
            <ShoppingBag size={18} />
            Tu carrito
          </SheetTitle>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-3 px-6 text-center">
            <ShoppingBag size={40} className="text-muted-foreground" strokeWidth={1} />
            <p className="text-muted-foreground text-sm">Tu carrito está vacío</p>
            <Button asChild variant="outline" onClick={closeCart}>
              <Link href="/">Seguir viendo diseños</Link>
            </Button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-4">
              <AnimatePresence initial={false}>
                {items.map((item) => (
                  <motion.div
                    key={item.variantId}
                    layout
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                    className="flex gap-3 py-4 border-b last:border-0 overflow-hidden"
                  >
                    <div className="relative w-16 h-20 shrink-0 rounded-md overflow-hidden bg-muted">
                      {item.imagenUrl ? (
                        <Image src={item.imagenUrl} alt={item.nombre} fill className="object-cover" />
                      ) : null}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-secondary line-clamp-1">
                            {item.nombre}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {TAMANO_LABELS[item.tamano] ?? item.tamano}
                          </p>
                        </div>
                        <button
                          onClick={() => removeItem(item.variantId)}
                          className="text-muted-foreground hover:text-primary shrink-0"
                          aria-label="Eliminar"
                        >
                          <X size={16} />
                        </button>
                      </div>

                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center border rounded-md">
                          <button
                            onClick={() => updateQuantity(item.variantId, item.cantidad - 1)}
                            className="p-1.5 hover:bg-muted transition-colors"
                            aria-label="Restar"
                          >
                            <Minus size={12} />
                          </button>
                          <span className="w-6 text-center text-sm">{item.cantidad}</span>
                          <button
                            onClick={() => updateQuantity(item.variantId, item.cantidad + 1)}
                            disabled={item.cantidad >= item.stock}
                            className="p-1.5 hover:bg-muted transition-colors disabled:opacity-30"
                            aria-label="Sumar"
                          >
                            <Plus size={12} />
                          </button>
                        </div>
                        <span className="text-sm font-semibold text-secondary">
                          {formatCOP((item.precioOferta ?? item.precio) * item.cantidad)}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            <div className="border-t px-6 py-4 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Total</span>
                <span className="text-lg font-bold text-primary">{formatCOP(totalPrice)}</span>
              </div>
              <Button size="lg" asChild onClick={closeCart}>
                <Link href="/carrito">Ver carrito y pagar</Link>
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}