import { createServerFn } from "@tanstack/react-start";
import { quoteSchema } from "./quote-schema";

export const submitQuote = createServerFn({ method: "POST" })
  .inputValidator(quoteSchema)
  .handler(async ({ data }) => {
    // Public intake: validated input is insert-only; no visitor can read leads.
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { website: _website, ...submission } = data;
    const { data: row, error } = await supabaseAdmin.from("quote_submissions").insert(submission).select("id").single();
    if (error || !row) throw new Error("Não foi possível enviar. Tente novamente.");
    return { id: row.id };
  });