import { useEffect, useRef, type ReactNode } from "react";
import { ArrowUpRight, Check, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formCopy } from "@/content/lp";

export function Section({ children, className = "", id }: { children: ReactNode; className?: string; id?: string }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(entries => { if (entries.some(entry => entry.isIntersecting)) { element.classList.add("section-entered"); observer.disconnect(); } }, { threshold: .06 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return <section ref={ref} id={id} className={`section ${className}`}><div className="page-width">{children}</div></section>;
}
export function Eyebrow({ children, number }: { children: ReactNode; number?: number }) {
  return <div className="eyebrow"><span className="eyebrow-line" />{number ? <span>{String(number).padStart(2, "0")}</span> : children}</div>;
}
export function CTA({ children, onClick, dark = false }: { children: ReactNode; onClick: () => void; dark?: boolean }) {
  return <Button variant={dark ? "sky" : "quote"} onClick={onClick}>{children}<ArrowUpRight aria-hidden="true" /></Button>;
}
export function LegalNote({ children }: { children: ReactNode }) { return <p className="legal-note">{children}</p>; }
export function CheckList({ items }: { items: readonly string[] }) {
  return <ul className="check-list">{items.map(item => <li key={item}><Check size={19} strokeWidth={1.5} aria-hidden="true" /><span>{item}</span></li>)}</ul>;
}
export function NumberedItem({ number, title, text }: { number: number; title: string; text: string }) {
  return <article className="numbered-item"><span className="outline-number">{String(number).padStart(2, "0")}</span><div><h3>{title}</h3><p>{text}</p></div></article>;
}
export function VideoPlaceholder({ portrait = false, label }: { portrait?: boolean; label?: string }) {
  return <div className={`video-placeholder ${portrait ? "portrait-video" : ""}`} aria-label={label ?? formCopy.video}><div className="play-symbol"><Play size={23} strokeWidth={1.5} aria-hidden="true" /></div><span>{label ?? formCopy.video}</span><span className="video-corner" aria-hidden="true">{portrait ? "9:16" : "16:9"}</span></div>;
}
