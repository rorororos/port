type Experience = {
  num: string;
  title: string;
  role: string;
  period: string;
  desc: string;
};

/**
 * Experiências da dupla.
 * Para adicionar novas experiências, basta incluir itens neste array.
 */
const EXPERIENCES: Experience[] = [
  {
    num: "01",
    title: "DIVIZA",
    role: "Criação de websites",
    period: "2022 — hoje",
    desc: "Nosso grupo. A gente planeja, desenha, codifica e publica cada site — do primeiro rascunho ao domínio no ar.",
  },
  {
    num: "02",
    title: "Autônomo",
    role: "Projetos próprios e independentes",
    period: "2022 — hoje",
    desc: "Trabalhos tocados por nós dois, como o DroopeGrillz e a Lumi Cookies — ambos publicados e em funcionamento.",
  },
];

/*
 * ──────────────────────────────────────────────────────────────────
 * FUTURO — modelo de item para quando entrarem novas experiências.
 * Copie o objeto abaixo para dentro do array EXPERIENCES e ajuste:
 *
 * {
 *   num: "03",
 *   title: "Nome da empresa ou cliente",
 *   role: "Cargo / função exercida",
 *   period: "2026 — 2027",
 *   desc: "O que foi feito de fato, em uma ou duas frases objetivas.",
 * },
 * ──────────────────────────────────────────────────────────────────
 */

export default function Experience() {
  return (
    <section className="section experience" id="experiencia">
      <div className="section-heading reveal">
        <div>
          <span className="eyebrow">[ 04 / EXPERIÊNCIA ]</span>
          <h2>
            4 ANOS
            <br />
            <em>DE ESTRADA.</em>
          </h2>
        </div>
        <p>
          Começamos em 2022 criando os primeiros sites e seguimos na mesma
          pegada: projeto por projeto.
        </p>
      </div>

      <div className="xp-list reveal">
        {EXPERIENCES.map((xp) => (
          <article className="xp-row" key={xp.num}>
            <span className="xp-num">{xp.num}</span>
            <div className="xp-main">
              <h3>{xp.title}</h3>
              <p className="role">{xp.role}</p>
            </div>
            <div className="xp-side">
              <span className="period">{xp.period}</span>
              <p>{xp.desc}</p>
            </div>
          </article>
        ))}
      </div>

      <p className="xp-note reveal">
        <b>//</b> Esta lista cresce junto com a gente — sempre com
        experiências reais.
      </p>
    </section>
  );
}
