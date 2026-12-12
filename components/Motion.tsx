"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Scroll-driven motion (reference: grandecharte.co). Transform / opacity / clip-path
 * only; the only pin is the hero (in <Hero />). Every moving element stays inside
 * its own overflow-clipped section, and the final layout is reserved from the
 * start, so nothing shifts or covers a neighbour.
 */
export function Motion() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    const header = () => document.querySelector<HTMLElement>(".site-header")?.offsetHeight ?? 0;

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Text blocks rise in once.
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el.children.length && el.dataset.reveal === "stagger" ? el.children : el, {
          opacity: 0,
          y: 30,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.08,
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });

      // Statements light up word by word as you read down (scrubbed both ways).
      // They finish as the section reaches the header, so a menu click always shows the full text.
      gsap.utils.toArray<HTMLElement>("[data-scrub]").forEach((el) => {
        gsap.fromTo(
          el.querySelectorAll(".w"),
          { opacity: 0.16 },
          {
            opacity: 1,
            ease: "none",
            stagger: 0.1,
            scrollTrigger: {
              trigger: el.closest("section"),
              start: "top 70%",
              end: () => `top ${header() + 1}px`,
              scrub: 0.4,
              invalidateOnRefresh: true,
            },
          },
        );
      });

      // Inline image pills in the venue headline open from the left.
      gsap.utils.toArray<HTMLElement>("[data-pills]").forEach((el) => {
        gsap.fromTo(
          el.querySelectorAll(".pill"),
          { clipPath: "inset(0% 100% 0% 0% round 999px)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 999px)",
            duration: 1.1,
            ease: "power4.inOut",
            stagger: 0.14,
            scrollTrigger: { trigger: el, start: "top 80%", once: true },
          },
        );
      });

      // Polaroids drop and settle at their tilt.
      gsap.utils.toArray<HTMLElement>("[data-polaroids]").forEach((group) => {
        gsap.from(group.querySelectorAll(".polaroid"), {
          opacity: 0,
          y: 70,
          rotation: (i: number) => (i % 2 ? 12 : -12),
          duration: 1,
          ease: "power3.out",
          stagger: 0.14,
          scrollTrigger: { trigger: group, start: "top 85%", once: true },
        });
      });

      // Parallax at different speeds inside clipped sections (depth, as on the reference).
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        const amt = Number(el.dataset.parallax || 6);
        gsap.fromTo(
          el,
          { yPercent: amt },
          {
            yPercent: -amt,
            ease: "none",
            scrollTrigger: { trigger: el.closest("section"), start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });

      // Rounded image cards: the photo eases inside its frame.
      gsap.utils.toArray<HTMLElement>("[data-zoom]").forEach((el) => {
        gsap.fromTo(
          el,
          { scale: 1.16 },
          { scale: 1, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } },
        );
      });

      // The film grows from a rounded card to full bleed, done by the time the section reaches the header.
      const film = document.querySelector<HTMLElement>("[data-film]");
      if (film) {
        gsap.fromTo(
          film,
          { clipPath: "inset(9% 13% 9% 13% round 28px)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 0px)",
            ease: "none",
            scrollTrigger: {
              trigger: film.closest("section"),
              start: "top bottom",
              end: () => `top ${header() + 1}px`,
              scrub: 0.5,
              invalidateOnRefresh: true,
            },
          },
        );
      }

      // Photo wall rows drift in opposite directions with scroll.
      const gallery = document.querySelector<HTMLElement>("#gallery");
      if (gallery) {
        gallery.querySelectorAll<HTMLElement>("[data-drift]").forEach((row) => {
          const travel = () => Math.max(0, Math.min(420, row.scrollWidth - gallery.clientWidth));
          const left = row.dataset.drift === "left";
          gsap.fromTo(
            row,
            { x: () => (left ? 0 : -travel()) },
            {
              x: () => (left ? -travel() : 0),
              ease: "none",
              scrollTrigger: { trigger: gallery, start: "top bottom", end: "bottom top", scrub: 0.6, invalidateOnRefresh: true },
            },
          );
        });
      }

      // The steps path draws itself as you scroll through the section.
      const pathEl = document.querySelector<HTMLElement>(".path");
      if (pathEl) {
        gsap.fromTo(
          pathEl.querySelectorAll("[data-path]"),
          { scaleY: 0 },
          { scaleY: 1, ease: "none", stagger: 1, scrollTrigger: { trigger: pathEl, start: "top 75%", end: "bottom 60%", scrub: 0.5 } },
        );
        gsap.utils.toArray<HTMLElement>("[data-step]").forEach((s) => {
          ScrollTrigger.create({
            trigger: s,
            start: "top 70%",
            onEnter: () => s.classList.add("is-on"),
            onLeaveBack: () => s.classList.remove("is-on"),
          });
        });
      }

      // Footer: the brand name rises out of its line, the badge turns with the page.
      const footer = document.querySelector<HTMLElement>(".site-footer");
      if (footer) {
        gsap.from(footer.querySelectorAll("[data-rise] > span"), {
          yPercent: 105,
          duration: 1.1,
          ease: "power4.out",
          stagger: 0.1,
          scrollTrigger: { trigger: footer, start: "top bottom", once: true },
        });
      }
      gsap.utils.toArray<HTMLElement>("[data-spin]").forEach((el) => {
        gsap.to(el, {
          rotation: 540,
          ease: "none",
          transformOrigin: "50% 50%",
          scrollTrigger: { start: 0, end: "max", scrub: 0.6 },
        });
      });
    });

    mm.add("(prefers-reduced-motion: reduce)", () => {
      document.querySelectorAll("[data-step]").forEach((s) => s.classList.add("is-on"));
    });

    // Recalculate once fonts and images have settled.
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener("load", refresh, { once: true });
  });

  return null;
}
