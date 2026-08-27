import { Sparkles } from "lucide-react";
import { PersonalizationGrid } from "../components/personalization-grid";
import { getPersonalizationTemplates } from "@/lib/queries";

export default async function PersonalizaPage() {
  const templates = await getPersonalizationTemplates();

  return (
    <main className="max-w-6xl mx-auto px-6 py-12">
      <div className="text-center mb-10">
        <span className="inline-flex items-center gap-2 bg-muted text-secondary text-xs font-semibold uppercase tracking-wide px-4 py-2 rounded-full">
          <Sparkles size={14} />
          Diseña tu obra
        </span>
        <h1 className="text-3xl md:text-4xl font-bold text-secondary mt-4">
          Estudio de personalización
        </h1>
        <p className="text-muted-foreground mt-3 max-w-xl mx-auto">
          Elige tu formato favorito y crea una pieza única para tu espacio con cualquiera de nuestras categorías!
        </p>
      </div>

      <PersonalizationGrid templates={templates} />
    </main>
  );
}