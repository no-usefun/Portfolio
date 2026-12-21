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
  return (
    <div className="relative isolate text-white hide-scrollbar">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:z-[100] focus:bg-black focus:p-4">Skip to content</a>
      <SpaceBackground />
      <Header />
      <main id="main" className="relative z-10 pt-16 scroll-mt-16">
        <Hero />
        <About />
        <FeaturedProject />
        <OtherProjects />
        <Experience />
        <Blog />
        <Contributions />
        <Contact />
      </main>
      <footer className="relative z-10">
        <Footer />
      </footer>
    </div>
  );
}

export default App;
