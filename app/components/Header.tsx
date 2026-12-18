"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

const links = [
  { label: "Products", href: "#pilot" },
  { label: "Company", href: "#about" },
  { label: "Resources", href: "#spotlight" },
];

export default function Header({ logo }: { logo: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const ref = useRef<HTMLElement>(null);

  // Expose the header height so the page can reserve space under the fixed header.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      document.documentElement.style.setProperty("--header-h", `${el.offsetHeight}px`);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Solid background once the page moves; hide while reading down, return on the way up.
  useEffect(() => {
    let last = window.scrollY;
    let ticking = false;
    const update = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 320);
        last = y;
      }
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const cls = ["header", scrolled && "is-scrolled", hidden && !open && "is-hidden"].filter(Boolean).join(" ");

  return (
    <header ref={ref} className={cls} data-header>
      <a href="#top" className="header__logo" aria-label="Bindell home" data-hero-in>
        {logo}
      </a>

      <nav className={`header__nav${open ? " is-open" : ""}`} aria-label="Main">
        {links.map((l) => (
          <a key={l.label} href={l.href} onClick={() => setOpen(false)} data-hero-in>
            <span>{l.label}</span>
          </a>
        ))}
        <a href="#contact" className="btn header__nav-cta" onClick={() => setOpen(false)}>
          Get in touch
        </a>
      </nav>

      <a href="#contact" className="btn header__cta" data-hero-in>
        Get in touch
      </a>

      <button
        className={`header__burger${open ? " is-open" : ""}`}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        data-hero-in
      >
        <span />
        <span />
        <span />
      </button>
    </header>
  );
}
