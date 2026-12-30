import { useState } from "react";
import { ArrowIcon, SiteFooter, SiteHeader } from "./SiteChrome.jsx";

const email = "hello@wcbrobotics.com";

function PageFrame({ children }) {
  return (
    <>
      <SiteHeader />
      <main className="inner-page" id="main">{children}</main>
      <SiteFooter />
    </>
  );
}

function PageHero({ eyebrow, title, accent, description, image, imageAlt, tag }) {
  return (
    <section className="inner-hero">
      <div className="inner-hero__texture" aria-hidden="true" />
      <div className="page-shell inner-hero__layout">
        <div className="inner-hero__copy">
          <p className="eyebrow eyebrow--light">
            <span className="eyebrow__dot" />
            {eyebrow}
          </p>
          <h1>
            {title}
            {accent && (
              <>
                <br />
                <span>{accent}</span>
              </>
            )}
          </h1>
          <p>{description}</p>
          {tag && <span className="inner-hero__tag">{tag}</span>}
        </div>
        {image && (
          <figure className="inner-hero__visual">
            <img src={image} alt={imageAlt} fetchPriority="high" />
            <figcaption>WCB ROBOTICS / ELMO</figcaption>
          </figure>
        )}
      </div>
      <span className="inner-hero__folio" aria-hidden="true">
        WCB / {eyebrow.toUpperCase()}
      </span>
    </section>
  );
}

function PageCta({ eyebrow, title, description, href = "/contact/#contact-form" }) {
  return (
    <section className="inner-cta">
      <div className="page-shell inner-cta__inner">
        <p className="eyebrow eyebrow--light">{eyebrow}</p>
        <h2>{title}</h2>
        <p>{description}</p>
        <a className="button button--primary" href={href}>
          Start a conversation <ArrowIcon />
        </a>
      </div>
    </section>
  );
}

export function AboutPage() {
  return (
    <PageFrame>
      <PageHero
        eyebrow="About WCB Robotics"
        title="Robotics for"
        accent="a safer tomorrow."
        description="We build intelligent robotic systems for real-world work — bringing automation to challenging environments and keeping people at the centre of progress."
        image="/images/elmo-on-glass.jpg"
        imageAlt="ELMO working on the glass facade of a commercial building"
        tag="ROBOTICS / AUTONOMOUS SYSTEMS"
      />

      <section className="about-manifesto section-pad">
        <div className="page-shell about-manifesto__layout">
          <div>
            <p className="eyebrow eyebrow--dark">Why we build</p>
            <h2>
              Technology should
              <br />
              <span>take on the risk.</span>
            </h2>
          </div>
          <div className="about-manifesto__copy">
            <p>
              WCB Robotics is a robotics innovation company developing
              autonomous solutions for demanding work. We pair engineering,
              research and practical design to help businesses rethink how
              difficult tasks get done.
            </p>
            <p>
              Our first focus is facade care. ELMO brings robotic assistance to
              high-rise glass cleaning, helping teams keep their expertise on
              the ground while the machine works on the building.
            </p>
            <a className="text-link" href="/elmo/">
              Discover ELMO <ArrowIcon />
            </a>
          </div>
        </div>
      </section>

      <section className="about-principles section-pad">
        <div className="page-shell">
          <div className="inner-section-heading">
            <div>
              <p className="eyebrow eyebrow--light">How we think</p>
              <h2>Built around<br />the real world.</h2>
            </div>
            <p>
              Useful robotics starts with the people, places and pressures
              already present on site.
            </p>
          </div>
          <div className="about-principles__grid">
            {[
              ["01", "Safety first", "We look for ways to reduce exposure to hazardous work through purposeful automation."],
              ["02", "Engineering with intent", "Every system is shaped around practical deployment, dependable operation and measurable work."],
              ["03", "Progress together", "We work closely with operators and partners to understand the task before we design the tool."],
              ["04", "Made to matter", "We focus on solutions that can move beyond a prototype and make a meaningful difference on site."],
            ].map(([number, title, description]) => (
              <article className="about-principle" key={number}>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-team section-pad">
        <div className="page-shell about-team__layout">
          <div className="about-team__intro">
            <p className="eyebrow eyebrow--dark">People behind the work</p>
            <h2>Curiosity, craft<br />and conviction.</h2>
            <p>
              A multidisciplinary team bringing robotics from engineering
              challenge to working solution.
            </p>
          </div>
          <div className="about-team__list">
            {[
              ["Ujjawal Aggarwal", "Founder and Director"],
              ["Ashok Rao", "Chairman"],
              ["Brian Patterson", "Director"],
            ].map(([name, role], index) => (
              <article className="about-team__person" key={name}>
                <span>0{index + 1}</span>
                <div>
                  <h3>{name}</h3>
                  <p>{role}</p>
                </div>
                <span className="about-team__mark" aria-hidden="true">WCB</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <PageCta
        eyebrow="Build a better way up"
        title="Let’s solve the hard parts together."
        description="Tell us about your operation and the challenges you want to take on."
      />
    </PageFrame>
  );
}

export function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`WCB Robotics enquiry: ${formData.get("subject")}`);
    const body = encodeURIComponent(
      `Name: ${formData.get("name")}\nEmail: ${formData.get("email")}\n\n${formData.get("message")}`,
    );
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <PageFrame>
      <PageHero
        eyebrow="Contact WCB Robotics"
        title="Let’s talk"
        accent="about your facade."
        description="Every building brings a different challenge. Tell us what you’re working with and we’ll help you explore a practical next step."
        tag="ONLINE OR ON SITE / WE’RE READY TO LISTEN"
      />

      <section className="contact-content section-pad" id="contact-form">
        <div className="page-shell contact-content__layout">
          <div className="contact-content__aside">
            <p className="eyebrow eyebrow--dark">A conversation, not a pitch</p>
            <h2>Start with<br /><span>the building.</span></h2>
            <p>
              Share a little about your facade, your team or the work you want
              to make safer. We’ll take it from there.
            </p>
            <a className="contact-direct" href={`mailto:${email}`}>
              <span>Prefer email?</span>
              {email}
              <ArrowIcon diagonal />
            </a>
            <div className="contact-offerings">
              <span className="contact-offerings__label">What to expect</span>
              <article>
                <span>01</span>
                <div><h3>See ELMO in action</h3><p>Arrange a live, on-site demonstration at your facility.</p></div>
              </article>
              <article>
                <span>02</span>
                <div><h3>Talk through your site</h3><p>Meet remotely with the team to discuss the facade and operation.</p></div>
              </article>
              <article>
                <span>03</span>
                <div><h3>Understand the opportunity</h3><p>Explore how a robotic approach may fit your maintenance needs.</p></div>
              </article>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-form__heading">
              <span>01 / Enquiry</span>
              <p>Tell us a little about what brings you here.</p>
            </div>
            <label>
              <span>Your name</span>
              <input autoComplete="name" name="name" placeholder="Name" required />
            </label>
            <label>
              <span>Your email</span>
              <input autoComplete="email" name="email" placeholder="you@company.com" required type="email" />
            </label>
            <label>
              <span>What can we help with?</span>
              <select defaultValue="" name="subject" required>
                <option disabled value="">Select an enquiry type</option>
                <option>Book an ELMO demonstration</option>
                <option>Assess a building</option>
                <option>Partnership or media enquiry</option>
                <option>Something else</option>
              </select>
            </label>
            <label>
              <span>Your message</span>
              <textarea name="message" placeholder="A few details about your building or question…" rows="5" />
            </label>
            <button className="button button--primary contact-form__submit" type="submit">
              Send enquiry <ArrowIcon />
            </button>
            <p className="contact-form__note">
              This opens your email app with your enquiry ready to send.
            </p>
            {submitted && (
              <p className="contact-form__confirmation" role="status">
                Your email app should open with the enquiry details. You can also contact us directly at {email}.
              </p>
            )}
          </form>
        </div>
      </section>

      <section className="contact-locations">
        <div className="page-shell contact-locations__layout">
          <div>
            <p className="eyebrow eyebrow--light">Find WCB Robotics</p>
            <h2>Working across<br />continents.</h2>
          </div>
          <article>
            <span>United States</span>
            <h3>WCB Robotics Inc</h3>
            <p>Houston, Texas, United States</p>
            <a href={`mailto:${email}`}>{email} <ArrowIcon diagonal /></a>
          </article>
          <article>
            <span>India</span>
            <h3>WCB Robotics India Pvt. Ltd</h3>
            <p>Telangana, 500084</p>
            <a href={`mailto:${email}`}>{email} <ArrowIcon diagonal /></a>
          </article>
        </div>
      </section>
    </PageFrame>
  );
}

const productMetrics = [
  ["16 kg", "Robot weight"],
  ["4,000", "sq. ft. cleaned per hour"],
  ["~90 min", "Main battery runtime"],
];

const productSystems = [
  {
    number: "01",
    eyebrow: "Movement",
    title: "Autonomous by design.",
    description: "ELMO climbs, scrubs and cleans glass facades while your team guides the operation remotely from the ground.",
    image: "/images/elmo-field.webp",
    imageAlt: "Glass facade at a modern commercial building",
  },
  {
    number: "02",
    eyebrow: "Adhesion",
    title: "Close to the glass. Not on it.",
    description: "Patented non-contact suction helps ELMO stay close to the surface as it moves, with only its wheels touching the glass.",
    image: "/images/elmo-suction.webp",
    imageAlt: "Close-up of the ELMO robot's non-contact suction system",
  },
  {
    number: "03",
    eyebrow: "Water",
    title: "A cleaner loop.",
    description: "An integrated filtration system processes dirty water and recirculates it for continuous facade cleaning.",
    image: "/images/elmo-cleaning.webp",
    imageAlt: "Detailed view of ELMO's water-fed cleaning assembly",
  },
  {
    number: "04",
    eyebrow: "Safety",
    title: "Layers of reassurance.",
    description: "Redundant electronics and motors, backup power and an optional roof-mounted tether support a considered operating plan.",
    image: "/images/elmo-tether.webp",
    imageAlt: "Optional rooftop tether system for ELMO",
  },
];

export function ElmoPage() {
  return (
    <PageFrame>
      <section className="product-hero">
        <div className="product-hero__backdrop" aria-hidden="true" />
        <div className="page-shell product-hero__layout">
          <div className="product-hero__copy">
            <p className="eyebrow eyebrow--light"><span className="eyebrow__dot" />The ELMO system / 01</p>
            <h1>
              A new way
              <br />
              <span>to care for glass.</span>
            </h1>
            <p>
              Meet ELMO — the autonomous facade-cleaning robot built to take
              high-rise glass care forward, with your team on the ground.
            </p>
            <div className="product-hero__actions">
              <a className="button button--primary" href="/contact/#contact-form">
                Book a demonstration <ArrowIcon />
              </a>
              <a className="text-link text-link--light" href="#systems">
                Explore the system <ArrowIcon />
              </a>
            </div>
            <div className="product-hero__metrics">
              {productMetrics.map(([value, label]) => (
                <div key={label}>
                  <strong>{value}</strong>
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="product-hero__product">
            <span className="product-hero__orbit product-hero__orbit--outer" aria-hidden="true" />
            <span className="product-hero__orbit product-hero__orbit--inner" aria-hidden="true" />
            <img
              src="/images/elmo-product.webp"
              alt="ELMO autonomous facade-cleaning robot, shown from below"
              fetchPriority="high"
            />
            <span className="product-hero__product-label">ELMO / 16 KG / ELECTRIC</span>
          </div>
        </div>
        <a className="product-hero__scroll" href="#product-story">
          <span />Scroll to explore
        </a>
      </section>

      <section className="product-story section-pad" id="product-story">
        <div className="page-shell product-story__layout">
          <div className="product-story__visual">
            <img
              src="/images/elmo-on-glass.jpg"
              alt="ELMO at work on the glass facade of a commercial building"
              loading="lazy"
            />
            <span>FIELD NOTE / HYDERABAD</span>
          </div>
          <div className="product-story__copy">
            <p className="eyebrow eyebrow--dark">Made for the way up</p>
            <h2>From the ground,<br /><span>a better view.</span></h2>
            <p>
              Façade maintenance asks people to work in demanding conditions.
              ELMO brings robotic assistance to the glass, while the operator
              stays below to guide the clean.
            </p>
            <p>
              Compact enough to transport, and designed around the realities
              of a working site, ELMO turns a complex climb into a considered
              ground-level operation.
            </p>
            <a className="text-link" href="/contact/#contact-form">
              Talk to our team <ArrowIcon />
            </a>
          </div>
        </div>
      </section>

      <section className="product-systems section-pad" id="systems">
        <div className="page-shell">
          <div className="inner-section-heading">
            <div>
              <p className="eyebrow eyebrow--light">Built for the facade</p>
              <h2>Small details.<br />A bigger rethink.</h2>
            </div>
            <p>
              Movement, grip, cleaning and safety — thoughtfully brought
              together in one compact robotic system.
            </p>
          </div>
          <div className="product-systems__list">
            {productSystems.map((system) => (
              <article className="product-system" key={system.number}>
                <div className="product-system__copy">
                  <span className="product-system__number">{system.number} / SYSTEM</span>
                  <p className="eyebrow eyebrow--light">{system.eyebrow}</p>
                  <h3>{system.title}</h3>
                  <p>{system.description}</p>
                </div>
                <figure className="product-system__visual">
                  <img src={system.image} alt={system.imageAlt} loading="lazy" />
                  <figcaption>ELMO / {system.eyebrow.toUpperCase()}</figcaption>
                </figure>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="product-specs section-pad" id="specs">
        <div className="page-shell product-specs__layout">
          <div>
            <p className="eyebrow eyebrow--dark">At a glance</p>
            <h2>Compact to carry.<br /><span>Ready for the work.</span></h2>
            <p>
              A lightweight footprint, a productive cleaning pace and
              engineering that accounts for the height and complexity of
              facade maintenance.
            </p>
          </div>
          <dl className="product-specs__list">
            <div><dt>Total robot weight</dt><dd>16 <span>kg</span></dd></div>
            <div><dt>Cleaning rate</dt><dd>4,000 <span>sq. ft. / hour</span></dd></div>
            <div><dt>Main battery life</dt><dd>~90 <span>minutes</span></dd></div>
            <div><dt>Backup power</dt><dd>30 <span>minutes</span></dd></div>
          </dl>
        </div>
        <div className="page-shell product-specs__note">
          <span>01 / OPERATING CONDITIONS</span>
          <p>Performance varies by building, facade condition and operating setup. Talk with WCB Robotics about your site.</p>
        </div>
      </section>

      <section className="product-faq section-pad" id="faq">
        <div className="page-shell product-faq__layout">
          <div>
            <p className="eyebrow eyebrow--dark">Questions, answered</p>
            <h2>Get to know<br /><span>ELMO.</span></h2>
            <p>Every building is different. A conversation is the best way to assess whether ELMO fits yours.</p>
          </div>
          <div className="faq-list">
            <details className="faq-item">
              <summary>How is ELMO operated?<span className="faq-item__icon" aria-hidden="true" /></summary>
              <p>ELMO operates on the facade while a team member guides the work remotely from the ground.</p>
            </details>
            <details className="faq-item">
              <summary>How does ELMO stay close to the glass?<span className="faq-item__icon" aria-hidden="true" /></summary>
              <p>Its patented non-contact suction system helps keep the robot close to the glass, with only its wheels touching the surface.</p>
            </details>
            <details className="faq-item">
              <summary>What safety systems are included?<span className="faq-item__icon" aria-hidden="true" /></summary>
              <p>ELMO includes redundant electronics and motors with backup power. An optional roof-mounted tether provides an additional layer of support.</p>
            </details>
            <details className="faq-item">
              <summary>Will ELMO work on my building?<span className="faq-item__icon" aria-hidden="true" /></summary>
              <p>Facade geometry, access and glass conditions all matter. WCB Robotics can review your building and arrange a demonstration.</p>
            </details>
          </div>
        </div>
      </section>

      <PageCta
        eyebrow="Your facade / Our next conversation"
        title="Could ELMO work on your building?"
        description="Bring us your questions. We’ll explore the facade and the operation together."
        href="/contact/#contact-form"
      />
    </PageFrame>
  );
}
