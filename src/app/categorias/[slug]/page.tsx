import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "@/app/components/product-card";
import { getCategoryWithProducts, getCategoryWithChildren } from "@/lib/queries";

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const categoryWithChildren = await getCategoryWithChildren(slug);

  if (!categoryWithChildren) {
    notFound();
  }

  // Si tiene subcategorías (ej. Cine & TV, Deportistas), mostramos las tarjetas de subcategoría
  if (categoryWithChildren.children.length > 0) {
    return (
      <main className="max-w-7xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold text-secondary mb-10">{categoryWithChildren.nombre}</h1>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {categoryWithChildren.children.map((child) => (
            <Link
              key={child.id}
              href={`/categorias/${slug}/${child.slug}`}
              className="group aspect-square rounded-lg bg-muted flex items-center justify-center transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
            >
              <span className="text-lg font-semibold text-secondary group-hover:text-accent transition-colors">
                {child.nombre}
              </span>
            </Link>
          ))}
        </div>
      </main>
    );
  }

  // Si no tiene subcategorías (ej. Artistas, Mini CD, Soy Noticia), mostramos productos directo
  const category = await getCategoryWithProducts(slug);
  if (!category) notFound();

  return (
    <main className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold text-secondary mb-2">{category.nombre}</h1>
      <p className="text-muted-foreground mb-8">
        {category.products.length}{" "}
        {category.products.length === 1 ? "diseño disponible" : "diseños disponibles"}
      </p>

      {category.products.length === 0 ? (
        <p className="text-muted-foreground">Todavía no hay productos en esta categoría.</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {category.products.map((product) => (
            <ProductCard
              key={product.id}
              slug={product.slug}
              nombre={product.nombre}
              imagenUrl={product.images[0]?.url}
              precioDesde={product.variants[0]?.precio ?? 0}
              categoriaNombre={category.nombre}
            />
          ))}
        </div>
      )}
    </main>
  );
}