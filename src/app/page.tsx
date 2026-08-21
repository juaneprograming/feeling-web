import { Hero } from "./components/hero";
import { CategoryGrid } from "./components/category-grid";
import { getCategories, getFeaturedProducts, getCategoriesWithProducts } from "@/lib/queries";
import { ProductCarousel } from "./components/product-carousel";
import { Testimonials } from "./components/testimonials";
import { HowItWorks } from "./components/how-it-works";

export default async function Home() {
  const [categories, featuredProducts, categoriesWithProducts] = await Promise.all([
    getCategories(),
    getFeaturedProducts(),
    getCategoriesWithProducts(),
  ]);

    const productosParaCarousel = featuredProducts.map((p) => ({
    id: p.id,
    slug: p.slug,
    nombre: p.nombre,
    imagenUrl: p.images[0]?.url,
    precioDesde: p.variants[0]?.precio ?? 0,
    categoriaNombre: p.category.nombre,
  }));

  return (
    <main>
      <Hero/>
      <CategoryGrid categories={categories} />

      {/* Destacados (por ahora igual, lo pasamos a carrusel en el siguiente paso) */}
     <ProductCarousel title="Últimos diseños" products={productosParaCarousel} />
      {categoriesWithProducts.map((category) => (
        <ProductCarousel
          key={category.id}
          title={category.nombre}
          verTodoHref={`/categorias/${category.slug}`}
          products={category.products.map((p) => ({
            id: p.id,
            slug: p.slug,
            nombre: p.nombre,
            imagenUrl: p.images[0]?.url,
            precioDesde: p.variants[0]?.precio ?? 0,
            categoriaNombre: category.nombre,
          }))}
        />
      ))}
      <Testimonials />
      <HowItWorks />
    </main>
  );
}