import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";

export function Hero() {
  return (
    <section className="relative h-[500px] md:h-[600px] overflow-hidden">
      {/* Imagen de fondo */}
      <Image
        src="/hero-bg.jpg"
        alt=""
        fill
        priority
        className="object-cover"
      />
      {/* Overlay oscuro para que el texto siempre sea legible */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />

      {/* Contenido */}
      <div className="relative h-full max-w-7xl mx-auto px-6 flex items-center">
        <div className="max-w-xl animate-in fade-in slide-in-from-bottom-6 duration-700">
          <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur text-white text-xs font-semibold uppercase tracking-wide px-4 py-2 rounded-full">
            <Sparkles size={14} />
            Diseños exclusivos
          </span>

          <h1 className="text-4xl md:text-5xl font-bold text-white mt-5 leading-tight">
            Personaliza tu mundo
          </h1>

          <p className="mt-4 text-white/80 max-w-md">
            Cuadros de música, cine, series, deporte y anime listos para transformar tu cuarto.
          </p>

          <div className="mt-8 flex gap-3">
            <Button asChild size="lg">
              <Link href="#categorias">Ver Categorías</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/30 text-white hover:bg-white/10 hover:text-white"
            >
              <Link href="/personaliza">Personalizar</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}