/*
  Warnings:

  - You are about to drop the column `nomeIdentificador` on the `Usuario` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[senha]` on the table `Usuario` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX "public"."Usuario_nomeIdentificador_key";

-- AlterTable
ALTER TABLE "Usuario" DROP COLUMN "nomeIdentificador";

-- CreateIndex
CREATE UNIQUE INDEX "Usuario_senha_key" ON "Usuario"("senha");
