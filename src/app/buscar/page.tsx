import { ProductCard } from "../components/product-card";
import { searchProducts } from "@/lib/queries";

export default async function BuscarPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const query = q ?? "";
  const results = query ? await searchProducts(query) : [];

  return (
    <main className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-2xl font-bold text-secondary mb-2">
        {query ? `Resultados para "${query}"` : "Buscar"}
      </h1>

      {query && (
        <p className="text-muted-foreground mb-8">
          {results.length} {results.length === 1 ? "resultado" : "resultados"}
        </p>
      )}

      {query && results.length === 0 ? (
        <p className="text-muted-foreground">No encontramos productos con ese nombre.</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {results.map((product) => (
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
      )}
    </main>
  );
}