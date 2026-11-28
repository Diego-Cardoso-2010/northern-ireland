import SectionHeading from './SectionHeading.jsx';
import Icon from './Icon.jsx';
import SmartImage from './SmartImage.jsx';
import { culture, belfastHighlights } from '../data/culture.js';
import { IMAGES } from '../data/images.js';

export default function Culture() {
  return (
    <section id="cultura" className="section section--alt" aria-labelledby="cultura-title">
      <div className="container">
        <SectionHeading
          id="cultura-title"
          eyebrow="Cultura e vida na região"
          title="O cotidiano de um lugar entre duas tradições"
          intro="Na Irlanda do Norte, influências britânicas e irlandesas convivem com uma cena criativa, universitária e tecnológica em crescimento."
        />

        <div className="culture-grid">
          {culture.map((c, i) => (
            <article key={c.title} className="culture-card reveal" style={{ '--i': i % 3 }}>
              <span className="fact-icon">
                <Icon name={c.icon} size={24} />
              </span>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </article>
          ))}
        </div>

        <div className="belfast reveal">
          <div className="belfast-media">
            <SmartImage image={IMAGES.titanicQuarter} sizes="(min-width: 900px) 50vw, 100vw" width={1200} widths={[480, 800, 1200]} />
          </div>
          <div className="belfast-body">
            <p className="eyebrow">Em destaque</p>
            <h3>Belfast: educação, turismo e tecnologia</h3>
            <p>
              Capital da Irlanda do Norte, Belfast une universidades de prestígio, um centro histórico
              revitalizado, o turismo ligado ao Titanic e ao cinema e um setor de tecnologia que atrai
              empresas e talentos de todo o mundo.
            </p>
            <ul className="stats">
              {belfastHighlights.map((s) => (
                <li key={s.label}>
                  <strong>{s.value}</strong>
                  <span>{s.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
