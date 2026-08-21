import { z } from "zod";

const variantSchema = z.object({
  tamano: z.enum(["T20x30", "T28x35", "T35x45", "T40x50", "T50x70"]),
  precio: z.number().int().positive("El precio debe ser mayor a 0"),
  precioOferta: z.number().int().positive().optional().nullable(),
  stock: z.number().int().min(0),
});

const imageSchema = z.object({
  url: z.string().url("URL inválida"),
});

export const productSchema = z.object({
  nombre: z.string().min(2, "El nombre es muy corto"),
  slug: z.string().min(2, "El slug es muy corto").regex(/^[a-z0-9-]+$/, "Solo minúsculas, números y guiones"),
  descripcion: z.string().optional(),
  genero: z.string().optional(),
  categoryId: z.string().min(1, "Selecciona una categoría"),
  activo: z.boolean(),
  destacado: z.boolean(),
  images: z.array(imageSchema).min(1, "Agrega al menos una imagen"),
  variants: z.array(variantSchema).min(1, "Agrega al menos una variante"),
});

export type ProductFormValues = z.infer<typeof productSchema>;