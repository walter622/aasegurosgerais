import { useEffect, useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { ArrowUpRight, Check, LoaderCircle, LockKeyhole } from "lucide-react";
import { Button } from "@/components/ui/button";
import { blocks, formCopy, livesOptions, needOptions } from "@/content/lp";
import { maskWhatsapp, quoteSchema } from "@/lib/quote-schema";
import { submitQuote } from "@/lib/quote.functions";

export function QuoteForm({ selectedNeed, requestVersion }: { selectedNeed: string; requestVersion: number }) {
  const [values, setValues] = useState({ full_name: "", whatsapp: "", email: "", company: "", lives: "", need: "", website: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const send = useServerFn(submitQuote);
  const mutation = useMutation({ mutationFn: send });
  useEffect(() => { if (selectedNeed) setValues(v => ({ ...v, need: selectedNeed })); }, [selectedNeed, requestVersion]);
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const parsed = quoteSchema.safeParse(values);
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) { const key = issue.path[0]; if (typeof key === "string" && !next[key]) next[key] = issue.message; }
      setErrors(next);
      document.getElementById(Object.keys(next)[0] ?? "full_name")?.focus();
      return;
    }
    setErrors({});
    try {
      const result = await mutation.mutateAsync({ data: parsed.data });
      const analyticsWindow = window as Window & { dataLayer?: Array<Record<string, unknown>> };
      analyticsWindow.dataLayer = analyticsWindow.dataLayer ?? [];
      analyticsWindow.dataLayer.push({ event: "generate_lead", lead_id: result.id });
    } catch { /* Error is displayed inline; never report success without a stored row. */ }
  }
  if (mutation.isSuccess) return <div id="cotacao" className="quote-form success-state" role="status"><Check className="success-check" size={42} /><h2>{formCopy.success}</h2><Button variant="quote" asChild><a href="https://wa.me/5511995131885" target="_blank" rel="noreferrer">{formCopy.whatsapp}<ArrowUpRight /></a></Button></div>;
  const fields = [
    { key: "full_name", label: "Nome completo", placeholder: "Digite seu nome", type: "text", autocomplete: "name" },
    { key: "whatsapp", label: "WhatsApp", placeholder: "Digite seu WhatsApp", type: "tel", autocomplete: "tel" },
    { key: "email", label: "E-mail", placeholder: "Digite seu e-mail", type: "email", autocomplete: "email" },
    { key: "company", label: "Nome da empresa", placeholder: "Digite o nome da empresa", type: "text", autocomplete: "organization" },
  ] as const;
  return <div className="quote-form" id="cotacao"><div className="form-intro"><span className="form-rule" /><h2>{formCopy.heading}</h2></div><form noValidate onSubmit={onSubmit}>
    <div className="form-fields">{fields.map(field => <div className="form-field" key={field.key}><label htmlFor={field.key}>{field.label}</label><input id={field.key} name={field.key} type={field.type} autoComplete={field.autocomplete} placeholder={field.placeholder} value={values[field.key]} maxLength={field.key === "whatsapp" ? 15 : 200} onChange={e => setValues(v => ({ ...v, [field.key]: field.key === "whatsapp" ? maskWhatsapp(e.target.value) : e.target.value }))} aria-invalid={Boolean(errors[field.key])} aria-describedby={errors[field.key] ? `${field.key}-error` : undefined} />{errors[field.key] && <span id={`${field.key}-error`} className="field-error">{errors[field.key]}</span>}</div>)}</div>
    {([{ key: "lives", label: "Quantas vidas deseja incluir no plano?", options: livesOptions }, { key: "need", label: "Qual é a sua necessidade?", options: needOptions }] as const).map(field => <div className="form-field" key={field.key}><label htmlFor={field.key}>{field.label}</label><select id={field.key} name={field.key} value={values[field.key]} onChange={e => setValues(v => ({ ...v, [field.key]: e.target.value }))} aria-invalid={Boolean(errors[field.key])} aria-describedby={errors[field.key] ? `${field.key}-error` : undefined}><option value="">Selecione uma opção</option>{field.options.map(option => <option key={option} value={option}>{option}</option>)}</select>{errors[field.key] && <span id={`${field.key}-error`} className="field-error">{errors[field.key]}</span>}</div>)}
    <div className="honeypot" aria-hidden="true"><label htmlFor="website">Website</label><input id="website" tabIndex={-1} value={values.website} onChange={e => setValues(v => ({ ...v, website: e.target.value }))} /></div>
    {mutation.isError && <p role="alert" className="field-error">Não foi possível enviar. Tente novamente.</p>}
    <Button variant="quote" type="submit" className="form-submit" disabled={mutation.isPending}>{mutation.isPending ? <><LoaderCircle className="animate-spin" />Enviando...</> : <>{blocks[0].cta}<ArrowUpRight /></>}</Button>
    <p className="consent"><LockKeyhole size={13} aria-hidden="true" /><span>Ao enviar, você concorda em receber contato da AA Corretora sobre sua solicitação. Consulte nossa <a href="#documentos-legais">Política de Privacidade.</a></span></p>
  </form></div>;
}
