"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Endless band (reference: logo strip + "Construisons votre projet ✦").
 * It speeds up with scroll velocity and reverses when you scroll back up.
 * The palace mark is the separator. No numbers, no controls.
 */
export function Marquee({ items, tone = "night" }: { items: string[]; tone?: "night" | "kraft" | "olive" }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const track = root.current!.querySelector(".marquee__track");
        const loop = gsap.to(track, { xPercent: -50, ease: "none", duration: 28, repeat: -1 });
        let dir = 1;
        const st = ScrollTrigger.create({
          trigger: root.current,
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => {
            if (self.direction !== dir) dir = self.direction;
            const boost = Math.min(4, Math.abs(self.getVelocity()) / 400);
            gsap.to(loop, { timeScale: dir * (1 + boost), duration: 0.3, overwrite: true });
            gsap.to(loop, { timeScale: dir, duration: 1.2, delay: 0.3, overwrite: false });
          },
        });
        return () => {
          st.kill();
          loop.kill();
        };
      });
    },
    { scope: root },
  );

  const row = (hidden: boolean) => (
    <div className="marquee__group" aria-hidden={hidden || undefined}>
      {items.map((t, i) => (
        <span key={i} className="marquee__item">
          {t}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/logo-mark.webp" alt="" width={240} height={240} className="marquee__sep" loading="lazy" />
        </span>
      ))}
    </div>
  );

  return (
    <div ref={root} className={`marquee marquee--${tone}`}>
      <div className="marquee__track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
