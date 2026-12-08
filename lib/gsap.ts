import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register once, only in the browser
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export { gsap, ScrollTrigger };
