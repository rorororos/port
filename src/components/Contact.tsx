import { MessageCircle } from "lucide-react";
import { InstagramIcon } from "./icons";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL, whatsappLink } from "../data/site";

/**
 * Seção Contato.
 * Canal principal: WhatsApp (abre a conversa com mensagem preenchida).
 * Rede social ativa: apenas Instagram.
 */
export default function Contact() {
  return (
    <section className="section contact" id="contato">
      <span className="eyebrow reveal">[ 05 / CONTATO ]</span>
      <h2 className="reveal">
        VAMOS
        CONVERSAR
        <br />
        <em>CONVERSAR.</em>
      </h2>
      <p className="reveal">
        Tem um projeto de site em mente? Chama a gente no WhatsApp — é o
        jeito mais rápido de falar com a dupla.
      </p>

      <div className="contact-actions reveal">
        <a
          className="btn-whatsapp"
          href={whatsappLink()}
          target="_blank"
          rel="noreferrer"
        >
          <MessageCircle />
          Chamar no WhatsApp
        </a>

        <div className="socials-row">
          <span className="label">Ou acompanha no</span>
          <a
            className="social-link"
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noreferrer"
            aria-label={`Instagram (${INSTAGRAM_HANDLE})`}
          >
            <InstagramIcon />
            {INSTAGRAM_HANDLE}
          </a>
        </div>

        {/*
         * ────────────────────────────────────────────────────────────
         * FUTURO — outros canais, para reativar quando fizer sentido:
         *
         * E-mail:
         * <a className="social-link" href={`mailto:${EMAIL}`}>
         *   <Mail /> {EMAIL}
         * </a>
         *
         * LinkedIn:
         * <a className="social-link" href={LINKEDIN_URL} target="_blank" rel="noreferrer">
         *   LinkedIn
         * </a>
         *
         * (URLs ficam em src/data/site.ts)
         * ────────────────────────────────────────────────────────────
         */}
      </div>
    </section>
  );
}
