import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";

export default function SpaceBackground() {
 const rocket = useRef<SVGGElement>(null);
 const indicator = useRef<HTMLSpanElement>(null);
 useEffect(() => {
   let frame=0;
   let last=0, direction=1;
   const sync=()=>{
     cancelAnimationFrame(frame);
     frame=requestAnimationFrame(()=>{
       const horizontal=window.matchMedia("(min-width:1024px)").matches;
       const scroll=horizontal?window.scrollX:window.scrollY;
       const max=Math.max(1,horizontal?document.documentElement.scrollWidth-window.innerWidth:document.documentElement.scrollHeight-window.innerHeight);
       const progress=Math.max(0,Math.min(1,scroll/max));
       if(Math.abs(scroll-last)>1) direction=scroll>last?1:-1;
       last=scroll;
       const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
       const x=horizontal?48+progress*Math.max(0,window.innerWidth-96):window.innerWidth-28;
       const y=horizontal?window.innerHeight-25:100+progress*Math.max(0,window.innerHeight-150);
       const angle=horizontal?(direction>0?0:180):(direction>0?90:-90);
       rocket.current?.setAttribute("transform","translate("+x+" "+y+") rotate("+angle+")");
       rocket.current?.setAttribute("visibility",reduced?"hidden":"visible");
       if(indicator.current) indicator.current.style.width=(progress*100)+"%";
     });
   };
   window.addEventListener("scroll",sync,{passive:true});window.addEventListener("resize",sync);sync();
   return ()=>{window.removeEventListener("scroll",sync);window.removeEventListener("resize",sync);cancelAnimationFrame(frame);};
 },[]);
 return <>
   <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-0">
     <div className="fixed inset-0 bg-[#080b14] space-stars" />
     <div className="fixed inset-0 space-stars-far" />
     <div className="fixed inset-0 overflow-hidden">{Array.from({length:4},(_,i)=><span key={i} className="shooting-star" style={{left:(12+i*23)+"%",top:(3+(i*13)%45)+"%",animationDelay:(i*6.7)+"s",animationDuration:(23+i*3)+"s"}} />)}</div>
   </div>
   {createPortal(<div className="flight-overlay" aria-hidden="true">
     <div className="flight-rail"><span ref={indicator}/></div>
     <svg className="flight-viewport" width="100%" height="100%" fill="none">
       <g ref={rocket} visibility="hidden">
         <path d="M-16 -5 L-34 0 L-16 5Z" fill="#38bdf8"/>
         <path d="M-16 -2 L-26 0 L-16 2Z" fill="#e0f2fe"/>
         <path d="M-9 -7 L-18 -15 L5 -8 M-9 7 L-18 15 L5 8" fill="#334155" stroke="#94a3b8"/>
         <path d="M-18 -6 L-8 -9 L10 -7 Q20 -4 25 0 Q20 4 10 7 L-8 9 L-18 6Z" fill="#cbd5e1" stroke="#f1f5f9"/>
         <path d="M-8 -8 L-8 8 M9 -6 L9 6" stroke="#64748b"/>
         <path d="M10 -5 Q18 -4 22 0 Q18 4 10 5Z" fill="#0e7490"/>
         <path d="M-15 0 H5" stroke="#2563eb" strokeWidth="2"/>
       </g>
     </svg>
   </div>,document.body)}
 </>;
}
