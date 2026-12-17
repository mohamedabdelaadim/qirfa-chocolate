// Speed marquee: a line of text that drifts, speeds up with scrolling and turns round when the scroll does.
// <div class="band"><span>One line of text ·</span></div>   fxMarquee(".band")   RTL drifts the other way.
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

const CSS = `.fxm-marq{display:flex;overflow:hidden;white-space:nowrap}.fxm-marq>*{flex:none;padding-inline-end:.6em}`;

export default function fxMarquee(band, { speed = 60, boost = 0.35 } = {}) {
  const el = document.querySelector(band);
  if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return; // the line just sits and wraps
  const line = el.firstElementChild;
  document.head.insertAdjacentHTML("beforeend", `<style>${CSS}</style>`);
  el.classList.add("fxm-marq");
  let width = 0, x = 0, dir = 1, push = 0, seen = false;
  const fill = () => {
    el.querySelectorAll("[data-clone]").forEach((c) => c.remove());
    width = line.offsetWidth;
    for (let i = 0; width && i < Math.ceil(el.clientWidth / width) + 1; i++) {
      const c = line.cloneNode(true);
      c.dataset.clone = ""; c.setAttribute("aria-hidden", "true"); c.removeAttribute("data-ar");
      el.append(c);
    }
  };
  document.fonts.ready.then(fill);
  new ResizeObserver(fill).observe(el);
  new MutationObserver(fill).observe(document.documentElement, { attributeFilter: ["lang"] });
  new IntersectionObserver((es) => (seen = es[0].isIntersecting)).observe(el);
  ScrollTrigger.create({ onUpdate: (s) => { dir = s.direction; push = Math.min(1500, Math.abs(s.getVelocity())) * boost; } });
  gsap.ticker.add((_, ms) => {
    if (!seen || !width) return;
    x = (x + (dir * (speed + push) * ms) / 1000 + width) % width;
    push *= 0.93;
    const shift = getComputedStyle(el).direction === "rtl" ? x : -x;
    for (const c of el.children) c.style.transform = `translate3d(${shift}px,0,0)`;
  });
}
