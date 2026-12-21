import SectionContainer from "../ui/SectionContainer";
const posts = [
 {title:"ION Group — SDE recruitment", date:"2026", summary:"Completed both coding tasks in an online assessment. A later shortlist highlighted how recruitment timelines can overlap with existing commitments.", tags:["DSA","Career"]},
 {title:"Gullak — interview experience",date:"October 2026",summary:"A backend application unexpectedly led to frontend assessment topics, including undo/redo implementation and dynamic programming. The experience reinforced adaptability.",tags:["Java","Algorithms"]},
 {title:"Apple — SDET interview experience",date:"September 2026",summary:"Progressed through a technical interview covering rotated-array search, optimization, backtracking, project implementation and database normalization.",tags:["DSA","DBMS","Testing"]},
 {title:"Human Resources — engineering assessment",date:"July 2026",summary:"Reflections on a campus recruitment process involving behavioral questions and a technical coding assessment.",tags:["Assessment","Career"]}
];
export default function Blog(){
 return <SectionContainer id="blog" title="Blog & Technical Insights">
 <div className="w-full max-w-5xl"><p className="text-neutral-400 mb-6">Short reflections from my engineering and interview journey. Dates refer to the experiences described.</p>
 <div className="grid sm:grid-cols-2 gap-4">{posts.map(post=><article key={post.title} className="rounded-xl border border-neutral-800 bg-neutral-900 p-5 flex flex-col gap-3"><p className="text-xs text-neutral-400">{post.date}</p><h3 className="text-lg font-semibold">{post.title}</h3><p className="text-sm leading-relaxed text-neutral-300">{post.summary}</p><div className="flex flex-wrap gap-2">{post.tags.map(tag=><span key={tag} className="text-xs rounded bg-blue-950 px-2 py-1 text-blue-300">{tag}</span>)}</div></article>)}</div>
 <a className="inline-block mt-6 text-blue-400 underline" href="https://www.linkedin.com/in/no-usefun/recent-activity/all/" target="_blank" rel="noopener noreferrer">Read original posts on LinkedIn</a></div></SectionContainer>;
}
