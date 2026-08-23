/**
 * Dados centrais do site.
 * Edite aqui e as mudanças se refletem em todas as seções.
 */

export const GROUP = "DIVIZA";
export const MEMBERS = ["Aguiar", "Kauan"];

/** Início da criação de websites (4 anos de estrada) */
export const SINCE = 2022;
export const YEARS = 4;

/** WhatsApp — +55 99 9903-4351 (apenas dígitos, com código do país) */
export const WHATSAPP_NUMBER = "559999034351";

/** Mensagem automática exibida ao abrir a conversa */
export const WHATSAPP_MESSAGE =
  "Olá, vim pelo seu site e gostaria de começar um projeto!";

/** Monta o link do WhatsApp já com a mensagem preenchida */
export const whatsappLink = (message: string = WHATSAPP_MESSAGE) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

/** Rede social ativa */
export const INSTAGRAM_URL = "https://www.instagram.com/divizas/";
export const INSTAGRAM_HANDLE = "@divizas";

/*
 * ─────────────────────────────────────────────────────────────
 * FUTURO — redes e canais para reativar quando fizer sentido.
 * Basta descomentar e usar onde for necessário (Contato/Footer).
 * ─────────────────────────────────────────────────────────────
 *
 * export const EMAIL = "seuemail@exemplo.com";
 * export const LINKEDIN_URL = "https://www.linkedin.com/in/seu-usuario/";
 * export const DRIBBBLE_URL = "https://dribbble.com/seu-usuario/";
 */
