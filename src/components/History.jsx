import { useRef, useState } from 'react';
import SectionHeading from './SectionHeading.jsx';
import { timeline } from '../data/timeline.js';

export default function History() {
  const [index, setIndex] = useState(0);
  const tabRefs = useRef([]);
  const current = timeline[index];

  // Navegação por teclado no padrão de abas (setas, Home e End).
  const onKeyDown = (e) => {
    let next = index;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (index + 1) % timeline.length;
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (index - 1 + timeline.length) % timeline.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = timeline.length - 1;
    else return;
    e.preventDefault();
    setIndex(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="historia" className="section history" aria-labelledby="historia-title">
      <div className="container">
        <SectionHeading
          id="historia-title"
          eyebrow="História e conflitos"
          title="Três marcos para entender a Irlanda do Norte"
          intro="Uma história complexa, vivida de formas diferentes por comunidades diferentes. Aqui, ela é apresentada de maneira factual e imparcial."
        />

        <div className="timeline reveal">
          <div
            className="timeline-track"
            role="tablist"
            aria-label="Linha do tempo"
            aria-orientation="horizontal"
            onKeyDown={onKeyDown}
          >
            <div className="timeline-line" aria-hidden="true">
              <span style={{ width: `${(index / (timeline.length - 1)) * 100}%` }} />
            </div>
            {timeline.map((ev, i) => (
              <button
                key={ev.id}
                ref={(el) => (tabRefs.current[i] = el)}
                type="button"
                role="tab"
                id={`tab-${ev.id}`}
                aria-selected={i === index}
                aria-controls={`panel-${ev.id}`}
                tabIndex={i === index ? 0 : -1}
                className={`timeline-node ${i === index ? 'is-active' : ''} ${i < index ? 'is-past' : ''}`}
                onClick={() => setIndex(i)}
              >
                <span className="timeline-dot" aria-hidden="true" />
                <span className="timeline-year">{ev.year}</span>
                <span className="timeline-label">{ev.label}</span>
              </button>
            ))}
          </div>

          <div
            key={current.id}
            className="timeline-panel"
            role="tabpanel"
            id={`panel-${current.id}`}
            aria-labelledby={`tab-${current.id}`}
            tabIndex={0}
          >
            <p className="panel-year">{current.year}</p>
            <h3>{current.label}</h3>
            {current.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <h4>Pontos principais</h4>
            <ul className="plain-list">
              {current.context.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
            <div className="panel-nav">
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => setIndex((i) => Math.max(0, i - 1))}
                disabled={index === 0}
              >
                Anterior
              </button>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => setIndex((i) => Math.min(timeline.length - 1, i + 1))}
                disabled={index === timeline.length - 1}
              >
                Próximo
              </button>
            </div>
          </div>
        </div>

        <p className="history-note reveal">
          Este resumo não substitui a leitura de fontes históricas especializadas. Muitos episódios
          deste período ainda são lembrados com dor por famílias e comunidades.
        </p>
      </div>
    </section>
  );
}
