import { z } from "zod";
import { livesOptions, needOptions } from "@/content/lp";

export function maskWhatsapp(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  if (digits.length <= 2) return digits ? `(${digits}` : "";
  if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export const quoteSchema = z.object({
  full_name: z.string().trim().min(3, "Informe seu nome completo.").max(150, "Nome muito longo."),
  whatsapp: z.string().regex(/^\(\d{2}\) \d{5}-\d{4}$/, "Informe um WhatsApp com DDD."),
  email: z.string().trim().email("Informe um e-mail válido.").max(254),
  company: z.string().trim().min(2, "Informe o nome da empresa.").max(200),
  lives: z.enum(livesOptions, { error: "Selecione a quantidade de vidas." }),
  need: z.enum(needOptions, { error: "Selecione sua necessidade." }),
  website: z.string().max(0).optional(),
});
export type QuoteInput = z.infer<typeof quoteSchema>;