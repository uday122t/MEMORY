import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getHistoricalRecord, historicalRecords } from "@/data/historical-records";

export function generateStaticParams() {
  return [...historicalRecords.map((record) => ({ slug: record.id })), { slug: "constantinople1453" }];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const record = getHistoricalRecord(slug);
  if (!record) return { title: "Historical record | MEMORY" };
  return {
    title: `${record.name} — Historical Record`,
    description: record.arOverview,
    alternates: { canonical: `/atlas/${record.id}` },
    openGraph: { title: `${record.name} | MEMORY`, description: record.overview, type: "article" }
  };
}

export default async function HistoricalPlacePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const place = getHistoricalRecord(slug);
  if (!place) notFound();

  const sections = [
    { id: "civilizations", title: "الحضارات والعصور", en: "Civilizations & eras" },
    { id: "timeline", title: "الخط الزمني", en: "Chronology" },
    { id: "conflicts", title: "الحروب والتحولات", en: "Conflicts & turning points" },
    { id: "heritage", title: "المعالم والآثار", en: "Monuments & archaeology" },
    { id: "life", title: "الحياة اليومية والمجتمع", en: "Daily life & society" },
    { id: "sources", title: "المصادر والمراجع", en: "Sources" }
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `${place.name} — ${place.ar}`,
    description: place.overview,
    inLanguage: ["ar", "en"],
    about: { "@type": "Place", name: place.name, geo: { "@type": "GeoCoordinates", latitude: Number(place.coordinates.split(",")[0].replace(/[^0-9.-]/g, "")), longitude: Number(place.coordinates.split(",")[1].replace(/[^0-9.-]/g, "")) } }
  };

  return (
    <main className="history-record" dir="rtl">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <header className="history-record-nav">
        <Link href="/atlas" className="history-back">← العودة إلى الكرة الأرضية</Link>
        <Link href="/" className="history-wordmark">MEMORY <small>THE LIVING ARCHIVE</small></Link>
      </header>

      <section className="history-hero">
        <div className="history-hero-copy">
          <span className="history-kicker">MEMORY / WORLD HISTORY RECORD / {place.region}</span>
          <h1>{place.ar}<em>{place.name}</em></h1>
          <p>{place.arOverview}</p>
          <div className="history-meta"><span>الفترة: {place.period}</span><span>الإحداثيات: {place.coordinates}</span></div>
        </div>
        <div className="history-globe-mark" aria-hidden="true"><div className="history-orbit history-orbit-one"/><div className="history-orbit history-orbit-two"/><div className="history-globe-core"/></div>
      </section>

      <nav className="history-section-nav" aria-label="أقسام السجل">
        {sections.map((section) => <a key={section.id} href={`#${section.id}`}>{section.title}</a>)}
      </nav>

      <section className="history-overview">
        <div><span className="history-kicker">01 / PLACE & CONTEXT</span><h2>حكاية المكان</h2></div>
        <div><p>{place.arOverview}</p><p className="history-english">{place.overview}</p></div>
      </section>

      <section id="civilizations" className="history-section">
        <div className="history-section-heading"><span>02</span><div><h2>الحضارات والعصور</h2><p>Civilizations that shaped this place</p></div></div>
        <div className="history-civilization-grid">
          {place.civilizations.map((item, index) => <article className="history-info-card" key={item.en}><span className="history-card-index">ERA {String(index + 1).padStart(2, "0")}</span><h3>{item.ar}</h3><p className="history-english-title">{item.en}</p><time>{item.period}</time><p>{item.arDetail}</p><p className="history-english">{item.detail}</p></article>)}
        </div>
      </section>

      <section id="timeline" className="history-section history-timeline-section">
        <div className="history-section-heading"><span>03</span><div><h2>الخط الزمني للمكان</h2><p>Chronology · key dates and transitions</p></div></div>
        <div className="history-timeline">
          {place.chronology.map((item) => <article className="history-timeline-item" key={item.date + item.en}><time>{item.date}</time><div><h3>{item.ar}</h3><p>{item.en}</p></div></article>)}
        </div>
      </section>

      <section id="conflicts" className="history-section">
        <div className="history-section-heading"><span>04</span><div><h2>الحروب والصراعات والتحولات</h2><p>Wars, invasions, political change and their aftermath</p></div></div>
        <div className="history-event-grid">
          {place.conflicts.map((item) => <article className="history-event-card" key={item.name}><span>{item.date}</span><h3>{item.ar}</h3><p className="history-english-title">{item.name}</p><p>{item.arDetail}</p><p className="history-english">{item.detail}</p></article>)}
        </div>
        <p className="history-editorial-note">ملاحظة تحريرية: لا تُعرض الروايات المختلف عليها أو الأرقام التقريبية كحقائق قطعية. تُذكر حدود الأدلة عندما تكون مهمة لفهم الحدث.</p>
      </section>

      <section id="heritage" className="history-section">
        <div className="history-section-heading"><span>05</span><div><h2>المعالم والآثار</h2><p>Built heritage, archaeology and material culture</p></div></div>
        <div className="history-heritage-grid">
          {place.heritage.map((item) => <article className="history-heritage-card" key={item.en}><div className="history-heritage-symbol">◇</div><h3>{item.ar}</h3><p className="history-english-title">{item.en}</p><p>{item.arDetail}</p><p className="history-english">{item.detail}</p></article>)}
        </div>
      </section>

      <section id="life" className="history-section">
        <div className="history-section-heading"><span>06</span><div><h2>الحياة اليومية والمجتمع</h2><p>People, work, belief, trade and everyday life</p></div></div>
        <div className="history-life-grid">
          {place.dailyLife.map((item) => <article key={item.en}><h3>{item.ar}</h3><p>{item.arDetail}</p><h4>{item.en}</h4><p className="history-english">{item.detail}</p></article>)}
        </div>
      </section>

      <section id="sources" className="history-section history-sources">
        <div className="history-section-heading"><span>07</span><div><h2>المصادر والمراجع</h2><p>Institutional references and further reading</p></div></div>
        <ol>{place.sources.map((source) => <li key={source.url}><a href={source.url} target="_blank" rel="noreferrer">{source.label} ↗</a></li>)}</ol>
        <p className="history-source-note">هذا سجل موسوعي متنامٍ. التواريخ التقريبية موضحة بصيغ مثل «نحو»، وتختلف دقة الأدلة من حقبة إلى أخرى. تُراجع المواد وتُوسّع مع إضافة المراجع المتخصصة.</p>
      </section>

      <footer className="history-record-footer"><Link href="/atlas">← استكشف مكانًا آخر على الأرض</Link><span>MEMORY · HISTORY IS A LIVING MAP</span></footer>
    </main>
  );
}
