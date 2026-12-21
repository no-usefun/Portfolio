import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SectionContainer from "../ui/SectionContainer";
import FeaturedProjectCard from "../ui/FeaturedProjectCard";

const base = import.meta.env.BASE_URL;

const featuredProjects = [
{
  "id": "rkt",
  "title": "R.K.TRADERS — Industrial RFQ Platform",
  "overview": "Deployed industrial catalogue and multi-item quotation platform with a restricted admin portal.",
  "problem": "Industrial buyers need a way to request quotations for multiple specifications without an online checkout.",
  "approach": "React and TypeScript storefront backed by Supabase PostgreSQL, Auth and Storage, with Cloudflare Workers handling enquiry validation and email delivery.",
  "features": [
    "Multi-item RFQ cart and CSV email attachment",
    "Category and manufacturer search",
    "Tally CSV/XLSX import with preview and history",
    "Admin publishing controls and row-level security",
    "Turnstile verification and rate limiting"
  ],
  "tech": [
    "React",
    "TypeScript",
    "Supabase",
    "Cloudflare Workers"
  ],
  "github": "https://github.com/no-usefun/rkt-industrial",
  "demo": "https://rkt-industrial.itsharsh636.workers.dev/",
  "image": []
},
{
  "id": "portfolio-simulator",
  "title": "Autonomous Portfolio Management System",
  "overview": "Deterministic multi-agent investment simulator for the Yubi Engineering Campus Challenge.",
  "problem": "Portfolio allocation requires independent risk and compliance checks before execution.",
  "approach": "Python agents coordinate allocation, risk, compliance and execution against reproducible synthetic market scenarios, with independent post-fill auditing.",
  "features": [
    "50 client accounts over 24 simulated months",
    "Independent pre-trade risk and compliance gates",
    "Post-fill invariant validation and audit events",
    "Five-seed benchmarks and 500-client scale scenario"
  ],
  "tech": [
    "Python",
    "Multi-agent Systems",
    "Risk Management",
    "Quantitative Finance"
  ],
  "github": "https://github.com/no-usefun/Autonomous-Portfolio-Management-System",
  "demo": "",
  "image": []
},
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
      "An interactive platform that visualizes sorting, searching and tree algorithms step-by-step while synchronizing code execution with real-time visual feedback.",
    problem:
      "Students often struggle to understand algorithm execution flow when learning from static code examples or theoretical complexity analysis.",
    approach:
      "Developed a full-stack system where a Spring Boot backend executes algorithms and emits structured execution steps through REST APIs, while a React frontend renders array transformations and highlights corresponding code lines in real time.",
    features: [
      "Step-by-step sorting visualization",
      "Code line highlighting synchronized with execution",
      "Execution timeline and playback controls",
      "Speed adjustment for animations",
      "Sorting, searching, tree traversals and heap visualizations",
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
              className={`flex flex-col gap-3 w-full md:w-[300px] items-stretch`}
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
                                p-3 overflow-hidden transition-all duration-300
                                ${
                                  isActive
                                    ? "border-blue-400 bg-neutral-800"
                                    : "border-neutral-800 hover:border-blue-400"
                                }`}
                  >
                    <h3 className="text-lg font-semibold mb-2 break-words">
                      {project.title}
                    </h3>

                    <p className="text-neutral-400 text-xs mb-2">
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
