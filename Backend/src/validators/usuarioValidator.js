import { z } from 'zod';

const loginSchema = z.object({
  senha: z.string().min(6, "A senha é obrigatória e precisa no mínimo 6 caracteres."),
});

export default {
  loginSchema,
};