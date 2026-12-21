import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SectionContainer from "../ui/SectionContainer";
import FeaturedProjectCard from "../ui/FeaturedProjectCard";

const base = import.meta.env.BASE_URL;

const featuredProjects = [
  {
    id: "quiz-app",
    title: "Quiz App — Online Examination Platform",
    overview: "Full-stack examination platform with teacher and student workflows, server-authoritative attempts and optional AI-assisted proctoring.",
    problem: "Online assessments need reliable attempt management, deadline enforcement and exam integrity controls.",
    approach: "A Next.js frontend connects to a Java Spring Boot API and PostgreSQL database. A separate Python FastAPI service provides optional proctoring telemetry while the backend controls attempt state and policy.",
    features: ["Teacher quiz creation and results review", "Student assessments and leaderboards", "Account authentication and Google OAuth", "Server-side deadline and attempt validation", "Optional AI-assisted camera and audio proctoring", "Automated CI checks and offline exam support"],
    tech: ["Next.js", "TypeScript", "Java", "Spring Boot", "PostgreSQL", "Python", "FastAPI"],
    github: "https://github.com/no-usefun/quiz-app",
    demo: "",
    image: [],
  },
  {
    id: "visualizer",
    title: "Full Stack Algorithm Visualizer",
    overview:
      "An interactive platform that visualizes sorting algorithms step-by-step while synchronizing code execution with real-time visual feedback.",
    problem:
      "Students often struggle to understand algorithm execution flow when learning from static code examples or theoretical complexity analysis.",
    approach:
      "Developed a full-stack system where a Spring Boot backend executes algorithms and emits structured execution steps through REST APIs, while a React frontend renders array transformations and highlights corresponding code lines in real time.",
    features: [
      "Step-by-step sorting visualization",
      "Code line highlighting synchronized with execution",
      "Execution timeline and playback controls",
      "Speed adjustment for animations",
      "Support for multiple sorting algorithms",
    ],
    tech: ["React", "TypeScript", "Spring Boot", "Java", "Tailwind CSS"],
    github: "https://github.com/no-usefun/DATA-VISUALIZER",
    demo: "https://data-visualizer-kappa.vercel.app/",
    image: [
      `${base}projects/v1.png`,
      `${base}projects/v2.png`,
      `${base}projects/v3.png`,
      `${base}projects/v4.png`,
    ],
  },
  {
    id: "plagiarism-checker",
    title: "AI Plagiarism Checker & AI Text Detector",
    overview:
      "A machine learning web application that analyzes documents to detect plagiarism and AI-generated text using similarity analysis and classification models.",
    problem:
      "Traditional plagiarism tools often struggle to detect paraphrased or AI-written content, making originality verification difficult.",
    approach:
      "Developed a Flask-based backend that processes uploaded documents, converts text into vector representations, and applies machine learning models to evaluate similarity and detect AI-generated content.",
    features: [
      "Plagiarism detection with similarity scoring",
      "AI-generated text classification",
      "PDF and DOCX document support",
      "Highlighted matched sections",
      "Web-based text analysis interface",
    ],
    tech: ["Python", "Flask", "LightGBM", "HTML", "CSS", "JavaScript"],
    github: "https://github.com/no-usefun/AI_plagarism_Checker",
    demo: "https://ai-plagarism-checker-3jzr.onrender.com/",
    image: [
      `${base}projects/p2.png`,
      `${base}projects/p1.png`,
      `${base}projects/p3.png`,
      `${base}projects/p4.png`,
    ],
  },
];

type Project = {
  id: string;
  title: string;
  overview: string;
  problem: string;
  approach: string;
  tech: string[];
  features: string[];
  github: string;
  demo: string;
  image: string[];
};

export default function FeaturedProjects() {
  const [activeProject, setActiveProject] = useState<Project>(
    featuredProjects[0],
  );

  return (
    <SectionContainer id="featured-projects" title="Featured Projects">
      <div className="w-full max-w-7xl mx-auto items-center">
        <motion.div
          layout
          className={`grid md:grid-cols-[auto_minmax(0,1fr)] gap-6 md:gap-10 items-stretch`}
        >
          {/* LEFT SIDE */}
          <div className="w-full max-w-4xl mx-auto">
            <motion.div
              layout
              className={`flex flex-col gap-4 w-full md:w-[300px] items-stretch`}
            >
              {featuredProjects.map((project) => {
                const isActive = activeProject.id === project.id;

                return (
                  <motion.button
                    type="button"
                    aria-pressed={isActive}
                    data-thread-project=""
                    key={project.id}
                    layout
                    onClick={() => setActiveProject(project)}
                    className={`project-selector group relative text-left cursor-pointer rounded-xl border
                                bg-neutral-900
                                p-4 overflow-hidden transition-all duration-300
                                ${
                                  isActive
                                    ? "border-blue-400 bg-neutral-800"
                                    : "border-neutral-800 hover:border-blue-400"
                                }`}
                  >
                    <h3 className="text-lg font-semibold mb-2 break-words">
                      {project.title}
                    </h3>

                    <p className="text-neutral-400 text-sm mb-4">
                      {project.overview}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {project.tech.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="text-xs px-3 py-1 rounded-md bg-blue-600 text-white"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </motion.button>
                );
              })}
            </motion.div>
          </div>

          {/* RIGHT PANEL */}
          <motion.div
            layout
            className="project-detail relative border border-neutral-800 rounded-xl bg-neutral-900 min-w-0 md:min-h-0"
          >
            <div className="p-6 md:absolute md:inset-0 md:overflow-y-auto custom-scrollbar" tabIndex={0} aria-label="Project details">
            <AnimatePresence mode="wait">
              <motion.div key={activeProject.id}>
                <FeaturedProjectCard project={activeProject} />
              </motion.div>
            </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </SectionContainer>
  );
}

/* Distinct matte card accents and stitched skills strip. */
.project-selector { padding-left: 28px; border-left-width: 2px; }
.project-selector:nth-child(1) { border-left-color: #38bdf8; }
.project-selector:nth-child(2) { border-left-color: #818cf8; }
.project-selector:nth-child(3) { border-left-color: #c084fc; }
.project-detail { border-top: 2px solid #475569; }
[data-thread-stitch] { position:relative; padding-top:12px; }
[data-thread-stitch]::before,[data-thread-stitch]::after { content:""; position:absolute; z-index:3; top:5px; width:13px; height:13px; border:2px solid #7185a5; border-radius:50%; background:#080b14; pointer-events:none; }
[data-thread-stitch]::before { left:calc(50% - 26px); }
[data-thread-stitch]::after { left:calc(50% + 14px); }
#about .threaded-card { border-top-color:#475569; }
#experience article,#experience .rounded-xl { border-top:2px solid #64748b; }
#blog article { border-top:2px solid #60a5fa; }
#contact .rounded-2xl { border-top:2px solid #38bdf8; }
