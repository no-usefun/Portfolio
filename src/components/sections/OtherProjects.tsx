import SectionContainer from "../ui/SectionContainer";
import ProjectCard from "../ui/ProjectCard";
const otherProjects = [
 {title:"Autonomous Portfolio Management System",description:"Deterministic multi-agent financial simulator for 50 client accounts over 24 months, with independent risk and compliance checks, execution and post-fill audits.",tech:["Python","Multi-agent Systems","Quantitative Finance"],github:"https://github.com/no-usefun/Autonomous-Portfolio-Management-System"},
 {title:"OpenENV — Support Triage Benchmark",description:"Deterministic environment for evaluating agent routing, prioritization and SLA-aware actions across staged support tickets.",tech:["Python","FastAPI","OpenEnv"],github:"https://github.com/no-usefun/openENV"},
 {title:"FarmAgriApp — SIH Frontend",description:"Cross-platform agricultural interface with crop recommendations, disease detection, weather and bilingual support.",tech:["React Native","Expo","TypeScript"],github:"https://github.com/no-usefun/SIH-PROJECT-FRONTEND"},
 {title:"Portfolio Website",description:"Responsive developer portfolio with a procedural starfield, scroll-driven SVG thread and coding activity integrations.",tech:["React","TypeScript","SVG","Framer Motion"],github:"https://github.com/no-usefun/Portfolio",demo:"https://no-usefun.github.io/Portfolio/"}
];
export default function OtherProjects(){
 return <SectionContainer id="other-projects" title="Additional Projects"><div className="w-full max-w-6xl grid sm:grid-cols-2 lg:grid-cols-2 gap-5">{otherProjects.map(project=><ProjectCard key={project.title} project={project}/>)}</div></SectionContainer>;
}
