"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Img } from "./Img";
import type { ImageName } from "@/lib/images";

type Space = { key: string; img: ImageName; icon: string; title: string; text: string; alt: string };

const SPACES: Space[] = [
  {
    key: "studio",
    img: "studio",
    icon: "/images/icon-studio.svg",
    title: "Creative Immersions",
    text: "A professional, acoustically treated music studio for sound healing, podcasting and full album creation.",
    alt: "Two artists in the Jungle Palace music studio",
  },
  {
    key: "nature",
    img: "gazebo-bed",
    icon: "/images/icon-nature.svg",
    title: "Connection with Nature",
    text: "A designed jungle with curated pathways, water features and a central fire pit.",
    alt: "Thatched daybed gazebo surrounded by jungle",
  },
  {
    key: "work",
    img: "pavilion",
    icon: "/images/icon-work.svg",
    title: "A Space to do the Work",
    text: "A dojo built for embodiment, with sauna and ice bath for resilience rituals.",
    alt: "Group session in the open-air pavilion",
  },
];

const ease = [0.76, 0, 0.24, 1] as const;

/**
 * Reference: grandecharte.co service list + image stage + dark/green cards.
 * Rows are tabs (arrow keys work); the stage swaps photos with a vertical wipe.
 */
export function SpacesSwitcher() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const s = SPACES[active];

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const next = e.key === "ArrowDown" || e.key === "ArrowRight" ? i + 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? i - 1 : null;
    if (next === null) return;
    e.preventDefault();
    const n = (next + SPACES.length) % SPACES.length;
    setActive(n);
    tabs.current[n]?.focus();
  };

  return (
    <div className="spaces__grid">
      <div className="spaces__list" role="tablist" aria-label="Spaces at Jungle Palace" aria-orientation="vertical" data-reveal="stagger">
        {SPACES.map((sp, i) => (
          <button
            key={sp.key}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`tab-${sp.key}`}
            aria-selected={active === i}
            aria-controls="spaces-stage"
            tabIndex={active === i ? 0 : -1}
            className={`space-row${active === i ? " is-active" : ""}`}
            onClick={() => setActive(i)}
            onMouseEnter={() => setActive(i)}
            onKeyDown={(e) => onKey(e, i)}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={sp.icon} alt="" width={40} height={40} className="space-row__icon" />
            <span className="space-row__title">{sp.title}</span>
            <svg className="space-row__arrow" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
        ))}
      </div>

      <div className="spaces__stage" id="spaces-stage" role="tabpanel" aria-labelledby={`tab-${s.key}`}>
        <AnimatePresence initial={false}>
          <motion.div
            key={s.key}
            className="stage__img"
            initial={reduce ? { opacity: 0, zIndex: 2 } : { clipPath: "inset(100% 0% 0% 0%)", zIndex: 2 }}
            animate={reduce ? { opacity: 1, zIndex: 2 } : { clipPath: "inset(0% 0% 0% 0%)", zIndex: 2 }}
            exit={{ opacity: 1, zIndex: 1 }}
            transition={{ duration: 0.9, ease }}
          >
            <motion.div
              className="stage__zoom"
              initial={reduce ? false : { scale: 1.18 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.2, ease }}
            >
              <Img name={s.img} alt={s.alt} sizes="(max-width: 1024px) 170vw, 70vw" />
            </motion.div>
          </motion.div>
        </AnimatePresence>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={s.key}
            className="stage__card"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          >
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="spaces__cards">
        <a href="#gallery" className="jump-card jump-card--night">
          <span>See the palace in photos</span>
          <strong>Gallery</strong>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M7 17L17 7M8 7h9v9" />
          </svg>
        </a>
        <a href="#inquire" className="jump-card jump-card--olive">
          <span>Ready to plan your event?</span>
          <strong>Inquire</strong>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M7 17L17 7M8 7h9v9" />
          </svg>
        </a>
      </div>
    </div>
  );
}
