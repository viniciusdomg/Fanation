import { z } from 'zod';

const registrarSchema = z.object({
  email: z.email("Digite um e-mail válido."),
  senha: z.string()
    .min(8, "A senha deve ter no mínimo 8 caracteres.")
    .regex(/[A-Z]/, "A senha deve conter pelo menos uma letra maiúscula.")
    .regex(/[a-z]/, "A senha deve conter pelo menos uma letra minúscula.")
    .regex(/[0-9]/, "A senha deve conter pelo menos um número.")
    .regex(/[^A-Za-z0-9]/, "A senha deve conter pelo menos um caractere especial."),
});

const loginSchema = z.object({
  email: z.email("Formato de e-mail inválido."),
  senha: z.string().min(1, "A senha é obrigatória."),
});

export default {
  registrarSchema,
  loginSchema,
};