import { useEffect, useRef, useState } from "react";

type Orbit = { width: number; height: number; path: string };
export default function SpaceBackground() {
 const layer = useRef<HTMLDivElement>(null);
 const thread = useRef<SVGPathElement>(null);
 const rocket = useRef<SVGGElement>(null);
 const [orbit,setOrbit] = useState<Orbit | null>(null);
 useEffect(() => {
   const root = layer.current?.parentElement;
   if (!root) return;
   let frame = 0;
   const measure = () => {
     cancelAnimationFrame(frame);
     frame = requestAnimationFrame(() => {
       const origin = document.getElementById("orbit-origin");
       if (!origin) return;
       const bounds = root.getBoundingClientRect();
       const photo = origin.getBoundingClientRect();
       const horizontal = window.matchMedia("(min-width: 1024px)").matches;
       const width = root.scrollWidth, height = root.scrollHeight;
       let px = photo.right - bounds.left - 10, py = photo.top - bounds.top + photo.height * .68;
       let path = "M "+px+" "+py;
       root.querySelectorAll<HTMLElement>("[data-orbit-card]").forEach((group,i) => {
         const stitch=group.querySelector<HTMLElement>("[data-thread-stitch]");
         const card = (stitch ? stitch.previousElementSibling : group.firstElementChild) as HTMLElement | null;
         if (!card) return;
         card.classList.add("threaded-card");
         const projects = Array.from(group.querySelectorAll<HTMLElement>("[data-thread-project]"));
         if (horizontal) {
           const targets = projects.length ? projects : [card];
           if(projects.length) card.classList.remove("threaded-card");
           targets.forEach(target => {
             target.classList.add("threaded-card"); target.style.setProperty("--thread-hole-x","22px");
             const b=target.getBoundingClientRect(), x=b.left-bounds.left+22, y=b.top-bounds.top+18;
             const mid=(px+x)/2;
             path += " C "+mid+" "+py+", "+(x-35)+" "+(y-30)+", "+x+" "+y;
             px=b.right-bounds.left-12; py=b.bottom-bounds.top-12;
             path += " L "+px+" "+py;
           });
           if(stitch){const b=stitch.getBoundingClientRect(), x=b.left-bounds.left+b.width/2,y=b.top-bounds.top+12;path += " C "+px+" "+(y-30)+", "+(x-20)+" "+(y-30)+", "+(x-20)+" "+y+" L "+(x+20)+" "+y;px=x+20;py=y;}
           return;
         }
         if (projects.length) {
           card.classList.remove("threaded-card");
           projects.forEach((project) => {
             project.classList.add("threaded-card");
             project.style.setProperty("--thread-hole-x","14px");
             const b=project.getBoundingClientRect(), x=b.left-bounds.left+14, y=b.top-bounds.top+18;
             const edge=Math.max(5,x-30);
             path += " C "+edge+" "+py+", "+edge+" "+(y-25)+", "+x+" "+y;
             path += " C "+(x+22)+" "+(y+22)+", "+edge+" "+(y+30)+", "+edge+" "+(y+48);
             px=edge; py=y+48;
           });
           const b=card.getBoundingClientRect(), bottom=b.bottom-bounds.top+12, exit=b.left-bounds.left+b.width*.5;
           path += " C "+px+" "+bottom+", "+px+" "+bottom+", "+exit+" "+bottom;
           px=exit; py=bottom; return;
         }
         const r = card.getBoundingClientRect();
         const x = r.left - bounds.left, y = r.top - bounds.top;
         const entry = x + (i%2===0 ? 22 : r.width-22);
         const exit = x + r.width * .5;
         const top = y + 18, bottom = y + r.height - 2;
         card.style.setProperty("--thread-hole-x", i%2===0 ? "22px" : "calc(100% - 22px)");
         const mid = (py+top)/2;
         const bend = Math.max(20,Math.min(width-20,px+(i%2===0?65:-65)));
         path += " C "+bend+" "+mid+", "+entry+" "+(top-65)+", "+entry+" "+top;
         path += " L "+entry+" "+(top+10)+" L "+exit+" "+bottom;
         px=exit; py=bottom;
         if(stitch){
           const b=stitch.getBoundingClientRect(), sx=b.left-bounds.left+b.width/2, sy=b.top-bounds.top+12;
           stitch.style.setProperty("--stitch-page-y",String(b.top+window.scrollY));
           path += " C "+px+" "+(sy-20)+", "+(sx-20)+" "+(sy-20)+", "+(sx-20)+" "+sy+" L "+(sx+20)+" "+sy+" C "+(sx+35)+" "+(sy+12)+", "+(sx+20)+" "+(b.bottom-bounds.top)+", "+sx+" "+(b.bottom-bounds.top);
           px=sx;py=b.bottom-bounds.top;
         }
       });
       const finalY=height-12;
       path += horizontal ? " C "+(px+60)+" "+py+", "+(width-40)+" "+(height/2)+", "+(width-12)+" "+(height/2) : " C "+(px+90)+" "+(py+30)+", "+(width/2)+" "+(finalY-30)+", "+(width/2)+" "+finalY;
       setOrbit({width,height,path});
     });
   };
   const observer=new ResizeObserver(measure);
   observer.observe(root);
   root.querySelectorAll("main > section, #orbit-origin").forEach(s=>observer.observe(s));
   root.addEventListener("scroll",measure,true);
   window.addEventListener("resize",measure); measure();
   return ()=>{observer.disconnect();root.removeEventListener("scroll",measure,true);window.removeEventListener("resize",measure);cancelAnimationFrame(frame);};
 },[]);
 useEffect(()=>{
   const p=thread.current;
   if(!p || !orbit) return;
   const length=p.getTotalLength();
   let lastProgress = -1;
   let direction = 1;
   let frame=0;
   const sync=()=>{
     cancelAnimationFrame(frame);
     frame=requestAnimationFrame(()=>{
       const horizontal=window.matchMedia("(min-width: 1024px)").matches;
       const max=Math.max(1,horizontal?document.documentElement.scrollWidth-window.innerWidth:document.documentElement.scrollHeight-window.innerHeight);
       const progress=Math.max(0,Math.min(1,(horizontal?window.scrollX:window.scrollY)/max));
       if(lastProgress >= 0 && Math.abs(progress-lastProgress)>0.00001) direction=progress>lastProgress?1:-1;
       lastProgress=progress;
       const distance=length*progress;
       const point=p.getPointAtLength(distance);
       const a=p.getPointAtLength(Math.max(0,distance-3));
       const b=p.getPointAtLength(Math.min(length,distance+3));
       const angle=Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI+(direction<0?180:0);
       rocket.current?.setAttribute("transform", "translate("+point.x+" "+point.y+") rotate("+angle+")");
       rocket.current?.setAttribute("visibility","visible");
       document.querySelectorAll<HTMLElement>("[data-thread-stitch]").forEach(el=>{el.style.setProperty("--stitch-progress",String(0));});
     });
   };

   window.addEventListener("scroll",sync,{passive:true});sync();
   return ()=>{window.removeEventListener("scroll",sync);cancelAnimationFrame(frame);};
 },[orbit]);
 return <div ref={layer} aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-0">
   <div className="fixed inset-0 bg-[#080b14] space-stars" />
   <div className="fixed inset-0 space-stars-far" />
   <div className="fixed inset-0 overflow-hidden">{Array.from({length:6},(_,i)=><span key={i} className="shooting-star" style={{left:(12+i*17)+"%",top:(3+(i*13)%45)+"%",animationDelay:(i*4.7)+"s",animationDuration:(19+i*2)+"s"}} />)}</div>
   {orbit && <svg className="absolute inset-0 w-full" width={orbit.width} height={orbit.height} viewBox={"0 0 "+orbit.width+" "+orbit.height} fill="none">
     <path ref={thread} d={orbit.path} stroke="none" />
   </svg>}
   {orbit && <svg className="rocket-flight absolute inset-0 w-full" width={orbit.width} height={orbit.height} viewBox={"0 0 "+orbit.width+" "+orbit.height} fill="none" style={{position:"absolute"}}>
     <g ref={rocket} visibility="hidden">
       <path d="M-12 -4 Q-24 -6 -34 0 Q-24 6 -12 4Z" fill="#38bdf8"/>
       <path d="M-13 -2 L-26 0 L-13 2Z" fill="#fef3c7"/>
       <path d="M-9 -6 L-15 -13 L1 -7 M-9 6 L-15 13 L1 7" fill="#2563eb" stroke="#93c5fd"/>
       <path d="M-13 -6 Q5 -11 18 0 Q5 11 -13 6Z" fill="#e2e8f0" stroke="#64748b"/>
       <path d="M10 -5 Q15 -3 18 0 Q15 3 10 5Z" fill="#38bdf8"/>
       <circle cx="3" cy="0" r="4" fill="#0f172a" stroke="#60a5fa"/>
     </g>
   </svg>}
 </div>;
}
