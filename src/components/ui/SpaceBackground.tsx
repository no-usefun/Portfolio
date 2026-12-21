import { useEffect, useRef, useState } from "react";

type Orbit = { width: number; height: number; path: string };
export default function SpaceBackground() {
 const layer = useRef<HTMLDivElement>(null);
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
       const sections = Array.from(root.querySelectorAll("main > section")).slice(1);
       sections.forEach((section, i) => {
         const r = section.getBoundingClientRect();
         const nextY = r.top - bounds.top + Math.min(r.height * 0.18, 130);
         const nextX = width < 768 ? right : (i % 2 === 0 ? right : left);
         const mid = (py + nextY) / 2;
         path += " C " + px + " " + mid + ", " + nextX + " " + mid + ", " + nextX + " " + nextY;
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
 return <div ref={layer} aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-0">
   <div className="fixed inset-0 bg-[#080b14] space-stars" />
   <div className="fixed inset-0 space-stars-far" />
   {orbit && <svg className="absolute inset-0 w-full" width={orbit.width} height={orbit.height} viewBox={"0 0 "+orbit.width+" "+orbit.height} fill="none">
     <path d={orbit.path} stroke="#263b65" strokeWidth="2" />
     <path d={orbit.path} stroke="#76aaff" strokeWidth="2" strokeDasharray="3 27" strokeLinecap="round" className="orbit-dash" />
   </svg>}
 </div>;
}
