import { useEffect, useState } from 'react';
import { Link } from '../router.jsx';
import { Btn } from './ui.jsx';
import { CONFIG } from '../config.js';

const LINKS = [
  ['/', 'Home'], ['/about', 'About Us'], ['/greater-blessings', 'Greater Blessings'],
  ['/reuse-store', 'ReUse Store'], ['/get-involved', 'Get Involved'], ['/contact', 'Contact Us'],
];

export function Header({ route }) {
  const [open, setOpen] = useState(false);
  useEffect(() => { setOpen(false); }, [route]);
  useEffect(() => { document.body.classList.toggle('menu-open', open); }, [open]);
  return (
    <header className={`site-header${open ? ' is-open' : ''}`}>
      <Link to="/" className="brand">
        <img className="brand-mark" src="/images/logo-house.png" alt="" width="40" height="46" />
        <span className="brand-text">
          <span className="brand-sub">Gladwin · Ogemaw</span>
          <span className="brand-name">The Fuller Center for Housing</span>
        </span>
      </Link>
      <nav className="nav" aria-label="Main">
        <ul id="site-menu">
          {LINKS.map(([to, label]) => (
            <li key={to}><Link to={to} aria-current={route === to ? 'page' : undefined}>{label}</Link></li>
          ))}
          <li className="nav-cta"><Btn to="/donate">Donate</Btn></li>
        </ul>
      </nav>
      <button type="button" className="menu-btn" aria-expanded={open} aria-controls="site-menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen((o) => !o)}><span /><span /></button>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <img className="footer-logo" src="/images/logo.jpg" alt="The Fuller Center for Housing ReUse Store, Gladwin-Ogemaw, MI" width="120" height="120" loading="lazy" />
          <p className="footer-tag">Safe, affordable housing for all members of our community.</p>
        </div>
        <nav aria-label="Footer">
          <p className="eyebrow">Explore</p>
          <ul>{LINKS.map(([to, l]) => <li key={to}><Link to={to}>{l}</Link></li>)}<li><Link to="/donate">Donate</Link></li></ul>
        </nav>
        <div>
          <p className="eyebrow">Visit &amp; connect</p>
          <ul>
            {CONFIG.address[0] && <li>{CONFIG.address[0]}</li>}
            <li>{CONFIG.address[1]}</li>
            {CONFIG.phone && <li><a href={`tel:${CONFIG.phone}`}>{CONFIG.phone}</a></li>}
            {CONFIG.facebook && <li><a href={CONFIG.facebook} target="_blank" rel="noreferrer">Facebook</a></li>}
            <li><a href={CONFIG.nationalUrl} target="_blank" rel="noreferrer">fullercenter.org</a></li>
          </ul>
        </div>
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} The Fuller Center for Housing · Gladwin-Ogemaw, MI</span></div>
    </footer>
  );
}
