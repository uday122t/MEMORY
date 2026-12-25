"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, ArrowUpRight, Orbit, Sparkles, Languages } from "lucide-react";

const bodies = [
 {id:"sun",name:"The Sun",ar:"الشمس",kind:"G-type main-sequence star",arKind:"نجم من التسلسل الرئيسي",fact:"The Sun contains about 99.86% of the Solar System's total mass.",arFact:"تحتوي الشمس على نحو 99.86% من كتلة النظام الشمسي.",distance:"Centre of the Solar System",arDistance:"مركز النظام الشمسي",period:"~4.6 billion years old",arPeriod:"عمرها نحو 4.6 مليار سنة",className:"sun"},
 {id:"mercury",name:"Mercury",ar:"عطارد",kind:"Terrestrial planet",arKind:"كوكب صخري",fact:"Mercury completes one orbit in about 88 Earth days.",arFact:"يكمل عطارد دورة حول الشمس في نحو 88 يومًا أرضيًا.",distance:"0.39 AU from the Sun",arDistance:"يبعد 0.39 وحدة فلكية عن الشمس",period:"88 Earth days",arPeriod:"88 يومًا أرضيًا",className:"mercury"},
 {id:"venus",name:"Venus",ar:"الزهرة",kind:"Terrestrial planet",arKind:"كوكب صخري",fact:"Venus has the hottest surface of any planet in the Solar System.",arFact:"يمتلك الزهرة أشد سطح حرارة بين كواكب النظام الشمسي.",distance:"0.72 AU from the Sun",arDistance:"يبعد 0.72 وحدة فلكية عن الشمس",period:"225 Earth days",arPeriod:"225 يومًا أرضيًا",className:"venus"},
 {id:"earth",name:"Earth",ar:"الأرض",kind:"Our home world",arKind:"موطننا",fact:"Earth is the only world currently known to host life.",arFact:"الأرض هي العالم الوحيد المعروف حاليًا باحتضانه للحياة.",distance:"1 AU from the Sun",arDistance:"وحدة فلكية واحدة عن الشمس",period:"365.25 days per orbit",arPeriod:"365.25 يومًا للدورة",className:"earth"},
 {id:"moon",name:"The Moon",ar:"القمر",kind:"Earth's natural satellite",arKind:"القمر الطبيعي للأرض",fact:"The Moon helps drive ocean tides and preserves a record of ancient impacts.",arFact:"يسهم القمر في المد والجزر ويحفظ سجلًا لاصطدامات قديمة.",distance:"~384,400 km from Earth",arDistance:"نحو 384,400 كم عن الأرض",period:"~27.3 days around Earth",arPeriod:"نحو 27.3 يومًا حول الأرض",className:"moon"},
 {id:"mars",name:"Mars",ar:"المريخ",kind:"The red planet",arKind:"الكوكب الأحمر",fact:"Mars preserves ancient river channels, lake deposits, and evidence of a wetter past.",arFact:"يحفظ المريخ قنوات أنهار قديمة ورواسب بحيرات وأدلة على ماضٍ أكثر رطوبة.",distance:"1.52 AU from the Sun",arDistance:"يبعد 1.52 وحدة فلكية عن الشمس",period:"687 Earth days",arPeriod:"687 يومًا أرضيًا",className:"mars"},
 {id:"jupiter",name:"Jupiter",ar:"المشتري",kind:"The gas giant",arKind:"عملاق غازي",fact:"Jupiter is the largest planet in the Solar System and has a vast family of moons.",arFact:"المشتري أكبر كواكب النظام الشمسي وله عائلة واسعة من الأقمار.",distance:"5.2 AU from the Sun",arDistance:"يبعد 5.2 وحدة فلكية عن الشمس",period:"11.86 Earth years",arPeriod:"11.86 سنة أرضية",className:"jupiter"}
];
export default function MuseumPage(){
 const [selected,setSelected]=useState("earth");
 const [ar,setAr]=useState(false);
 const body=bodies.find(x=>x.id===selected)!;
 const label=(en:string,arabic:string)=>ar?arabic:en;
 return <main className="museum-page" dir={ar?"rtl":"ltr"}>
  <header className="topic-page-nav"><Link href="/" className="topic-page-brand"><span className="brand-mark">M</span><span>MEMORY<small>THE LIVING ARCHIVE</small></span></Link><div className="topic-nav-actions"><button className="topic-language" onClick={()=>setAr(!ar)}><Languages size={15}/>{ar?"English":"العربية"}</button><Link href="/" className="back-link"><ArrowLeft size={15}/>{label("Back to the archive","العودة إلى الأرشيف")}</Link></div></header>
  <section className="museum-intro"><div className="section-label">{label("INTERACTIVE EXHIBITION / 001","معرض تفاعلي / 001")}</div><h1>{label("The Solar","النظام")}<br/><em>{label("System.","الشمسي.")}</em></h1><p>{label("A guided look at our stellar neighbourhood. Select a world, explore its place in the system, and discover the scale of our cosmic home.","جولة في جوارنا النجمي. اختر جرمًا سماويًا، واستكشف موقعه في النظام الشمسي، واكتشف اتساع موطننا الكوني.")}</p><div className="museum-kicker"><Orbit size={15}/> {label("AN INTERACTIVE MEMORY EXHIBIT","معرض تفاعلي من MEMORY")}</div><Link href="/museum/3d" className="museum3d-launch">{label("ENTER THE REAL 3D EXPERIENCE","ادخل التجربة ثلاثية الأبعاد")} <ArrowUpRight size={15}/></Link></section>
  <section className="museum-stage">
   <div className="museum-scene" aria-label={label("Stylized interactive model of the Solar System","نموذج تفاعلي توضيحي للنظام الشمسي")}>
    <div className="space-grid"/><div className="solar-orbit orbit-mercury"/><div className="solar-orbit orbit-venus"/><div className="solar-orbit orbit-earth"/><div className="solar-orbit orbit-mars"/><div className="solar-orbit orbit-jupiter"/>
    {bodies.map((x)=><button key={x.id} className={`celestial ${x.id}-body ${selected===x.id?"chosen":""}`} onClick={()=>setSelected(x.id)} aria-label={label("Select ","اختر ")+(ar?x.ar:x.name)} aria-pressed={selected===x.id}><span/></button>)}
    <div className="scene-caption">{label("NOT TO SCALE · CONCEPTUAL ORBITAL VIEW","الأحجام والمسارات غير مقياسية · عرض توضيحي")}</div>
   </div>
   <aside className="museum-info"><div className="section-label">{label("OBJECT PROFILE","بطاقة الجرم")} / {String(bodies.findIndex(x=>x.id===selected)+1).padStart(2,"0")}</div><div className={"museum-object "+body.className}/><h2>{ar?body.ar:body.name}</h2><p className="museum-kind">{ar?body.arKind:body.kind}</p><p className="museum-fact">{ar?body.arFact:body.fact}</p><div className="museum-data"><div><span>{label("POSITION","الموقع")}</span><strong>{ar?body.arDistance:body.distance}</strong></div><div><span>{label("ORBIT / AGE","الدورة / العمر")}</span><strong>{ar?body.arPeriod:body.period}</strong></div></div><div className="museum-select"><span>{label("EXPLORE OBJECT","استكشف الأجرام")}</span><div>{bodies.map(x=><button key={x.id} className={selected===x.id?"selected":""} aria-pressed={selected===x.id} onClick={()=>setSelected(x.id)}>{ar?x.ar:x.name}</button>)}</div></div></aside>
  </section>
  <section className="museum-note"><Sparkles size={18}/><p>{label("This exhibit is a simplified educational visualization. Orbital distances and planet sizes are not shown to scale; use the profile data for context.","هذا المعرض تصور تعليمي مبسط. لا تظهر المسافات المدارية وأحجام الكواكب بمقياس حقيقي؛ استخدم بيانات كل جرم لفهم السياق.")} <a href="https://science.nasa.gov/solar-system/" target="_blank" rel="noreferrer">NASA <ArrowUpRight size={13}/></a></p></section>
  <footer className="topic-page-footer"><Link href="/" className="topic-page-brand"><span className="brand-mark">M</span><span>MEMORY<small>THE LIVING ARCHIVE</small></span></Link><span>© 2026 MEMORY · {label("EXPLORE WITH CURIOSITY","اكتشف بفضول")}</span></footer>
 </main>
}
