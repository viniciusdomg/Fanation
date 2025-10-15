-- CreateTable
CREATE TABLE "Recorte" (
    "id" SERIAL NOT NULL,
    "nomeModelo" TEXT NOT NULL,
    "ordemExibicao" INTEGER NOT NULL,
    "sku" TEXT NOT NULL,
    "tipoRecorte" TEXT NOT NULL,
    "posicaoRecorte" TEXT NOT NULL,
    "tipoProduto" TEXT NOT NULL,
    "materialRecorte" TEXT NOT NULL,
    "corMaterial" TEXT NOT NULL,
    "imageUrl" TEXT,
    "criadoEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "atualizadoEm" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Recorte_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Usuario" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "criadoEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "atualizadoEm" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Usuario_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Recorte_sku_key" ON "Recorte"("sku");

-- CreateIndex
CREATE UNIQUE INDEX "Usuario_email_key" ON "Usuario"("email");
