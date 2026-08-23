import { ArrowUp, MessageCircle } from "lucide-react";
import { InstagramIcon } from "./icons";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL, whatsappLink } from "../data/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-brand">
          <h3>
            DIVIZA<span style={{ color: "var(--accent)" }}>.</span>
          </h3>
          <p>Aguiar &amp; Kauan — criação de websites desde 2022.</p>
        </div>

        <div className="footer-col">
          <span>Navegue</span>
          <a href="#sobre">Sobre</a>
          <a href="#habilidades">Habilidades</a>
          <a href="#projetos">Projetos</a>
          <a href="#experiencia">Experiência</a>
          <a href="#contato">Contato</a>
        </div>

        <div className="footer-col">
          <span>Siga</span>
          <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">
            <InstagramIcon /> {INSTAGRAM_HANDLE}
          </a>
          <a href={whatsappLink()} target="_blank" rel="noreferrer">
            <MessageCircle /> WhatsApp
          </a>
        </div>

        <a href="#top" className="back-top" aria-label="Voltar ao topo">
          <ArrowUp size={18} />
        </a>
      </div>

      <div className="footer-bottom">
        <span>© 2026 DIVIZA</span>
        <span>AGUIAR &amp; KAUAN · BRASIL</span>
        <span>CRIANDO SITES DESDE 2022.</span>
      </div>
    </footer>
  );
}
