import { notFound } from "next/navigation";
import { ProductCard } from "@/app/components/product-card";
import { getSubcategory } from "@/lib/queries";

export default async function SubcategoryPage({
  params,
}: {
  params: Promise<{ slug: string; subslug: string }>;
}) {
  const { slug, subslug } = await params;
  const subcategory = await getSubcategory(slug, subslug);

  if (!subcategory) {
    notFound();
  }

  return (
    <main className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold text-secondary mb-10">{subcategory.nombre}</h1>

      {subcategory.gruposPorGenero.length === 0 ? (
        <p className="text-muted-foreground">Todavía no hay productos en esta categoría.</p>
      ) : (
        <div className="flex flex-col gap-12">
          {subcategory.gruposPorGenero.map((grupo) => (
            <section key={grupo.genero}>
              <h2 className="text-xl font-bold text-secondary mb-6">{grupo.genero}</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
                {grupo.products.map((product) => (
                  <ProductCard
                    key={product.id}
                    slug={product.slug}
                    nombre={product.nombre}
                    imagenUrl={product.images[0]?.url}
                    precioDesde={product.variants[0]?.precio ?? 0}
                    categoriaNombre={subcategory.nombre}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </main>
  );
}