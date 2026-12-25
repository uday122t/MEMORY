"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, ArrowUpRight, Orbit, Sparkles } from "lucide-react";

const bodies = [
 {id:"sun",name:"The Sun",kind:"A G-type main-sequence star",fact:"The Sun contains about 99.86% of the Solar System's total mass.",distance:"Centre of the Solar System",period:"~4.6 billion years old",className:"sun"},
 {id:"earth",name:"Earth",kind:"Our home world",fact:"Earth is the only world currently known to host life.",distance:"1 AU from the Sun",period:"365.25 days per orbit",className:"earth"},
 {id:"mars",name:"Mars",kind:"The red planet",fact:"Mars preserves ancient river channels, lake deposits, and evidence of a wetter past.",distance:"1.52 AU from the Sun",period:"687 Earth days",className:"mars"},
 {id:"jupiter",name:"Jupiter",kind:"The gas giant",fact:"Jupiter is the largest planet in the Solar System and has a vast family of moons.",distance:"5.2 AU from the Sun",period:"11.86 Earth years",className:"jupiter"}
];
export default function MuseumPage(){
 const [selected,setSelected]=useState("earth");
 const body=bodies.find(x=>x.id===selected)!;
 return <main className="museum-page">
  <header className="topic-page-nav"><Link href="/" className="topic-page-brand"><span className="brand-mark">M</span><span>MEMORY<small>THE LIVING ARCHIVE</small></span></Link><Link href="/" className="back-link"><ArrowLeft size={15}/> Back to the archive</Link></header>
  <section className="museum-intro"><div className="section-label">INTERACTIVE EXHIBITION / 001</div><h1>The Solar<br/><em>System.</em></h1><p>A guided look at our stellar neighbourhood. Select a world, explore its place in the system, and discover the scale of our cosmic home.</p><div className="museum-kicker"><Orbit size={15}/> AN INTERACTIVE MEMORY EXHIBIT</div></section>
  <section className="museum-stage">
   <div className="museum-scene" aria-label="Stylized interactive model of the Solar System">
    <div className="space-grid"/><div className="solar-orbit orbit-mercury"/><div className="solar-orbit orbit-venus"/><div className="solar-orbit orbit-earth"/><div className="solar-orbit orbit-mars"/><div className="solar-orbit orbit-jupiter"/>
    <button className="celestial sun-body" onClick={()=>setSelected("sun")} aria-label="Select the Sun"><span/></button>
    <button className={"celestial earth-body "+(selected==="earth"?"chosen":"")} onClick={()=>setSelected("earth")} aria-label="Select Earth"><span/></button>
    <button className={"celestial mars-body "+(selected==="mars"?"chosen":"")} onClick={()=>setSelected("mars")} aria-label="Select Mars"><span/></button>
    <button className={"celestial jupiter-body "+(selected==="jupiter"?"chosen":"")} onClick={()=>setSelected("jupiter")} aria-label="Select Jupiter"><span/></button>
    <div className="scene-caption">NOT TO SCALE · CONCEPTUAL ORBITAL VIEW</div>
   </div>
   <aside className="museum-info"><div className="section-label">OBJECT PROFILE / {String(bodies.findIndex(x=>x.id===selected)+1).padStart(2,"0")}</div><div className={"museum-object "+body.className}/><h2>{body.name}</h2><p className="museum-kind">{body.kind}</p><p className="museum-fact">{body.fact}</p><div className="museum-data"><div><span>POSITION</span><strong>{body.distance}</strong></div><div><span>ORBIT / AGE</span><strong>{body.period}</strong></div></div><div className="museum-select"><span>EXPLORE OBJECT</span><div>{bodies.map(x=><button key={x.id} className={selected===x.id?"selected":""} onClick={()=>setSelected(x.id)}>{x.name}</button>)}</div></div></aside>
  </section>
  <section className="museum-note"><Sparkles size={18}/><p>This exhibit is a simplified educational visualization. Orbital distances and planet sizes are not shown to scale; use the profile data for context.</p></section>
  <footer className="topic-page-footer"><Link href="/" className="topic-page-brand"><span className="brand-mark">M</span><span>MEMORY<small>THE LIVING ARCHIVE</small></span></Link><span>© 2026 MEMORY · EXPLORE WITH CURIOSITY</span></footer>
 </main>
}
