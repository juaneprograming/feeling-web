"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { Minus, Plus, X, ShoppingBag } from "lucide-react";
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

export default function CarritoPage() {
  const items = useCartStore((state) => state.items);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const totalPrice = useCartStore((state) => state.totalPrice());
  const totalItems = useCartStore((state) => state.totalItems());

  if (items.length === 0) {
    return (
      <main className="max-w-2xl mx-auto px-6 py-24 text-center">
        <ShoppingBag size={48} className="mx-auto text-muted-foreground" strokeWidth={1} />
        <h1 className="text-2xl font-bold text-secondary mt-4">Tu carrito está vacío</h1>
        <p className="text-muted-foreground mt-2">
          Explora nuestros diseños y encuentra el cuadro perfecto para ti.
        </p>
        <Button asChild size="lg" className="mt-6">
          <Link href="/">Ver diseños</Link>
        </Button>
      </main>
    );
  }

  return (
    <main className="max-w-5xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold text-secondary mb-8">
        Tu carrito <span className="text-muted-foreground font-normal">({totalItems})</span>
      </h1>

      <div className="grid md:grid-cols-3 gap-10">
        {/* Lista de items */}
        <div className="md:col-span-2">
          <AnimatePresence initial={false}>
            {items.map((item) => (
              <motion.div
                key={item.variantId}
                layout
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className="flex gap-4 py-6 border-b overflow-hidden"
              >
                <Link href={`/productos/${item.slug}`} className="relative w-24 h-28 shrink-0 rounded-md overflow-hidden bg-muted">
                  {item.imagenUrl ? (
                    <Image src={item.imagenUrl} alt={item.nombre} fill className="object-cover" />
                  ) : null}
                </Link>

                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <Link href={`/productos/${item.slug}`} className="font-medium text-secondary hover:text-accent transition-colors">
                        {item.nombre}
                      </Link>
                      <p className="text-sm text-muted-foreground">
                        {TAMANO_LABELS[item.tamano] ?? item.tamano}
                      </p>
                    </div>
                    <button
                      onClick={() => removeItem(item.variantId)}
                      className="text-muted-foreground hover:text-primary"
                      aria-label="Eliminar"
                    >
                      <X size={18} />
                    </button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center border rounded-md">
                      <button
                        onClick={() => updateQuantity(item.variantId, item.cantidad - 1)}
                        className="p-2 hover:bg-muted transition-colors"
                        aria-label="Restar"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="w-8 text-center text-sm">{item.cantidad}</span>
                      <button
                        onClick={() => updateQuantity(item.variantId, item.cantidad + 1)}
                        disabled={item.cantidad >= item.stock}
                        className="p-2 hover:bg-muted transition-colors disabled:opacity-30"
                        aria-label="Sumar"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <span className="font-semibold text-secondary">
                      {formatCOP((item.precioOferta ?? item.precio) * item.cantidad)}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Resumen */}
        <div>
          <div className="border rounded-lg p-6 sticky top-24">
            <h2 className="font-semibold text-secondary mb-4">Resumen</h2>
            <div className="flex items-center justify-between text-sm text-muted-foreground mb-2">
              <span>Subtotal</span>
              <span>{formatCOP(totalPrice)}</span>
            </div>
            <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
              <span>Envío</span>
              <span>Se calcula al finalizar</span>
            </div>
            <div className="flex items-center justify-between font-bold text-secondary border-t pt-4 mb-6">
              <span>Total</span>
              <span className="text-primary text-lg">{formatCOP(totalPrice)}</span>
            </div>
            <Button size="lg" className="w-full">
              Continuar compra
            </Button>
          </div>
        </div>
      </div>
    </main>
  );
}