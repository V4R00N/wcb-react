import { useState } from "react";

const email = "hello@wcbrobotics.com";

export function ArrowIcon({ diagonal = false }) {
  return (
    <svg
      aria-hidden="true"
      className={diagonal ? "arrow-icon arrow-icon--diagonal" : "arrow-icon"}
      viewBox="0 0 20 20"
      fill="none"
    >
      <path d="M3.5 10h12M10.5 4.5 16 10l-5.5 5.5" />
    </svg>
  );
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <a className="brand" href="/" aria-label="WCB Robotics home">
          <img
            src="/brand/wcb-logo.png"
            alt="WCB Robotics"
            className="brand__logo"
            width="112"
            height="46"
          />
        </a>

        <button
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          className={`menu-toggle${menuOpen ? " is-open" : ""}`}
          onClick={() => setMenuOpen((open) => !open)}
          type="button"
        >
          <span />
          <span />
        </button>

        <nav
          aria-label="Main navigation"
          className={`site-nav${menuOpen ? " site-nav--open" : ""}`}
          id="primary-navigation"
        >
          <a href="/elmo/" onClick={closeMenu}>ELMO</a>
          <a href="/about/" onClick={closeMenu}>About us</a>
          <a href="/contact/" onClick={closeMenu}>Contact</a>
          <a className="nav-cta" href="/contact/#contact-form" onClick={closeMenu}>
            Book a demo <ArrowIcon />
          </a>
        </nav>
      </header>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="page-shell site-footer__main">
        <div className="site-footer__brand">
          <a className="brand brand--footer" href="/" aria-label="WCB Robotics home">
            <img
              src="/brand/wcb-logo.png"
              alt="WCB Robotics"
              className="brand__logo"
              width="136"
              height="56"
            />
          </a>
          <p>Robots for what humans shouldn’t do.</p>
        </div>
        <div className="site-footer__links">
          <span className="site-footer__label">Discover</span>
          <a href="/">Home</a>
          <a href="/elmo/">Meet ELMO</a>
          <a href="/about/">About WCB Robotics</a>
        </div>
        <div className="site-footer__contact">
          <span className="site-footer__label">Start a conversation</span>
          <a className="footer-email" href={`mailto:${email}`}>
            {email} <ArrowIcon diagonal />
          </a>
          <a className="footer-demo-link" href="/contact/#contact-form">
            Book a building assessment <ArrowIcon />
          </a>
        </div>
      </div>
      <div className="page-shell site-footer__bottom">
        <span>© {new Date().getFullYear()} WCB Robotics</span>
        <span>Engineered for a safer way up.</span>
        <a href="/">Back to home ↑</a>
      </div>
    </footer>
  );
}
