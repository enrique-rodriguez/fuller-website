import { useEffect, useState } from 'react';

const LINKS = [
  { href: '#mission', label: 'Mission' },
  { href: '#greater-blessing', label: 'Greater Blessings' },
  { href: '#reuse-store', label: 'ReUse Store' },
  { href: '#get-involved', label: 'Get Involved' },
  { href: '#contact', label: 'Contact' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}>
      <a href="#mission" className="brand" onClick={() => setOpen(false)}>
        <HouseMark />
        <span className="brand-text">
          <span className="brand-name">The Fuller Center</span>
          <span className="brand-sub">for Housing · Gladwin-Ogemaw</span>
        </span>
      </a>

      <nav className="nav" aria-label="Main">
        <ul id="site-menu">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setOpen(false)}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <button
        type="button"
        className="menu-btn"
        aria-expanded={open}
        aria-controls="site-menu"
        aria-label={open ? 'Close menu' : 'Open menu'}
        onClick={() => setOpen((o) => !o)}
      >
        <span />
        <span />
      </button>
    </header>
  );
}

function HouseMark() {
  return (
    <svg className="brand-mark" viewBox="0 0 40 40" aria-hidden="true">
      <path d="M6 18 L20 6 L34 18" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M11 16 V34 H17 V24 H23 V34 H29 V16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />
    </svg>
  );
}
