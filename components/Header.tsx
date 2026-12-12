"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { NAV } from "@/lib/nav";
import { scrollToId } from "@/lib/scroll";

export function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const burgerRef = useRef<HTMLButtonElement>(null);

  // Highlight the section currently in view.
  useEffect(() => {
    // film belongs to the venue; visit (not in the header) clears the underline
    const ids = ["home", ...NAV.map((n) => n.id), "film", "inquire", "visit"];
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id === "film" ? "venue" : e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const burger = burgerRef.current;
    // Keep keyboard focus inside the header (burger + open menu) and make the page behind inert.
    const behind = [document.querySelector("main"), document.querySelector("footer")].filter(Boolean) as HTMLElement[];
    behind.forEach((el) => (el.inert = true));
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key !== "Tab") return;
      const items = [burger, ...Array.from(document.querySelectorAll<HTMLElement>("#mobile-menu a"))].filter(Boolean) as HTMLElement[];
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    document.documentElement.classList.add("menu-open");
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.classList.remove("menu-open");
      behind.forEach((el) => (el.inert = false));
      burger?.focus({ preventScroll: true });
    };
  }, [open]);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    if (open) {
      setOpen(false);
      // wait for the menu to unmount so it never blocks the page
      window.setTimeout(() => scrollToId(id), 220);
    } else {
      scrollToId(id);
    }
  };

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a href="#home" className="brand" onClick={go("home")} aria-label="Jungle Palace, back to top">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/logo-mark.webp" alt="" width={240} height={240} className="brand__mark" />
          <span className="brand__word" translate="no">
            JUNGLE PALACE
          </span>
        </a>

        <nav className="nav" aria-label="Main">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} onClick={go(n.id)} className={active === n.id ? "is-active" : undefined}>
              {n.label}
            </a>
          ))}
          <a href="#inquire" onClick={go("inquire")} className="btn btn--olive btn--sm">
            Inquire
          </a>
        </nav>

        <button
          ref={burgerRef}
          type="button"
          className={`burger${open ? " is-open" : ""}`}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            data-lenis-prevent
            className="mobile-menu"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            {NAV.map((n, i) => (
              <motion.a
                key={n.id}
                href={`#${n.id}`}
                onClick={go(n.id)}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.03 * i, duration: 0.25 }}
              >
                {n.label}
              </motion.a>
            ))}
            <a href="#inquire" onClick={go("inquire")} className="btn btn--olive">
              Inquire for bookings
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
