"use server";

import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

const requestSchema = z.object({
  templateId: z.string(),
  datos: z.record(z.string(), z.string()),
  telefono: z.string().min(7, "Teléfono inválido"),
  tamano: z.string(),
});

export type PersonalizationFormValues = z.infer<typeof requestSchema>;

export async function createPersonalizationRequest(values: PersonalizationFormValues) {
  const parsed = requestSchema.safeParse(values);
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const session = await auth();
  const { templateId, datos, telefono, tamano } = parsed.data;

  const template = await prisma.personalizationTemplate.findUnique({ where: { id: templateId } });
  if (!template) return { error: "Plantilla no encontrada" };

  const request = await prisma.customRequest.create({
    data: {
      descripcion: `${template.titulo} - Tamaño: ${tamano}`,
      datos: { ...datos, telefono, tamano },
      templateId,
      userId: session?.user?.id,
    },
  });

  return { success: true, requestId: request.id, template };
}