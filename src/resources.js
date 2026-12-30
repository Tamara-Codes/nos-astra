// Fonts and analytics for the static Resources pages.
import "@fontsource-variable/plus-jakarta-sans";
import { inject } from "@vercel/analytics";
import { injectSpeedInsights } from "@vercel/speed-insights";

inject();
injectSpeedInsights();

const header = document.querySelector(".site-header");
const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 24);
addEventListener("scroll", onScroll, { passive: true });
onScroll();
