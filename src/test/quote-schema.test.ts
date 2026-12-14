import { describe, expect, it } from "vitest";
import { maskWhatsapp, quoteSchema } from "@/lib/quote-schema";

const valid = { full_name: "Maria da Silva", whatsapp: "(11) 99999-9999", email: "maria@example.com", company: "Empresa Maria", lives: "2 a 5 vidas.", need: "Quero um plano empresarial para minha família." };
describe("Quotation rules", () => {
  it("accepts a quotation without the removed need field", () => {
    const { need: _need, ...withoutNeed } = valid;
    const result = quoteSchema.safeParse(withoutNeed);
    expect(result.success).toBe(true);
    if (result.success) expect(result.data.need).toBe("");
  });
  it("accepts an empty need when submitting the form directly", () => {
    expect(quoteSchema.safeParse({ ...valid, need: "" }).success).toBe(true);
  });
  it("accepts the approved two-to-five lives option", () => { expect(quoteSchema.safeParse(valid).success).toBe(true); });
  it("rejects an unapproved one-life option", () => { expect(quoteSchema.safeParse({ ...valid, lives: "1 vida." }).success).toBe(false); });
  it("accepts all six approved lives groups", () => { for (const lives of ["2 a 5 vidas.", "6 a 10 vidas.", "11 a 29 vidas.", "30 a 49 vidas.", "50 a 99 vidas.", "100 vidas ou mais."]) expect(quoteSchema.safeParse({ ...valid, lives }).success).toBe(true); });
  it("masks WhatsApp as (99) 99999-9999", () => { expect(maskWhatsapp("11995131885")).toBe("(11) 99513-1885"); });
  it("rejects a WhatsApp without eleven digits", () => { expect(quoteSchema.safeParse({ ...valid, whatsapp: "(11) 99513-188" }).success).toBe(false); });
  it("rejects unapproved needs", () => { expect(quoteSchema.safeParse({ ...valid, need: "Plano individual" }).success).toBe(false); });
  it("rejects invalid email", () => { expect(quoteSchema.safeParse({ ...valid, email: "maria" }).success).toBe(false); });
});