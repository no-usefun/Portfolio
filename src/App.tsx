import { useEffect } from "react";
import SpaceBackground from "./components/ui/SpaceBackground";
import Blog from "./components/sections/Blog";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import FeaturedProject from "./components/sections/FeaturedProject";
import Experience from "./components/sections/Experience";
import Contact from "./components/sections/Contact";
import Contributions from "./components/sections/Contributions";
import OtherProjects from "./components/sections/OtherProjects";
import Footer from "./components/layout/Footer";
import Header from "./components/layout/Header";

function App() {
  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");
    const wheel = (e: WheelEvent) => {
      if (!media.matches || e.ctrlKey || e.shiftKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      let target = e.target instanceof Element ? e.target : null;
      while (target && target !== document.body) {
        const style = getComputedStyle(target);
        if (/auto|scroll/.test(style.overflowY) && target.scrollHeight > target.clientHeight + 2 && (e.deltaY > 0 ? target.scrollTop + target.clientHeight < target.scrollHeight - 2 : target.scrollTop > 0)) return;
        target = target.parentElement;
      }
      e.preventDefault();
      window.scrollBy({left:e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? window.innerWidth : 1),behavior:"instant"});
    };
    window.addEventListener("wheel",wheel,{passive:false});
    return () => window.removeEventListener("wheel",wheel);
  }, []);
  return (
    <div className="ship-page relative isolate text-white">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:z-[100] focus:bg-black focus:p-4">Skip to content</a>
      <SpaceBackground />
      <Header />
      <main id="main" className="ship-main relative z-10 pt-16 scroll-mt-16">
        <Hero />
        <About />
        <FeaturedProject />
        <OtherProjects />
        <Experience />
        <Blog />
        <Contributions />
        <Contact />
      </main>
      <footer className="ship-footer relative z-10">
        <Footer />
      </footer>
    </div>
  );
}

export default App;
