export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <img className="footer-logo" src="/images/logo.jpg" alt="The Fuller Center for Housing ReUse Store, Gladwin-Ogemaw, MI" width="132" height="132" loading="lazy" />
          <p className="footer-tag">Safe, affordable housing for all members of our community.</p>
        </div>
        <nav aria-label="Footer">
          <p className="eyebrow">Explore</p>
          <ul>
            <li><a href="#mission">Our Mission</a></li>
            <li><a href="#greater-blessing">Greater Blessings Program</a></li>
            <li><a href="#reuse-store">ReUse Store</a></li>
            <li><a href="#get-involved">Get Involved</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
        <div>
          <p className="eyebrow">Learn more</p>
          <ul>
            <li><a href="https://fullercenter.org" target="_blank" rel="noreferrer">The Fuller Center for Housing</a></li>
            <li><a href="https://fullercenter.org/manual-greater-blessing-program-overview/" target="_blank" rel="noreferrer">Greater Blessing overview</a></li>
          </ul>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} The Fuller Center for Housing · Gladwin-Ogemaw, MI</span>
        <span>West Branch, Michigan</span>
      </div>
    </footer>
  );
}
