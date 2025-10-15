import { z } from 'zod';

const createRecorteSchema = z.object({
  nomeModelo: z.string({ required_error: "Nome do modelo é obrigatório." }).min(1, "Nome do modelo não pode ser vazio."),
  sku: z.string().min(1, "SKU não pode ser vazio."),

  ordemExibicao: z.coerce.number({ required_error: "Ordem de exibição é obrigatória." }).int("Deve ser um número inteiro.").positive("Deve ser um número positivo."),

  tipoRecorte: z.string().min(1, "Escolha o tipo do recorte"),
  posicaoRecorte: z.string().min(1, "Escolha a posição do recorte"),
  tipoProduto: z.string().min(1, "Escolha o tipo do produto"),
  materialRecorte: z.string().min(1, "Escolha o material de recorte"),
  corMaterial: z.string().min(1, "Escolha a cor do material"),
  status: z.boolean({ invalid_type_error: "O status deve ser um valor booleano (true/false)." }),
  key: z.string({ required_error: "A chave é obrigatória." }),

  imageUrl: z.string().url("URL da imagem deve ser válida.").optional().nullable(),
});

const updateRecorteSchema = createRecorteSchema.partial()
  .extend({
    id: z.coerce.number({ required_error: "Ordem de exibição é obrigatória." }).int("Deve ser um número inteiro.").positive("Deve ser um ID válido."),
  });

const searchByIdSchema = z.object({
  id: z.coerce.number({ required_error: "Ordem de exibição é obrigatória." }).int("Deve ser um número inteiro.").positive("Deve ser um ID válido."),
})

const findRecortesByIdsSchema = z.object({
  ids: z.string().regex(/^(\d+,)*\d+$/, "O formato dos IDs é inválido. Use números separados por vírgula.").optional(),
});

export default {
  createRecorteSchema,
  updateRecorteSchema,
  searchByIdSchema,
  findRecortesByIdsSchema,
};