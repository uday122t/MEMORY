"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, Atom, BookOpen, Globe2, Menu, Orbit, Search, Sparkles, Telescope, Clock3, Dna, Landmark, ChevronDown } from "lucide-react";
import OrbitExplorer from "@/components/OrbitExplorer";

const copy = {
  en: {
    nav: ["Explore", "Timeline", "Museum", "World Atlas", "Library", "About"], button: "Start exploring",
    eyebrow: "A LIVING ENCYCLOPEDIA OF EVERYTHING",
    title: ["From the birth", "of the universe", "to the world", "we know."],
    intro: "Explore 13.8 billion years of cosmic history — from the first moments of space and time to life, civilizations, and the ideas shaping tomorrow.",
    cta: "Explore the universe", scroll: "SCROLL TO DISCOVER",
    overline: "THE BIG PICTURE", statement: ["Everything is", "part of a", "bigger story."],
    about: "MEMORY connects the dots across time and scale. Follow the origins of matter, the evolution of life, the rise of civilizations, and the discoveries that changed how we see our place in the cosmos.",
    explore: "Explore by chapter", exploreSub: "A universe of knowledge, connected in one place.",
    timeline: "A timeline of everything", timelineSub: "Travel through the milestones that shaped our universe and our world.",
    library: "The knowledge library", librarySub: "Clear, carefully researched guides to the biggest questions and discoveries.",
    search: "Search the archive...", all: "All topics", read: "Explore topic",
    aboutTitle: "Curiosity has no borders.", aboutText: "An open window into the story of existence — built for learners, explorers, and anyone who has ever looked up and wondered.",
    footer: "A UNIVERSE OF STORIES. ONE PLACE TO EXPLORE."
  },
  ar: {
    nav: ["استكشف", "الخط الزمني", "المتحف", "أطلس العالم", "المكتبة", "عن الموسوعة"], button: "ابدأ الاستكشاف",
    eyebrow: "موسوعة حية لكل شيء",
    title: ["من ولادة", "الكون", "إلى العالم", "الذي نعرفه."],
    intro: "استكشف 13.8 مليار سنة من تاريخ الكون، من اللحظات الأولى للزمان والمكان، إلى نشأة الحياة والحضارات والأفكار التي ترسم الغد.",
    cta: "استكشف الكون", scroll: "مرر لاكتشاف المزيد",
    overline: "الصورة الكبرى", statement: ["كل شيء", "جزء من", "حكاية أكبر."],
    about: "تربط MEMORY الأحداث عبر الزمن والمقاييس؛ من أصول المادة وتطور الحياة، إلى صعود الحضارات والاكتشافات التي غيرت فهمنا لمكاننا في الكون.",
    explore: "استكشف الفصول", exploreSub: "عالم من المعرفة المترابطة في مكان واحد.",
    timeline: "خط زمني لكل شيء", timelineSub: "رحلة عبر المحطات التي صنعت كوننا وعالمنا.",
    library: "مكتبة المعرفة", librarySub: "أدلة واضحة وموثقة لأهم الأسئلة والاكتشافات.",
    search: "ابحث في الأرشيف...", all: "كل الموضوعات", read: "استكشف الموضوع",
    aboutTitle: "الفضول لا يعرف الحدود.", aboutText: "نافذة مفتوحة على حكاية الوجود، صممت للمتعلمين والمستكشفين ولكل من رفع عينيه إلى السماء وتساءل.",
    footer: "كون من الحكايات، ومكان واحد للاستكشاف."
  }
};

const topics = [
  { id: "cosmos", icon: Orbit, no: "01", en: "The cosmos", ar: "الكون والفضاء", desc: "Galaxies, stars, black holes, and the structure of the universe.", arDesc: "المجرات والنجوم والثقوب السوداء وبنية الكون.", count: "01 — 04", art: "cosmos" },
  { id: "earth", icon: Globe2, no: "02", en: "Planet Earth", ar: "كوكب الأرض", desc: "Our planet's formation, changing climate, oceans, and geology.", arDesc: "نشأة كوكبنا ومناخه ومحيطاته وجيولوجيته.", count: "05 — 08", art: "earth" },
  { id: "life", icon: Dna, no: "03", en: "Life & evolution", ar: "الحياة والتطور", desc: "From the first cells to biodiversity and the human story.", arDesc: "من الخلايا الأولى إلى التنوع الحيوي وقصة الإنسان.", count: "09 — 12", art: "life" },
  { id: "ancient", icon: Landmark, no: "04", en: "Ancient worlds", ar: "العوالم القديمة", desc: "Civilizations, empires, ideas, trade routes, and ancient cultures.", arDesc: "الحضارات والإمبراطوريات والأفكار والثقافات القديمة.", count: "13 — 16", art: "ancient" },
  { id: "science", icon: Atom, no: "05", en: "Science & discovery", ar: "العلم والاكتشاف", desc: "The breakthroughs that transformed knowledge and technology.", arDesc: "الإنجازات التي غيرت المعرفة والتكنولوجيا.", count: "17 — 20", art: "science" },
  { id: "future", icon: Telescope, no: "06", en: "Humanity & future", ar: "الإنسان والمستقبل", desc: "Modern history, exploration, technology, and possible futures.", arDesc: "التاريخ الحديث والاستكشاف والتكنولوجيا واحتمالات المستقبل.", count: "21 — 24", art: "future" }
];

const milestones = [
  { date: "13.8 BILLION YEARS AGO", arDate: "قبل 13.8 مليار سنة", en: "The universe begins", ar: "بداية الكون", text: "The observable universe expands from an extremely hot, dense early state.", arText: "بدأ الكون المرصود بالتمدد من حالة مبكرة شديدة الحرارة والكثافة." },
  { date: "4.6 BILLION YEARS AGO", arDate: "قبل 4.6 مليار سنة", en: "Earth takes shape", ar: "تشكّل الأرض", text: "Our planet forms from the disk of gas and dust around the young Sun.", arText: "تكوّن كوكبنا من قرص الغاز والغبار المحيط بالشمس الفتية." },
  { date: "3.5+ BILLION YEARS AGO", arDate: "قبل أكثر من 3.5 مليار سنة", en: "Ancient life", ar: "الحياة الأولى", text: "Evidence points to early microbial life on the young Earth.", arText: "تشير الأدلة إلى وجود حياة ميكروبية مبكرة على الأرض الفتية." },
  { date: "300,000 YEARS AGO", arDate: "قبل 300 ألف سنة", en: "Homo sapiens", ar: "ظهور الإنسان العاقل", text: "Our species emerges in Africa, with a long story of migration and change.", arText: "ظهر نوعنا في أفريقيا، وبدأت رحلة طويلة من الهجرة والتغير." },
  { date: "5,000+ YEARS AGO", arDate: "قبل أكثر من 5 آلاف سنة", en: "Cities and writing", ar: "المدن والكتابة", text: "Complex societies and writing systems reshape human life.", arText: "أعادت المجتمعات المعقدة وأنظمة الكتابة تشكيل حياة البشر." }
];

const articles = [
  { category: "cosmos", en: "What happened in the first moments of the universe?", ar: "ماذا حدث في اللحظات الأولى من عمر الكون؟", tag: "COSMOLOGY", time: "8 MIN READ" },
  { category: "earth", en: "How did Earth become a habitable world?", ar: "كيف أصبحت الأرض كوكبًا صالحًا للحياة؟", tag: "PLANET EARTH", time: "7 MIN READ" },
  { category: "life", en: "The long story of life on Earth", ar: "الحكاية الطويلة للحياة على الأرض", tag: "EVOLUTION", time: "10 MIN READ" },
  { category: "ancient", en: "How the first cities changed humanity", ar: "كيف غيّرت المدن الأولى تاريخ الإنسان؟", tag: "CIVILIZATIONS", time: "9 MIN READ" },
  { category: "science", en: "The discoveries that changed our universe", ar: "اكتشافات غيّرت فهمنا للكون", tag: "DISCOVERY", time: "6 MIN READ" },
  { category: "future", en: "Humanity's next giant steps", ar: "الخطوات الكبرى القادمة للبشرية", tag: "THE FUTURE", time: "8 MIN READ" }
];

export default function Home() {
  const [lang, setLang] = useState<"en" | "ar">("en");
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [menuOpen, setMenuOpen] = useState(false);
  const t = copy[lang];
  const rtl = lang === "ar";
  useEffect(() => { document.documentElement.lang = lang; document.documentElement.dir = rtl ? "rtl" : "ltr"; }, [lang, rtl]);
  const filtered = useMemo(() => articles.filter(a => (filter === "all" || a.category === filter) && (a.en + a.ar + a.tag).toLowerCase().includes(query.toLowerCase())), [filter, query]);
  return (
    <main dir={rtl ? "rtl" : "ltr"} className={rtl ? "rtl" : ""}>
      <nav className="nav">
        <a className="brand" href="#"><span className="brand-mark">M</span><span>MEMORY<small>THE LIVING ARCHIVE</small></span></a>
        <div className={"nav-links " + (menuOpen ? "nav-links-open" : "")}>{t.nav.map((n, i) => <a key={n} href={["#explore", "/timeline", "/museum", "/atlas", "#library", "/about"][i]} onClick={() => setMenuOpen(false)}>{n}</a>)}</div>
        <div className="nav-actions"><button className="menu-toggle" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><Menu size={19}/></button><button className="lang" onClick={() => setLang(rtl ? "en" : "ar")}>{rtl ? "EN" : "عربي"} <ChevronDown size={13}/></button><a className="nav-cta" href="#explore">{t.button}<ArrowUpRight size={15}/></a></div>
      </nav>

      <section className="hero">
        <div className="hero-visual"><div className="nebula nebula-a"/><div className="nebula nebula-b"/><div className="planet planet-large"/><div className="planet planet-small"/><div className="orbit orbit-a"/><div className="orbit orbit-b"/><div className="star-field"/></div>
        <div className="hero-content">
          <div className="eyebrow"><span className="pulse"/> {t.eyebrow}</div>
          <h1>{t.title[0]}<br/><em>{t.title[1]}</em><br/>{t.title[2]}<br/>{t.title[3]}</h1>
          <p>{t.intro}</p>
          <a className="primary-btn" href="#explore">{t.cta}<ArrowUpRight size={17}/></a>
        </div>
        <div className="hero-bottom"><span>13.8 BILLION YEARS AND COUNTING</span><a href="#explore">{t.scroll}<ArrowDown size={14}/></a></div>
        <div className="hero-coordinate">THE STORY OF EVERYTHING · VOL. 01</div>
      </section>

      <section className="manifesto" id="about">
        <div className="section-label">{t.overline}</div>
        <div className="manifesto-grid"><h2>{t.statement[0]}<br/><em>{t.statement[1]}</em><br/>{t.statement[2]}</h2><div><p>{t.about}</p><div className="manifesto-stats"><div><strong>13.8B</strong><span>{rtl ? "سنة من التاريخ الكوني" : "YEARS OF COSMIC HISTORY"}</span></div><div><strong>∞</strong><span>{rtl ? "اكتشافات لا تنتهي" : "QUESTIONS TO EXPLORE"}</span></div></div></div></div>
      </section>

      <section className="explore-section" id="explore">
        <div className="section-label">01 / {rtl ? "خريطة المعرفة" : "THE KNOWLEDGE MAP"}</div>
        <div className="section-heading"><div><h2>{t.explore}</h2><p>{t.exploreSub}</p></div><span className="heading-index">01 — 06</span></div>
        <div className="topic-grid">{topics.map(topic => { const Icon = topic.icon; return <a href={"/topics/" + topic.id} className={"topic-card " + topic.art} key={topic.id}><div className="topic-top"><span>{topic.no} / {topic.count}</span><Icon size={23}/></div><div className="topic-art"><div className="art-core"/><div className="art-ring"/></div><div className="topic-copy"><h3>{rtl ? topic.ar : topic.en}</h3><p>{rtl ? topic.arDesc : topic.desc}</p><span>{t.read}<ArrowUpRight size={15}/></span></div></a>; })}</div>
      </section>

      <section className="timeline-section" id="timeline">
        <div className="section-label">02 / {rtl ? "رحلة عبر الزمن" : "A JOURNEY THROUGH TIME"}</div>
        <div className="section-heading"><div><h2>{t.timeline}</h2><p>{t.timelineSub}</p></div><Clock3 size={28}/></div>
        <div className="timeline">{milestones.map((m, i) => <article className="milestone" key={m.date}><div className="milestone-date">{rtl ? m.arDate : m.date}</div><div className="milestone-dot">{String(i + 1).padStart(2, "0")}</div><div className="milestone-copy"><h3>{rtl ? m.ar : m.en}</h3><p>{rtl ? m.arText : m.text}</p></div></article>)}</div>
      </section>

      <OrbitExplorer lang={lang}/>

      <section className="library-section" id="library">
        <div className="section-label">03 / {rtl ? "مكتبة المعرفة" : "THE KNOWLEDGE LIBRARY"}</div>
        <div className="section-heading"><div><h2>{t.library}</h2><p>{t.librarySub}</p></div><BookOpen size={28}/></div>
        <div className="library-tools"><label className="search-box"><Search size={18}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder={t.search}/></label><div className="filter-row"><button className={filter === "all" ? "active" : ""} onClick={() => setFilter("all")}>{t.all}</button>{topics.map(topic => <button key={topic.id} className={filter === topic.id ? "active" : ""} onClick={() => setFilter(topic.id)}>{rtl ? topic.ar : topic.en}</button>)}</div></div>
        <div className="article-grid">{filtered.map((a, i) => <a href={"/topics/" + a.category} className="article-card" key={a.en}><div className="article-meta"><span>{a.tag}</span><span>{String(i + 1).padStart(2, "0")}</span></div><h3>{rtl ? a.ar : a.en}</h3><div className="article-foot"><span>{a.time}</span><ArrowUpRight size={17}/></div></a>)}</div>
        {filtered.length === 0 && <p className="empty-state">{rtl ? "لا توجد نتائج مطابقة." : "No matching topics found."}</p>}
      </section>

      <section className="closing"><div className="closing-glow"/><Sparkles size={25}/><div className="section-label">{rtl ? "رحلتك تبدأ الآن" : "YOUR JOURNEY STARTS HERE"}</div><h2>{t.aboutTitle}</h2><p>{t.aboutText}</p><a className="primary-btn" href="#explore">{t.button}<ArrowRight size={17}/></a></section>
      <footer><a className="brand" href="#"><span className="brand-mark">M</span><span>MEMORY<small>THE LIVING ARCHIVE</small></span></a><span>{t.footer}</span><nav className="footer-links"><a href="/about">About</a><a href="/museum">Museum</a><a href="/timeline">Timeline explorer</a><a href="/editorial-standards">Editorial standards</a><a href="/privacy">Privacy</a><a href="/terms">Terms</a></nav><span>© 2026 MEMORY</span></footer>
    </main>
  );
}
