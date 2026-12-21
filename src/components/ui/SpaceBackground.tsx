import { useEffect, useRef, useState } from "react";

type Orbit = { width: number; height: number; path: string };
export default function SpaceBackground() {
 const layer = useRef<HTMLDivElement>(null);
 const dash = useRef<SVGPathElement>(null);
 const [orbit, setOrbit] = useState<Orbit | null>(null);
 useEffect(() => {
   const root = layer.current?.parentElement;
   if (!root) return;
   let frame = 0;
   const measure = () => {
     cancelAnimationFrame(frame);
     frame = requestAnimationFrame(() => {
       const origin = document.getElementById("orbit-origin");
       const contact = document.getElementById("contact");
       if (!origin || !contact) return;
       const bounds = root.getBoundingClientRect();
       const photo = origin.getBoundingClientRect();
       const end = contact.getBoundingClientRect();
       const width = root.clientWidth;
       const height = root.scrollHeight;
       const x = photo.right - bounds.left - 12;
       const y = photo.top - bounds.top + photo.height * 0.68;
       const right = width - Math.max(14, width * 0.035);
       const left = Math.max(14, width * 0.035);
       let path = "M " + x + " " + y;
       let px = x, py = y;
       const sections = Array.from(root.querySelectorAll("[data-orbit-hole]"));
       sections.forEach((section, i) => {
         const r = section.getBoundingClientRect();
         const nextY = r.top - bounds.top + r.height / 2;
         const nextX = r.left - bounds.left + r.width / 2;
         const edge = i % 2 === 0 ? right : left;
         const mid = (py + nextY) / 2;
         path += " C " + edge + " " + py + ", " + edge + " " + mid + ", " + edge + " " + mid + " S " + nextX + " " + (nextY - 55) + ", " + nextX + " " + nextY;
         px = nextX; py = nextY;
       });
       const finalY = Math.min(height - 24, end.bottom - bounds.top - 24);
       const finalX = width / 2;
       path += " C " + px + " " + finalY + ", " + finalX + " " + finalY + ", " + finalX + " " + finalY;
       setOrbit({width,height,path});
     });
   };
   const observer = new ResizeObserver(measure);
   observer.observe(root);
   const origin = document.getElementById("orbit-origin");
   if (origin) observer.observe(origin);
   root.querySelectorAll("main > section").forEach(s => observer.observe(s));
   window.addEventListener("resize", measure);
   measure();
   return () => { observer.disconnect(); window.removeEventListener("resize",measure); cancelAnimationFrame(frame); };
 }, []);
 useEffect(() => {
   let frame = 0;
   const sync = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(() => { if (dash.current) dash.current.style.strokeDashoffset = String(-window.scrollY * 0.45); }); };
   window.addEventListener("scroll", sync, {passive:true}); sync();
   return () => { window.removeEventListener("scroll",sync); cancelAnimationFrame(frame); };
 }, [orbit]);
 return <div ref={layer} aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-0">
   <div className="fixed inset-0 bg-[#080b14] space-stars" />
   <div className="fixed inset-0 space-stars-far" />
   <div className="fixed inset-0 overflow-hidden">{Array.from({length:6},(_,i)=><span key={i} className="shooting-star" style={{left: (12+i*17)+"%", top: (3+(i*13)%45)+"%", animationDelay: (i*4.7)+"s", animationDuration: (19+i*2)+"s"}} />)}</div>
   {orbit && <svg className="absolute inset-0 w-full" width={orbit.width} height={orbit.height} viewBox={"0 0 "+orbit.width+" "+orbit.height} fill="none">
     <path d={orbit.path} stroke="#263b65" strokeWidth="2" />
     <path ref={dash} d={orbit.path} stroke="#76aaff" strokeWidth="2" strokeDasharray="3 27" strokeLinecap="round" className="orbit-scroll-dash" />
   </svg>}
 </div>;
}
