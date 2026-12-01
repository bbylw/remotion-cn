import { Automation } from "./components/Automation";
import { DocsIndex } from "./components/DocsIndex";
import { Footer } from "./components/Footer";
import { GetStarted } from "./components/GetStarted";
import { Hero } from "./components/Hero";
import { Nav } from "./components/Nav";
import { Showcase } from "./components/Showcase";
import { Ways } from "./components/Ways";

export function App() {
  return (
    <div className="site">
      <a className="skip-link" href="#main">
        跳到主要内容
      </a>
      <Nav />
      <main id="main" tabIndex={-1}>
        <Hero />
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
