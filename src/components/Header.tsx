import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { whatsappLink } from "../data/site";

/** Ícone do grupo: uma cruz dentro do quadrado. */
function CrossMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <svg
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
      >
        <path d="M12 5v14M5 12h14" />
      </svg>
    </span>
  );
}

const NAV_ITEMS: [string, string][] = [
  ["Sobre", "#sobre"],
  ["Habilidades", "#habilidades"],
  ["Projetos", "#projetos"],
  ["Experiência", "#experiencia"],
  ["Contato", "#contato"],
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max ? (window.scrollY / max) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  return (
    <>
      <div className="scroll-progress" style={{ width: `${progress}%` }} />

      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <a href="#top" className="brand" aria-label="DIVIZA — início">
          <CrossMark />
          <span className="brand-name">
            DIVIZA<b>.</b>
          </span>
        </a>

        <nav className="desktop-nav" aria-label="Navegação principal">
          {NAV_ITEMS.map(([label, href]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <a
            className="header-cta"
            href={whatsappLink()}
            target="_blank"
            rel="noreferrer"
          >
            Falar com a gente <ArrowUpRight size={15} />
          </a>
          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      <div
        className={`mobile-menu ${menuOpen ? "is-open" : ""}`}
        aria-hidden={!menuOpen}
      >
        <span className="eyebrow">NAVEGAÇÃO / 2026</span>
        <nav>
          {NAV_ITEMS.map(([label, href], i) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>
              <span>0{i + 1}</span>
              {label}
            </a>
          ))}
        </nav>
        <a
          className="btn btn-accent"
          href={whatsappLink()}
          target="_blank"
          rel="noreferrer"
        >
          Falar no WhatsApp <ArrowUpRight />
        </a>
      </div>
    </>
  );
}
