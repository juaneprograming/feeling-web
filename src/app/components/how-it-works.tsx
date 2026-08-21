import Image from "next/image";
import { Frame, Ruler, Palette } from "lucide-react";

const items = [
  {
    icon: Frame,
    title: "Materiales",
    description:
      "Vienen con un marco negro, con protección de vidrio o acrílico dependiendo el tamaño, imagen en vinilo adhesivo o fotográfico dependiendo la medida, y llegan listos para colgar.",
  },
  {
    icon: Ruler,
    title: "Medidas",
    description:
      "Tenemos 5 medidas disponibles hasta el momento: 20x30cm, 28x35cm, 35x45cm, 40x50cm, 50x70cm.",
  },
  {
    icon: Palette,
    title: "Diseños",
    description:
      "Puedes elegir cualquier diseño que veas aquí en la tienda o también puedes elegir uno personalizado en la categoría que tú prefieras.",
  },
];

export function HowItWorks() {
  return (
    <section className="bg-muted py-16">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-2xl font-bold text-secondary mb-10 text-center">
          ¿Cómo son nuestros cuadros?
        </h2>

        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-white">
            <div className="w-full h-full bg-muted" />
          </div>

          <div className="flex flex-col gap-8">
            {items.map((item) => (
              <div key={item.title} className="flex gap-4">
                <div className="shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <item.icon size={22} className="text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-secondary">{item.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}