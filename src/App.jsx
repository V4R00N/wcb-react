import { useEffect, useRef, useState } from "react";

const email = "hello@wcbrobotics.com";

const heroConcepts = [
  { id: "particles", label: "Particle glass" },
  { id: "sequence", label: "Scroll sequence" },
  { id: "cinematic", label: "Field film" },
];

const technologyConcepts = [
  { id: "sticky", label: "Live system" },
  { id: "scrollytelling", label: "Scroll story" },
  { id: "editorial", label: "Field guide" },
];

const heroFrames = [
  {
    src: "/images/elmo-product.webp",
    label: "A compact chassis",
    alt: "ELMO's compact robot chassis, shown from below",
  },
  {
    src: "/images/elmo-suction.webp",
    label: "Non-contact suction",
    alt: "Side view of ELMO's non-contact suction system",
  },
  {
    src: "/images/elmo-cleaning.webp",
    label: "Continuous cleaning",
    alt: "Close view of ELMO's glass cleaning mechanism",
  },
  {
    src: "/images/elmo-tether.webp",
    label: "An added safety layer",
    alt: "The optional ELMO roof winch and tether system",
  },
];

const groundStories = [
  {
    eyebrow: "A lighter way to deploy",
    title: "Light enough\nto make the trip.",
    description:
      "At 16 kg, ELMO is designed to travel to the facade without the footprint of a large machine.",
    value: "16",
    unit: "kg",
    label: "Total robot weight",
    image: "/images/elmo-product.webp",
    imageAlt: "ELMO facade-cleaning robot, shown from below",
  },
  {
    eyebrow: "More glass, less waiting",
    title: "Make every\nhour count.",
    description:
      "ELMO can clean up to 4,000 square feet per hour, helping teams take on more of the facade in a shift.",
    value: "4,000",
    unit: "sq. ft.",
    label: "Cleaned per hour",
    image: "/images/elmo-field.webp",
    imageAlt: "Glass facade at a commercial building",
  },
  {
    eyebrow: "A ground-level operation",
    title: "Keep expertise\nwhere it belongs.",
    description:
      "One operator can transport ELMO in its wheeled case, then remotely guide the cleaning from the ground.",
    value: "01",
    unit: "operator",
    label: "To transport and operate",
    image: "/images/elmo-on-glass.jpg",
    imageAlt: "ELMO on the glass facade of a commercial building",
  },
];

const technicalFeatures = [
  {
    eyebrow: "Movement",
    title: "Autonomous by design.",
    description:
      "ELMO climbs, scrubs and cleans the facade while your team guides the operation from the ground.",
    image: "/images/elmo-field.webp",
    imageAlt: "A modern glass building, seen from below",
    marker: "01",
  },
  {
    eyebrow: "Grip",
    title: "Close to the glass. Not on it.",
    description:
      "Patented non-contact suction keeps ELMO close to the surface, with only its wheels touching the glass.",
    image: "/images/elmo-suction.webp",
    imageAlt: "Side profile of ELMO's compact chassis",
    marker: "02",
  },
  {
    eyebrow: "Water",
    title: "A cleaner loop.",
    description:
      "A filtration system collects dirty water, processes it and recirculates it for continuous cleaning.",
    image: "/images/elmo-cleaning.webp",
    imageAlt: "Detailed view of ELMO's cleaning assembly",
    marker: "03",
  },
  {
    eyebrow: "Safety",
    title: "More than one line of defence.",
    description:
      "Redundant electronics and motors, backup power and an optional roof-mounted tether help add layers of safety.",
    image: "/images/elmo-tether.webp",
    imageAlt: "WCB Robotics' roof-mounted winch and tether system",
    marker: "04",
  },
];

function ConceptSwitch({ label, options, value, onChange, className = "" }) {
  return (
    <div className={`concept-switch ${className}`} role="group" aria-label={label}>
      <span className="concept-switch__label">Preview concepts</span>
      <div className="concept-switch__options">
        {options.map((option, index) => (
          <button
            aria-pressed={value === option.id}
            className="concept-switch__button"
            key={option.id}
            onClick={() => onChange(option.id)}
            type="button"
          >
            <span className="concept-switch__index">0{index + 1}</span>
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function ParticleField({ motionReduced }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return undefined;

    let width = 0;
    let height = 0;
    let animationFrame = 0;
    let pointer = { x: -1000, y: -1000 };
    let particles = [];

    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      width = bounds.width;
      height = bounds.height;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);

      const count = Math.min(56, Math.max(24, Math.round(width / 21)));
      particles = Array.from({ length: count }, (_, index) => ({
        x: ((index * 83.17) % 100) / 100 * width,
        y: ((index * 47.63) % 100) / 100 * height,
        radius: 0.7 + (index % 4) * 0.35,
        phase: index * 1.7,
        speed: 0.12 + (index % 5) * 0.025,
      }));
    };

    const draw = (time = 0) => {
      context.clearRect(0, 0, width, height);
      particles.forEach((particle, index) => {
        const drift = motionReduced ? 0 : Math.sin(time * particle.speed / 1000 + particle.phase);
        const x = particle.x + drift * 12;
        const y = particle.y + Math.cos(time * particle.speed / 1300 + particle.phase) * 8;
        const dx = x - pointer.x;
        const dy = y - pointer.y;
        const distanceFromPointer = Math.hypot(dx, dy);
        const opacity = distanceFromPointer < 150 ? 0.8 : 0.28 + (index % 4) * 0.1;

        context.beginPath();
        context.arc(x, y, particle.radius, 0, Math.PI * 2);
        context.fillStyle = `rgba(194, 208, 255, ${opacity})`;
        context.fill();

        particles.slice(index + 1).forEach((nextParticle) => {
          const lineX = nextParticle.x - x;
          const lineY = nextParticle.y - y;
          const distance = Math.hypot(lineX, lineY);
          if (distance < 108) {
            context.beginPath();
            context.moveTo(x, y);
            context.lineTo(nextParticle.x, nextParticle.y);
            context.strokeStyle = `rgba(156, 177, 218, ${(1 - distance / 108) * 0.12})`;
            context.lineWidth = 0.6;
            context.stroke();
          }
        });
      });

      if (!motionReduced) animationFrame = window.requestAnimationFrame(draw);
    };

    const trackPointer = (event) => {
      const bounds = canvas.getBoundingClientRect();
      pointer = { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
    };
    const handleResize = () => {
      resize();
      if (motionReduced) draw();
    };
    const clearPointer = () => {
      pointer = { x: -1000, y: -1000 };
    };

    resize();
    draw();
    window.addEventListener("resize", handleResize, { passive: true });
    canvas.parentElement?.addEventListener("pointermove", trackPointer, { passive: true });
    canvas.parentElement?.addEventListener("pointerleave", clearPointer, { passive: true });

    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", handleResize);
      canvas.parentElement?.removeEventListener("pointermove", trackPointer);
      canvas.parentElement?.removeEventListener("pointerleave", clearPointer);
    };
  }, [motionReduced]);

  return <canvas aria-hidden="true" className="hero__particles" ref={canvasRef} />;
}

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
  const [motionReduced, setMotionReduced] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [heroConcept, setHeroConcept] = useState("particles");
  const [heroFrame, setHeroFrame] = useState(0);
  const [groundStory, setGroundStory] = useState(0);
  const [technologyConcept, setTechnologyConcept] = useState("sticky");
  const [activeFeature, setActiveFeature] = useState(0);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = (event) => setMotionReduced(event.matches);
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, []);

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
    if (!hero || motionReduced) {
      if (hero) hero.style.setProperty("--hero-progress", "0");
      setHeroFrame(0);
      return undefined;
    }

    let frame = 0;
    const updateProgress = () => {
      frame = 0;
      const scrollable = Math.max(
        hero.offsetHeight - window.innerHeight,
        window.innerHeight * 0.6,
      );
      const progress = Math.max(
        0,
        Math.min((window.scrollY - hero.offsetTop) / scrollable, 1),
      );
      hero.style.setProperty("--hero-progress", progress.toFixed(3));
      if (heroConcept === "sequence") {
        setHeroFrame(Math.min(3, Math.floor(progress * 4)));
      }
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
  }, [heroConcept, motionReduced]);

  useEffect(() => {
    const hero = document.querySelector(".hero");
    if (!hero || motionReduced) return undefined;

    const moveProduct = (event) => {
      if (event.pointerType === "touch") return;
      const bounds = hero.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      hero.style.setProperty("--hero-pointer-x", `${(x * 14).toFixed(1)}px`);
      hero.style.setProperty("--hero-pointer-y", `${(y * 11).toFixed(1)}px`);
    };
    const resetProduct = () => {
      hero.style.setProperty("--hero-pointer-x", "0px");
      hero.style.setProperty("--hero-pointer-y", "0px");
    };

    hero.addEventListener("pointermove", moveProduct, { passive: true });
    hero.addEventListener("pointerleave", resetProduct, { passive: true });
    return () => {
      hero.removeEventListener("pointermove", moveProduct);
      hero.removeEventListener("pointerleave", resetProduct);
    };
  }, [heroConcept, motionReduced]);

  useEffect(() => {
    if (technologyConcept !== "scrollytelling") return undefined;

    const steps = document.querySelectorAll(".technology__scroll-step");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveFeature(Number(entry.target.getAttribute("data-index")));
          }
        });
      },
      { rootMargin: "-42% 0px -42% 0px", threshold: 0 },
    );

    steps.forEach((step) => observer.observe(step));
    return () => observer.disconnect();
  }, [technologyConcept]);

  const closeMenu = () => setMenuOpen(false);
  const activeGroundStory = groundStories[groundStory];
  const activeTechnicalFeature = technicalFeatures[activeFeature];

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
        <section className={`hero hero--${heroConcept}`} id="top" aria-labelledby="hero-title">
          {heroConcept === "cinematic" && (
            <video
              aria-hidden="true"
              autoPlay={!motionReduced}
              className="hero__film"
              loop
              muted
              playsInline
              poster="/images/elmo-field.webp"
              preload="none"
            >
              <source
                src="https://elmo-wcb-robotics-demo.netlify.app/field-1080-av1.mp4"
                type='video/mp4; codecs="av01.0.08M.08"'
              />
              <source
                src="https://elmo-wcb-robotics-demo.netlify.app/field-1080.mp4"
                type="video/mp4"
              />
            </video>
          )}
          {heroConcept === "particles" && <ParticleField motionReduced={motionReduced} />}
          {heroConcept === "cinematic" && <ParticleField motionReduced={motionReduced} />}
          <div className="hero__grid" aria-hidden="true" />
          {heroConcept === "particles" && (
            <div className="hero__facade" aria-hidden="true">
              <span className="hero__facade-pane" />
              <span className="hero__facade-pane" />
              <span className="hero__facade-pane" />
            </div>
          )}
          {(heroConcept === "particles" || heroConcept === "cinematic") && (
            <>
              <div className="hero__orb hero__orb--one" aria-hidden="true" />
              <div className="hero__orb hero__orb--two" aria-hidden="true" />
            </>
          )}
          <div className="hero__inner page-shell">
            <ConceptSwitch
              className="hero__concept-switch"
              label="Hero concept preview"
              onChange={setHeroConcept}
              options={heroConcepts}
              value={heroConcept}
            />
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

            <div
              className={`hero__product${heroConcept === "cinematic" ? " hero__product--cinematic" : ""}`}
            >
              {heroConcept !== "cinematic" && (
                <>
                  <div className="hero__product-halo" aria-hidden="true" />
                  <span className="hero__product-index" aria-hidden="true">
                    {heroConcept === "sequence"
                      ? `0${heroFrame + 1} / 04`
                      : "01 / 04"}
                  </span>
                  <img
                    key={heroConcept === "sequence" ? heroFrames[heroFrame].src : "product"}
                    src={heroConcept === "sequence" ? heroFrames[heroFrame].src : "/images/elmo-product.webp"}
                    alt={heroConcept === "sequence" ? heroFrames[heroFrame].alt : "ELMO's compact white facade-cleaning robot, viewed from the front"}
                    className="hero__product-image"
                    fetchPriority="high"
                  />
                  <div className="hero__product-caption">
                    <span className="caption-line" />
                    <span>
                      {heroConcept === "sequence"
                        ? heroFrames[heroFrame].label
                        : "Engineered for the everyday extraordinary."}
                    </span>
                  </div>
                  {heroConcept === "sequence" && (
                    <div className="hero__sequence-rail" aria-label="Scroll through ELMO features">
                      {heroFrames.map((item, index) => (
                        <span
                          aria-current={heroFrame === index ? "step" : undefined}
                          className="hero__sequence-tick"
                          key={item.label}
                        >
                          0{index + 1}
                        </span>
                      ))}
                    </div>
                  )}
                  <span className="hero__product-wordmark" aria-hidden="true">ELMO</span>
                </>
              )}
              {heroConcept === "cinematic" && (
                <div className="hero__cinematic-wordmark">
                  <span>ELMO</span>
                  <span>Robots for what humans shouldn’t do.</span>
                </div>
              )}
            </div>

            <a className="hero__scroll" href="#elmo">
              <span className="hero__scroll-line" />
              Scroll to explore
            </a>
            <span className="hero__side-note" aria-hidden="true">
              {heroConcept === "sequence"
                ? "SCROLL TO MOVE THROUGH ELMO SYSTEMS"
                : "THE NEXT GENERATION OF GLASS CARE"}
            </span>
          </div>
        </section>

        <section className="ground section-pad" id="elmo" aria-labelledby="intro-title">
          <div className="page-shell">
            <div className="ground__header" data-reveal>
              <div>
                <p className="eyebrow eyebrow--dark">A different way up</p>
                <h2 id="intro-title">
                  The view from the ground
                  <br />
                  <span>is changing.</span>
                </h2>
              </div>
              <p className="ground__introduction">
                ELMO climbs, cleans and moves across glass facades while your
                team stays safely on the ground. A purpose-built robot for a
                job that’s ready to move forward.
              </p>
            </div>

            <div className="ground__experience" data-reveal>
              <div
                className={`ground__stage ground__stage--${groundStory}`}
              >
                <img
                  alt={activeGroundStory.imageAlt}
                  className="ground__stage-image"
                  key={activeGroundStory.image}
                  src={activeGroundStory.image}
                  loading="lazy"
                />
                <div className="ground__stage-shade" aria-hidden="true" />
                <span className="ground__stage-coordinate" aria-hidden="true">
                  WCB / ELMO · FIELD NOTES
                </span>
                <div className="ground__metric" aria-live="polite">
                  <span className="ground__metric-label">{activeGroundStory.label}</span>
                  <span className="ground__metric-value">
                    {activeGroundStory.value}
                    <span>{activeGroundStory.unit}</span>
                  </span>
                </div>
                <span className="ground__stage-index" aria-hidden="true">
                  0{groundStory + 1} <span>/ 03</span>
                </span>
              </div>

              <div className="ground__details">
                <p className="eyebrow eyebrow--dark">{activeGroundStory.eyebrow}</p>
                <h3 aria-live="polite">
                  {activeGroundStory.title.split("\n").map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </h3>
                <p className="ground__description">{activeGroundStory.description}</p>
                <div className="ground__progress" aria-hidden="true">
                  <span style={{ width: `${((groundStory + 1) / groundStories.length) * 100}%` }} />
                </div>
                <div className="ground__story-nav" role="group" aria-label="Explore ELMO in the field">
                  {groundStories.map((story, index) => (
                    <button
                      aria-pressed={groundStory === index}
                      className="ground__story-button"
                      key={story.eyebrow}
                      onClick={() => setGroundStory(index)}
                      type="button"
                    >
                      <span>0{index + 1}</span>
                      {story.eyebrow}
                    </button>
                  ))}
                </div>
              </div>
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

        <section
          className={`technology section-pad technology--${technologyConcept}`}
          id="technology"
          aria-labelledby="technology-title"
        >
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

            <ConceptSwitch
              className="technology__concept-switch"
              label="Technology section concept preview"
              onChange={(concept) => {
                setTechnologyConcept(concept);
                setActiveFeature(0);
              }}
              options={technologyConcepts}
              value={technologyConcept}
            />

            {technologyConcept === "sticky" && (
              <div className="technology__interactive" data-reveal>
                <div className="technology__visual">
                  <img
                    alt={activeTechnicalFeature.imageAlt}
                    className="technology__visual-image"
                    key={activeTechnicalFeature.image}
                    src={activeTechnicalFeature.image}
                    loading="lazy"
                  />
                  <div className="technology__visual-tint" aria-hidden="true" />
                  <span className="technology__visual-index">{activeTechnicalFeature.marker} / 04</span>
                  <span className="technology__visual-caption">SYSTEMS / ELMO</span>
                  <div className="technology__visual-crosshair" aria-hidden="true" />
                </div>
                <div className="technology__feature-list" role="group" aria-label="ELMO technology systems">
                  {technicalFeatures.map((feature, index) => (
                    <button
                      aria-pressed={activeFeature === index}
                      className={`technology__feature${activeFeature === index ? " is-active" : ""}`}
                      key={feature.marker}
                      onClick={() => setActiveFeature(index)}
                      type="button"
                    >
                      <span className="technology__feature-marker">{feature.marker}</span>
                      <span className="technology__feature-content">
                        <span className="technology__feature-eyebrow">{feature.eyebrow}</span>
                        <span className="technology__feature-title">{feature.title}</span>
                        {activeFeature === index && (
                          <span className="technology__feature-description">
                            {feature.description}
                          </span>
                        )}
                      </span>
                      <span className="technology__feature-plus" aria-hidden="true" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {technologyConcept === "scrollytelling" && (
              <div className="technology__scroll-story">
                <div className="technology__scroll-stage">
                  <div className="technology__scroll-visual">
                    <img
                      alt={activeTechnicalFeature.imageAlt}
                      className="technology__visual-image"
                      key={activeTechnicalFeature.image}
                      src={activeTechnicalFeature.image}
                      loading="lazy"
                    />
                    <div className="technology__visual-tint" aria-hidden="true" />
                    <span className="technology__visual-index">
                      {activeTechnicalFeature.marker} / 04
                    </span>
                    <span className="technology__visual-caption">
                      {activeTechnicalFeature.eyebrow.toUpperCase()} / ELMO
                    </span>
                  </div>
                </div>
                <div className="technology__scroll-track">
                  {technicalFeatures.map((feature, index) => (
                    <article
                      className={`technology__scroll-step${activeFeature === index ? " is-active" : ""}`}
                      data-index={index}
                      key={feature.marker}
                    >
                      <span className="technology__feature-marker">{feature.marker}</span>
                      <p className="feature-card__eyebrow">{feature.eyebrow}</p>
                      <h3>{feature.title}</h3>
                      <p>{feature.description}</p>
                    </article>
                  ))}
                </div>
              </div>
            )}

            {technologyConcept === "editorial" && (
              <div className="technology__editorial">
                {technicalFeatures.map((feature) => (
                  <article className="technology__editorial-card" key={feature.marker}>
                    <div className="technology__editorial-image">
                      <img
                        alt={feature.imageAlt}
                        src={feature.image}
                        loading="lazy"
                      />
                      <span className="technology__visual-index">{feature.marker}</span>
                    </div>
                    <div className="technology__editorial-copy">
                      <p className="feature-card__eyebrow">{feature.eyebrow}</p>
                      <h3>{feature.title}</h3>
                      <p>{feature.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            )}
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
          <div className="site-footer__brand">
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
          </div>
          <div className="site-footer__links">
            <span className="site-footer__label">Discover</span>
            <a href="#elmo">Meet ELMO</a>
            <a href="#technology">How it works</a>
            <a href="#questions">Common questions</a>
          </div>
          <div className="site-footer__contact">
            <span className="site-footer__label">Start a conversation</span>
            <a className="footer-email" href={`mailto:${email}`}>
              {email} <ArrowIcon diagonal />
            </a>
            <a className="footer-demo-link" href="#demo">
              Book a building assessment <ArrowIcon />
            </a>
          </div>
        </div>
        <div className="page-shell site-footer__bottom">
          <span>© {new Date().getFullYear()} WCB Robotics</span>
          <span>Engineered for a safer way up.</span>
          <a href="#top">Back to the top ↑</a>
        </div>
      </footer>
    </>
  );
}

export default App;
