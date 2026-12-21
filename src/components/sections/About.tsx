import { motion } from "framer-motion";
import SectionContainer from "../ui/SectionContainer";
import SkillCard from "../ui/SkillCard";

import {
  FaJava,
  FaPython,
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaGitAlt,
} from "react-icons/fa";
import {
  SiJavascript,
  SiTypescript,
  SiTailwindcss,
  SiSpringboot,
  SiMysql,
  SiGithub,
} from "react-icons/si";

export const skills = [
  { icon: FaJava, name: "Java" },
  { icon: FaPython, name: "Python" },
  { icon: SiJavascript, name: "JavaScript" },
  { icon: SiTypescript, name: "TypeScript" },
  { icon: FaHtml5, name: "HTML" },
  { icon: FaCss3Alt, name: "CSS" },
  { icon: FaReact, name: "React" },
  { icon: SiTailwindcss, name: "Tailwind" },
  { icon: SiSpringboot, name: "Spring Boot" },
  { icon: SiMysql, name: "MySQL" },
  { icon: FaGitAlt, name: "Git" },
  { icon: SiGithub, name: "GitHub" },
];

const scrollingSkills = [...skills, ...skills, ...skills];

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

function About() {
  return (
    <SectionContainer id="about" title="About">
      <div className="w-full min-w-0 max-w-5xl mx-auto flex flex-col items-center gap-3 md:gap-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="about-copy bg-neutral-900 border border-neutral-800 rounded-2xl p-5 sm:p-6 md:px-8 md:py-6 w-full
            "
        >
          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="text-xl sm:text-2xl font-semibold text-white mb-4 text-center"
          >
            Software Engineer • Problem Solver • System Thinker
          </motion.h2>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="space-y-3 text-sm sm:text-base text-neutral-300 leading-relaxed text-left"
          >
            <motion.p variants={item}>
              Computer Science undergraduate at VIT-AP with a{" "}
              <span className="text-blue-400">9.37 CGPA</span>, focused on
              building scalable and efficient software systems with a strong
              foundation in Data Structures, Algorithms, and Object-Oriented
              Programming.
            </motion.p>

            <motion.p variants={item}>
              Strong foundation in{" "}
              <span className="text-blue-400">
                Java, Spring Boot, REST APIs, SQL, and backend system design
              </span>
              , with experience developing full-stack applications and designing
              structured, maintainable backend services.
            </motion.p>

            <motion.p variants={item}>
              Built full-stack applications including a{" "}
              <span className="text-blue-400">DSA Algorithm Visualizer</span>{" "}
              using React and Spring Boot, and an online quiz platform using
              Next.js, Spring Boot, PostgreSQL and Python FastAPI, with timed assessments, teacher and student workflows, and optional AI-assisted proctoring.
            </motion.p>

            <motion.p variants={item}>
              Oracle Certified Java SE 21 Developer Professional with a strong
              interest in{" "}
              <span className="text-blue-400">
                backend engineering, system design, databases, and problem
                solving
              </span>
              .
            </motion.p>
          </motion.div>
        </motion.div>

        <div data-thread-stitch="" className="skills-strip w-full min-w-0 overflow-hidden border border-neutral-800 rounded-full bg-neutral-950">
          <span aria-hidden="true" className="skills-stitch-line" />
          <div
            className="flex gap-3 px-3 py-1 w-max"
            style={{
              animation: "marquee 28s linear infinite",
            }}
          >
            {scrollingSkills.map(({ icon: Icon, name }, i) => (
              <SkillCard key={i} icon={<Icon size={22} />} name={name} />
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-33.333%); }
        }
      `}</style>
    </SectionContainer>
  );
}

export default About;
