import Header from "./components/Header";
import { ArrowIcon, CalendarIcon, GrowthIcon, UsersIcon } from "./components/Icons";

const partners = [
  { name: "Sisko", type: "Barber shop" },
  { name: "NADA", type: "Beauty" },
  { name: "SYMMETRY", type: "Fitness" },
  { name: "GREENSCAPE", type: "Landscaping" },
];

const features = [
  { title: "Appointments", text: "Scheduling that works for you.", Icon: CalendarIcon },
  { title: "Customers", text: "Build lasting relationships.", Icon: UsersIcon },
  { title: "Growth", text: "Turn everyday work into results.", Icon: GrowthIcon },
];

const pilotTabs = ["Home", "Schedule", "Customers", "Sales", "Reports", "Settings"];
const metrics = [
  { label: "Today\u2019s bookings", value: "24", delta: "+12%" },
  { label: "Revenue", value: "16.000rsd", delta: "+6%" },
  { label: "New Customers", value: "8", delta: "+33%" },
];
const bars = [35, 44, 54, 44, 76, 54, 66, 98, 86, 95];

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

export default function Home() {
  return (
    <>
      {/* ---------- Header + Hero ---------- */}
      <div className="top">
        <img className="hero__shape hero__shape--left" src="/images/hero-left.svg" alt="" aria-hidden="true" />
        <img className="hero__shape hero__shape--right" src="/images/hero-right.svg" alt="" aria-hidden="true" />

        <Header />

        <main>
          <section className="hero">
            <h1 className="hero__title">Technology for a more organized world.</h1>
            <p className="hero__lead">
              Thoughtful software for the businesses
              <br /> that keep things moving.
            </p>
            <a href="#pilot" className="btn btn--lg">
              Explore our products <ArrowIcon className="btn__icon" />
            </a>
          </section>
        </main>
      </div>

      <section className="container partners" aria-label="Trusted by">
        <p className="partners__title">
          Trusted by businesses
          <br /> across industries
        </p>
        <ul className="partners__list">
          {partners.map((p) => (
            <li key={p.name} className="partners__item">
              <span className="partners__name">{p.name}</span>
              <span className="partners__type">{p.type}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* ---------- Meet Pilot ---------- */}
      <section id="pilot" className="container pilot">
        <div className="pilot__text">
          <h2 className="pilot__title">
            <span>Meet</span> Pilot.
          </h2>
          <p className="body-lg">Our flagship product for appointments, customers and everyday operations.</p>
          <a href="#pilot" className="btn btn--lg">
            Explore Pilot <ArrowIcon className="btn__icon" />
          </a>
        </div>

        <ul className="pilot__features">
          {features.map(({ title, text, Icon }) => (
            <li key={title} className="feature">
              <span className="feature__icon">
                <Icon />
              </span>
              <span>
                <strong className="feature__title">{title}</strong>
                <span className="feature__text">{text}</span>
              </span>
            </li>
          ))}
        </ul>

        <div className="pilot__visual">
          <div className="pilot__bg" aria-hidden="true" />
          <img className="pilot__arc" src="/images/pilot-arc.svg" alt="" aria-hidden="true" />
          <img className="pilot__arc-mint" src="/images/pilot-arc-mint.svg" alt="" aria-hidden="true" />

          <div className="app" role="img" aria-label="Pilot dashboard preview">
            <aside className="app__side">
              <div className="app__brand">
                <img src="/images/pilot-logo.svg" alt="" width={26} height={26} />
                pilot
              </div>
              <ul className="app__tabs">
                {pilotTabs.map((t, i) => (
                  <li key={t} className={i === 0 ? "is-active" : undefined}>
                    <span className="app__dot" />
                    {t}
                  </li>
                ))}
              </ul>
            </aside>
            <div className="app__main">
              <p className="app__hello">Good morning!</p>
              <p className="app__sub">Here&rsquo;s what&rsquo;s happening today</p>
              <div className="app__metrics">
                {metrics.map((m) => (
                  <div key={m.label} className="app__metric">
                    <span className="app__metric-label">{m.label}</span>
                    <span className="app__metric-value">{m.value}</span>
                    <span className="app__metric-delta">{m.delta}</span>
                  </div>
                ))}
              </div>
              <div className="app__graph">
                {bars.map((h, i) => (
                  <span key={i} style={{ height: `${h}%` }} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <hr className="container divider" />

      {/* ---------- Solutions ---------- */}
      <section id="solutions" className="container solutions">
        <div className="solutions__head">
          <p className="eyebrow">Solutions</p>
          <h2 className="h2">
            Built for the people
            <br /> who keep things moving.
          </h2>
        </div>
        <div className="solutions__cards">
          {solutions.map((s) => (
            <a key={s.img} href={s.href} className="solution">
              <img src={s.img} alt="" width={353} height={284} loading="lazy" />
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
          <img className="philosophy__shape" src="/images/philosophy-bg.svg" alt="" aria-hidden="true" />
          <div className="philosophy__text">
            <p className="eyebrow">Our philosophy</p>
            <h2>
              Less complexity.
              <span>More possibility.</span>
            </h2>
          </div>
          <span className="philosophy__divider" aria-hidden="true" />
          <ul className="philosophy__list">
            {principles.map((p, i) => (
              <li key={i}>
                <span className="philosophy__icon" aria-hidden="true" />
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
        <img className="spotlight__photo" src="/images/spotlight-sisko.png" alt="Barber chair at Berbernica Sisko" loading="lazy" />
        <div className="spotlight__content">
          <p className="eyebrow">Customer spotlight</p>
          <h2 className="spotlight__title">Berbernica Sisko</h2>
          <p className="body-lg">
            How a local barbershop keeps bookings full, customers happy and operations in sync with Pilot.
          </p>
          <a href="#spotlight" className="spotlight__link">
            Read their story &rarr;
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
          <p className="eyebrow">About Bindell</p>
          <h2 className="h2 h2--xl">Building on purpose.</h2>
          <p className="body-lg">
            A technology company with a human perspective.
            <br /> We create products that help small and medium businesses work smarter, grow sustainably and stay
            connected to their customers.
          </p>
          <a href="#about" className="btn btn--lg">
            Learn more about us <ArrowIcon className="btn__icon" />
          </a>
        </div>
        <img className="about__visual" src="/images/about-visual.svg" alt="" aria-hidden="true" width={575} height={307} />
      </section>

      {/* ---------- Footer ---------- */}
      <footer id="contact" className="footer">
        <div className="footer__inner">
          <div className="footer__top">
            <img src="/images/logo.svg" alt="bindell" width={205} height={50} className="footer__logo" />
            <div className="footer__cols">
              {footerColumns.map((c) => (
                <div key={c.title} className="footer__col">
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
