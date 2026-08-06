import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ProductCard } from "./components/product-card";
import { getCategories, getFeaturedProducts } from "@/lib/queries";

export default async function Home() {
  const [categories, featuredProducts] = await Promise.all([
    getCategories(),
    getFeaturedProducts(),
  ]);

  return (
    <main>
      {/* Hero */}
      <section className="bg-secondary text-secondary-foreground py-20 px-6">
        <div className="max-w-3xl mx-auto text-center animate-in fade-in slide-in-from-bottom-6 duration-700">
          <h1 className="text-4xl md:text-5xl font-bold">Personaliza tu mundo</h1>
          <p className="mt-4 text-secondary-foreground/80">
            Cuadros personalizados de música, cine, series y deporte.
          </p>
          <Button asChild size="lg" className="mt-8">
            <Link href="/personaliza">Personalizar mi cuadro</Link>
          </Button>
        </div>
      </section>

      {/* Categorías */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-bold text-secondary mb-8">Categorías</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/categorias/${category.slug}`}
              className="group relative aspect-square rounded-lg bg-muted flex items-center justify-center overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
            >
              <span className="text-lg font-semibold text-secondary group-hover:text-accent transition-colors duration-300">
                {category.nombre}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Destacados */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-bold text-secondary mb-8">Últimos diseños</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              slug={product.slug}
              nombre={product.nombre}
              imagenUrl={product.images[0]?.url}
              precioDesde={product.variants[0]?.precio ?? 0}
              categoriaNombre={product.category.nombre}
            />
          ))}
        </div>
      </section>
    </main>
  );
}