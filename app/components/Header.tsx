"use client";

import { useState } from "react";

const links = [
  { label: "Products", href: "#pilot" },
  { label: "Company", href: "#about" },
  { label: "Resources", href: "#spotlight" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="header">
      <a href="/" className="header__logo" aria-label="Bindell home">
        <img src="/images/logo.svg" alt="bindell" width={181} height={43} />
      </a>

      <nav className={`header__nav${open ? " is-open" : ""}`} aria-label="Main">
        {links.map((l) => (
          <a key={l.label} href={l.href} onClick={() => setOpen(false)}>
            {l.label}
          </a>
        ))}
        <a href="#contact" className="btn header__nav-cta" onClick={() => setOpen(false)}>
          Get in touch
        </a>
      </nav>

      <a href="#contact" className="btn header__cta">
        Get in touch
      </a>

      <button
        className={`header__burger${open ? " is-open" : ""}`}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <span />
        <span />
        <span />
      </button>
    </header>
  );
}
