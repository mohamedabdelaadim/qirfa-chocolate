/* Pour scroll: scrolling fills the block with liquid, and the text turns light where it is under. Original code.
   fxPour(section, { color: "#7a3b12", ink: "#fff7ea", opacity: 0.94, wave: 12, to: 0.92 })
   A silent copy of the block sits on top, clipped by the wave, so links keep working. Reduced motion or no JS: dry. */
function fxPour(section, opts) {
  const o = Object.assign({ color: "#7a3b12", ink: "#fff7ea", opacity: 0.94, wave: 12, to: 0.92 }, opts);
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const liquid = document.createElement("div"), copy = section.cloneNode(true);
  copy.removeAttribute("id");
  copy.querySelectorAll("[id]").forEach((e) => e.removeAttribute("id"));
  copy.querySelectorAll("a,button,input,select,textarea").forEach((e) => (e.tabIndex = -1));
  liquid.setAttribute("aria-hidden", "true");
  liquid.style.cssText = "position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:3;clip-path:inset(100% 0 0 0)";
  copy.style.cssText += `;margin:0;width:100%;height:100%;background:${o.color};color:${o.ink};opacity:${o.opacity}`;
  copy.dataset.pourCopy = "";
  const style = document.createElement("style");
  style.textContent = `[data-pour-copy] *{color:${o.ink}!important;border-color:${o.ink}!important;background-color:transparent!important}[data-pour-copy] img,[data-pour-copy] video{opacity:.25}`;
  liquid.append(copy);
  section.style.position ||= "relative";
  document.head.append(style);
  section.append(liquid);
  let raf = 0, until = 0, level = 0;
  const draw = (t) => {
    const b = section.getBoundingClientRect();
    const p = Math.max(0, Math.min(o.to, ((innerHeight - b.top) / (innerHeight * 0.35 + b.height)) * 1.15 - 0.12));
    level += (p - level) * 0.18;
    const h = section.offsetHeight, top = h * (1 - level), amp = o.wave * Math.min(1, level * 6);
    const pts = Array.from({ length: 21 }, (_, i) => `${i * 5}% ${(top + Math.sin(i * 0.75 + t / 260) * amp + Math.sin(i * 0.33 - t / 410) * amp * 0.6).toFixed(1)}px`);
    liquid.style.clipPath = level < 0.005 ? "inset(100% 0 0 0)" : `polygon(${pts.join(",")},100% 100%,0 100%)`;
    raf = t < until || Math.abs(p - level) > 0.002 ? requestAnimationFrame(draw) : 0;
  };
  const wake = () => { until = performance.now() + 900; raf ||= requestAnimationFrame(draw); };
  addEventListener("scroll", wake, { passive: true });
  addEventListener("resize", wake);
  wake();
}

export default fxPour;
