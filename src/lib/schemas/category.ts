import { z } from "zod";

export const categorySchema = z.object({
  nombre: z.string().min(2, "El nombre es muy corto"),
  slug: z.string().min(2, "El slug es muy corto").regex(/^[a-z0-9-]+$/, "Solo minúsculas, números y guiones"),
  tipo: z.enum(["ARTISTA", "CINE_TV", "DEPORTES", "PERSONALIZADO", "MINI_CD"]),
  imagenUrl: z.string().url().optional().or(z.literal("")),
  orden: z.number().int(),
  parentId: z.string().optional().or(z.literal("")),
});

export type CategoryFormValues = z.infer<typeof categorySchema>;