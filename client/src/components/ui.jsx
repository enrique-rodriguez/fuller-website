import { useCallback, useEffect, useState } from 'react';
import { Link } from '../router.jsx';

// Button / link. `to` = page inside the site, `href` = outside link (opens new tab).
// An empty href (not yet filled in config.js) renders a visible "needs a link" stub in dev.
export function Btn({ to, href, kind = 'primary', children, ...rest }) {
  const cls = `btn btn-${kind}`;
  if (to) return <Link to={to} className={cls} {...rest}>{children}</Link>;
  if (!href) return <span className={`${cls} is-missing`} title="Add this link in src/config.js">{children}</span>;
  return <a className={cls} href={href} target="_blank" rel="noreferrer" {...rest}>{children}</a>;
}

export function PageHead({ kicker, title, children }) {
  return (
    <header className="page-head">
      <div className="container">
        {kicker && <p className="eyebrow">{kicker}</p>}
        <h1>{title}</h1>
        {children && <p className="lead">{children}</p>}
      </div>
    </header>
  );
}

// Photo grid with lightbox. Pulls from the Google Drive album when configured on the
// server (/api/photos/:album); otherwise shows the `fallback` photos.
export function Photos({ album, fallback = [], limit }) {
  const [drive, setDrive] = useState(null);
  const [active, setActive] = useState(null);
  useEffect(() => {
    fetch(`/api/photos/${album}`).then((r) => r.json()).then((d) => setDrive(d.photos || [])).catch(() => setDrive([]));
  }, [album]);
  const all = drive?.length ? drive.map((p) => ({ src: p.src, full: p.full, alt: p.name || 'Photo' })) : fallback.map((p) => ({ ...p, full: p.src }));
  const photos = limit ? all.slice(0, limit) : all;
  const close = useCallback(() => setActive(null), []);
  const step = useCallback((d) => setActive((i) => (i === null ? i : (i + d + photos.length) % photos.length)), [photos.length]);

  useEffect(() => {
    if (active === null) return;
    const key = (e) => { if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); };
    document.body.classList.add('no-scroll');
    window.addEventListener('keydown', key);
    return () => { document.body.classList.remove('no-scroll'); window.removeEventListener('keydown', key); };
  }, [active, close, step]);

  if (!photos.length) return null;
  return (
    <>
      <div className="gallery">
        {photos.map((p, i) => (
          <button key={p.src} type="button" className="tile" onClick={() => setActive(i)} aria-label={`View photo: ${p.alt}`}>
            <img src={p.src} alt={p.alt} loading="lazy" referrerPolicy="no-referrer" />
          </button>
        ))}
      </div>
      {active !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" onClick={close}>
          <img src={photos[active].full} alt={photos[active].alt} onClick={(e) => e.stopPropagation()} referrerPolicy="no-referrer" />
          <button type="button" className="lb-btn lb-close" onClick={close} aria-label="Close">×</button>
          <button type="button" className="lb-btn lb-prev" onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label="Previous">‹</button>
          <button type="button" className="lb-btn lb-next" onClick={(e) => { e.stopPropagation(); step(1); }} aria-label="Next">›</button>
        </div>
      )}
    </>
  );
}

export const STORE_PHOTOS = [
  { src: '/images/reuse-store-showroom.jpg', alt: 'ReUse Store showroom with sofas, cabinets and an American flag' },
  { src: '/images/vintage-chair.jpg', alt: 'Vintage floral wingback chair' },
  { src: '/images/reuse-store-general-store.jpg', alt: 'Floral sofa in front of the General Store counter' },
  { src: '/images/reuse-store-furniture.jpg', alt: 'Antique cabinets, chairs and decor on display' },
  { src: '/images/reuse-store-beds.jpg', alt: 'Mattresses and bedroom furniture for sale' },
];
