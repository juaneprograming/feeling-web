"use client";

import { useState } from "react";
import Image from "next/image";
import { Check, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { formatCOP } from "@/lib/format";
import { useCartStore } from "@/lib/cart-store";

const TAMANO_LABELS: Record<string, string> = {
  T20x30: "20x30 cm",
  T28x35: "28x35 cm",
  T35x45: "35x45 cm",
  T40x50: "40x50 cm",
  T50x70: "50x70 cm",
};

type Variant = {
  id: string;
  tamano: string;
  precio: number;
  precioOferta: number | null;
  stock: number;
};

type ProductDetailProps = {
  productId: string;
  slug: string;
  nombre: string;
  descripcion: string | null;
  categoriaNombre: string;
  imagenes: { id: string; url: string }[];
  variantes: Variant[];
};

export function ProductDetail({
  productId,
  slug,
  nombre,
  descripcion,
  categoriaNombre,
  imagenes,
  variantes,
}: ProductDetailProps) {
  const [variantIndex, setVariantIndex] = useState(0);
  const [imageIndex, setImageIndex] = useState(0);
  const [agregado, setAgregado] = useState(false);

  const addItem = useCartStore((state) => state.addItem);
  const openCart = useCartStore((state) => state.openCart);

  const variante = variantes[variantIndex];
  const precioMostrado = variante?.precioOferta ?? variante?.precio ?? 0;
  const enOferta = variante?.precioOferta != null;

  function handleAgregarAlCarrito() {
    if (!variante || variante.stock === 0) return;

    addItem({
      variantId: variante.id,
      productId,
      slug,
      nombre,
      tamano: variante.tamano,
      precio: variante.precio,
      precioOferta: variante.precioOferta,
      imagenUrl: imagenes[0]?.url,
      stock: variante.stock,
    });

    setAgregado(true);
    openCart();

    setTimeout(() => setAgregado(false), 2000);
  }

  return (
    <div className="grid md:grid-cols-2 gap-10">
      {/* Galería */}
      <div>
        <div className="relative aspect-[3/4] bg-muted rounded-lg overflow-hidden">
          {imagenes[imageIndex] ? (
            <Image
              src={imagenes[imageIndex].url}
              alt={nombre}
              fill
              className="object-cover"
              priority
            />
          ) : (
            <div className="flex h-full items-center justify-center text-muted-foreground text-sm">
              Sin imagen
            </div>
          )}
        </div>

        {imagenes.length > 1 && (
          <div className="flex gap-2 mt-4">
            {imagenes.map((img, i) => (
              <button
                key={img.id}
                onClick={() => setImageIndex(i)}
                className={`relative w-16 h-16 rounded-md overflow-hidden border-2 transition-colors ${
                  i === imageIndex ? "border-primary" : "border-transparent"
                }`}
              >
                <Image src={img.url} alt="" fill className="object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Info */}
      <div>
        <p className="text-xs text-accent uppercase tracking-wide font-medium">
          {categoriaNombre}
        </p>
        <h1 className="text-3xl font-bold text-secondary mt-1">{nombre}</h1>

        <div className="flex items-center gap-3 mt-4">
          <span className="text-2xl font-bold text-primary">{formatCOP(precioMostrado)}</span>
          {enOferta && (
            <span className="text-muted-foreground line-through text-sm">
              {formatCOP(variante.precio)}
            </span>
          )}
        </div>

        {descripcion && <p className="text-muted-foreground mt-4">{descripcion}</p>}

        <div className="mt-8">
          <Label className="mb-3 block">Tamaño</Label>
          <RadioGroup
            value={String(variantIndex)}
            onValueChange={(v) => setVariantIndex(Number(v))}
            className="grid grid-cols-2 gap-3"
          >
            {variantes.map((v, i) => (
              <Label
                key={v.id}
                htmlFor={v.id}
                className={`flex items-center justify-between gap-2 border rounded-md px-4 py-3 cursor-pointer transition-colors ${
                  i === variantIndex ? "border-primary bg-primary/5" : "border-border"
                } ${v.stock === 0 ? "opacity-50 cursor-not-allowed" : ""}`}
              >
                <div className="flex items-center gap-2">
                  <RadioGroupItem value={String(i)} id={v.id} disabled={v.stock === 0} />
                  <span className="text-sm">{TAMANO_LABELS[v.tamano] ?? v.tamano}</span>
                </div>
                <span className="text-sm text-muted-foreground">{formatCOP(v.precioOferta ?? v.precio)}</span>
              </Label>
            ))}
          </RadioGroup>
        </div>

        <div className="mt-8 flex items-center gap-3">
          <Button
            size="lg"
            className="flex-1"
            disabled={variante?.stock === 0}
            onClick={handleAgregarAlCarrito}
          >
            {variante?.stock === 0 ? (
              "Agotado"
            ) : agregado ? (
              <>
                <Check size={18} /> Agregado
              </>
            ) : (
              <>
                <ShoppingCart size={18} /> Agregar al carrito
              </>
            )}
          </Button>
        </div>

        {variante && variante.stock > 0 && variante.stock <= 5 && (
          <Badge variant="outline" className="mt-3 text-accent border-accent">
            Solo quedan {variante.stock}
          </Badge>
        )}
      </div>
    </div>
  );
}