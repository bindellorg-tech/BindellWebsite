import type { ReactNode } from "react";
import Header from "./components/Header";
import InlineSvg from "./components/InlineSvg";
import Motion from "./components/Motion";
import PilotShowcase from "./components/PilotShowcase";
import { ArrowIcon } from "./components/Icons";

const partners = [
  { name: "Sisko", type: "Barber shop" },
  { name: "NADA", type: "Beauty" },
  { name: "SYMMETRY", type: "Fitness" },
  { name: "GREENSCAPE", type: "Landscaping" },
];

const solutions = [
  { title: ["Barbers", "& Salons"], img: "/images/solution-barbers.png", href: "#barbers" },
  { title: ["Beauty &", "Welness"], img: "/images/solution-beauty.png", href: "#beauty" },
  { title: ["Retail &", "Boutiques"], img: "/images/solution-retail.png", href: "#retail" },
];

const principles = [
  { title: "Simplicity", text: "Make the complex feel intuitive." },
  { title: "Simplicity", text: "Make the complex feel intuitive." },
  { title: "Simplicity", text: "Make the complex feel intuitive." },
];

const footerColumns = [
  { title: "Products", links: ["Pilot"] },
  { title: "Solutions", links: ["Barbers & Salons", "Beauty & Wellness", "Retail & Boutiques", "Fitness & Services"] },
  { title: "Company", links: ["About us", "Our philosophy", "Contact"] },
  { title: "Resources", links: ["Blog & Insights", "Customer stories", "Help center"] },
];

/** Splits a heading into masked lines that rise into view (see Motion.tsx). */
function Lines({ lines }: { lines: ReactNode[] }) {
  return (
    <>
      {lines.map((l, i) => (
        <span className="ln" key={i}>
          <span className="ln__in">{l}</span>
        </span>
      ))}
    </>
  );
}

export default function Home() {
  return (
    <>
      <Motion />

      {/* ---------- Header + Hero ---------- */}
      <div className="top" id="top">
        <InlineSvg name="hero-left.svg" className="hero__shape hero__shape--left" seal />
        <InlineSvg name="hero-right.svg" className="hero__shape hero__shape--right" seal />
        <button
          type="button"
          className="hero__pause"
          data-hero-pause
          hidden
          aria-pressed="false"
          aria-label="Pause background animation"
        >
          <svg className="hero__pause-icon hero__pause-icon--pause" viewBox="0 0 16 16" aria-hidden="true">
            <rect x="4" y="3" width="2.6" height="10" rx="1" />
            <rect x="9.4" y="3" width="2.6" height="10" rx="1" />
          </svg>
          <svg className="hero__pause-icon hero__pause-icon--play" viewBox="0 0 16 16" aria-hidden="true">
            <path d="M5 3.2v9.6a.6.6 0 0 0 .9.5l7.6-4.8a.6.6 0 0 0 0-1L5.9 2.7a.6.6 0 0 0-.9.5z" />
          </svg>
        </button>

        <Header logo={<InlineSvg name="logo.svg" label="bindell" />} />

        <main>
          <section className="hero">
            <h1 className="hero__title">Technology for a more organized world.</h1>
            <p className="hero__lead">
              Thoughtful software for the businesses
              <br className="br-desktop" /> that keep things moving.
            </p>
            <a href="#pilot" className="btn btn--lg">
              <span>Explore our products</span> <ArrowIcon className="btn__icon" />
            </a>
          </section>
        </main>
      </div>

      <section className="container partners" aria-label="Trusted by">
        <p className="partners__title" data-reveal>
          Trusted by businesses
          <br /> across industries
        </p>
        <ul className="partners__list">
          {partners.map((p) => (
            <li key={p.name} className="partners__item" data-reveal>
              <span className="partners__name">{p.name}</span>
              <span className="partners__type">{p.type}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* ---------- Meet Pilot ---------- */}
      <section id="pilot" className="container pilot">
        <div className="pilot__text">
          <h2 className="pilot__title" data-lines>
            <Lines lines={[<span className="pilot__meet" key="m">Meet</span>, "Pilot."]} />
          </h2>
          <p className="body-lg" data-reveal>
            Our flagship product for appointments, customers and everyday operations.
          </p>
          <a href="#pilot" className="btn btn--lg" data-reveal>
            <span>Explore Pilot</span> <ArrowIcon className="btn__icon" />
          </a>
        </div>

        <PilotShowcase />
      </section>

      <hr className="container divider" />

      {/* ---------- Solutions ---------- */}
      <section id="solutions" className="container solutions">
        <div className="solutions__head">
          <p className="eyebrow" data-reveal>
            Solutions
          </p>
          <h2 className="h2" data-lines>
            <Lines lines={["Built for the people", "who keep things moving."]} />
          </h2>
        </div>
        <div className="solutions__cards">
          {solutions.map((s) => (
            <a key={s.img} href={s.href} className="solution">
              <span className="solution__media">
                <img src={s.img} alt="" width={353} height={284} loading="lazy" />
              </span>
              <span className="solution__label">
                <span>
                  {s.title[0]}
                  <br />
                  {s.title[1]}
                </span>
                <ArrowIcon className="solution__icon" />
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* ---------- Philosophy ---------- */}
      <section className="philosophy" id="philosophy">
        <div className="philosophy__box">
          <InlineSvg name="philosophy-bg.svg" className="philosophy__shape" />
          <div className="philosophy__text">
            <p className="eyebrow" data-reveal>
              Our philosophy
            </p>
            <h2 data-lines>
              <Lines lines={["Less complexity.", <span className="philosophy__accent" key="a">More possibility.</span>]} />
            </h2>
          </div>
          <span className="philosophy__divider" aria-hidden="true" />
          <ul className="philosophy__list">
            {principles.map((p, i) => (
              <li key={i}>
                <svg className="philosophy__icon" viewBox="0 0 66 66" aria-hidden="true">
                  <path d="M33 1.5a31.5 31.5 0 1 1 0 63a31.5 31.5 0 1 1 0-63" pathLength={1} />
                </svg>
                <strong>{p.title}</strong>
                <span>{p.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- Customer spotlight ---------- */}
      <section id="spotlight" className="container spotlight">
        <div className="spotlight__panel" aria-hidden="true" />
        <img
          className="spotlight__photo"
          src="/images/spotlight-sisko.png"
          alt="Barber chair at Berbernica Sisko"
          width={1158}
          height={466}
          loading="lazy"
        />
        <div className="spotlight__content">
          <p className="eyebrow">Customer spotlight</p>
          <h2 className="spotlight__title">Berbernica Sisko</h2>
          <p className="body-lg">
            How a local barbershop keeps bookings full, customers happy and operations in sync with Pilot.
          </p>
          <a href="#spotlight" className="spotlight__link">
            Read their story <span aria-hidden="true">&rarr;</span>
          </a>
        </div>
        <span className="spotlight__divider" aria-hidden="true" />
        <figure className="spotlight__quote">
          <blockquote>
            &ldquo;Pilot made our daily work simpler and more organized. We spend less time on admin and more time
            with our clients.&rdquo;
          </blockquote>
          <figcaption>- Sisko team</figcaption>
        </figure>
      </section>

      <hr className="container divider" />

      {/* ---------- About ---------- */}
      <section id="about" className="container about">
        <div className="about__text">
          <p className="eyebrow" data-reveal>
            About Bindell
          </p>
          <h2 className="h2 h2--xl" data-lines>
            <Lines lines={["Building on purpose."]} />
          </h2>
          <p className="body-lg" data-reveal>
            A technology company with a human perspective.
            <br /> We create products that help small and medium businesses work smarter, grow sustainably and stay
            connected to their customers.
          </p>
          <a href="#about" className="btn btn--lg" data-reveal>
            <span>Learn more about us</span> <ArrowIcon className="btn__icon" />
          </a>
        </div>
        <div className="about__art">
          <InlineSvg name="about-visual.svg" className="about__visual" seal />
          <button
            type="button"
            className="hero__pause about__pause"
            data-hero-pause
            hidden
            aria-pressed="false"
            aria-label="Pause background animation"
          >
            <svg className="hero__pause-icon hero__pause-icon--pause" viewBox="0 0 16 16" aria-hidden="true">
              <rect x="4" y="3" width="2.6" height="10" rx="1" />
              <rect x="9.4" y="3" width="2.6" height="10" rx="1" />
            </svg>
            <svg className="hero__pause-icon hero__pause-icon--play" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M5 3.2v9.6a.6.6 0 0 0 .9.5l7.6-4.8a.6.6 0 0 0 0-1L5.9 2.7a.6.6 0 0 0-.9.5z" />
            </svg>
          </button>
        </div>
      </section>

      {/* ---------- Footer ---------- */}
      <footer id="contact" className="footer">
        <div className="footer__inner">
          <div className="footer__top">
            <InlineSvg name="logo.svg" label="bindell" className="footer__logo" />
            <div className="footer__cols">
              {footerColumns.map((c) => (
                <div key={c.title} className="footer__col" data-reveal>
                  <p className="footer__col-title">{c.title}</p>
                  <ul>
                    {c.links.map((l) => (
                      <li key={l}>
                        <a href="#">{l}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          <div className="footer__bottom">
            <p>&copy; 2026 Bindell. All rights reserved.</p>
            <div className="footer__legal">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
