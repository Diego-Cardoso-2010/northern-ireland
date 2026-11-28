import SectionHeading from './SectionHeading.jsx';
import SmartImage from './SmartImage.jsx';
import Icon from './Icon.jsx';
import { curiosities } from '../data/curiosities.js';

export default function Curiosities({ onOpen }) {
  return (
    <section id="curiosidades" className="section" aria-labelledby="curiosidades-title">
      <div className="container">
        <SectionHeading
          id="curiosidades-title"
          eyebrow="Curiosidades marcantes"
          title="Histórias que surpreendem quem chega"
          intro="Um navio lendário, um reino de fantasia e um escritor que inventou um mundo mágico: tudo isso tem ligação com a Irlanda do Norte."
        />

        <div className="curio-list">
          {curiosities.map((c, i) => (
            <article key={c.id} className={`curio reveal ${i % 2 ? 'curio--flip' : ''}`}>
              <div className="curio-media">
                <SmartImage image={c.image} sizes="(min-width: 900px) 50vw, 100vw" width={1200} widths={[480, 800, 1200]} />
              </div>
              <div className="curio-body">
                <span className="curio-icon">
                  <Icon name={c.icon} size={28} />
                </span>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
                <button type="button" className="btn btn-link" onClick={() => onOpen(c)}>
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

export function CuriosityModalContent({ item }) {
  return (
    <>
      <div className="modal-media">
        <SmartImage image={item.image} sizes="(min-width: 900px) 800px, 100vw" width={1200} widths={[480, 800, 1200]} />
      </div>
      <div className="modal-body">
        <span className="curio-icon">
          <Icon name={item.icon} size={28} />
        </span>
        <h3 id="modal-title">{item.title}</h3>
        <p>{item.text}</p>
        {item.more.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
    </>
  );
}
