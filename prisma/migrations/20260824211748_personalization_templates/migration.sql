-- CreateEnum
CREATE TYPE "TemplateFormato" AS ENUM ('CUADRO', 'DISKITO_NFC');

-- CreateEnum
CREATE TYPE "TemplateCategoria" AS ENUM ('MUSICA', 'CINE_ANIME', 'VIDEOJUEGOS', 'DEPORTES', 'PAREJAS_MOMENTOS');

-- AlterTable
ALTER TABLE "CustomRequest" ADD COLUMN     "datos" JSONB,
ADD COLUMN     "templateId" TEXT;

-- CreateTable
CREATE TABLE "PersonalizationTemplate" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "titulo" TEXT NOT NULL,
    "subtitulo" TEXT NOT NULL,
    "descripcion" TEXT NOT NULL,
    "imagenUrl" TEXT,
    "formato" "TemplateFormato" NOT NULL,
    "categoria" "TemplateCategoria" NOT NULL,
    "precio" INTEGER NOT NULL,
    "precioOferta" INTEGER,
    "campos" JSONB NOT NULL,
    "activo" BOOLEAN NOT NULL DEFAULT true,
    "orden" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "PersonalizationTemplate_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "PersonalizationTemplate_slug_key" ON "PersonalizationTemplate"("slug");

-- AddForeignKey
ALTER TABLE "CustomRequest" ADD CONSTRAINT "CustomRequest_templateId_fkey" FOREIGN KEY ("templateId") REFERENCES "PersonalizationTemplate"("id") ON DELETE SET NULL ON UPDATE CASCADE;
