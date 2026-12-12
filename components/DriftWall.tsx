"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Img } from "./Img";
import type { ImageName } from "@/lib/images";

type Photo = { name: ImageName; alt: string };

const ROW_A: Photo[] = [
  { name: "palace-drone", alt: "Jungle Palace rising above the palm canopy" },
  { name: "studio", alt: "Two musicians relaxing in the music studio" },
  { name: "gazebo-bed", alt: "Thatched daybed gazebo in the jungle garden" },
  { name: "pool-terrace", alt: "Pool terrace framed by frangipani trees" },
  { name: "community", alt: "A retreat group gathered in the jungle" },
  { name: "nest", alt: "Woven bamboo nest hanging over the garden" },
  { name: "canopy", alt: "Aerial view of the jungle canopy" },
  { name: "rice-field", alt: "Guest in white robes facing the rice terraces" },
  { name: "pavilion", alt: "Workshop in the open-air pavilion" },
];

const ROW_B: Photo[] = [
  { name: "aerial-jungle", alt: "Drone view of the estate in the palms" },
  { name: "gazebo-guitar", alt: "Guests with a guitar in the daybed gazebo" },
  { name: "sound-circle", alt: "Sound healing circle on the terrace" },
  { name: "palace-pool", alt: "The palace terraces and pool from the valley" },
  { name: "smile", alt: "Smiling guest holding fresh jungle bowls" },
  { name: "pool-aerial", alt: "Swimmers in the pool seen from above" },
  { name: "garden-talk", alt: "A talk in the temple garden" },
  { name: "lounge", alt: "Guests resting in the bamboo lounge" },
  { name: "valley", alt: "The palace above the valley with mountains behind" },
];

const ALL = [...ROW_A, ...ROW_B];

export function DriftWall() {
  const [index, setIndex] = useState<number | null>(null);
  const opener = useRef<HTMLElement | null>(null);
  const dialog = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setIndex(null), []);
  const step = useCallback((d: number) => setIndex((i) => (i === null ? i : (i + d + ALL.length) % ALL.length)), []);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "Tab" && dialog.current) {
        // keep focus inside the dialog
        const btns = Array.from(dialog.current.querySelectorAll<HTMLElement>("button"));
        const i = btns.indexOf(document.activeElement as HTMLElement);
        e.preventDefault();
        btns[(i + (e.shiftKey ? -1 : 1) + btns.length) % btns.length]?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    document.documentElement.classList.add("menu-open");
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.classList.remove("menu-open");
    };
  }, [index, close, step]);

  // Make the page behind inert while open, and return focus to the photo that opened it.
  const isOpen = index !== null;
  useEffect(() => {
    if (!isOpen) return;
    const behind = [document.querySelector(".site-header"), document.querySelector("footer"), ...Array.from(document.querySelectorAll("main > section"))].filter(
      Boolean,
    ) as HTMLElement[];
    const section = dialog.current?.closest("section");
    behind.forEach((el) => el !== section && (el.inert = true));
    section?.querySelectorAll<HTMLElement>(".drift, .gallery__head").forEach((el) => (el.inert = true));
    dialog.current?.querySelector<HTMLElement>(".lightbox__btn--close")?.focus();
    return () => {
      behind.forEach((el) => (el.inert = false));
      section?.querySelectorAll<HTMLElement>(".drift, .gallery__head").forEach((el) => (el.inert = false));
      opener.current?.focus({ preventScroll: true });
    };
  }, [isOpen]);

  const row = (photos: Photo[], offset: number, dir: "left" | "right") => (
    <div className="drift__row" data-drift={dir}>
      {photos.map((p, i) => (
        <button key={p.name} type="button" className="drift__tile" onClick={(e) => ((opener.current = e.currentTarget), setIndex(offset + i))} aria-label={`Open photo: ${p.alt}`}>
          <Img name={p.name} alt={p.alt} sizes="(max-width: 768px) 120vw, 48vw" />
        </button>
      ))}
    </div>
  );

  return (
    <>
      <div className="drift">
        {row(ROW_A, 0, "left")}
        {row(ROW_B, ROW_A.length, "right")}
      </div>

      <AnimatePresence>
        {index !== null && (
          <motion.div
            ref={dialog}
            className="lightbox"
            data-lenis-prevent
            role="dialog"
            aria-modal="true"
            aria-label={ALL[index].alt}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={close}
          >
            <motion.div
              key={ALL[index].name}
              className="lightbox__frame"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <Img name={ALL[index].name} alt={ALL[index].alt} sizes="90vw" priority />
            </motion.div>
            <button type="button" className="lightbox__btn lightbox__btn--prev" aria-label="Previous photo" onClick={(e) => (e.stopPropagation(), step(-1))}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
            </button>
            <button type="button" className="lightbox__btn lightbox__btn--next" aria-label="Next photo" onClick={(e) => (e.stopPropagation(), step(1))}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
            </button>
            <button type="button" className="lightbox__btn lightbox__btn--close" aria-label="Close photo" onClick={close}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
