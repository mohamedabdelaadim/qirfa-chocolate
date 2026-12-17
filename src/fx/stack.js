// Stacking cards: each card sticks near the top and the next one slides over it. fxStack(".cards")  (children = cards, opaque)
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

export default function fxStack(list, { top = 90, peek = 16 } = {}) {
  const el = document.querySelector(list);
  if (!el) return;
  const cards = [...el.children];
  gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
    // a card taller than the screen could never be read while stuck: leave the plain list
    if (cards.some((c) => c.offsetHeight > innerHeight - top - peek * cards.length)) return;
    cards.forEach((c, i) => { c.style.position = "sticky"; c.style.top = `${top + i * peek}px`; });
    cards.slice(0, -1).forEach((c, i) => gsap.to(c, {
      scale: 1 - (cards.length - 1 - i) * 0.04, transformOrigin: "50% 0", ease: "none",
      scrollTrigger: { trigger: cards[i + 1], start: "top bottom", end: `top ${top + (i + 1) * peek}px`, scrub: true },
    }));
    return () => cards.forEach((c) => (c.style.position = c.style.top = ""));
  });
}
