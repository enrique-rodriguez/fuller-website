import { useCallback, useEffect, useState } from 'react';

const GALLERY = [
  { src: '/images/reuse-store-showroom.jpg', alt: 'ReUse Store showroom with sofas, cabinets and an American flag', wide: true },
  { src: '/images/vintage-chair.jpg', alt: 'Vintage floral wingback chair', tall: true },
  { src: '/images/reuse-store-general-store.jpg', alt: 'Floral sofa in front of the General Store counter' },
  { src: '/images/reuse-store-furniture.jpg', alt: 'Antique cabinets, chairs and decor on display' },
  { src: '/images/reuse-store-beds.jpg', alt: 'Mattresses and bedroom furniture for sale', wide: true },
];

export default function ReuseStore({ section }) {
  const [active, setActive] = useState(null);
  const close = useCallback(() => setActive(null), []);
  const step = useCallback(
    (dir) => setActive((i) => (i === null ? i : (i + dir + GALLERY.length) % GALLERY.length)),
    []
  );

  useEffect(() => {
    if (active === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    document.body.classList.add('no-scroll');
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('no-scroll');
      window.removeEventListener('keydown', onKey);
    };
  }, [active, close, step]);

  if (!section) return null;
  const { eyebrow, title, paragraphs, image } = section;

  return (
    <section id="reuse-store" className="section">
      <div className="container">
        <div className="split">
          {image && (
            <figure className="framed reveal">
              <img src={image.src} alt={image.alt} loading="lazy" />
            </figure>
          )}
          <div className="reveal">
            <p className="eyebrow">{eyebrow}</p>
            <h2>{title}</h2>
            <div className="prose">
              {paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <a className="btn btn-ghost" href="#contact">Ask about donating</a>
          </div>
        </div>

        <div className="gallery">
          {GALLERY.map((g, i) => (
            <button
              key={g.src}
              type="button"
              className={`tile reveal${g.wide ? ' tile--wide' : ''}${g.tall ? ' tile--tall' : ''}`}
              style={{ '--d': `${i * 80}ms` }}
              onClick={() => setActive(i)}
              aria-label={`View photo: ${g.alt}`}
            >
              <img src={g.src} alt={g.alt} loading="lazy" />
            </button>
          ))}
        </div>
      </div>

      {active !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer" onClick={close}>
          <img src={GALLERY[active].src} alt={GALLERY[active].alt} onClick={(e) => e.stopPropagation()} />
          <p className="lightbox-caption">{GALLERY[active].alt}</p>
          <button type="button" className="lb-btn lb-close" onClick={close} aria-label="Close">×</button>
          <button type="button" className="lb-btn lb-prev" onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label="Previous photo">‹</button>
          <button type="button" className="lb-btn lb-next" onClick={(e) => { e.stopPropagation(); step(1); }} aria-label="Next photo">›</button>
        </div>
      )}
    </section>
  );
}
