import { notFound } from "next/navigation";
import Image from "next/image";
import { PersonalizationForm, type PrecioPorTamano } from "@/app/components/personalization-form";
import { getTemplateBySlug, getRelatedTemplates } from "@/lib/queries";

export default async function PersonalizaDetallePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const template = await getTemplateBySlug(slug);

  if (!template) notFound();

  const relacionados = await getRelatedTemplates(template.id);
  const campos = template.campos as { name: string; label: string; required: boolean }[];

  return (
    <main className="max-w-5xl mx-auto px-6 py-12">
      <div className="grid md:grid-cols-2 gap-10">
        <div className="relative aspect-[4/3] bg-secondary rounded-lg overflow-hidden">
          {template.imagenUrl ? (
            <Image src={template.imagenUrl} alt={template.titulo} fill className="object-cover" />
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-white p-6 text-center">
              <span className="text-xs uppercase tracking-wide text-white/60">Escoge tu</span>
              <span className="text-2xl font-bold">{template.subtitulo}</span>
            </div>
          )}
        </div>

        <div>
          <h1 className="text-2xl font-bold text-secondary mb-2">{template.titulo}</h1>
          <p className="text-muted-foreground mb-6">{template.descripcion}</p>

          <PersonalizationForm
            templateId={template.id}
            titulo={template.titulo}
            campos={campos}
            precio={template.precio}
            precioOferta={template.precioOferta}
             precios={template.precios as PrecioPorTamano[] | null}
          />
        </div>
      </div>

      {relacionados.length > 0 && (
        <section className="mt-16">
          <h2 className="text-xl font-bold text-secondary mb-6">Más de Personaliza tu producto</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {relacionados.map((t) => (
              <a key={t.id} href={`/personaliza/${t.slug}`} className="border rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative aspect-[4/3] bg-secondary flex items-center justify-center">
                  <span className="text-white text-sm font-semibold px-2 text-center">{t.subtitulo}</span>
                </div>
                <div className="p-3">
                  <p className="text-sm font-medium text-secondary line-clamp-1">{t.titulo}</p>
                </div>
              </a>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}