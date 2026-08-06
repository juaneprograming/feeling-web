import { notFound } from "next/navigation";
import { ProductCard } from "@/app/components/product-card";
import { getCategoryWithProducts } from "@/lib/queries";

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = await getCategoryWithProducts(slug);

  if (!category) {
    notFound();
  }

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