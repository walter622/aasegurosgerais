import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  UsersRound,
  Building2,
  RefreshCw,
  BriefcaseBusiness,
  UserRound,
  ChartNoAxesCombined,
  Plus,
  Minus,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { blocks, formCopy, heroMarkers, needOptions, panelButtons } from "@/content/lp";
import { images } from "@/content/images";
import whiteLogo from "@/assets/aa-logo-branco.svg.asset.json";
import colorLogo from "@/assets/aa-logo-colorido.svg.asset.json";
import social from "@/assets/aa-planos-social.png.asset.json";
import {
  CTA,
  CheckList,
  Eyebrow,
  LegalNote,
  NumberedItem,
  Section,
  VideoPlaceholder,
} from "@/components/campaign/elements";
import { QuoteForm } from "@/components/campaign/quote-form";

const title = "Planos de Saúde Empresariais a partir de 2 vidas | AA Corretora de Seguros";
const description = blocks[0].lines[1].replace("SUBHEADLINE ", "");
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        property: "og:image",
        content: `https://id-preview--1842fe9d-8931-4df0-a076-fdc9dfa8aef8.lovable.app${social.url}`,
      },
      {
        name: "twitter:image",
        content: `https://id-preview--1842fe9d-8931-4df0-a076-fdc9dfa8aef8.lovable.app${social.url}`,
      },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
    ],
  }),
  component: Index,
});
const splitItem = (line: string) => {
  const [title, ...rest] = line.split(" — ");
  return { title: title ?? "", text: rest.join(" — ") };
};
const audienceIcons = [
  UsersRound,
  Building2,
  BriefcaseBusiness,
  Building2,
  UserRound,
  ChartNoAxesCombined,
  UsersRound,
];
function Index() {
  const [scrolled, setScrolled] = useState(false);
  const [showMobile, setShowMobile] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const [mobileSolution, setMobileSolution] = useState<number | null>(0);
  const [selectedNeed, setSelectedNeed] = useState("");
  const [requestVersion, setRequestVersion] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [legalOpen, setLegalOpen] = useState(false);
  useEffect(() => {
    const scroll = () => {
      setScrolled(window.scrollY > 60);
      const block = document.getElementById("comparar");
      setShowMobile(Boolean(block && block.getBoundingClientRect().top < window.innerHeight / 2));
    };
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    return () => window.removeEventListener("scroll", scroll);
  }, []);
  function quote(need?: string) {
    if (need) {
      setSelectedNeed(need);
      setRequestVersion((v) => v + 1);
    }
    document
      .getElementById("cotacao")
      ?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
        block: "start",
      });
  }
  const heading = (index: number, eyebrow: string) => {
    const b = blocks[index];
    if (!b) return null;
    return (
      <div className="section-heading">
        <h2>{b.title}</h2>
        <p>{b.lines[0]}</p>
      </div>
    );
  };
  const b2 = blocks[1],
    b3 = blocks[2],
    b4 = blocks[3],
    b5 = blocks[4],
    b6 = blocks[5],
    b7 = blocks[6],
    b8 = blocks[7],
    b9 = blocks[8],
    b10 = blocks[9],
    b11 = blocks[10],
    b12 = blocks[11],
    b13 = blocks[12],
    b14 = blocks[13],
    b15 = blocks[14];
  const panelStarts = [1, 6, 11];
  const panelTitles = [
    "PLANO EMPRESARIAL PARA SUA FAMÍLIA",
    "CONTRATAR UM PLANO PARA SUA EMPRESA",
    "REVISAR OU TROCAR O PLANO ATUAL",
  ];
  const panelIcons = [UsersRound, Building2, RefreshCw];
  const photoKeys = ["family", "business", "consulting"] as const;
  const start = panelStarts[activeTab] ?? 1;
  const panelTitle = panelTitles[activeTab] ?? panelTitles[0] ?? "";
  const panelText =
    b3.lines[start]?.replace(panelTitle + " ", "").replace(" BENEFÍCIOS:", "") ?? "";
  const photo = images[photoKeys[activeTab] ?? "family"];
  return (
    <>
      <header className={`site-header ${scrolled ? "header-scrolled" : ""}`}>
        <div className="page-width header-inner">
          <a href="#inicio" aria-label="AA Corretora de Seguros — início">
            <img
              className="site-logo"
              src={scrolled ? colorLogo.url : whiteLogo.url}
              alt="AA Seguros Gerais"
              width="130"
              height="72"
            />
          </a>
          <CTA dark={!scrolled} onClick={() => quote()}>
            {blocks[0].cta}
          </CTA>
        </div>
      </header>
      <main>
        <section className="hero" id="inicio">
          <img className="hero-photo" src={images.hero.src} alt="" fetchPriority="high" />
          <div className="hero-veil" />
          <div className="brand-planes" />
          <div className="page-width hero-grid">
            <div className="hero-content">
              <Eyebrow>Planos de Saúde Empresariais</Eyebrow>
              <h1>
                PLANOS DE SAÚDE EMPRESARIAIS <span className="highlight">A PARTIR DE 2 VIDAS.</span>
                <span className="hero-ending">
                  COMPARE OPERADORAS E ENCONTRE A OPÇÃO IDEAL PARA SUA EMPRESA!
                </span>
              </h1>
              <p className="hero-subtitle">{description}</p>
              <div className="hero-markers">
                {heroMarkers.map((marker) => (
                  <span key={marker}>{marker}</span>
                ))}
              </div>
            </div>
            <QuoteForm selectedNeed={selectedNeed} requestVersion={requestVersion} />
          </div>
        </section>
        <Section className="video-section" id="video-principal">
          <div className="video-layout">
            <div>
              <h2>{b2.lines[10]}</h2>
              <CTA onClick={() => quote()}>{blocks[0].cta}</CTA>
            </div>
            <VideoPlaceholder />
          </div>
        </Section>
        <Section id="comparar">
          <div className="editorial-grid">
            {heading(1, "Escolha bem orientada")}
            <div className="editorial-copy">
              {b2.lines.slice(1, 4).map((line) => (
                <p key={line}>{line}</p>
              ))}
              <h3>{b2.lines[4]}</h3>
              <CheckList items={b2.lines.slice(5, 10)} />
              <CTA onClick={() => quote()}>{b2.cta}</CTA>
            </div>
          </div>
        </Section>
        <Section className="surface">
          {heading(2, "Para cada necessidade")}
          <div
            className="solution-tabs desktop-solutions"
            role="tablist"
            aria-label="Qual é a sua necessidade?"
          >
            {panelTitles.map((label, i) => {
              const Icon = panelIcons[i] ?? UsersRound;
              return (
                <Button
                  key={label}
                  variant="ghost"
                  className="solution-tab"
                  role="tab"
                  id={`solution-tab-${i}`}
                  aria-selected={activeTab === i}
                  aria-controls="solution-panel"
                  tabIndex={activeTab === i ? 0 : -1}
                  onClick={() => setActiveTab(i)}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
                      e.preventDefault();
                      const next = (i + (e.key === "ArrowRight" ? 1 : 2)) % 3;
                      setActiveTab(next);
                      document.getElementById(`solution-tab-${next}`)?.focus();
                    }
                  }}
                >
                  <Icon />
                  {label}
                </Button>
              );
            })}
          </div>
          <div
            className="solution-panel desktop-solutions"
            id="solution-panel"
            role="tabpanel"
            aria-labelledby={`solution-tab-${activeTab}`}
          >
            <img
              className="editorial-photo"
              src={photo.src}
              alt={photo.alt}
              loading="lazy"
              width="600"
              height="430"
            />
            <div>
              <h3>{panelTitle}</h3>
              <p>{panelText}</p>
              <h3 className="benefit-title">BENEFÍCIOS:</h3>
              <CheckList items={b3.lines.slice(start + 1, start + 5)} />
              <CTA onClick={() => quote(needOptions[activeTab] ?? needOptions[0])}>
                {panelButtons[activeTab]}
              </CTA>
            </div>
          </div>
          <div className="mobile-solutions">
            {panelTitles.map((label, i) => {
              const mobileStart = panelStarts[i] ?? 1;
              const mobilePhoto = images[photoKeys[i] ?? "family"];
              const Icon = panelIcons[i] ?? UsersRound;
              return (
                <div className="solution-accordion" key={label}>
                  <Button
                    variant="ghost"
                    className="solution-tab"
                    aria-expanded={mobileSolution === i}
                    aria-controls={`mobile-solution-${i}`}
                    onClick={() => setMobileSolution(mobileSolution === i ? null : i)}
                  >
                    <Icon />
                    <span>{label}</span>
                    {mobileSolution === i ? <Minus /> : <Plus />}
                  </Button>
                  <div id={`mobile-solution-${i}`} hidden={mobileSolution !== i}>
                    <img
                      className="editorial-photo"
                      src={mobilePhoto.src}
                      alt={mobilePhoto.alt}
                      loading="lazy"
                      width="600"
                      height="430"
                    />
                    <p>
                      {b3.lines[mobileStart]?.replace(label + " ", "").replace(" BENEFÍCIOS:", "")}
                    </p>
                    <h3 className="benefit-title">BENEFÍCIOS:</h3>
                    <CheckList items={b3.lines.slice(mobileStart + 1, mobileStart + 5)} />
                    <CTA onClick={() => quote(needOptions[i] ?? needOptions[0])}>
                      {panelButtons[i]}
                    </CTA>
                  </div>
                </div>
              );
            })}
          </div>
          <LegalNote>{b3.lines[16]}</LegalNote>
        </Section>
        <Section className="dark-section">
          {heading(3, "Experiência e proximidade")}
          <div className="differences-grid">
            {b4.lines.slice(1, 7).map((line, i) => (
              <NumberedItem key={line} number={i + 1} {...splitItem(line)} />
            ))}
          </div>
          <p className="closing">{b4.lines[7]}</p>
          <CTA dark onClick={() => quote()}>
            {b4.cta}
          </CTA>
        </Section>
        <Section>
          {heading(4, "Famílias e empresas")}
          <div className="audience-layout">
            <div className="audience-list">
              {b5.lines.slice(1, 8).map((line, i) => {
                const Icon = audienceIcons[i] ?? UsersRound;
                const item = splitItem(line);
                return (
                  <article className="audience-item" key={line}>
                    <Icon />
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.text}</p>
                    </div>
                  </article>
                );
              })}
            </div>
            <img
              className="editorial-photo"
              src={images.audience.src}
              alt={images.audience.alt}
              loading="lazy"
              width="400"
              height="630"
            />
          </div>
          <p className="closing">{b5.lines[8]}</p>
          <CTA onClick={() => quote()}>{b5.cta}</CTA>
        </Section>
        <Section className="surface">
          {heading(5, "Possibilidades com seu CNPJ")}
          <div className="editorial-grid">
            <p>{b6.lines[1]}</p>
            <p>{b6.lines[2]}</p>
          </div>
          <h3 className="timeline-label">{b6.lines[3]}</h3>
          <div className="timeline">
            {b6.lines.slice(4, 8).map((line, i) => {
              const pos = line.indexOf(".");
              return (
                <NumberedItem
                  key={line}
                  number={i + 1}
                  title={line.slice(0, pos + 1)}
                  text={line.slice(pos + 2)}
                />
              );
            })}
          </div>
          <p className="closing">{b6.lines[8]}</p>
          <CTA onClick={() => quote()}>{b6.cta}</CTA>
          <LegalNote>{b6.lines[9]}</LegalNote>
        </Section>
        <Section className="dark-section price-section">
          <img className="background-photo" src={images.renewal.src} alt="" loading="lazy" />
          {heading(6, "Antes de renovar")}
          <div className="editorial-grid">
            <div className="editorial-copy">
              {b7.lines.slice(1, 4).map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
            <div>
              <h3>{b7.lines[4]}</h3>
              <CheckList items={b7.lines.slice(5, 10)} />
            </div>
          </div>
          <p className="closing">{b7.lines[10]}</p>
          <CTA dark onClick={() => quote(needOptions[3])}>
            {b7.cta}
          </CTA>
          <LegalNote>{b7.lines[11]}</LegalNote>
        </Section>
        <Section>
          {heading(7, "Compare operadoras")}
          <p className="operator-intro">{b8.lines[1]}</p>
          <div className="operator-layout">
            <div>
              {b8.lines.slice(2, 7).map((line) => {
                const item = splitItem(line);
                return (
                  <article className="operator-row" key={line}>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </article>
                );
              })}
            </div>
            <aside className="operator-aside">
              <h3>QUAL É A MELHOR OPÇÃO PARA VOCÊ?</h3>
              <p>{b8.lines[7].replace("QUAL É A MELHOR OPÇÃO PARA VOCÊ? ", "")}</p>
              <p className="closing">{b8.lines[8]}</p>
              <CTA onClick={() => quote()}>{b8.cta}</CTA>
            </aside>
          </div>
          <LegalNote>{b8.lines[9]}</LegalNote>
        </Section>
        <Section className="surface">
          {heading(8, "Além da mensalidade")}
          <p>{b9.lines[1]}</p>
          <h3 className="timeline-label">{b9.lines[2]}</h3>
          <div className="criteria-grid">
            {b9.lines.slice(3, 9).map((line) => {
              const item = splitItem(line);
              return (
                <article key={line}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              );
            })}
          </div>
          <p className="closing">{b9.lines[9]}</p>
          <CTA onClick={() => quote()}>{b9.cta}</CTA>
        </Section>
        <Section>
          <div className="support-grid">
            <img
              className="editorial-photo"
              src={images.support.src}
              alt={images.support.alt}
              loading="lazy"
              width="600"
              height="700"
            />
            <div className="editorial-copy">
              {heading(9, "Presença no pós-venda")}
              {b10.lines.slice(1, 4).map((line) => (
                <p key={line}>{line}</p>
              ))}
              <h3>{b10.lines[4]}</h3>
              <CheckList items={b10.lines.slice(5, 11)} />
              <p className="closing">{b10.lines[11]}</p>
              <CTA onClick={() => quote()}>{b10.cta}</CTA>
              <LegalNote>{b10.lines[12]}</LegalNote>
            </div>
          </div>
        </Section>
        <Section className="process-section">
          {heading(10, "Do primeiro contato à contratação")}
          <div className="timeline five">
            {b11.lines.slice(1, 6).map((line, i) => (
              <NumberedItem key={line} number={i + 1} {...splitItem(line)} />
            ))}
          </div>
          <p className="closing">{b11.lines[6]}</p>
          <CTA onClick={() => quote()}>{b11.cta}</CTA>
        </Section>
        <Section className="surface about-section">
          <div className="about-grid">
            <div>
              {heading(11, "Nossa história")}
              {b12.lines.slice(1, 5).map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
            <img
              className="editorial-photo about-photo"
              src={images.team.src}
              alt={images.team.alt}
              loading="lazy"
              width="600"
              height="600"
            />
          </div>
          <div className="commitment">
            <h3>NOSSO COMPROMISSO</h3>
            <p>{b12.lines[5].replace("NOSSO COMPROMISSO ", "")}</p>
          </div>
          <h3>{b12.lines[6]}</h3>
          <div className="values">
            {b12.lines.slice(7, 11).map((line) => (
              <p key={line}>
                <strong>{line.split(":")[0]}:</strong>
                {line.slice(line.indexOf(":") + 1)}
              </p>
            ))}
          </div>
          <CTA onClick={() => quote()}>{b12.cta}</CTA>
        </Section>
        <Section>
          <div className="testimonials-layout">
            <div className="section-heading">
              <h2>{b13.title}</h2>
              <p>{b13.lines[0]}</p>
              <p>{b13.lines[1]}</p>
            </div>
            {b13.lines.slice(2, 4).map((line) => (
              <div key={line}>
                <VideoPlaceholder portrait label={formCopy.testimonial} />
                <p className="testimonial-label">
                  {line.replace(" — [placeholder de vídeo 9:16]", "")}
                </p>
              </div>
            ))}
          </div>
        </Section>
        <Section className="dark-section final-section">
          <div className="brand-planes" />
          <div className="final-grid">
            <div>
              <h2>{b15.lines[0]}</h2>
              <p className="closing">{b15.lines[1]}</p>
            </div>
            <div className="editorial-copy">
              <h3>{b15.lines[2]}</h3>
              <CheckList items={b15.lines.slice(3, 8)} />
              <p>{b15.lines[8]}</p>
              <div className="final-button">
                <CTA dark onClick={() => quote()}>
                  {b15.cta}
                </CTA>
              </div>
              <LegalNote>{b15.lines[9]}</LegalNote>
            </div>
          </div>
        </Section>
        <Section className="faq-section" id="perguntas-frequentes">
          <div className="section-heading">
            <h2>{b14.title}</h2>
          </div>
          <div className="faq-grid">
            {b14.lines.map((line, i) => {
              const pos = line.indexOf("?");
              const question = line.slice(0, pos + 1);
              return (
                <div className="faq-item" key={question}>
                  <Button
                    variant="ghost"
                    className="faq-trigger"
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    aria-expanded={openFaq === i}
                    aria-controls={`faq-${i}`}
                    id={`faq-trigger-${i}`}
                  >
                    <span className="faq-number">{String(i + 1).padStart(2, "0")}</span>
                    <span className="faq-question">{question}</span>
                    {openFaq === i ? <Minus /> : <Plus />}
                  </Button>
                  <p
                    hidden={openFaq !== i}
                    className="faq-answer"
                    id={`faq-${i}`}
                    role="region"
                    aria-labelledby={`faq-trigger-${i}`}
                  >
                    {line.slice(pos + 2)}
                  </p>
                </div>
              );
            })}
          </div>
        </Section>
      </main>
      <footer className="footer">
        <div className="page-width">
          <div className="footer-grid">
            <div>
              <img
                className="site-logo"
                src={whiteLogo.url}
                alt="AA Seguros Gerais"
                loading="lazy"
                width="145"
                height="90"
              />
              <h3>AA CORRETORA DE SEGUROS</h3>
              <p>Planos de Saúde Empresariais | Benefícios Corporativos | Seguros Gerais</p>
            </div>
            <div>
              <h3>LOCALIZAÇÃO</h3>
              <p>
                Rua Dr. Oscar Monteiro de Barros, 477 — Sala 122. Vila Suzana — São Paulo/SP. CEP:
                05621-010.
              </p>
              <h3>REGISTRO SUSEP</h3>
              <p>222132522.</p>
            </div>
            <div>
              <h3>CONTATO</h3>
              <p>
                <a href="https://wa.me/5511995131885" target="_blank" rel="noreferrer">
                  WhatsApp comercial: (11) 99513-1885.
                </a>
              </p>
              <h3>SITE INSTITUCIONAL</h3>
              <p>
                <a href="https://www.aasegurosgerais.com.br" target="_blank" rel="noreferrer">
                  www.aasegurosgerais.com.br
                </a>
              </p>
            </div>
          </div>
          <div className="footer-legal" id="documentos-legais">
            <Button variant="link" onClick={() => setLegalOpen(!legalOpen)}>
              Política de Privacidade
            </Button>
            <span>·</span>
            <Button variant="link" onClick={() => setLegalOpen(!legalOpen)}>
              Termos de Uso
            </Button>
          </div>
          {legalOpen && (
            <p className="legal-pending" role="status">
              Documentos aguardando disponibilização pela AA Corretora.
            </p>
          )}
          <div className="footer-bottom">
            <span>© 2026 AA Corretora de Seguros. Todos os direitos reservados.</span>
            <span>Desenvolvido por Omnia Inteligência Digital.</span>
          </div>
        </div>
      </footer>
      <a
        className={`whatsapp-float ${showMobile ? "with-bar" : ""}`}
        href="https://wa.me/5511995131885"
        target="_blank"
        rel="noreferrer"
        aria-label="Falar com a AA Corretora no WhatsApp"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M20.52 3.48A11.82 11.82 0 0 0 12.1 0C5.55 0 .22 5.33.22 11.88c0 2.09.55 4.13 1.59 5.93L.12 24l6.34-1.66a11.85 11.85 0 0 0 5.63 1.43h.01c6.55 0 11.88-5.33 11.88-11.88a11.8 11.8 0 0 0-3.46-8.41ZM12.1 21.77a9.85 9.85 0 0 1-5.02-1.37l-.36-.21-3.76.98 1-3.66-.24-.38a9.84 9.84 0 0 1-1.51-5.25c0-5.45 4.44-9.89 9.9-9.89a9.82 9.82 0 0 1 6.99 2.9 9.82 9.82 0 0 1 2.9 7c0 5.45-4.44 9.88-9.9 9.88Zm5.43-7.4c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.37-1.46-.88-.78-1.47-1.75-1.64-2.04-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.91-2.21-.24-.58-.48-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.01-1.04 2.47s1.06 2.86 1.21 3.06c.15.2 2.1 3.21 5.1 4.5.71.31 1.27.49 1.71.62.72.23 1.37.19 1.89.12.58-.09 1.75-.72 2-1.41.24-.69.24-1.28.17-1.41-.07-.12-.27-.2-.57-.35Z" />
        </svg>
      </a>
      <div className={`mobile-cta ${showMobile ? "visible" : ""}`}>
        <CTA onClick={() => quote()}>{blocks[0].cta}</CTA>
      </div>
    </>
  );
}
