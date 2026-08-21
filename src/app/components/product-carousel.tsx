"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductCard } from "./product-card";

type Product = {
  id: string;
  slug: string;
  nombre: string;
  imagenUrl?: string;
  precioDesde: number;
  categoriaNombre: string;
};

type ProductCarouselProps = {
  title: string;
  products: Product[];
  verTodoHref?: string;
};

export function ProductCarousel({ title, products, verTodoHref }: ProductCarouselProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    dragFree: true,
    slidesToScroll: 2,
  });
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
  }, [emblaApi, onSelect]);

  if (products.length === 0) return null;

  return (
    <section className="max-w-7xl mx-auto px-6 py-12">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-secondary">{title}</h2>
        <div className="flex items-center gap-2">
          {verTodoHref && (
            <Button asChild variant="link" className="text-accent">
              <a href={verTodoHref}>Ver todo</a>
            </Button>
          )}
          <Button
            variant="outline"
            size="icon"
            onClick={() => emblaApi?.scrollPrev()}
            disabled={!canScrollPrev}
            aria-label="Anterior"
          >
            <ChevronLeft size={18} />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={() => emblaApi?.scrollNext()}
            disabled={!canScrollNext}
            aria-label="Siguiente"
          >
            <ChevronRight size={18} />
          </Button>
        </div>
      </div>

      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex gap-6">
          {products.map((product) => (
            <div key={product.id} className="flex-[0_0_45%] md:flex-[0_0_23%] min-w-0">
              <ProductCard
                slug={product.slug}
                nombre={product.nombre}
                imagenUrl={product.imagenUrl}
                precioDesde={product.precioDesde}
                categoriaNombre={product.categoriaNombre}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}