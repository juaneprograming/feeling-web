"use client";

import useEmblaCarousel from "embla-carousel-react";
import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const testimonios = [
  {
    nombre: "Angela C.",
    texto: "Me encantó! Excelente calidad, excelente diseño, se nota el material y como se ve en las fotos.",
    estrellas: 5,
  },
  {
    nombre: "Mateo R.",
    texto: "La verdad me dejó sorprendido, excelente calidad y muy detallado el cuadro, muchas gracias.",
    estrellas: 5,
  },
  {
    nombre: "Daniel R.",
    texto: "Excelente el diseño, la atención al detalle de cada cuadro que uno pide y por supuesto la atención.",
    estrellas: 5,
  },
  {
    nombre: "Isabela R.",
    texto: "Me encantaron los cuadros, buena calidad y me encanta el diseño, la atención increíble y muy rápida.",
    estrellas: 5,
  },
];

export function Testimonials() {
  const [emblaRef] = useEmblaCarousel({ align: "start", loop: true, dragFree: true });

  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <h2 className="text-2xl font-bold text-secondary mb-8 text-center">
        Lo que dicen nuestros clientes
      </h2>

      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex gap-6">
          {testimonios.map((t) => (
            <div key={t.nombre} className="flex-[0_0_85%] sm:flex-[0_0_45%] md:flex-[0_0_23%] min-w-0">
              <Card className="h-full">
                <CardContent className="pt-2">
                  <div className="flex gap-0.5 text-primary">
                    {Array.from({ length: t.estrellas }).map((_, i) => (
                      <Star key={i} size={14} fill="currentColor" strokeWidth={0} />
                    ))}
                  </div>
                  <p className="text-sm text-secondary mt-3">{t.nombre}</p>
                  <p className="text-sm text-muted-foreground mt-2 line-clamp-4">{t.texto}</p>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}