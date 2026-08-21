import Link from "next/link";
import Image from "next/image";
import { Music, Clapperboard, Trophy, Disc3, Sparkles, type LucideIcon } from "lucide-react";

const ICONS_POR_TIPO: Record<string, LucideIcon> = {
  ARTISTA: Music,
  CINE_TV: Clapperboard,
  DEPORTES: Trophy,
  MINI_CD: Disc3,
  PERSONALIZADO: Sparkles,
};

type Category = {
  id: string;
  nombre: string;
  slug: string;
  tipo: string;
  imagenUrl: string | null;
};

export function CategoryGrid({ categories }: { categories: Category[] }) {
  return (
    <section id="categorias" className="max-w-7xl mx-auto px-6 py-16">
      <h2 className="text-2xl font-bold text-secondary mb-8 text-center">Categorías</h2>
      <div className="grid grid-cols-3 md:grid-cols-5 gap-6">
        {categories.map((category) => {
          const Icon = ICONS_POR_TIPO[category.tipo] ?? Sparkles;
          return (
            <Link
              key={category.id}
              href={`/categorias/${category.slug}`}
              className="group flex flex-col items-center gap-3 text-center"
            >
              <div className="relative w-20 h-20 md:w-24 md:h-24 rounded-full bg-muted flex items-center justify-center overflow-hidden transition-transform duration-300 group-hover:-translate-y-1 group-hover:shadow-lg">
                {category.imagenUrl ? (
                  <Image src={category.imagenUrl} alt={category.nombre} fill className="object-cover" />
                ) : (
                  <Icon size={32} className="text-accent" strokeWidth={1.5} />
                )}
              </div>
              <span className="text-sm font-medium text-secondary group-hover:text-accent transition-colors">
                {category.nombre}
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}