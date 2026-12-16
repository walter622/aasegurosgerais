import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Check, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import colorLogo from "@/assets/aa-logo-colorido.svg.asset.json";

export const Route = createFileRoute("/obrigado")({
  head: () => ({
    meta: [
      { title: "Obrigado pelo cadastro | AA Corretora de Seguros" },
      { name: "description", content: "Obrigado por se cadastrar. Um dos nossos consultores entrará em contato com você." },
      { name: "robots", content: "noindex, follow" },
      { property: "og:title", content: "Obrigado pelo cadastro | AA Corretora de Seguros" },
      { property: "og:description", content: "Um dos nossos consultores entrará em contato com você." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://aasegurosgerais.lovable.app/obrigado" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "https://aasegurosgerais.lovable.app/obrigado" }],
  }),
  component: ThankYou,
});

function ThankYou() {
  return (
    <main className="thank-you-page">
      <div className="thank-you-card">
        <img src={colorLogo.url} alt="AA Corretora de Seguros" width={160} height={90} className="site-logo" />
        <div className="thank-you-check" aria-hidden="true"><Check size={32} strokeWidth={1.5} /></div>
        <h1>Obrigado por se cadastrar!</h1>
        <p>Um dos nossos consultores entrará em contato com você.</p>
        <Button variant="quote" asChild>
          <a href="https://wa.me/5511995131885" target="_blank" rel="noreferrer">
            <MessageCircle aria-hidden="true" />Falar no WhatsApp<ArrowUpRight aria-hidden="true" />
          </a>
        </Button>
        <Link to="/" className="thank-you-back">Voltar à página principal</Link>
      </div>
    </main>
  );
}