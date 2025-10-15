/*
  Warnings:

  - A unique constraint covering the columns `[nomeIdentificador]` on the table `Usuario` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `nomeIdentificador` to the `Usuario` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "public"."Usuario_senha_key";

-- AlterTable
ALTER TABLE "Usuario" ADD COLUMN     "nomeIdentificador" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Usuario_nomeIdentificador_key" ON "Usuario"("nomeIdentificador");
