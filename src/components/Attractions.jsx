import SectionHeading from './SectionHeading.jsx';
import SmartImage from './SmartImage.jsx';
import Icon from './Icon.jsx';
import { attractions } from '../data/attractions.js';

export default function Attractions({ onOpen }) {
  return (
    <section id="lugares" className="section section--alt" aria-labelledby="lugares-title">
      <div className="container">
        <SectionHeading
          id="lugares-title"
          eyebrow="Lugares impressionantes"
          title="Paisagens que parecem saídas de uma lenda"
          intro="Do basalto hexagonal às ruínas diante do mar, estes são alguns dos cenários que definem a Irlanda do Norte."
        />

        <div className="attractions-grid">
          {attractions.map((a, i) => (
            <article
              key={a.id}
              className={`card attraction reveal ${i < 2 ? 'attraction--large' : ''}`}
              style={{ '--i': i }}
            >
              <div className="card-media">
                <SmartImage
                  image={a.image}
                  sizes={i < 2 ? '(min-width: 900px) 50vw, 100vw' : '(min-width: 900px) 50vw, 100vw'}
                  width={1200}
                  widths={[480, 800, 1200]}
                />
                <span className="card-tag">{a.location}</span>
              </div>
              <div className="card-body">
                <p className="card-original">{a.original}</p>
                <h3>{a.name}</h3>
                <p>{a.summary}</p>
                <button type="button" className="btn btn-link" onClick={() => onOpen(a)}>
                  Saiba mais <Icon name="arrowRight" size={16} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Conteúdo exibido dentro do modal de um ponto turístico. */
export function AttractionModalContent({ item }) {
  return (
    <>
      <div className="modal-media">
        <SmartImage image={item.image} sizes="(min-width: 900px) 800px, 100vw" width={1200} widths={[480, 800, 1200]} />
      </div>
      <div className="modal-body">
        <p className="eyebrow">{item.location}</p>
        <h3 id="modal-title">{item.name}</h3>
        <p className="modal-original">{item.original}</p>
        {item.details.map((p) => (
          <p key={p}>{p}</p>
        ))}
        {item.highlights && (
          <ul className="check-list">
            {item.highlights.map((h) => (
              <li key={h}>
                <Icon name="check" size={18} />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        )}
        {item.tip && (
          <p className="tip">
            <strong>Dica:</strong> {item.tip}
          </p>
        )}
      </div>
    </>
  );
}
