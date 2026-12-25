import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, BookOpen, Clock3, Globe2 } from "lucide-react";

const chapters = {
  cosmos: {
    title: "The cosmos", subtitle: "A universe of unimaginable scale, age, and possibility.", eyebrow: "CHAPTER 01 / THE COSMOS",
    intro: "The universe is everything that exists: space, time, matter, energy, and the physical laws that connect them. Its observable history stretches back about 13.8 billion years, and its story is still unfolding.",
    sections: [
      ["A beginning in a hot, dense state", "The Big Bang model describes the expansion of the universe from an extremely hot, dense early state. It was not an explosion into empty space; rather, space itself has expanded. Evidence includes the expansion of galaxies and the cosmic microwave background."],
      ["The first light", "For hundreds of thousands of years, the early universe was a hot plasma. As it cooled, atoms formed and light could travel freely. We observe that ancient light today as the cosmic microwave background, a faint signal across the sky."],
      ["Stars, galaxies, and elements", "Gravity gathered matter into the first stars and galaxies. Inside stars, nuclear fusion built many elements; stellar deaths later scattered enriched material into space, helping seed new generations of stars and planets."],
      ["A universe still in motion", "Galaxies continue to move apart on cosmic scales as space expands. Dark matter and dark energy are central to modern cosmology, although their fundamental nature remains an active area of research."]
    ],
    facts: [["Age", "About 13.8 billion years"],["Observable scale", "Billions of galaxies"],["Key evidence", "Expansion and cosmic microwave background"]],
    sources: [["NASA — Universe", "https://science.nasa.gov/universe/"],["ESA — Planck and the cosmic microwave background","https://www.esa.int/Science_Exploration/Space_Science/Planck"]]
  },
  earth: {
    title: "Planet Earth", subtitle: "A restless world shaped by deep time, water, air, and life.", eyebrow: "CHAPTER 02 / PLANET EARTH",
    intro: "Earth formed around 4.54 billion years ago from material orbiting the young Sun. Over immense spans of time, impacts, volcanism, plate tectonics, oceans, and the atmosphere transformed it into the only world currently known to support life.",
    sections: [
      ["A planet takes shape", "Dust and rocky bodies in the early Solar System collided and accreted. The young Earth was intensely hot; differentiation allowed dense metals to sink and form the core while lighter materials formed the mantle and crust."],
      ["The changing surface", "Earth's outer shell is divided into moving tectonic plates. Their interactions build mountains, open ocean basins, trigger earthquakes, and recycle material through the planet over geological time."],
      ["Water and atmosphere", "Oceans and the atmosphere regulate climate and provide environments essential to life. Their composition has changed repeatedly through volcanic activity, chemical reactions, and the evolution of organisms."],
      ["A changing climate", "Earth's climate has shifted naturally throughout its history. Today, measurements show rapid warming driven primarily by human greenhouse-gas emissions, making climate science essential to understanding our changing planet."]
    ],
    facts: [["Formation", "About 4.54 billion years ago"],["Surface", "71% covered by water"],["System", "One of eight planets orbiting the Sun"]],
    sources: [["NASA — Earth", "https://science.nasa.gov/earth/"],["USGS — Geologic Time", "https://www.usgs.gov/programs/geologic-coal-resources/science/geologic-time"]]
  },
  life: {
    title: "Life & evolution", subtitle: "The extraordinary history of living things on Earth.", eyebrow: "CHAPTER 03 / LIFE & EVOLUTION",
    intro: "Life has transformed Earth for billions of years. From microscopic organisms to forests, ocean ecosystems, and humans, biological diversity reflects evolution through inherited variation, natural selection, genetic drift, and changing environments.",
    sections: [
      ["The earliest life", "The oldest evidence for life comes from ancient rocks and chemical signatures. The exact pathway by which life originated remains unresolved, and researchers study early Earth environments to understand how simple chemistry may have led to living systems."],
      ["A changing biosphere", "Photosynthetic microbes transformed Earth's atmosphere by releasing oxygen. This long process reshaped ecosystems and enabled the evolution of organisms that use oxygen in energy-rich metabolism."],
      ["Evolution and diversity", "Populations change across generations as inherited variation interacts with environmental pressures. Over long periods, these processes can produce adaptations, branching lineages, and new species."],
      ["The human branch", "Humans are part of the primate family tree. Homo sapiens evolved in Africa, and evidence from fossils, archaeology, and genetics reveals a complex history of migration, interaction, and cultural innovation."]
    ],
    facts: [["Deep history", "At least 3.5 billion years"],["Mechanism", "Evolution across generations"],["Evidence", "Fossils, genetics, and living organisms"]],
    sources: [["Smithsonian — Human Origins", "https://humanorigins.si.edu/"],["NASA Astrobiology", "https://astrobiology.nasa.gov/"]]
  },
  ancient: {
    title: "Ancient worlds", subtitle: "The cities, cultures, and ideas that shaped human societies.", eyebrow: "CHAPTER 04 / ANCIENT WORLDS",
    intro: "Human societies have taken many forms. Farming, settled communities, trade, writing, law, and political institutions developed at different times and places, creating a rich and interconnected record of ancient worlds.",
    sections: [
      ["From communities to cities", "Agriculture supported larger settled populations in some regions. Over time, certain communities developed dense cities, specialized labor, monumental architecture, and systems for organizing resources."],
      ["Writing and memory", "Writing emerged independently in more than one region. Early systems helped record administration, trade, ritual, literature, and law, changing how knowledge could be stored and transmitted."],
      ["Networks across regions", "Trade routes connected distant communities through goods, technologies, languages, and beliefs. Ancient societies were not isolated; exchange helped shape cultures across continents."],
      ["Reading the evidence", "Archaeology combines artifacts, architecture, environmental evidence, inscriptions, and scientific methods. Historical interpretation changes as new discoveries and perspectives emerge."]
    ],
    facts: [["Key transitions", "Farming, cities, writing"],["Evidence", "Artifacts, texts, and archaeology"],["Perspective", "Many regions and interconnected histories"]],
    sources: [["The Metropolitan Museum of Art — Heilbrunn Timeline", "https://www.metmuseum.org/toah/"],["UNESCO World Heritage", "https://whc.unesco.org/"]]
  },
  science: {
    title: "Science & discovery", subtitle: "How observation and evidence continually change what we know.", eyebrow: "CHAPTER 05 / SCIENCE & DISCOVERY",
    intro: "Science is a way of building and testing explanations about the natural world. Across cultures and centuries, observation, mathematics, experiment, debate, and collaboration have expanded human understanding.",
    sections: [
      ["A method of inquiry", "Scientific knowledge develops through questions, testable explanations, observation, measurement, and repeated scrutiny. Findings remain open to revision when stronger evidence appears."],
      ["Mathematics and the natural world", "Mathematical ideas allow scientists to describe patterns, build models, and make predictions. From planetary motion to the structure of matter, mathematics is a powerful language for exploring nature."],
      ["Tools that extend our senses", "Telescopes, microscopes, particle detectors, satellites, and computers reveal phenomena beyond ordinary human perception. New instruments often open entirely new fields of discovery."],
      ["Knowledge as a shared project", "Modern research is collaborative and international. Reproducibility, peer review, transparent methods, and access to evidence help communities evaluate scientific claims."]
    ],
    facts: [["Core practice", "Evidence-based testing"],["Tools", "Observation, experiment, mathematics"],["Nature", "Cumulative and revisable"]],
    sources: [["NASA — Science", "https://science.nasa.gov/"],["National Academies — Science and Engineering", "https://www.nationalacademies.org/"]]
  },
  future: {
    title: "Humanity & future", subtitle: "Our changing world, expanding horizons, and possible futures.", eyebrow: "CHAPTER 06 / HUMANITY & FUTURE",
    intro: "Humanity's future will be shaped by choices made in a world of rapid technological, environmental, and social change. Understanding the past and present helps us examine possible futures without pretending they are certain.",
    sections: [
      ["A connected planet", "Communication networks, transport, and global trade connect people and societies at unprecedented scale. These systems create opportunities while also exposing shared vulnerabilities."],
      ["Technology and responsibility", "Artificial intelligence, biotechnology, robotics, and clean-energy systems may reshape work and daily life. Their outcomes depend on design, governance, access, and responsible use."],
      ["Exploring beyond Earth", "Robotic missions and human spaceflight expand scientific knowledge about the Solar System. Long-term exploration requires careful attention to safety, sustainability, and planetary protection."],
      ["Many futures, many choices", "Climate resilience, public health, education, scientific cooperation, and equitable institutions influence the paths societies may take. The future is not a single prediction; it is a range of possibilities shaped by action."]
    ],
    facts: [["Key forces", "Technology, environment, society"],["Approach", "Scenarios, evidence, and uncertainty"],["Horizon", "A future shaped by choices"]],
    sources: [["UN — Sustainable Development", "https://sdgs.un.org/goals"],["NASA — Moon to Mars", "https://www.nasa.gov/humans-in-space/"]]
  }
} as const;

export function generateStaticParams() { return Object.keys(chapters).map(slug => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const chapter = chapters[slug as keyof typeof chapters];
  return chapter ? { title: chapter.title, description: chapter.subtitle } : {};
}

export default async function TopicPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const chapter = chapters[slug as keyof typeof chapters];
  if (!chapter) notFound();
  return <main className="topic-page">
    <header className="topic-page-nav"><Link href="/" className="topic-page-brand"><span className="brand-mark">M</span><span>MEMORY<small>THE LIVING ARCHIVE</small></span></Link><Link href="/#explore" className="back-link"><ArrowLeft size={15}/> Explore all chapters</Link></header>
    <section className="topic-hero"><div className="topic-hero-orb"/><div className="topic-hero-content"><div className="section-label">{chapter.eyebrow}</div><h1>{chapter.title}</h1><p>{chapter.subtitle}</p><div className="topic-meta"><span><BookOpen size={14}/> RESEARCH GUIDE</span><span><Clock3 size={14}/> 8–12 MIN READ</span><span><Globe2 size={14}/> GLOBAL HISTORY</span></div></div></section>
    <div className="topic-body"><article className="topic-article"><p className="topic-intro">{chapter.intro}</p>{chapter.sections.map(([title, body], i) => <section className="topic-article-section" key={title}><div className="section-label">0{i+1} / FIELD NOTES</div><h2>{title}</h2><p>{body}</p></section>)}<section className="source-list"><div className="section-label">FURTHER READING / PRIMARY SOURCES</div><h2>Explore the evidence.</h2><p>These trusted scientific and cultural institutions provide deeper material and ongoing research.</p>{chapter.sources.map(([label, url]) => <a href={url} target="_blank" rel="noreferrer" key={url}>{label}<ArrowUpRight size={16}/></a>)}</section></article><aside className="topic-facts"><div className="section-label">AT A GLANCE</div><h3>Key reference points</h3>{chapter.facts.map(([label,value])=><div className="fact-row" key={label}><span>{label}</span><strong>{value}</strong></div>)}<Link href="/#timeline" className="fact-link">Explore the timeline <ArrowUpRight size={15}/></Link></aside></div>
    <footer className="topic-page-footer"><Link href="/" className="topic-page-brand"><span className="brand-mark">M</span><span>MEMORY<small>THE LIVING ARCHIVE</small></span></Link><span>© 2026 MEMORY · KNOWLEDGE WITH CONTEXT</span></footer>
  </main>;
}
