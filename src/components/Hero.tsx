import { ArrowDown, MessageCircle, Sparkle } from "lucide-react";
import { whatsappLink } from "../data/site";

/**
 * Hero — página inicial.
 * A foto de fundo fica em public/images/hero.jpg
 * (mesa de trabalho com notebook e café).
 */
export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-photo" aria-hidden="true" />
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-grid" aria-hidden="true" />

      <div className="hero-content">
        <div className="hero-kicker">
          <Sparkle size={14} /> CRIAÇÃO DE WEBSITES · DESDE 2022
        </div>
        <h1>
          <span>DIVIZA</span>
          <strong>WEB.</strong>
        </h1>

        <div className="hero-bottom">
          <p>
            Somos Aguiar e Kauan, a dupla por trás da DIVIZA. Há 4 anos
            criando websites do zero — do layout ao código, do rascunho ao ar.
          </p>
          <div className="hero-actions">
            <a
              className="btn btn-accent"
              href={whatsappLink()}
              target="_blank"
              rel="noreferrer"
            >
              Chamar no WhatsApp <MessageCircle />
            </a>
            <a className="btn btn-ghost" href="#projetos">
              Ver projetos <ArrowDown />
            </a>
          </div>
        </div>
      </div>

      <div className="hero-index" aria-hidden="true">
        <b>DESDE</b>
        <span>2022</span>
      </div>
      <div className="hero-side-copy" aria-hidden="true">
        AGUIAR × KAUAN / CRIAÇÃO DE SITES / 4 ANOS
      </div>
    </section>
  );
}
