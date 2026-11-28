import { useCallback, useState } from 'react';
import SectionHeading from './SectionHeading.jsx';
import SmartImage from './SmartImage.jsx';
import Modal from './Modal.jsx';
import Icon from './Icon.jsx';
import { gallery } from '../data/gallery.js';

export default function Gallery() {
  const [current, setCurrent] = useState(null); // índice da foto aberta ou null

  const close = useCallback(() => setCurrent(null), []);
  const prev = useCallback(
    () => setCurrent((i) => (i === null ? i : (i - 1 + gallery.length) % gallery.length)),
    [],
  );
  const next = useCallback(
    () => setCurrent((i) => (i === null ? i : (i + 1) % gallery.length)),
    [],
  );

  const onKeyNav = useCallback(
    (e) => {
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    },
    [prev, next],
  );

  const item = current !== null ? gallery[current] : null;

  return (
    <section id="galeria" className="section" aria-labelledby="galeria-title">
      <div className="container">
        <SectionHeading
          id="galeria-title"
          eyebrow="Galeria de fotografias"
          title="A Irlanda do Norte em imagens"
          intro="Clique em uma foto para ampliá-la e use as setas do teclado ou os botões para navegar."
        />

        <ul className="gallery-grid">
          {gallery.map((g, i) => (
            <li key={g.id} className={`gallery-item reveal ${i === 0 || i === 3 ? 'is-wide' : ''}`} style={{ '--i': i % 4 }}>
              <button
                type="button"
                onClick={() => setCurrent(i)}
                aria-label={`Ampliar foto: ${g.caption}`}
              >
                <SmartImage image={g.image} sizes="(min-width: 900px) 33vw, (min-width: 560px) 50vw, 100vw" width={800} widths={[480, 800, 1200]} />
                <span className="gallery-caption">
                  <small>{g.category}</small>
                  {g.caption}
                </span>
                <span className="gallery-expand" aria-hidden="true">
                  <Icon name="expand" size={18} />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <Modal open={item !== null} onClose={close} labelledBy="lightbox-title" className="modal--lightbox" onKeyNav={onKeyNav}>
        {item && (
          <figure className="lightbox">
            <div className="lightbox-stage">
              <button type="button" className="lb-btn lb-prev" onClick={prev} aria-label="Foto anterior">
                <Icon name="arrowLeft" size={22} />
              </button>
              <SmartImage key={item.id} image={item.image} sizes="100vw" width={1800} widths={[800, 1200, 1800]} />
              <button type="button" className="lb-btn lb-next" onClick={next} aria-label="Próxima foto">
                <Icon name="arrowRight" size={22} />
              </button>
            </div>
            <figcaption>
              <strong id="lightbox-title">{item.caption}</strong>
              <span>
                {current + 1} / {gallery.length} · {item.image.credit}
              </span>
            </figcaption>
          </figure>
        )}
      </Modal>
    </section>
  );
}
