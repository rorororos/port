/**
 * Seção Sobre — a dupla por trás da DIVIZA.
 *
 * FOTO: a imagem public/images/portrait.jpg ainda é um placeholder.
 * Para usar uma foto real da dupla (ou de um dos dois), basta salvar
 * o arquivo como "portrait.jpg" dentro de public/images/, substituindo
 * o atual. A moldura usa proporção 4:5 com object-fit: cover, então o
 * enquadramento se ajusta sozinho (foco na parte superior da imagem).
 */
export default function About() {
  return (
    <section className="section about" id="sobre">
      <div className="section-heading reveal">
        <div>
          <span className="eyebrow">[ 01 / SOBRE ]</span>
          <h2>
            AGUIAR
            <br />
            <em>E KAUAN.</em>
          </h2>
        </div>
        <p>Uma dupla, um padrão só: site bem feito.</p>
      </div>

      <div className="about-grid">
        <figure className="about-photo reveal">
          <div className="frame">
            <img
              src="/images/portrait.jpg"
              alt="Aguiar e Kauan — dupla da DIVIZA"
              loading="lazy"
            />
          </div>
          <figcaption>
            <span>AGUIAR &amp; KAUAN</span>
            <span>DIVIZA · 2026</span>
          </figcaption>
        </figure>

        <div className="about-text reveal">
          <p>
            A DIVIZA é formada por mim, <b>Aguiar</b>, e pelo <b>Kauan</b>.
            Somos uma dupla que cria websites junto — e já são 4 anos nessa.
          </p>
          <p>
            A gente cuida de tudo: layout, código e publicação. Gostamos de
            site com identidade própria, nada de template repetido — os
            trabalhos que já estão no ar aparecem logo abaixo.
          </p>

          <ul className="facts">
            <li>
              <span className="k">Dupla</span>
              <span className="v">Aguiar &amp; Kauan</span>
            </li>
            <li>
              <span className="k">Criação de sites</span>
              <span className="v">Desde 2022 — 4 anos</span>
            </li>
            <li>
              <span className="k">Base</span>
              <span className="v">Brasil</span>
            </li>
            <li>
              <span className="k">Status</span>
              <span className="v">
                <em>Aberto a projetos</em>
              </span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
