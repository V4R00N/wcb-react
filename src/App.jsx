import { useEffect, useState } from "react";

const email = "hello@wcbrobotics.com";

function ArrowIcon({ diagonal = false }) {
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

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.add("has-js");
    const items = document.querySelectorAll("[data-reveal]");
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reducedMotion || !("IntersectionObserver" in window)) {
      items.forEach((item) => item.classList.add("is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -36px 0px" },
    );

    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const hero = document.querySelector(".hero");
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (!hero || reduceMotion) return undefined;

    let frame = 0;
    const updateProgress = () => {
      frame = 0;
      const progress = Math.min(
        window.scrollY / Math.max(hero.offsetHeight, 1),
        1,
      );
      hero.style.setProperty("--hero-progress", progress.toFixed(3));
    };
    const requestProgressUpdate = () => {
      if (frame === 0) frame = window.requestAnimationFrame(updateProgress);
    };

    window.addEventListener("scroll", requestProgressUpdate, { passive: true });
    requestProgressUpdate();

    return () => {
      window.removeEventListener("scroll", requestProgressUpdate);
      if (frame !== 0) window.cancelAnimationFrame(frame);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="site-header">
        <a className="brand" href="#top" aria-label="WCB Robotics home">
          <img
            src="/brand/wcb-mark-white.svg"
            alt=""
            className="brand__mark"
            width="34"
            height="34"
          />
          <span className="brand__name">
            WCB <span>ROBOTICS</span>
          </span>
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
          <a href="#elmo" onClick={closeMenu}>The ELMO</a>
          <a href="#technology" onClick={closeMenu}>Technology</a>
          <a href="#questions" onClick={closeMenu}>Questions</a>
          <a className="nav-cta" href="#demo" onClick={closeMenu}>
            Book a demo <ArrowIcon />
          </a>
        </nav>
      </header>

      <main id="main">
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="hero__grid" aria-hidden="true" />
          <div className="hero__orb hero__orb--one" aria-hidden="true" />
          <div className="hero__orb hero__orb--two" aria-hidden="true" />
          <div className="hero__inner page-shell">
            <div className="hero__copy">
              <p className="eyebrow hero__eyebrow">
                <span className="eyebrow__dot" />
                Autonomous facade care
              </p>
              <h1 id="hero-title">
                A new view
                <br />
                on <span>what’s possible.</span>
              </h1>
              <p className="hero__description">
                Meet ELMO — the autonomous robot bringing a safer, smarter way
                to clean the glass that shapes our cities.
              </p>
              <div className="hero__actions">
                <a className="button button--primary" href="#demo">
                  Book a demo <ArrowIcon />
                </a>
                <a className="text-link text-link--light" href="#elmo">
                  Discover ELMO <ArrowIcon />
                </a>
              </div>
            </div>

            <div className="hero__product" aria-label="ELMO facade-cleaning robot">
              <div className="hero__product-halo" aria-hidden="true" />
              <span className="hero__product-index" aria-hidden="true">01 / 04</span>
              <img
                src="/images/elmo-product.webp"
                alt="ELMO's compact white facade-cleaning robot, viewed from the front"
                className="hero__product-image"
                fetchPriority="high"
              />
              <div className="hero__product-caption">
                <span className="caption-line" />
                <span>Engineered for the everyday extraordinary.</span>
              </div>
              <span className="hero__product-wordmark" aria-hidden="true">ELMO</span>
            </div>

            <a className="hero__scroll" href="#elmo">
              <span className="hero__scroll-line" />
              Scroll to explore
            </a>
            <span className="hero__side-note" aria-hidden="true">
              THE NEXT GENERATION OF GLASS CARE
            </span>
          </div>
        </section>

        <section className="intro section-pad" id="elmo" aria-labelledby="intro-title">
          <div className="page-shell">
            <div className="section-heading" data-reveal>
              <p className="eyebrow eyebrow--dark">A different way up</p>
              <h2 id="intro-title">
                The view from the ground
                <br />
                <span>is changing.</span>
              </h2>
              <p className="section-heading__body">
                ELMO climbs, cleans and moves across glass facades while your
                team stays safely on the ground. A purpose-built robot for a
                job that’s ready to move forward.
              </p>
            </div>

            <div className="stat-row" data-reveal>
              <div className="stat">
                <span className="stat__value">16<span>kg</span></span>
                <span className="stat__label">Lightweight by design</span>
              </div>
              <div className="stat">
                <span className="stat__value">4,000</span>
                <span className="stat__label">sq. ft. cleaned per hour</span>
              </div>
              <div className="stat">
                <span className="stat__value">~90<span>min</span></span>
                <span className="stat__label">Battery life per charge</span>
              </div>
              <p className="stat-row__note">
                Designed to make every shift
                <br />
                safer and more productive.
              </p>
            </div>
          </div>
        </section>

        <section className="field-story" aria-labelledby="field-title">
          <div className="field-story__image-wrap">
            <img
              src="/images/elmo-on-glass.jpg"
              alt="ELMO positioned on the glass facade of a commercial building"
              className="field-story__image"
              loading="lazy"
            />
            <span className="field-story__image-label">
              ELMO · ON THE FACADE
            </span>
          </div>
          <div className="field-story__copy" data-reveal>
            <p className="eyebrow eyebrow--dark">A better kind of elevation</p>
            <h2 id="field-title">
              Keep people
              <br />
              on the ground.
            </h2>
            <p>
              High-rise glass deserves a better answer than putting people at
              height. ELMO brings the work to the facade with remote operation
              from the ground — helping reduce exposure to one of the most
              demanding jobs in building care.
            </p>
            <a className="text-link" href="#technology">
              See how it works <ArrowIcon />
            </a>
          </div>
        </section>

        <section className="technology section-pad" id="technology" aria-labelledby="technology-title">
          <div className="page-shell">
            <div className="technology__intro" data-reveal>
              <div>
                <p className="eyebrow eyebrow--dark">Thoughtful engineering</p>
                <h2 id="technology-title">
                  Built for the
                  <br />
                  <span>way up.</span>
                </h2>
              </div>
              <p className="technology__lead">
                Every part of ELMO is designed around the realities of working
                on glass — from how it grips to how it gets home safely.
              </p>
            </div>

            <div className="feature-grid">
              <article className="feature-card feature-card--wide" data-reveal>
                <div className="feature-card__image feature-card__image--light">
                  <img
                    src="/images/elmo-suction.webp"
                    alt="Side view of ELMO's compact chassis and non-contact suction system"
                    loading="lazy"
                  />
                  <span className="feature-card__number">01</span>
                </div>
                <div className="feature-card__copy">
                  <div>
                    <p className="feature-card__eyebrow">Patented technology</p>
                    <h3>Hold close.<br />Move freely.</h3>
                  </div>
                  <p>
                    Non-contact suction keeps ELMO close to the glass while its
                    wheels move across the surface.
                  </p>
                </div>
              </article>

              <article className="feature-card" data-reveal>
                <div className="feature-card__image">
                  <img
                    src="/images/elmo-cleaning.webp"
                    alt="Close-up render of ELMO's glass-cleaning mechanism"
                    loading="lazy"
                  />
                  <span className="feature-card__number">02</span>
                </div>
                <div className="feature-card__copy feature-card__copy--stack">
                  <div>
                    <p className="feature-card__eyebrow">Continuous cleaning</p>
                    <h3>Clean more.<br />Waste less.</h3>
                  </div>
                  <p>
                    A closed-loop system filters and reuses water as ELMO
                    cleans, helping keep the process efficient.
                  </p>
                </div>
              </article>

              <article className="feature-card" data-reveal>
                <div className="feature-card__image">
                  <img
                    src="/images/elmo-tether.webp"
                    alt="ELMO's roof-mounted tether winch system"
                    loading="lazy"
                  />
                  <span className="feature-card__number">03</span>
                </div>
                <div className="feature-card__copy feature-card__copy--stack">
                  <div>
                    <p className="feature-card__eyebrow">An added layer</p>
                    <h3>Safety, by<br />every measure.</h3>
                  </div>
                  <p>
                    Redundant systems and an optional smart tether add
                    reassurance to every operation.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="mission" aria-labelledby="mission-title">
          <div className="mission__image">
            <img
              src="/images/elmo-field.webp"
              alt="A glass commercial tower viewed from below"
              loading="lazy"
            />
            <div className="mission__image-overlay" />
            <span className="mission__image-stamp">WCB ROBOTICS · ELMO</span>
          </div>
          <div className="mission__copy" data-reveal>
            <p className="eyebrow eyebrow--light">A clearer future</p>
            <h2 id="mission-title">
              The best work
              <br />
              happens when
              <br />
              people are safe.
            </h2>
            <p>
              ELMO is built around a simple idea: let technology take on the
              risk, while people bring their expertise to the work.
            </p>
            <a className="text-link text-link--light" href="#demo">
              Let’s talk about your building <ArrowIcon />
            </a>
          </div>
        </section>

        <section className="questions section-pad" id="questions" aria-labelledby="questions-title">
          <div className="page-shell questions__layout">
            <div className="questions__intro" data-reveal>
              <p className="eyebrow eyebrow--dark">Good questions</p>
              <h2 id="questions-title">
                A better way
                <br />
                starts with
                <br />
                <span>a conversation.</span>
              </h2>
              <p>
                Every facade is different. Here are a few things teams often
                ask us when they first meet ELMO.
              </p>
              <a className="text-link" href={`mailto:${email}?subject=Question%20about%20ELMO`}>
                Ask our team <ArrowIcon />
              </a>
            </div>

            <div className="faq-list" data-reveal>
              <details className="faq-item">
                <summary>
                  Can ELMO work on my building?
                  <span className="faq-item__icon" aria-hidden="true" />
                </summary>
                <p>
                  Facades differ in access, geometry and glass type. WCB
                  Robotics can assess your building and help determine whether
                  ELMO is a fit.
                </p>
              </details>
              <details className="faq-item">
                <summary>
                  How is ELMO operated?
                  <span className="faq-item__icon" aria-hidden="true" />
                </summary>
                <p>
                  ELMO is remotely operated by a team on the ground, so people
                  can guide the work without hanging from ropes.
                </p>
              </details>
              <details className="faq-item">
                <summary>
                  What happens if conditions change?
                  <span className="faq-item__icon" aria-hidden="true" />
                </summary>
                <p>
                  ELMO is designed with redundant electronics and motors,
                  backup power and an optional tether system. Talk with the
                  team about the operating plan for your site.
                </p>
              </details>
            </div>
          </div>
        </section>

        <section className="demo" id="demo" aria-labelledby="demo-title">
          <div className="demo__glow" aria-hidden="true" />
          <div className="page-shell demo__inner" data-reveal>
            <p className="eyebrow eyebrow--light">
              Your building is one of a kind
            </p>
            <h2 id="demo-title">
              Let’s see what
              <br />
              ELMO can do <span>for you.</span>
            </h2>
            <p className="demo__description">
              Book a conversation with our team. We’ll look at your facade
              together and explore what a safer clean could look like.
            </p>
            <a
              className="button button--light"
              href={`mailto:${email}?subject=Book%20an%20ELMO%20demo`}
            >
              Book a demo <ArrowIcon />
            </a>
            <span className="demo__email">
              Prefer email? <a href={`mailto:${email}`}>{email}</a>
            </span>
          </div>
          <div className="demo__robot" aria-hidden="true">
            <img src="/images/elmo-product.webp" alt="" loading="lazy" />
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-shell site-footer__main">
          <a className="brand brand--footer" href="#top" aria-label="WCB Robotics home">
            <img
              src="/brand/wcb-mark-white.svg"
              alt=""
              className="brand__mark"
              width="34"
              height="34"
            />
            <span className="brand__name">
              WCB <span>ROBOTICS</span>
            </span>
          </a>
          <p>Robots for what humans shouldn’t do.</p>
          <a className="footer-email" href={`mailto:${email}`}>
            {email} <ArrowIcon diagonal />
          </a>
        </div>
        <div className="page-shell site-footer__bottom">
          <span>© {new Date().getFullYear()} WCB Robotics</span>
          <a href="#top">Back to top ↑</a>
          <span>ELMO · Autonomous facade cleaning</span>
        </div>
      </footer>
    </>
  );
}

export default App;
