import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import SectionContainer from "../ui/SectionContainer";

function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const experiences = [
    {
      id: "axxela",
      role: "Incoming Intern — Trading & Market Analysis",
      company: "Axxela",
      type: "Upcoming Internship",
      duration: "January 2027 (expected)",
      points: ["Scheduled to join the Kolkata office on 11 January 2027.", "Role scope: execution of commodities and fixed-income trades in international markets.", "Risk management, market structure and quantitative analysis across asset classes.", "Research and development of trading strategies and algorithms; technical and fundamental market analysis."],
      tech: ["Derivatives", "Risk Management", "Quantitative Analysis", "Trading Strategies"],
    },
    {
      id: "forage",
      role: "Technology Virtual Experience",
      company: "Deloitte Australia (Forage)",
      type: "Virtual Experience Program",
      duration: "June 2025",
      points: [
        "Completed a technology-focused job simulation involving development and coding tasks",
        "Designed and proposed a dashboard solution based on client requirements",
        "Translated problem statements into structured technical approaches",
        "Applied data analysis and modeling concepts in solution design",
        "Presented solutions in a professional, client-oriented format",
      ],
      tech: ["Python", "Data Analysis", "Data Modeling", "Dashboard Design"],
    },
  ];

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.15 } },
  };

  const cardVariant = {
    hidden: { opacity: 0, y: 24 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.45 },
    },
  };

  return (
    <SectionContainer id="experience" title="Experience">
      <motion.div
        ref={ref}
        variants={container}
        initial="hidden"
        animate={isInView ? "show" : "hidden"}
        className="w-full max-w-6xl mx-auto grid md:grid-cols-2 gap-6 items-stretch"
      >
        {experiences.map((exp) => (
          <motion.div
            key={exp.id}
            variants={cardVariant}
            className={`experience-card h-full rounded-xl border p-6 flex flex-col gap-4 transition-all duration-300
              hover:-translate-y-1 
              ${"border-neutral-800 bg-neutral-900  hover:border-neutral-700"}`}
          >
            {/* HEADER */}
            <div>
              <h3 className="text-lg font-semibold text-white leading-snug">
                {exp.role}
              </h3>

              <p className="text-xs text-neutral-500 mt-1">
                {exp.company} • {exp.duration}
              </p>

              <div className="mt-2 flex gap-2 flex-wrap items-center">
                <span className="text-xs px-2 py-0.5 rounded-md bg-neutral-800 text-neutral-400 border border-neutral-700">
                  {exp.type}
                </span>
              </div>
            </div>

            {/* DIVIDER */}
            <div className="h-px bg-neutral-800" />

            {/* POINTS */}
            <ul className="space-y-2.5 text-sm text-neutral-400 flex-1">
              {exp.points.map((point, i) => (
                <li key={i} className="flex gap-2.5">
                  <span className="w-1 h-1 rounded-full bg-blue-500 mt-2 shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            {/* TECH TAGS */}
            {exp.tech && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {exp.tech.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs px-2.5 py-0.5 rounded-md bg-blue-950 text-blue-300 border border-blue-500/20"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            )}
          </motion.div>
        ))}
      </motion.div>
    </SectionContainer>
  );
}

export default Experience;
