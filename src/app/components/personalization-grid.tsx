"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Music, Clapperboard, Gamepad2, Trophy, Heart } from "lucide-react";
import { formatCOP } from "@/lib/format";

const FORMATO_TABS = [
  { value: "TODOS", label: "Todos los formatos" },
  { value: "CUADRO", label: "Cuadros personalizados" },
  { value: "DISKITO_NFC", label: "Diskitos NFC" },
];

const CATEGORIA_TABS = [
  { value: "TODOS", label: "Todos" },
  { value: "MUSICA", label: "Música", icon: Music },
  { value: "CINE_ANIME", label: "Cine & Anime", icon: Clapperboard },
  { value: "VIDEOJUEGOS", label: "Videojuegos", icon: Gamepad2 },
  { value: "DEPORTES", label: "Deportes", icon: Trophy },
  { value: "PAREJAS_MOMENTOS", label: "Parejas & Momentos", icon: Heart },
];

type Template = {
  id: string;
  slug: string;
  titulo: string;
  subtitulo: string;
  descripcion: string;
  imagenUrl: string | null;
  formato: string;
  categoria: string;
  precio: number;
  precioOferta: number | null;
};

export function PersonalizationGrid({ templates }: { templates: Template[] }) {
  const [formatoActivo, setFormatoActivo] = useState("TODOS");
  const [categoriaActiva, setCategoriaActiva] = useState("TODOS");

  const filtrados = templates.filter((t) => {
    const pasaFormato = formatoActivo === "TODOS" || t.formato === formatoActivo;
    const pasaCategoria = categoriaActiva === "TODOS" || t.categoria === categoriaActiva;
    return pasaFormato && pasaCategoria;
  });

  return (
    <div>
      {/* Filtro de formato */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-4">
        {FORMATO_TABS.map((tab) => (
          <button
            key={tab.value}
            onClick={() => setFormatoActivo(tab.value)}
            className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
              formatoActivo === tab.value
                ? "bg-secondary text-secondary-foreground border-secondary"
                : "border-border text-secondary hover:bg-muted"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Filtro de categoría */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
        {CATEGORIA_TABS.map((tab) => (
          <button
            key={tab.value}
            onClick={() => setCategoriaActiva(tab.value)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm border transition-colors ${
              categoriaActiva === tab.value
                ? "bg-accent text-white border-accent"
                : "border-border text-muted-foreground hover:bg-muted"
            }`}
          >
            {tab.icon && <tab.icon size={14} />}
            {tab.label}
          </button>
        ))}
      </div>

      {/* Grid de plantillas */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtrados.map((template) => (
          <Link
            key={template.id}
            href={`/personaliza/${template.slug}`}
            className="group border rounded-lg overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
          >
            <div className="relative aspect-[4/3] bg-secondary">
              {template.imagenUrl ? (
                <Image src={template.imagenUrl} alt={template.titulo} fill className="object-cover" />
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-white p-4 text-center">
                  <span className="text-xs uppercase tracking-wide text-white/60">Escoge tu</span>
                  <span className="text-lg font-bold">{template.subtitulo}</span>
                </div>
              )}
            </div>
            <div className="p-4">
              <h3 className="font-semibold text-secondary">{template.titulo}</h3>
              <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{template.descripcion}</p>
              <p className="text-sm font-medium text-primary mt-2 group-hover:underline">
                Personalizar ahora →
              </p>
            </div>
          </Link>
        ))}
      </div>

      {filtrados.length === 0 && (
        <p className="text-center text-muted-foreground py-12">
          No hay plantillas en este filtro por ahora.
        </p>
      )}
    </div>
  );
}