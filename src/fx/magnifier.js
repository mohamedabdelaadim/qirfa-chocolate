// Magnifier: a round lens follows the cursor and shows the detail. Touch: tap to zoom the photo, tap again to reset.
// <figure class="zoomable" data-zoom="/img/big.webp"><img src="/img/small.webp" alt="..."></figure>   fxMagnifier(".zoomable")
const CSS = `.fxm-zoom{position:relative;overflow:hidden}.fxm-zoom>img{display:block;width:100%;transition:transform .35s ease}
.fxm-lens{position:absolute;left:0;top:0;width:clamp(150px,15vw,220px);aspect-ratio:1;border-radius:50%;overflow:hidden;pointer-events:none;opacity:0;transition:opacity .2s;box-shadow:0 0 0 1px #fff8,0 18px 50px #0007}
.fxm-lens>img{position:absolute;left:0;top:0;max-width:none;transform-origin:0 0}.fxm-on>.fxm-lens{opacity:1}
@media (hover:hover) and (pointer:fine){.fxm-zoom{cursor:none}}`;

export default function fxMagnifier(targets, { zoom = 2.6 } = {}) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  document.head.insertAdjacentHTML("beforeend", `<style>${CSS}</style>`);
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  for (const fig of document.querySelectorAll(targets)) {
    const img = fig.querySelector("img");
    fig.classList.add("fxm-zoom");
    if (!fine) {
      fig.addEventListener("click", (e) => {
        const b = fig.getBoundingClientRect(), on = fig.classList.toggle("fxm-on");
        img.style.transformOrigin = `${e.clientX - b.left}px ${e.clientY - b.top}px`;
        img.style.transform = on ? "scale(2)" : "";
      });
      continue;
    }
    const lens = document.createElement("div"), big = new Image();
    lens.className = "fxm-lens"; lens.setAttribute("aria-hidden", "true");
    big.alt = ""; lens.append(big); fig.append(lens);
    fig.addEventListener("pointermove", (e) => {
      big.getAttribute("src") || (big.src = fig.dataset.zoom || img.currentSrc || img.src); // fetched on first use
      const b = img.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top, half = lens.offsetWidth / 2;
      lens.style.transform = `translate(${x - half}px, ${y - half}px)`;
      big.style.width = `${b.width * zoom}px`;
      big.style.transform = `translate(${half - x * zoom}px, ${half - y * zoom}px)`;
      fig.classList.add("fxm-on");
    });
    fig.addEventListener("pointerleave", () => fig.classList.remove("fxm-on"));
  }
}
