import type Lenis from "lenis";

let lenis: Lenis | null = null;

export const setLenis = (l: Lenis | null) => {
  lenis = l;
};
export const getLenis = () => lenis;

const headerOffset = () => {
  const h = document.querySelector<HTMLElement>(".site-header");
  return h ? h.offsetHeight : 0;
};

/** Scroll so the section's top sits exactly under the sticky header. */
export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  history.replaceState(null, "", `#${id}`);
  if (id === "home") {
    if (lenis) lenis.scrollTo(0, { duration: 1.1 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  if (lenis) {
    // Lenis would also subtract scroll-margin-top from an element target, so pass a plain number.
    lenis.scrollTo(el.getBoundingClientRect().top + window.scrollY - headerOffset(), { duration: 1.1 });
  } else {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  }
}
