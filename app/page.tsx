import { ArrowDown, ArrowUpRight, Globe2, Landmark, Layers3, Search, Sparkles } from "lucide-react";

const stories = [
  { no: "01", place: "Rafah · Palestine", title: "A city carried in the heart", type: "Oral history", year: "A living memory", tone: "sand" },
  { no: "02", place: "The old streets", title: "When every doorway knew your name", type: "Photographic archive", year: "1940 — 2020", tone: "olive" },
  { no: "03", place: "Across generations", title: "Objects that remember us", type: "Community collection", year: "Generations", tone: "clay" },
];

export default function Home() {
  return (
    <main>
      <nav className="nav">
        <a className="brand" href="#"><span className="brand-mark">M</span><span>MEMORY<span className="brand-dot">.</span><small>THE LIVING ARCHIVE</small></span></a>
        <div className="nav-links"><a href="#explore">Explore</a><a href="#stories">Stories</a><a href="#about">Our mission</a></div>
        <div className="nav-right"><button className="lang">EN <span>⌄</span></button><a className="contribute" href="#contribute">Contribute <ArrowUpRight size={15}/></a></div>
      </nav>

      <section className="hero">
        <div className="hero-image" aria-hidden="true"><div className="sun-disc"/><div className="land land-back"/><div className="land land-front"/><div className="arch arch-one"/><div className="arch arch-two"/><div className="grain"/></div>
        <div className="hero-content">
          <div className="eyebrow"><span/> AN ARCHIVE WITHOUT BORDERS <span className="eyebrow-line"/></div>
          <h1>Some things<br/>should <em>never</em><br/>be forgotten<span className="period">.</span></h1>
          <p className="hero-copy">Places change. Generations pass. But the stories that make us who we are deserve to live forever.</p>
          <a className="explore-btn" href="#explore">Explore the archive <ArrowUpRight size={17}/></a>
        </div>
        <div className="hero-index"><span>01 / 04</span><i/><span>THE MEMORY PROJECT</span></div>
        <div className="hero-side">PRESERVING WHAT MATTERS — SINCE ALWAYS</div>
        <div className="hero-bottom"><span>31°17' N&nbsp;&nbsp; 34°15' E</span><span>SCROLL TO DISCOVER <ArrowDown size={13}/></span></div>
      </section>

      <section className="intro" id="about">
        <div className="section-kicker">01 — WHY MEMORY EXISTS</div>
        <div className="intro-grid"><h2>History is not<br/>just what <em>happened.</em></h2><div className="intro-text"><p>It is the smell of a familiar street. A photograph tucked inside a book. A grandmother's voice telling a story for the hundredth time.</p><p>MEMORY is a living digital archive built to preserve the details that history books often leave behind — told by the people who lived them.</p><a href="#stories" className="text-link">Discover our purpose <ArrowUpRight size={15}/></a></div></div>
        <div className="stats"><div><strong>∞</strong><span>Stories to preserve</span></div><div><strong>01</strong><span>Shared human memory</span></div><div><strong>All</strong><span>Generations welcome</span></div></div>
      </section>

      <section className="explore-section" id="explore">
        <div className="section-head"><div><div className="section-kicker">02 — THE ARCHIVE</div><h2>Explore the <em>layers</em><br/>of our past.</h2></div><p>Every place holds a thousand stories.<br/>Every story deserves a place.</p></div>
        <div className="archive-grid">
          <a className="archive-card map-card" href="#stories"><div className="card-art map-art"><div className="map-ring r1"/><div className="map-ring r2"/><div className="map-ring r3"/><span className="map-pin">✳</span><span className="map-label">31° 17' N / 34° 15' E</span></div><div className="card-meta"><span>01 / INTERACTIVE ATLAS</span><ArrowUpRight size={17}/></div><h3>Places &amp; memory</h3><p>Walk through the geography of belonging.</p></a>
          <a className="archive-card" href="#stories"><div className="card-art photo-art"><div className="photo-frame"><span>THE HUMAN ARCHIVE</span><b>Every face<br/>has a story.</b></div></div><div className="card-meta"><span>02 / ORAL HISTORY</span><ArrowUpRight size={17}/></div><h3>Voices &amp; stories</h3><p>First-hand memories, carried forward.</p></a>
          <a className="archive-card" href="#stories"><div className="card-art object-art"><div className="object-orbit"/><div className="object-shape">✳</div><span className="object-caption">FRAGMENTS OF EVERYDAY LIFE</span></div><div className="card-meta"><span>03 / DIGITAL MUSEUM</span><ArrowUpRight size={17}/></div><h3>Objects &amp; heritage</h3><p>Small things. Infinite meaning.</p></a>
        </div>
      </section>

      <section className="stories" id="stories">
        <div className="section-head"><div><div className="section-kicker">03 — SELECTED MEMORIES</div><h2>Echoes of <em>us.</em></h2></div><a className="text-link" href="#contribute">View all stories <ArrowUpRight size={15}/></a></div>
        <div className="story-list">{stories.map((s) => <article className="story-row" key={s.no}><span className="story-no">{s.no}</span><div className={"story-thumb "+s.tone}><span>{s.no}</span></div><div className="story-main"><span>{s.place}</span><h3>{s.title}</h3></div><div className="story-type"><span>{s.type}</span><small>{s.year}</small></div><ArrowUpRight className="story-arrow" size={19}/></article>)}</div>
      </section>

      <section className="manifesto" id="contribute"><div className="manifesto-mark">M</div><div className="section-kicker">04 — THE FUTURE IS A SHARED MEMORY</div><h2>What we remember<br/>is <em>who we are.</em></h2><p>Help us build an archive that belongs to everyone.<br/>Your photograph, your voice, your memory — it matters.</p><a className="explore-btn light-btn" href="mailto:hello@memory.archive">Add your memory <ArrowUpRight size={17}/></a><div className="manifesto-orbit o1"/><div className="manifesto-orbit o2"/></section>

      <footer><a className="brand footer-brand" href="#"><span className="brand-mark">M</span><span>MEMORY<small>THE LIVING ARCHIVE</small></span></a><span>BUILT TO REMEMBER. MADE TO LAST.</span><span>© MEMORY 2026</span></footer>
    </main>
  );
}