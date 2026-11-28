import { sections, scrollToSection } from '../data/sections.js';
import { IMAGES, filePage } from '../data/images.js';

export default function Footer() {
  const credits = Object.values(IMAGES);
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <p className="footer-brand">Northern Ireland</p>
          <p className="footer-text">
            Portal informativo sobre a história, a cultura, os lugares e as curiosidades da Irlanda do
            Norte, criado como projeto web em React.
          </p>
        </div>

        <nav aria-label="Links do rodapé">
          <p className="footer-title">Seções</p>
          <ul className="footer-links">
            {sections.slice(1).map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(s.id);
                  }}
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="footer-title">Créditos das imagens</p>
          <p className="footer-small">
            Fotografias do Wikimedia Commons, publicadas sob licenças abertas ou em domínio público.
            Autor e licença completos estão em cada página de arquivo:
          </p>
          <ul className="credits">
            {credits.map((c) => (
              <li key={c.file}>
                <a href={filePage(c.file)} target="_blank" rel="noopener noreferrer">
                  {c.credit}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <p>
            Este site tem finalidade exclusivamente informativa e educacional. As informações foram
            resumidas e não substituem fontes oficiais ou especializadas. © {year}
          </p>
        </div>
      </div>
    </footer>
  );
}
