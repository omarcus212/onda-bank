import { z } from 'zod';

export const loginSchema = z.object({
    // O campo email deve ser uma string, não pode estar vazio (.min(1)) e deve ser um e-mail válido.
    email: z
        .string()
        .min(1, 'E-mail é obrigatório')
        .email('E-mail inválido'),
    // A senha é obrigatória e exigimos um mínimo de 6 caracteres para uma segurança básica.
    password: z
        .string()
        .min(1, 'Senha é obrigatória')
        .min(6, 'Senha deve ter no mínimo 6 caracteres'),
});

/**
 * Schema de transferência: valida os dados necessários para realizar um PIX.
 */
export const transferSchema = z.object({
    // Nome do destinatário: campo textual obrigatório.
    recipientName: z
        .string()
        .min(1, 'Nome do destinatário é obrigatório'),
    // Chave PIX: identificador do destino (CPF, E-mail, etc).
    recipientKey: z
        .string()
        .min(1, 'Chave PIX é obrigatória'),
    amount: z
        .string()
        .min(1, 'Valor é obrigatório')
        // Aqui verificamos se a conversão para número é válida (isNaN) e se o valor é maior que zero.
        .refine((val) => !isNaN(Number(val)) && Number(val) > 0, {
            message: 'Valor deve ser maior que zero',
        }),
    // Descrição: campo opcional
    description: z.string().optional(),
});

export type LoginFormData = z.infer<typeof loginSchema>;
export type TransferFormData = z.infer<typeof transferSchema>;