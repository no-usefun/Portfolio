import { useState } from "react";
const links = [["Home","hero"],["About","about"],["Projects","featured-projects"],["Research","other-projects"],["Experience","experience"],["Blog","blog"],["Contributions","contributions"],["Contact","contact"]];
export default function Header() {
 const [open,setOpen]=useState(false);
 return <header className="fixed top-0 inset-x-0 z-50 bg-neutral-950  border-b border-neutral-800">
 <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
 <a href="#hero" className="font-semibold text-lg" onClick={()=>setOpen(false)}>Harsh<span className="text-blue-400">.</span></a>
 <button type="button" className="md:hidden border rounded px-3 py-2" aria-expanded={open} aria-controls="portfolio-nav" onClick={()=>setOpen(!open)}>{open?"Close":"Menu"}</button>
 <nav id="portfolio-nav" aria-label="Main navigation" className={(open?"flex":"hidden")+" absolute top-16 inset-x-0 bg-neutral-950 p-6 flex-col gap-4 md:static md:flex md:flex-row md:p-0 md:bg-transparent md:gap-4 text-sm text-neutral-300"}>
 {links.map(([label,id])=><a key={id} href={"#"+id} onClick={()=>setOpen(false)} className="hover:text-white">{label}</a>)}
 </nav></div></header>;
}
