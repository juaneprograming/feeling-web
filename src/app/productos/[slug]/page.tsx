import { notFound } from "next/navigation";
import { ProductDetail } from "@/app/components/product-detail";
import { getProductBySlug } from "@/lib/queries";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <main className="max-w-6xl mx-auto px-6 py-12">
      <ProductDetail
        productId={product.id}
        slug={product.slug}
        nombre={product.nombre}
        descripcion={product.descripcion}
        categoriaNombre={product.category.nombre}
        imagenes={product.images}
        variantes={product.variants}
      />
    </main>
  );
}