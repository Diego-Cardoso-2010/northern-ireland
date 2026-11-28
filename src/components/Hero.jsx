import SmartImage from './SmartImage.jsx';
import Icon from './Icon.jsx';
import { IMAGES } from '../data/images.js';
import { scrollToSection } from '../data/sections.js';

export default function Hero({ scrollY }) {
  // Parallax discreto: a imagem sobe mais devagar que o conteúdo (desligado por CSS em "reduzir movimento").
  const shift = Math.min(scrollY, 900) * 0.25;

  return (
    <section id="inicio" className="hero" aria-labelledby="hero-title">
      <div className="hero-media" style={{ '--shift': `${shift}px` }}>
        <SmartImage
          image={IMAGES.causewayCliffs}
          eager
          sizes="100vw"
          width={1800}
          widths={[800, 1200, 1800]}
          className="hero-img"
        />
      </div>
      <div className="hero-overlay" aria-hidden="true" />

      <div className="container hero-content">
        <p className="eyebrow hero-in" style={{ '--d': '0.1s' }}>
          Reino Unido · Ilha da Irlanda
        </p>
        <h1 id="hero-title" className="hero-in" style={{ '--d': '0.25s' }}>
          NORTHERN IRELAND
        </h1>
        <p className="hero-sub hero-in" style={{ '--d': '0.4s' }}>
          Uma terra de história, cultura e paisagens extraordinárias.
        </p>
        <p className="hero-text hero-in" style={{ '--d': '0.55s' }}>
          Da costa de basalto de Antrim às ruas de Belfast, a Irlanda do Norte reúne castelos
          medievais, montanhas graníticas, um legado industrial único e uma cultura marcada por
          resiliência. Explore este portal e descubra a região.
        </p>
        <div className="hero-cta hero-in" style={{ '--d': '0.7s' }}>
          <button type="button" className="btn btn-gold" onClick={() => scrollToSection('lugares')}>
            Explorar a Irlanda <Icon name="arrowRight" size={18} />
          </button>
          <button type="button" className="btn btn-ghost" onClick={() => scrollToSection('historia')}>
            Conhecer a história
          </button>
        </div>
      </div>

      <button
        type="button"
        className="scroll-cue"
        onClick={() => scrollToSection('conheca')}
        aria-label="Rolar para a próxima seção"
      >
        <Icon name="down" size={22} />
      </button>
    </section>
  );
}
