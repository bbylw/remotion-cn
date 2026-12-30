import { useEffect } from "react";
import { Automation } from "./components/Automation";
import { DocsIndex } from "./components/DocsIndex";
import { Footer } from "./components/Footer";
import { GetStarted } from "./components/GetStarted";
import { Hero } from "./components/Hero";
import { Nav } from "./components/Nav";
import { Showcase } from "./components/Showcase";
import { Ticker } from "./components/Ticker";
import { Ways } from "./components/Ways";

export function App() {
  // Track the pointer inside cards marked with data-glow. The listener is
  // shared and only writes CSS variables, so scrolling stays untouched.
  useEffect(() => {
    if (window.matchMedia("(hover: none)").matches) {
      return;
    }

    let frame = 0;
    let last: PointerEvent | null = null;

    const update = () => {
      frame = 0;
      if (!last) {
        return;
      }
      const card = (last.target as Element | null)?.closest<HTMLElement>("[data-glow]");
      if (!card) {
        return;
      }
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${last.clientX - rect.left}px`);
      card.style.setProperty("--my", `${last.clientY - rect.top}px`);
    };

    const onMove = (event: PointerEvent) => {
      last = event;
      if (!frame) {
        frame = window.requestAnimationFrame(update);
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (frame) {
        window.cancelAnimationFrame(frame);
      }
    };
  }, []);

  return (
    <div className="site">
      <a className="skip-link" href="#main">
        跳到主要内容
      </a>
      <Nav />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Ticker />
        <Ways />
        <Automation />
        <Showcase />
        <DocsIndex />
        <GetStarted />
      </main>
      <Footer />
    </div>
  );
}
