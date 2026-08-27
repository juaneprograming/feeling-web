"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { formatCOP } from "@/lib/format";
import { createPersonalizationRequest } from "@/lib/actions/personalization";
import { buildPersonalizationMessage, getWhatsappLink } from "@/lib/whatsapp";


const TAMANOS = ["20x30", "28x35", "35x45", "40x50", "50x70"];

type Campo = { name: string; label: string; required: boolean };

export type PrecioPorTamano = { tamano: string; precio: number; precioOferta: number | null };

type PersonalizationFormProps = {
  templateId: string;
  titulo: string;
  campos: Campo[];
  precio: number;
  precioOferta: number | null;
  precios: PrecioPorTamano[] | null;
};

export function PersonalizationForm({
  templateId,
  titulo,
  campos,
  precio,
  precioOferta,
  precios,
}: PersonalizationFormProps) {
  const [tamano, setTamano] = useState(precios?.[0]?.tamano ?? TAMANOS[0]);
  const [datos, setDatos] = useState<Record<string, string>>({});
  const [telefono, setTelefono] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const tamanosDisponibles = precios?.map((p) => p.tamano) ?? TAMANOS;

  const precioActual = precios?.find((p) => p.tamano === tamano);
  const precioBase = precioActual?.precio ?? precio;
  const precioMostrado = precioActual?.precioOferta ?? precioActual?.precio ?? precioOferta ?? precio;
  const hayOferta = precioMostrado < precioBase;



  function handleFieldChange(name: string, value: string) {
    setDatos((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit() {
    setError(null);

    const faltantes = campos.filter((c) => c.required && !datos[c.name]?.trim());
    if (faltantes.length > 0) {
      setError(`Completa: ${faltantes.map((c) => c.label).join(", ")}`);
      return;
    }
    if (!telefono.trim()) {
      setError("Ingresa tu número de WhatsApp");
      return;
    }

    setLoading(true);

    const resultado = await createPersonalizationRequest({
      templateId,
      datos,
      telefono,
      tamano,
    });

    setLoading(false);

    if (resultado.error) {
      setError(resultado.error);
      return;
    }

    const mensaje = buildPersonalizationMessage({
      requestId: resultado.requestId!,
      tituloTemplate: titulo,
      tamano,
      datos,
      telefono,
    });

    window.open(getWhatsappLink(mensaje), "_blank");
  }

  return (
    <div className="border rounded-lg p-6">
      <div className="flex items-center gap-3 mb-4">
        <span className="text-2xl font-bold text-primary">{formatCOP(precioMostrado)}</span>
        {hayOferta && (
          <span className="text-muted-foreground line-through text-sm">{formatCOP(precioBase)}</span>
        )}
        {hayOferta && (
          <span className="text-xs bg-accent/10 text-accent px-2 py-0.5 rounded-full font-medium">Oferta</span>
        )}
      </div>

      <div className="mb-5">
        <Label className="mb-2 block">Tamaño</Label>
        <div className="flex flex-wrap gap-2">
          {tamanosDisponibles.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTamano(t)}
              className={`px-3 py-1.5 rounded-md text-sm border transition-colors ${tamano === t
                  ? "border-primary bg-primary/5 text-primary font-medium"
                  : "border-border text-secondary hover:bg-muted"
                }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-4 mb-5">
        <p className="text-sm font-medium text-secondary flex items-center gap-1.5">
          <Sparkles size={14} className="text-accent" /> Personaliza tu {titulo.toLowerCase()}
        </p>

        {campos.map((campo) => (
          <div key={campo.name}>
            <Label htmlFor={campo.name} className="mb-1.5 block text-sm">
              {campo.label} {campo.required && <span className="text-primary">*</span>}
            </Label>
            <Input
              id={campo.name}
              value={datos[campo.name] ?? ""}
              onChange={(e) => handleFieldChange(campo.name, e.target.value)}
            />
          </div>
        ))}

        <div>
          <Label htmlFor="telefono" className="mb-1.5 block text-sm">
            Número de WhatsApp (para vista previa) <span className="text-primary">*</span>
          </Label>
          <Input
            id="telefono"
            value={telefono}
            onChange={(e) => setTelefono(e.target.value)}
            placeholder="Ej: 300 123 4567"
          />
        </div>
      </div>

      <div className="bg-muted rounded-md p-3 mb-5 text-xs text-muted-foreground">
        <strong className="text-secondary">Vista previa garantizada:</strong> una vez tengamos listo
        el diseño con la portada y trayectoria oficial de tu álbum, te enviaremos por WhatsApp para
        mostrártelo y contar con tu aprobación antes de imprimir.
      </div>

      {error && <p className="text-sm text-primary mb-3">{error}</p>}

      <Button size="lg" className="w-full" onClick={handleSubmit} disabled={loading}>
        {loading ? "Enviando..." : "Personalizar por WhatsApp"}
      </Button>
    </div>
  );
}