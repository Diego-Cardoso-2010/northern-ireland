import { useState } from 'react';
import { imgSrcSet, imgUrl } from '../data/images.js';

/**
 * Imagem responsiva com lazy loading, srcset e tratamento de erro.
 * Se a foto não carregar, mostra um painel verde com o texto alternativo.
 */
export default function SmartImage({
  image,
  sizes = '100vw',
  eager = false,
  width = 1200,
  className = '',
  widths,
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className={`img-fallback ${className}`.trim()} role="img" aria-label={image.alt}>
        <span>{image.alt}</span>
      </div>
    );
  }

  return (
    <img
      className={className}
      src={imgUrl(image.file, width)}
      srcSet={imgSrcSet(image.file, widths)}
      sizes={sizes}
      alt={image.alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={eager ? 'high' : 'auto'}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
    />
  );
}
