"use client";

import { useEffect, useRef } from "react";
import { NAV } from "@/lib/nav";

/**
 * Reference: grandecharte.co's giant footer type with the rotating "@" badge.
 * Here the brand name spans the width with the palace mark spinning between
 * the words as you scroll. Its real height goes to --footer-h so the last
 * section + footer fill exactly one screen.
 */
export function Footer() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const set = () => document.documentElement.style.setProperty("--footer-h", `${el.offsetHeight}px`);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <footer ref={ref} className="site-footer">
      <a href="#home" className="footer-mark" aria-label="Jungle Palace, back to top" translate="no">
        <span className="footer-mark__word" data-rise>
          <span>JUNGLE</span>
        </span>
        <span className="badge" aria-hidden="true">
          <svg className="badge__ring" viewBox="0 0 200 200" data-spin>
            <defs>
              <path id="badge-circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
            </defs>
            <text>
              <textPath href="#badge-circle" textLength="488" lengthAdjust="spacing">
                TAMPAKSIRING • BALI • PRIVATE HIRE •
              </textPath>
            </text>
          </svg>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/logo-mark.webp" alt="" width={240} height={240} className="badge__mark" loading="lazy" />
        </span>
        <span className="footer-mark__word" data-rise>
          <span>PALACE</span>
        </span>
      </a>
      <div className="site-footer__bar">
        <nav className="footer-nav" aria-label="Footer">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`}>
              {n.label}
            </a>
          ))}
          <a href="#inquire">Inquire</a>
          <a href="#visit">Visit</a>
        </nav>
        <p className="site-footer__copy">© Jungle Palace Bali 2026</p>
      </div>
    </footer>
  );
}
