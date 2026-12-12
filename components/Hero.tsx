"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Brush } from "./Brush";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Pinned intro (reference: grandecharte.co): the drone video plays *through* a giant
 * JUNGLE PALACE wordmark set in the logo font. Scrolling zooms through the letters
 * into the full video, then the headline assembles. The pin keeps its spacing, so
 * nothing below is ever covered. Reduced motion: final state, no pin.
 */
export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const q = gsap.utils.selector(root);
        const header = () => document.querySelector<HTMLElement>(".site-header")?.offsetHeight ?? 0;
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: root.current,
            start: () => `top ${header()}px`,
            end: () => (window.innerWidth < 768 ? "+=85%" : "+=115%"),
            pin: true,
            pinSpacing: true,
            scrub: 0.7,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
        tl.to(q(".hero__mark"), { opacity: 0, yPercent: -60, duration: 0.25 }, 0)
          .to(q(".hero__mask"), { scale: 3.2, ease: "power2.in", duration: 0.6 }, 0)
          .to(q(".hero__mask"), { opacity: 0, ease: "power1.in", duration: 0.2 }, 0.36)
          .fromTo(q(".hero__shade"), { opacity: 0 }, { opacity: 1, duration: 0.25 }, 0.42)
          .fromTo(q(".hero__media video"), { scale: 1.18 }, { scale: 1, duration: 0.9 }, 0)
          .fromTo(
            q(".hero__content > *"),
            { opacity: 0, y: 60 },
            { opacity: 1, y: 0, stagger: 0.05, duration: 0.24, ease: "power2.out" },
            0.56,
          );
      });
    },
    { scope: root },
  );

  return (
    <section id="home" ref={root} className="frame hero" aria-label="Jungle Palace">
      <div className="hero__media" aria-hidden="true">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/images/hero-poster-1280.webp"
          disablePictureInPicture
          disableRemotePlayback
          tabIndex={-1}
        >
          {/* phones get a 540px portrait crop (1.5 MB) instead of the 1440px file (5.5 MB) */}
          <source src="/media/hero-mobile.mp4" type="video/mp4" media="(max-width: 767px)" />
          <source src="/media/hero.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="hero__shade" aria-hidden="true" />

      {/* Cream layer with the wordmark knocked out (screen blend): the video shows through the letters */}
      <div className="hero__mask" aria-hidden="true">
        <span translate="no">JUNGLE</span>
        <span translate="no">PALACE</span>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/logo-mark.webp" alt="" width={240} height={240} className="hero__mark" aria-hidden="true" />

      <div className="hero__content">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/logo-white.webp" alt="Jungle Palace" translate="no" width={360} height={300} className="hero__logo" />
        <h1 className="hero__title">
          A Sanctuary for <br />
          Unforgettable Retreats.
        </h1>
        <p className="hero__lead">An exclusive 12-bedroom private-hire venue in Bali for legendary retreats, masterminds and creative immersions.</p>
        <div className="hero__actions">
          <a href="#inquire" className="btn btn--olive">
            Inquire for bookings
          </a>
          <a href="#vision" className="btn btn--ghost">
            Explore the venue
          </a>
        </div>
      </div>

      <Brush edge="bottom" color="var(--kraft)" />
    </section>
  );
}
