type Skill = {
  num: string;
  title: string;
  desc: string;
};

const SKILLS: Skill[] = [
  {
    num: "01",
    title: "Criação de sites",
    desc: "Sites completos, do zero: estrutura, visual e publicação.",
  },
  {
    num: "02",
    title: "Design de interface",
    desc: "Layout, tipografia e hierarquia pensados para cada marca.",
  },
  {
    num: "03",
    title: "Desenvolvimento",
    desc: "Front-end com código limpo, rápido de carregar e fácil de manter.",
  },
  {
    num: "04",
    title: "Mobile & desktop",
    desc: "Responsivo de verdade — bonito no celular e no computador.",
  },
];

const STATS: [string, string][] = [
  ["4", "anos criando sites"],
  ["2", "projetos no ar"],
  ["100%", "feito pela dupla"],
];

export default function Skills() {
  return (
    <section className="section skills" id="habilidades">
      <div className="section-heading reveal">
        <div>
          <span className="eyebrow">[ 02 / HABILIDADES ]</span>
          <h2>
            HABILIDADES
            <br />
            <em>GENTE FAZ.</em>
          </h2>
        </div>
        <p>
          Sem mistério: a gente desenha, codifica e publica. Tudo em dupla, do
          começo ao fim.
        </p>
      </div>

      <div className="skills-grid reveal">
        {SKILLS.map((skill) => (
          <article className="skill-card" key={skill.num}>
            <span className="skill-num">{skill.num}</span>
            <h3>{skill.title}</h3>
            <p>{skill.desc}</p>
          </article>
        ))}
      </div>

      <div className="stats reveal">
        {STATS.map(([value, label]) => (
          <div key={label}>
            <strong>{value}</strong>
            <span>{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
