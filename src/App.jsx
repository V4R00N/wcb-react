import { useEffect, useRef, useState } from "react";
import { ArrowIcon, SiteFooter, SiteHeader } from "./SiteChrome.jsx";

const email = "hello@wcbrobotics.com";

const heroStories = [
  {
    eyebrow: "Introducing ELMO",
    title: "A new view",
    accent: "on facade care.",
    description:
      "Meet the autonomous facade-cleaning robot bringing a considered new approach to high-rise glass.",
  },
  {
    eyebrow: "Patented non-contact suction",
    title: "Close to the glass.",
    accent: "Free to move.",
    description:
      "A purpose-built system helps ELMO travel across the facade while its wheels stay in contact with the surface.",
  },
  {
    eyebrow: "People on the ground",
    title: "The climb",
    accent: "is changing.",
    description:
      "ELMO works on the glass as your team guides the clean remotely from below.",
  },
];

const cinematicStories = [
  {
    eyebrow: "Engineering above everything",
    title: "The future",
    accent: "is climbing.",
    description: "Autonomous facade cleaning. Reimagined.",
  },
  {
    eyebrow: "Introducing ELMO",
    title: "Meet",
    accent: "ELMO.",
    description:
      "A purpose-built autonomous robot for the demanding work of high-rise glass.",
  },
  {
    eyebrow: "Built to climb",
    title: "Made for",
    accent: "the facade.",
    description:
      "ELMO moves across glass while an operator guides the clean from the ground.",
  },
  {
    eyebrow: "Performance, by design",
    title: "More glass.",
    accent: "One operator.",
    description:
      "A lighter deployment, designed to help cleaning teams make every shift count.",
  },
  {
    eyebrow: "A new standard for facade care",
    title: "The next generation",
    accent: "starts here.",
    description:
      "See how autonomous facade cleaning can work for your building and your team.",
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

function App() {
  const saveData =
    typeof navigator !== "undefined" && navigator.connection?.saveData === true;
  const [motionReduced, setMotionReduced] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [heroStage, setHeroStage] = useState(0);
  const [heroOption, setHeroOption] = useState("facade");
  const [groundStory, setGroundStory] = useState(0);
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
    if (!hero) return undefined;
    const stories = heroOption === "cinematic" ? cinematicStories : heroStories;

    if (motionReduced) {
      hero.style.setProperty("--hero-progress", "0");
      setHeroStage(0);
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
      setHeroStage(Math.min(stories.length - 1, Math.floor(progress * stories.length)));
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
  }, [heroOption, motionReduced, saveData]);

  useEffect(() => {
    const updateStoryAtViewportCenter = () => {
      const center = window.innerHeight / 2;
      const updateStory = (selector, setStory) => {
        const steps = [...document.querySelectorAll(selector)];
        const activeIndex = steps.findIndex((step) => {
          const bounds = step.getBoundingClientRect();
          return bounds.top <= center && bounds.bottom >= center;
        });
        if (activeIndex >= 0) {
          setStory((current) => current === activeIndex ? current : activeIndex);
        }
      };
      updateStory(".ground__story-step", setGroundStory);
      updateStory(".technology__scroll-step", setActiveFeature);
    };

    window.addEventListener("scroll", updateStoryAtViewportCenter, { passive: true });
    updateStoryAtViewportCenter();
    return () => {
      window.removeEventListener("scroll", updateStoryAtViewportCenter);
    };
  }, []);

  const activeGroundStory = groundStories[groundStory];
  const activeTechnicalFeature = technicalFeatures[activeFeature];
  const activeHeroStories =
    heroOption === "cinematic" ? cinematicStories : heroStories;

  return (
    <>
      <SiteHeader />
      <main id="main">
        <section
          className={`hero${heroOption === "cinematic" ? " hero--launch-story" : ""}`}
          id="top"
          aria-labelledby="hero-title"
        >
          <div className={`hero__inner hero__inner--stage-${heroStage}`}>
            <div className="hero__scene" aria-hidden="true">
              <img
                className="hero__scene-facade"
                src="/images/elmo-blue-facade.webp"
                alt=""
                fetchPriority="high"
              />
              <img
                className="hero__scene-shot hero__scene-shot--field"
                src="/images/elmo-cleaning-sequence.webp"
                alt=""
                loading="lazy"
              />
              <img
                className="hero__scene-robot hero__scene-robot--profile"
                src="/images/elmo-render-detail.webp"
                alt=""
                fetchPriority="high"
              />
              <img
                className="hero__scene-robot hero__scene-robot--angled"
                src="/images/elmo-robot-3d.webp"
                alt=""
                loading="lazy"
              />
              <img
                className="hero__scene-wide"
                src="/images/elmo-field.webp"
                alt=""
                loading="lazy"
              />
              <div className="hero__scene-glass" />
            </div>
            <div className="hero__scrim" aria-hidden="true" />
            {!motionReduced && !saveData && <ParticleField motionReduced={motionReduced} />}
            <div className="hero__grid" aria-hidden="true" />

            <div className="hero__mode" role="group" aria-label="Choose hero experience">
              <span className="hero__mode-label">Hero experience</span>
              <button
                aria-pressed={heroOption === "facade"}
                className="hero__mode-option"
                onClick={() => {
                  setHeroOption("facade");
                  setHeroStage(0);
                }}
                type="button"
              >
                Facade story
              </button>
              <button
                aria-pressed={heroOption === "cinematic"}
                className="hero__mode-option"
                onClick={() => {
                  setHeroOption("cinematic");
                  setHeroStage(0);
                }}
                type="button"
              >
                Cinematic launch
              </button>
            </div>

            <div
              className={`hero__copy page-shell${heroOption === "cinematic" ? " hero__copy--launch" : ""}`}
              key={`${heroOption}-${heroStage}`}
            >
              <p className="eyebrow hero__eyebrow">
                <span className="eyebrow__dot" />
                {activeHeroStories[heroStage].eyebrow}
              </p>
              <h1 id="hero-title">
                {activeHeroStories[heroStage].title}
                <br />
                <span>{activeHeroStories[heroStage].accent}</span>
              </h1>
              <p className="hero__description">
                {activeHeroStories[heroStage].description}
              </p>
              <div className="hero__actions">
                <a className="button button--primary" href="#demo">
                  {heroOption === "cinematic" && heroStage === cinematicStories.length - 1
                    ? "Book a live demo"
                    : "Book a demo"}{" "}
                  <ArrowIcon />
                </a>
                <a
                  className="text-link text-link--light"
                  href="#elmo"
                >
                  {heroStage === activeHeroStories.length - 1
                    ? "Explore ELMO"
                    : "Discover ELMO"}{" "}
                  <ArrowIcon />
                </a>
              </div>
            </div>

            {heroOption === "cinematic" && heroStage === 3 && (
              <dl className="hero__specs" aria-label="ELMO performance specifications">
                <div>
                  <dt>Robot weight</dt>
                  <dd>16 <span>kg</span></dd>
                </div>
                <div>
                  <dt>Cleaning capacity</dt>
                  <dd>4,000 <span>sq. ft. / hour</span></dd>
                </div>
                <div>
                  <dt>Operation</dt>
                  <dd>One <span>operator</span></dd>
                </div>
              </dl>
            )}

            <div className="hero__readout" aria-hidden="true">
              <span className="hero__readout-label">
                {heroOption === "cinematic" ? "WCB / ELMO launch" : "ELMO / A facade story"}
              </span>
              <span className="hero__readout-stage">0{heroStage + 1}</span>
              <span className="hero__readout-rule" />
              <span className="hero__readout-caption">
                {heroOption === "cinematic" ? "Engineering above everything" : "Autonomous facade care"}
              </span>
            </div>

            <div className="hero__timeline" aria-label={`Story ${heroStage + 1} of ${activeHeroStories.length}`}>
              {activeHeroStories.map((story, index) => (
                <span
                  aria-current={heroStage === index ? "step" : undefined}
                  className={`hero__timeline-step${heroStage === index ? " is-active" : ""}`}
                  key={story.eyebrow}
                >
                  <span className="hero__timeline-dot" />
                  <span>{story.eyebrow}</span>
                </span>
              ))}
            </div>

            <a className="hero__scroll" href="#elmo">
              <span className="hero__scroll-line" />
              Scroll to explore
            </a>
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
              <div className={`ground__stage ground__stage--${groundStory}`}>
                <img
                  alt={activeGroundStory.imageAlt}
                  className="ground__stage-image"
                  key={activeGroundStory.image}
                  src={activeGroundStory.image}
                  loading="eager"
                />
                <div className="ground__stage-shade" aria-hidden="true" />
                <span className="ground__stage-coordinate" aria-hidden="true">
                  WCB / ELMO · FIELD NOTES
                </span>
                <div className="ground__metric" aria-live="polite" aria-atomic="true">
                  <span className="ground__metric-label">{activeGroundStory.label}</span>
                  <span className="ground__metric-value">
                    {activeGroundStory.value}
                    {" "}
                    <span>{activeGroundStory.unit}</span>
                  </span>
                </div>
                <span className="ground__stage-index" aria-hidden="true">
                  0{groundStory + 1} <span>/ 03</span>
                </span>
              </div>

              <div className="ground__details">
                <div className="ground__progress" aria-hidden="true">
                  <span style={{ width: `${((groundStory + 1) / groundStories.length) * 100}%` }} />
                </div>
                <div className="ground__story-track">
                  {groundStories.map((story, index) => (
                    <article
                      aria-current={groundStory === index ? "step" : undefined}
                      className={`ground__story-step${groundStory === index ? " is-active" : ""}`}
                      data-index={index}
                      id={`ground-step-${index}`}
                      key={story.eyebrow}
                    >
                      <p className="eyebrow eyebrow--dark">{story.eyebrow}</p>
                      <h3>
                        {story.title.split("\n").map((line) => (
                          <span key={line}>{line}</span>
                        ))}
                      </h3>
                      <p className="ground__description">{story.description}</p>
                      <button
                        aria-label={`Scroll to story ${index + 1}: ${story.eyebrow}`}
                        aria-pressed={groundStory === index}
                        className="ground__story-button"
                        onClick={() => {
                          setGroundStory(index);
                          document
                            .getElementById(`ground-step-${index}`)
                            ?.scrollIntoView({
                              behavior: motionReduced ? "auto" : "smooth",
                              block: "center",
                            });
                        }}
                        type="button"
                      >
                        <span>0{index + 1}</span>
                        Explore this point <ArrowIcon />
                      </button>
                    </article>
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
      <SiteFooter />
    </>
  );
}

export default App;
