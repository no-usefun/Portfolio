import Button from "../ui/Button";
import SectionContainer from "../ui/SectionContainer";
import profile from "../../assets/profile.png";
import ScrambleText from "../ui/ScrambledText";

export default function Hero() {
  const openResume = () => window.open("https://shorturl.at/XYaKW", "_blank", "noopener,noreferrer");
  const openGitHub = () =>
    window.open("https://github.com/no-usefun", "_blank", "noopener,noreferrer");
  const openLinkedIn = () =>
    window.open("https://www.linkedin.com/in/no-usefun", "_blank", "noopener,noreferrer");

  return (
    <SectionContainer id="hero" className="text-white pt-28 md:pt-32">
      <div className="relative max-w-6xl mx-auto w-full grid md:grid-cols-2 gap-8 md:gap-16 items-center px-0">
        {/* LEFT CONTENT */}
        <div>
          <ScrambleText text="Harsh Agarwal" />

          <h2 className="mt-4 text-xl md:text-2xl text-blue-400 font-semibold">
            Software Engineer | Java & Backend Development
          </h2>

          <p className="mt-6 text-neutral-400 leading-relaxed max-w-xl">
            Computer Science undergraduate at VIT-AP (9.37 CGPA), building full-stack applications with Java, Spring Boot, REST APIs and React.
          </p>

          <p className="mt-2 text-neutral-200 leading-relaxed max-w-xl">
            Oracle Certified Professional
            <span className="block text-blue-300">Java SE 21 Developer</span>
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button
              className="bg-blue-600 text-white border-none transition-all duration-300 ease-out hover:-translate-y-1 
                        hover:shadow-lg hover:shadow-blue-500/30 hover:bg-blue-500 active:scale-95"
              variant="outline"
              onClick={openResume}
            >
              View Resume
            </Button>
            <Button variant="outline" onClick={openGitHub}>
              GitHub
            </Button>
            <Button variant="outline" onClick={openLinkedIn}>
              LinkedIn
            </Button>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="flex justify-center items-center">
          <div className="relative w-full max-w-[440px] aspect-square">
            <div
              className="absolute inset-0 rounded-full 
                    bg-gradient-to-r from-cyan-400 to-blue-600 
                    blur-xl opacity-70"
            ></div>
            {/* circle background */}
            <div className="absolute inset-0 rounded-full bg-neutral-950 border-4 border-white overflow-hidden flex items-center justify-center">
              <img
                src={profile}
                alt="Harsh"
                draggable="false"
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </SectionContainer>
  );
}
