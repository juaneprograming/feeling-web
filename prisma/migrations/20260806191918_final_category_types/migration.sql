/*
  Warnings:

  - The values [PELICULA,SERIE,ANIME,DEPORTISTA] on the enum `CategoryType` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "CategoryType_new" AS ENUM ('ARTISTA', 'CINE_TV', 'DEPORTES', 'PERSONALIZADO', 'MINI_CD');
ALTER TABLE "Category" ALTER COLUMN "tipo" TYPE "CategoryType_new" USING ("tipo"::text::"CategoryType_new");
ALTER TYPE "CategoryType" RENAME TO "CategoryType_old";
ALTER TYPE "CategoryType_new" RENAME TO "CategoryType";
DROP TYPE "public"."CategoryType_old";
COMMIT;
