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
      <Nav />
      <main>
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
