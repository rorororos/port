import { MessageCircle } from "lucide-react";
import { whatsappLink } from "../data/site";

/** Botão flutuante fixo no canto inferior direito. */
export default function WhatsAppFloat() {
  return (
    <a
      className="whatsapp-float"
      href={whatsappLink()}
      target="_blank"
      rel="noreferrer"
      aria-label="Conversar com José Aguiar no WhatsApp"
    >
      <MessageCircle />
      <span>WHATSAPP</span>
    </a>
  );
}
