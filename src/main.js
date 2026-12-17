import "@fontsource/gloock/latin-400.css";
import "@fontsource/nunito-sans/latin-400.css";
import "@fontsource/nunito-sans/latin-700.css";
import "@fontsource/mirza/arabic-700.css";
import "@fontsource/harmattan/arabic-400.css";
import "@fontsource/harmattan/arabic-700.css";
import "./base.css";
import "./style.css";
import { boot } from "./core.js";
import fxPour from "./fx/pour.js";
import fxStack from "./fx/stack.js";
import fxMagnifier from "./fx/magnifier.js";
import fxMarquee from "./fx/marquee.js";

boot();
fxPour(document.querySelector("#recipe"), { color: "#2a1710", ink: "#f7efe4", opacity: 1, wave: 16, to: 0.96 });
fxStack(".steps ol", { top: 90 });
fxMagnifier(".zoomable");
fxMarquee(".band");
