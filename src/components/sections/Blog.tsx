import { useEffect, useRef, useState } from "react";
import SectionContainer from "../ui/SectionContainer";
const posts = [
 {title:"Axxela — recruitment experience",date:"",summary:"A recruitment experience from my career journey. Read my LinkedIn activity for the original account and further details.",tags:["Recruitment","Career"]},
 {title:"TCS — recruitment experience",date:"",summary:"A reflection on my TCS recruitment journey. The original experience and details are available through my LinkedIn activity.",tags:["Recruitment","Career"]},
 {title:"ION Group — SDE recruitment", date:"2026", summary:"Completed both coding tasks in an online assessment. A later shortlist highlighted how recruitment timelines can overlap with existing commitments.", tags:["DSA","Career"]},
 {title:"Gullak — interview experience",date:"October 2026",summary:"A backend application unexpectedly led to frontend assessment topics, including undo/redo implementation and dynamic programming. The experience reinforced adaptability.",tags:["Java","Algorithms"]},
 {title:"Apple — SDET interview experience",date:"September 2026",summary:"Progressed through a technical interview covering rotated-array search, optimization, backtracking, project implementation and database normalization.",tags:["DSA","DBMS","Testing"]},
 {title:"Human Resources — engineering assessment",date:"July 2026",summary:"Reflections on a campus recruitment process involving behavioral questions and a technical coding assessment.",tags:["Assessment","Career"]}
];
export default function Blog() {
 const track = useRef<HTMLDivElement>(null);
 const first = useRef<HTMLDivElement>(null);
 const interacting = useRef(false);
 const [paused,setPaused] = useState(false);
 useEffect(() => {
   const media = window.matchMedia("(prefers-reduced-motion: reduce)");
   let frame = 0;
   let previous = 0;
   let position = 0;
   const tick = (time: number) => {
     const el = track.current;
     const width = first.current?.getBoundingClientRect().width ?? 0;
     const elapsed = previous ? Math.min(time - previous, 50) : 0;
     previous = time;
     if (el && width && !paused && !interacting.current && !media.matches) {
       if (Math.abs(el.scrollLeft - position) > 2) position = el.scrollLeft;
       position = (position + elapsed * 0.035) % width;
       el.scrollLeft = position;
     } else if (el) position = el.scrollLeft;
     frame = requestAnimationFrame(tick);
   };
   frame = requestAnimationFrame(tick);
   return () => cancelAnimationFrame(frame);
 }, [paused]);
 const move = (direction: number) => {
   setPaused(true);
   const el = track.current;
   if (!el) return;
   const width = first.current?.getBoundingClientRect().width ?? 0;
   const step = Math.min(el.clientWidth * 0.8, 480);
   if (direction < 0 && el.scrollLeft < 2 && width) el.scrollLeft = width;
   if (direction > 0 && width && el.scrollLeft >= width) el.scrollLeft -= width;
   el.scrollBy({left: direction * step, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"});
 };
 const cards = (duplicate: boolean) => posts.map(post => (
   <article key={post.title} className="w-[min(420px,78vw)] sm:w-[460px] shrink-0 rounded-xl border border-neutral-800 bg-neutral-900 p-5 sm:p-6 flex flex-col gap-3">
     <p className="text-xs text-neutral-400">{post.date || "Recruitment experience"}</p>
     <h3 className="text-lg font-semibold">{post.title}</h3>
     <p className="text-sm leading-relaxed text-neutral-300 flex-1">{post.summary}</p>
     <div className="flex flex-wrap gap-2">{post.tags.map(tag => <span key={tag} className="text-xs rounded bg-blue-950 px-2 py-1 text-blue-300">{tag}</span>)}</div>
     {!duplicate && <a className="text-sm text-blue-400 underline" href="https://www.linkedin.com/in/no-usefun/recent-activity/all/" target="_blank" rel="noopener noreferrer">View LinkedIn activity</a>}
   </article>
 ));
 return <SectionContainer id="blog" title="Blog & Technical Insights">
   <div className="w-full min-w-0 max-w-7xl">
     <p className="text-neutral-400 mb-4">Short reflections from my engineering and interview journey.</p>
     <div className="flex flex-wrap justify-end gap-2 mb-4">
       <button type="button" onClick={()=>move(-1)} aria-label="Previous blogs" className="border border-neutral-700 rounded px-3 py-2">←</button>
       <button type="button" onClick={()=>setPaused(p=>!p)} className="border border-neutral-700 rounded px-3 py-2">{paused?"Play":"Pause"}</button>
       <button type="button" onClick={()=>move(1)} aria-label="Next blogs" className="border border-neutral-700 rounded px-3 py-2">→</button>
     </div>
     <div ref={track} tabIndex={0} aria-label="Blog posts, scroll horizontally" className="flex overflow-x-auto custom-scrollbar pb-4" onMouseEnter={()=>{interacting.current=true}} onMouseLeave={()=>{interacting.current=false}} onFocusCapture={()=>setPaused(true)} onTouchStart={()=>setPaused(true)} onWheel={()=>setPaused(true)}>
       <div ref={first} className="flex shrink-0 gap-4 pr-4 items-stretch">{cards(false)}</div>
       <div aria-hidden="true" className="flex shrink-0 gap-4 pr-4 items-stretch">{cards(true)}</div>
     </div>
     <a className="inline-block mt-4 text-blue-400 underline" href="https://www.linkedin.com/in/no-usefun/recent-activity/all/" target="_blank" rel="noopener noreferrer">View all LinkedIn posts</a>
   </div>
 </SectionContainer>;
}
