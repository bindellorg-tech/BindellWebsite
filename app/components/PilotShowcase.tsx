"use client";

import { useState } from "react";
import { CalendarIcon, GrowthIcon, UsersIcon } from "./Icons";

const tabs = ["Home", "Schedule", "Customers", "Sales", "Reports", "Settings"];

const homeBars = [35, 44, 54, 44, 76, 54, 66, 98, 86, 95];

/** Each feature drives the dashboard: which tab is active, which metric is in focus, what the graph shows. */
const features = [
  {
    title: "Appointments",
    text: "Scheduling that works for you.",
    Icon: CalendarIcon,
    tab: 1,
    metric: 0,
    bars: [58, 72, 46, 88, 64, 92, 38, 52, 80, 70],
  },
  {
    title: "Customers",
    text: "Build lasting relationships.",
    Icon: UsersIcon,
    tab: 2,
    metric: 2,
    bars: [22, 30, 36, 44, 50, 58, 66, 74, 84, 96],
  },
  {
    title: "Growth",
    text: "Turn everyday work into results.",
    Icon: GrowthIcon,
    tab: 4,
    metric: 1,
    bars: [40, 36, 58, 52, 70, 64, 82, 74, 92, 100],
  },
];

const metrics = [
  { label: "Today\u2019s bookings", value: 24, suffix: "", delta: "+12%" },
  { label: "Revenue", value: 16000, suffix: "rsd", delta: "+6%" },
  { label: "New Customers", value: 8, suffix: "", delta: "+33%" },
];

const format = (n: number) => n.toLocaleString("de-DE");

export default function PilotShowcase() {
  const [active, setActive] = useState<number | null>(null);
  const feature = active === null ? null : features[active];
  const tab = feature ? feature.tab : 0;
  const bars = feature ? feature.bars : homeBars;

  return (
    <>
      <ul className="pilot__features" data-pilot-features>
        {features.map(({ title, text, Icon }, i) => (
          <li key={title}>
            <button
              type="button"
              className={`feature${active === i ? " is-active" : ""}`}
              aria-pressed={active === i}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive((a) => (a === i ? null : i))}
            >
              <span className="feature__icon">
                <Icon />
              </span>
              <span>
                <strong className="feature__title">{title}</strong>
                <span className="feature__text">{text}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <div className="pilot__visual" data-pilot-visual>
        <div className="pilot__bg" aria-hidden="true" />
        <img className="pilot__arc" src="/images/pilot-arc.svg" alt="" aria-hidden="true" />
        <img className="pilot__arc-mint" src="/images/pilot-arc-mint.svg" alt="" aria-hidden="true" />

        <div className="app" data-app aria-label="Pilot dashboard preview" role="img">
          <aside className="app__side">
            <div className="app__brand">
              <img src="/images/pilot-logo.svg" alt="" width={26} height={26} />
              pilot
            </div>
            <div className="app__tabs-wrap">
              <span className="app__pill" style={{ transform: `translateY(calc(${tab} * 42 * var(--u)))` }} />
              <ul className="app__tabs">
                {tabs.map((t, i) => (
                  <li key={t} className={i === tab ? "is-active" : undefined}>
                    <span className="app__dot" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
          <div className="app__main">
            <p className="app__hello">Good morning!</p>
            <p className="app__sub">Here&rsquo;s what&rsquo;s happening today</p>
            <div className="app__metrics">
              {metrics.map((m, i) => (
                <div key={m.label} className={`app__metric${feature?.metric === i ? " is-focus" : ""}`}>
                  <span className="app__metric-label">{m.label}</span>
                  <span className="app__metric-value" data-count={m.value} data-suffix={m.suffix}>
                    {format(m.value)}
                    {m.suffix}
                  </span>
                  <span className="app__metric-delta">{m.delta}</span>
                </div>
              ))}
            </div>
            <div className="app__graph">
              {bars.map((h, i) => (
                <span key={i} style={{ height: `${h}%`, transitionDelay: `${i * 25}ms` }} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
