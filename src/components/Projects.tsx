import { ArrowUpRight } from "lucide-react";

/* ────────────────────────────────────────────────────────────────────
   SEÇÃO DE PROJETOS — ATIVA.

   Projetos reais, publicados. Cada card leva direto para o site.
   Para adicionar um novo projeto: inclua um objeto no array abaixo
   e coloque a imagem (thumbnail) em public/images/.
   ──────────────────────────────────────────────────────────────────── */

type Project = {
  title: string;
  tag: string;
  image: string;
  url: string;
  /** ocupa uma fatia maior do grid (7 colunas em vez de 5) */
  wide?: boolean;
};

const PROJECTS: Project[] = [
  {
    title: "DroopeGrillz",
    tag: "Grillz sob medida",
    image: "/images/projeto-droopegrillz.jpg",
    url: "https://droopegrillz.com.br/",
    wide: true,
  },
  {
    title: "Lumi Cookies",
    tag: "Cookies artesanais · Pindamonhangaba",
    image: "/images/projeto-lumicookies.jpg",
    url: "https://lumicookies.netlify.app/",
  },
];

export default function Projects() {
  if (PROJECTS.length === 0) return null;

  return (
    <section className="section projects" id="projetos">
      <div className="section-heading reveal">
        <div>
          <span className="eyebrow">[ 03 / PROJETOS ]</span>
          <h2>
            TRABALHOS
            <br />
            <em>NO AR.</em>
          </h2>
        </div>
        <p>
          Projetos reais, publicados e funcionando. Clique em qualquer um para
          visitar o site.
        </p>
      </div>

      <div className="product-grid">
        {PROJECTS.map((project, i) => (
          <a
            className={`product-card reveal ${project.wide ? "product-card--wide" : ""}`}
            key={project.title}
            href={project.url}
            target="_blank"
            rel="noreferrer"
            aria-label={`Visitar o site ${project.title}`}
          >
            <div className="product-image">
              <span className="product-number">0{i + 1}</span>
              <span className="product-go" aria-hidden="true">
                <ArrowUpRight size={18} />
              </span>
              <img src={project.image} alt={project.title} loading="lazy" />
            </div>
            <div className="product-meta">
              <h3>{project.title}</h3>
              <span>
                {project.tag}
                <br />
                <b>Visitar site ↗</b>
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
