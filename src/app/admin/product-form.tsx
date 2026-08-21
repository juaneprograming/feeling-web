"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm, useFieldArray, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { createProduct, updateProduct } from "@/lib/actions/products";
import { productSchema, type ProductFormValues } from "@/lib/schemas/product";

const TAMANO_LABELS: Record<string, string> = {
  T20x30: "20x30 cm",
  T28x35: "28x35 cm",
  T35x45: "35x45 cm",
  T40x50: "40x50 cm",
  T50x70: "50x70 cm",
};

type CategoryOption = { id: string; nombre: string; parent: { nombre: string } | null };

type ProductFormProps = {
  productId?: string;
  defaultValues?: Partial<ProductFormValues>;
  categoryOptions: CategoryOption[];
};

export function ProductForm({ productId, defaultValues, categoryOptions }: ProductFormProps) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      nombre: "",
      slug: "",
      descripcion: "",
      genero: "",
      categoryId: "",
      activo: true,
      destacado: false,
      images: [{ url: "" }],
      variants: [{ tamano: "T20x30", precio: 0, stock: 0 }],
      ...defaultValues,
    },
  });

  const imagesArray = useFieldArray({ control, name: "images" });
  const variantsArray = useFieldArray({ control, name: "variants" });

  async function onSubmit(values: ProductFormValues) {
    setError(null);
    setLoading(true);

    const resultado = productId
      ? await updateProduct(productId, values)
      : await createProduct(values);

    if (resultado.error) {
      setError(resultado.error);
      setLoading(false);
      return;
    }

    router.push("/admin/productos");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6 max-w-2xl">
      {/* Datos básicos */}
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="nombre" className="mb-1.5 block">Nombre</Label>
          <Input id="nombre" {...register("nombre")} />
          {errors.nombre && <p className="text-sm text-primary mt-1">{errors.nombre.message}</p>}
        </div>

        <div>
          <Label htmlFor="slug" className="mb-1.5 block">Slug</Label>
          <Input id="slug" {...register("slug")} placeholder="ej: scarface" />
          {errors.slug && <p className="text-sm text-primary mt-1">{errors.slug.message}</p>}
        </div>
      </div>

      <div>
        <Label htmlFor="descripcion" className="mb-1.5 block">Descripción</Label>
        <Textarea id="descripcion" {...register("descripcion")} rows={3} />
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <Label className="mb-1.5 block">Categoría</Label>
          <Controller
            control={control}
            name="categoryId"
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Selecciona una categoría" />
                </SelectTrigger>
                <SelectContent>
                  {categoryOptions.map((c) => (
                    <SelectItem key={c.id} value={c.id}>
                      {c.parent ? `${c.parent.nombre} → ${c.nombre}` : c.nombre}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          {errors.categoryId && <p className="text-sm text-primary mt-1">{errors.categoryId.message}</p>}
        </div>

        <div>
          <Label htmlFor="genero" className="mb-1.5 block">Género (opcional)</Label>
          <Input id="genero" {...register("genero")} placeholder="ej: Clásicos, Animación..." />
        </div>
      </div>

      <div className="flex gap-8">
        <div className="flex items-center gap-2">
          <Controller
            control={control}
            name="activo"
            render={({ field }) => (
              <Switch checked={field.value} onCheckedChange={field.onChange} id="activo" />
            )}
          />
          <Label htmlFor="activo">Activo (visible en la tienda)</Label>
        </div>

        <div className="flex items-center gap-2">
          <Controller
            control={control}
            name="destacado"
            render={({ field }) => (
              <Switch checked={field.value} onCheckedChange={field.onChange} id="destacado" />
            )}
          />
          <Label htmlFor="destacado">Destacado (aparece en Últimos diseños)</Label>
        </div>
      </div>

      {/* Imágenes */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <Label>Imágenes</Label>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => imagesArray.append({ url: "" })}
          >
            <Plus size={14} className="mr-1" /> Agregar imagen
          </Button>
        </div>

        <div className="flex flex-col gap-2">
          {imagesArray.fields.map((field, index) => (
            <div key={field.id} className="flex items-center gap-2">
              <Input
                {...register(`images.${index}.url`)}
                placeholder="https://..."
              />
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={() => imagesArray.remove(index)}
                disabled={imagesArray.fields.length === 1}
              >
                <Trash2 size={14} className="text-primary" />
              </Button>
            </div>
          ))}
        </div>
        {errors.images && <p className="text-sm text-primary mt-1">{errors.images.message}</p>}
      </div>

      {/* Variantes */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <Label>Tamaños y precios</Label>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => variantsArray.append({ tamano: "T20x30", precio: 0, stock: 0 })}
          >
            <Plus size={14} className="mr-1" /> Agregar tamaño
          </Button>
        </div>

        <div className="flex flex-col gap-3">
          {variantsArray.fields.map((field, index) => (
            <div key={field.id} className="grid grid-cols-[1fr_1fr_1fr_auto] gap-2 items-end border rounded-md p-3">
              <div>
                <Label className="mb-1 block text-xs">Tamaño</Label>
                <Controller
                  control={control}
                  name={`variants.${index}.tamano`}
                  render={({ field }) => (
                    <Select value={field.value} onValueChange={field.onChange}>
                      <SelectTrigger className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {Object.entries(TAMANO_LABELS).map(([value, label]) => (
                          <SelectItem key={value} value={value}>{label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                />
              </div>

              <div>
                <Label className="mb-1 block text-xs">Precio (COP)</Label>
                <Input
                  type="number"
                  {...register(`variants.${index}.precio`, { valueAsNumber: true })}
                />
              </div>

              <div>
                <Label className="mb-1 block text-xs">Stock</Label>
                <Input
                  type="number"
                  {...register(`variants.${index}.stock`, { valueAsNumber: true })}
                />
              </div>

              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={() => variantsArray.remove(index)}
                disabled={variantsArray.fields.length === 1}
              >
                <Trash2 size={14} className="text-primary" />
              </Button>
            </div>
          ))}
        </div>
        {errors.variants && <p className="text-sm text-primary mt-1">{errors.variants.message}</p>}
      </div>

      {error && <p className="text-sm text-primary">{error}</p>}

      <Button type="submit" disabled={loading} className="w-fit">
        {loading ? "Guardando..." : productId ? "Guardar cambios" : "Crear producto"}
      </Button>
    </form>
  );
}