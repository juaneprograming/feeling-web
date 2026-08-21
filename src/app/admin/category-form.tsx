"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { createCategory, updateCategory } from "@/lib/actions/categories";
import { categorySchema, type CategoryFormValues } from "@/lib/schemas/category";



const TIPO_LABELS: Record<string, string> = {
  ARTISTA: "Artista",
  CINE_TV: "Cine & TV",
  DEPORTES: "Deportes",
  PERSONALIZADO: "Personalizado",
  MINI_CD: "Mini CD",
};

type CategoryOption = { id: string; nombre: string };

type CategoryFormProps = {
  categoryId?: string;
  defaultValues?: Partial<CategoryFormValues>;
  parentOptions: CategoryOption[];
};

export function CategoryForm({ categoryId, defaultValues, parentOptions }: CategoryFormProps) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<CategoryFormValues>({
    resolver: zodResolver(categorySchema),
    defaultValues: {
      nombre: "",
      slug: "",
      tipo: "ARTISTA",
      imagenUrl: "",
      orden: 0,
      parentId: "",
      ...defaultValues,
    },
  });

  async function onSubmit(values: CategoryFormValues) {
    setError(null);
    setLoading(true);

    const resultado = categoryId
      ? await updateCategory(categoryId, values)
      : await createCategory(values);

    if (resultado.error) {
      setError(resultado.error);
      setLoading(false);
      return;
    }

    router.push("/admin/categorias");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4 max-w-lg">
      <div>
        <Label htmlFor="nombre" className="mb-1.5 block">Nombre</Label>
        <Input id="nombre" {...register("nombre")} />
        {errors.nombre && <p className="text-sm text-primary mt-1">{errors.nombre.message}</p>}
      </div>

      <div>
        <Label htmlFor="slug" className="mb-1.5 block">Slug</Label>
        <Input id="slug" {...register("slug")} placeholder="ej: artistas" />
        {errors.slug && <p className="text-sm text-primary mt-1">{errors.slug.message}</p>}
      </div>

      <div>
        <Label className="mb-1.5 block">Tipo</Label>
        <Controller
          control={control}
          name="tipo"
          render={({ field }) => (
            <Select value={field.value} onValueChange={field.onChange}>
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(TIPO_LABELS).map(([value, label]) => (
                  <SelectItem key={value} value={value}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
      </div>

      <div>
        <Label className="mb-1.5 block">Categoría padre (opcional)</Label>
        <Controller
          control={control}
          name="parentId"
          render={({ field }) => (
            <Select value={field.value || "none"} onValueChange={(v) => field.onChange(v === "none" ? "" : v)}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Ninguna (categoría principal)" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">Ninguna (categoría principal)</SelectItem>
                {parentOptions
                  .filter((c) => c.id !== categoryId)
                  .map((c) => (
                    <SelectItem key={c.id} value={c.id}>
                      {c.nombre}
                    </SelectItem>
                  ))}
              </SelectContent>
            </Select>
          )}
        />
      </div>

      <div>
        <Label htmlFor="imagenUrl" className="mb-1.5 block">URL de imagen (opcional)</Label>
        <Input id="imagenUrl" {...register("imagenUrl")} placeholder="https://..." />
      </div>

      <div>
        <Label htmlFor="orden" className="mb-1.5 block">Orden</Label>
        <Input id="orden" type="number" {...register("orden", { valueAsNumber: true })} />
      </div>

      {error && <p className="text-sm text-primary">{error}</p>}

      <Button type="submit" disabled={loading} className="mt-2">
        {loading ? "Guardando..." : categoryId ? "Guardar cambios" : "Crear categoría"}
      </Button>
    </form>
  );
}