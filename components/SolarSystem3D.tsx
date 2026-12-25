"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { Maximize2, RotateCcw, ZoomIn, ZoomOut } from "lucide-react";

type PlanetInfo = { id: string; name: string; ar: string; kind: string; arKind: string; fact: string; arFact: string; radius: number; orbit: number; color: string; speed: number };
const planets: PlanetInfo[] = [
  { id: "sun", name: "The Sun", ar: "الشمس", kind: "G-type main-sequence star", arKind: "نجم من التسلسل الرئيسي", fact: "The star at the centre of our planetary system. Its gravity holds the Solar System together.", arFact: "النجم الذي يقع في مركز نظامنا الكوكبي، وتحافظ جاذبيته على تماسك النظام الشمسي.", radius: 2.15, orbit: 0, color: "#ffd27b", speed: 0 },
  { id: "mercury", name: "Mercury", ar: "عطارد", kind: "Terrestrial planet", arKind: "كوكب صخري", fact: "The smallest planet. Its heavily cratered surface preserves an ancient record of impacts.", arFact: "أصغر الكواكب، ويحفظ سطحه المليء بالفوهات سجلًا قديمًا للاصطدامات.", radius: .28, orbit: 4.1, color: "#a9a7a2", speed: .48 },
  { id: "venus", name: "Venus", ar: "الزهرة", kind: "Terrestrial planet", arKind: "كوكب صخري", fact: "A world wrapped in thick clouds, with the hottest planetary surface in our Solar System.", arFact: "عالم تغلفه سحب كثيفة، ويمتلك أشد سطح حرارة بين كواكب النظام الشمسي.", radius: .48, orbit: 5.8, color: "#e6b978", speed: .35 },
  { id: "earth", name: "Earth", ar: "الأرض", kind: "Our home world", arKind: "موطننا", fact: "The only world currently known to host life, with liquid water on its surface.", arFact: "العالم الوحيد المعروف حاليًا باحتضانه للحياة، وتوجد على سطحه مياه سائلة.", radius: .52, orbit: 7.7, color: "#398bd2", speed: .29 },
  { id: "mars", name: "Mars", ar: "المريخ", kind: "The red planet", arKind: "الكوكب الأحمر", fact: "A cold desert world with ancient river channels and the largest volcano known in the Solar System.", arFact: "عالم صحراوي بارد يضم آثار أنهار قديمة وأكبر بركان معروف في النظام الشمسي.", radius: .39, orbit: 9.8, color: "#c66d4c", speed: .22 },
  { id: "jupiter", name: "Jupiter", ar: "المشتري", kind: "Gas giant", arKind: "عملاق غازي", fact: "The largest planet, with powerful storms and a vast family of moons.", arFact: "أكبر الكواكب، ويتميز بعواصف قوية وعائلة واسعة من الأقمار.", radius: 1.22, orbit: 13.5, color: "#d5ad83", speed: .12 },
  { id: "saturn", name: "Saturn", ar: "زحل", kind: "Ringed gas giant", arKind: "عملاق غازي ذو حلقات", fact: "A gas giant surrounded by a spectacular ring system made mostly of ice and rocky debris.", arFact: "عملاق غازي تحيط به حلقات مذهلة تتكون أساسًا من الجليد والحطام الصخري.", radius: 1.02, orbit: 17.3, color: "#d8c28e", speed: .087 },
  { id: "uranus", name: "Uranus", ar: "أورانوس", kind: "Ice giant", arKind: "عملاق جليدي", fact: "An ice giant that rotates on its side, giving it extreme seasonal changes.", arFact: "عملاق جليدي يدور على جانبه، ما يسبب تغيرات موسمية شديدة.", radius: .72, orbit: 21.0, color: "#8bd8dc", speed: .061 },
  { id: "neptune", name: "Neptune", ar: "نبتون", kind: "Ice giant", arKind: "عملاق جليدي", fact: "A distant blue world with supersonic winds and a dynamic atmosphere.", arFact: "عالم أزرق بعيد يتميز برياح فائقة السرعة وغلاف جوي متغير.", radius: .70, orbit: 24.8, color: "#4779df", speed: .047 }
];

function makeGlow() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext("2d")!;
  const g = ctx.createRadialGradient(64, 64, 2, 64, 64, 64);
  g.addColorStop(0, "rgba(255,220,150,0.72)");
  g.addColorStop(.22, "rgba(255,158,75,0.28)");
  g.addColorStop(1, "rgba(255,130,60,0)");
  ctx.fillStyle = g; ctx.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(canvas);
}

export default function SolarSystem3D() {
  const mount = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<{ camera: THREE.PerspectiveCamera; controls: OrbitControls; renderer: THREE.WebGLRenderer; planets: Map<string, THREE.Mesh>; sun: THREE.Mesh } | null>(null);
  const [selected, setSelected] = useState("earth");
  const [ar, setAr] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const host = mount.current;
    if (!host) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      host.innerHTML = '<div class="museum3d-fallback">WebGL is unavailable on this device. Try a browser with hardware acceleration enabled.</div>';
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.7));
    renderer.setSize(host.clientWidth, host.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#030813");
    scene.fog = new THREE.FogExp2("#030813", .008);
    const camera = new THREE.PerspectiveCamera(48, host.clientWidth / host.clientHeight, .1, 180);
    camera.position.set(17, 17, 31);
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true; controls.dampingFactor = .055;
    controls.minDistance = 8; controls.maxDistance = 65;
    controls.maxPolarAngle = Math.PI * .88;
    controls.target.set(0, 0, 0);

    scene.add(new THREE.AmbientLight(0x7894bd, 1.25));
    const sunlight = new THREE.PointLight(0xffd7a1, 125, 90, 1.55);
    scene.add(sunlight);

    const starGeometry = new THREE.BufferGeometry();
    const starPositions = new Float32Array(2600 * 3);
    for (let i = 0; i < 2600; i++) {
      const r = 42 + Math.random() * 75, theta = Math.random() * Math.PI * 2, phi = Math.acos(2 * Math.random() - 1);
      starPositions[i*3] = r * Math.sin(phi) * Math.cos(theta);
      starPositions[i*3+1] = r * Math.cos(phi);
      starPositions[i*3+2] = r * Math.sin(phi) * Math.sin(theta);
    }
    starGeometry.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
    const stars = new THREE.Points(starGeometry, new THREE.PointsMaterial({ color: 0xb8d9ff, size: .12, transparent: true, opacity: .82 }));
    scene.add(stars);

    const sun = new THREE.Mesh(new THREE.SphereGeometry(2.15, 48, 48), new THREE.MeshBasicMaterial({ color: "#ffbd62" }));
    scene.add(sun);
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: makeGlow(), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
    glow.scale.set(12, 12, 1); scene.add(glow);

    const planetMeshes = new Map<string, THREE.Mesh>();
    const orbitGroups: THREE.Group[] = [];
    planets.slice(1).forEach((p, index) => {
      const points: THREE.Vector3[] = [];
      for (let i = 0; i <= 180; i++) {
        const a = i / 180 * Math.PI * 2;
        points.push(new THREE.Vector3(Math.cos(a) * p.orbit, 0, Math.sin(a) * p.orbit));
      }
      const orbitGeo = new THREE.BufferGeometry().setFromPoints(points);
      const orbitLine = new THREE.LineLoop(orbitGeo, new THREE.LineBasicMaterial({ color: index < 4 ? 0x477b9d : 0x344a69, transparent: true, opacity: .46 }));
      scene.add(orbitLine);

      const mesh = new THREE.Mesh(new THREE.SphereGeometry(p.radius, 40, 40), new THREE.MeshStandardMaterial({ color: p.color, roughness: .86, metalness: .02 }));
      mesh.userData.id = p.id;
      const angle = index * .82 + .45;
      mesh.position.set(Math.cos(angle) * p.orbit, 0, Math.sin(angle) * p.orbit);
      scene.add(mesh); planetMeshes.set(p.id, mesh);

      if (p.id === "saturn") {
        const ring = new THREE.Mesh(new THREE.RingGeometry(1.25, 2.05, 96), new THREE.MeshBasicMaterial({ color: 0xcbb68e, side: THREE.DoubleSide, transparent: true, opacity: .72 }));
        ring.rotation.x = Math.PI / 2.35; mesh.add(ring);
      }
      if (p.id === "earth") {
        const moon = new THREE.Mesh(new THREE.SphereGeometry(.13, 20, 20), new THREE.MeshStandardMaterial({ color: "#c7cbd1", roughness: 1 }));
        moon.position.set(.9, .08, 0); mesh.add(moon);
      }
      const group = new THREE.Group(); group.userData = { mesh, angle, orbit: p.orbit, speed: p.speed }; orbitGroups.push(group); scene.add(group);
    });

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const onClick = (event: MouseEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects([...planetMeshes.values()], false);
      if (hits.length && hits[0].object.userData.id) setSelected(hits[0].object.userData.id);
    };
    renderer.domElement.addEventListener("click", onClick);

    const resize = () => {
      if (!host) return;
      camera.aspect = host.clientWidth / host.clientHeight; camera.updateProjectionMatrix();
      renderer.setSize(host.clientWidth, host.clientHeight);
    };
    const observer = new ResizeObserver(resize); observer.observe(host);
    let frame = 0;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const animate = () => {
      frame = requestAnimationFrame(animate);
      if (!reduced) {
        sun.rotation.y += .0018;
        planetMeshes.forEach((mesh, id) => { mesh.rotation.y += id === "earth" ? .008 : .003; });
        orbitGroups.forEach((g) => {
          const d = g.userData as { mesh: THREE.Mesh; angle: number; orbit: number; speed: number };
          d.angle += d.speed * .00065;
          d.mesh.position.set(Math.cos(d.angle) * d.orbit, 0, Math.sin(d.angle) * d.orbit);
        });
        stars.rotation.y += .000025;
      }
      controls.update(); renderer.render(scene, camera);
    };
    animate();
    sceneRef.current = { camera, controls, renderer, planets: planetMeshes, sun };
    setReady(true);

    return () => {
      cancelAnimationFrame(frame); observer.disconnect();
      renderer.domElement.removeEventListener("click", onClick);
      controls.dispose();
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.Points || obj instanceof THREE.Line) {
          obj.geometry.dispose();
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          mats.forEach((m) => { if ("map" in m && m.map) m.map.dispose(); m.dispose(); });
        }
      });
      renderer.dispose(); renderer.domElement.remove();
      sceneRef.current = null;
    };
  }, []);

  const focus = (id: string) => {
    setSelected(id);
    const state = sceneRef.current;
    if (!state) return;
    const mesh = id === "sun" ? state.sun : state.planets.get(id);
    if (!mesh) return;
    const target = mesh.getWorldPosition(new THREE.Vector3());
    state.controls.target.copy(target);
    const direction = state.camera.position.clone().sub(target).normalize();
    state.camera.position.copy(target.clone().add(direction.multiplyScalar(id === "sun" ? 11 : 5.5)));
    state.controls.update();
  };
  const zoom = (factor: number) => {
    const s = sceneRef.current; if (!s) return;
    s.camera.position.sub(s.controls.target).multiplyScalar(factor).add(s.controls.target);
  };
  const current = planets.find(p => p.id === selected)!;

  return <main className="museum3d-page" dir={ar ? "rtl" : "ltr"}>
    <header className="museum3d-header"><a href="/" className="museum3d-brand"><b>M</b><span>MEMORY<small>THE LIVING ARCHIVE</small></span></a><div><button onClick={() => setAr(!ar)}>{ar ? "English" : "العربية"}</button><a href="/museum">{ar ? "المعرض المبسط" : "Classic exhibit"}</a><a href="/">{ar ? "الرئيسية" : "Home"}</a></div></header>
    <section className="museum3d-heading"><span>IMMERSIVE EXHIBITION · 001 / WEBGL</span><h1>{ar ? "النظام الشمسي" : "The Solar System"}<i>{ar ? "بأبعاد ثلاثية" : "in three dimensions."}</i></h1><p>{ar ? "اقترب من عوالم جوارنا النجمي. اسحب لتدوير المشهد، واستخدم عجلة الفأرة للتقريب، واضغط على أي كوكب لاستكشافه." : "Travel through our stellar neighbourhood. Drag to rotate, scroll to zoom, and select any world to explore it."}</p></section>
    <section className="museum3d-layout">
      <div className="museum3d-view"><div className="museum3d-canvas" ref={mount}/><div className="museum3d-overlay-top"><span><i/> LIVE 3D MODEL</span><span>DRAG · ZOOM · SELECT</span></div><div className="museum3d-controls"><button onClick={() => zoom(.78)} aria-label="Zoom in"><ZoomIn size={17}/></button><button onClick={() => zoom(1.28)} aria-label="Zoom out"><ZoomOut size={17}/></button><button onClick={() => { const s=sceneRef.current; if(s){s.camera.position.set(17,17,31);s.controls.target.set(0,0,0);s.controls.update();} }} aria-label="Reset view"><RotateCcw size={17}/></button><button onClick={() => { const el=mount.current; if(el?.requestFullscreen) void el.requestFullscreen(); }} aria-label="Fullscreen"><Maximize2 size={17}/></button></div><div className="museum3d-object-list">{planets.map(p=><button key={p.id} className={selected===p.id?"active":""} onClick={()=>focus(p.id)}>{ar?p.ar:p.name}</button>)}</div>{!ready && <div className="museum3d-loading">INITIALIZING 3D ENVIRONMENT…</div>}</div>
      <aside className="museum3d-panel"><span className="museum3d-index">CELESTIAL BODY / {String(planets.findIndex(p=>p.id===selected)+1).padStart(2,"0")}</span><div className="museum3d-swatch" style={{background:current.color,boxShadow:`0 0 50px ${current.color}55`}}/><h2>{ar?current.ar:current.name}</h2><span className="museum3d-kind">{ar?current.arKind:current.kind}</span><p>{ar?current.arFact:current.fact}</p><div className="museum3d-stats"><div><span>{ar?"نصف القطر النسبي":"RELATIVE RADIUS"}</span><b>{current.radius.toFixed(2)}</b></div><div><span>{ar?"البعد المداري النسبي":"ORBITAL DISTANCE"}</span><b>{current.orbit ? current.orbit.toFixed(1) : "—"}</b></div></div><div className="museum3d-tip">{ar?"حرّك المشهد بإصبعك أو بالفأرة، وقرّب بإصبعين أو بعجلة الفأرة. الأحجام والمسافات معروضة لأغراض تعليمية وليست بمقياس واحد.":"Rotate with touch or mouse. Pinch or scroll to zoom. Planet sizes and orbital distances are intentionally illustrative, not to one scale."}</div><a href="https://science.nasa.gov/solar-system/" target="_blank" rel="noreferrer">NASA SOLAR SYSTEM ↗</a></aside>
    </section>
    <footer className="museum3d-footer">MEMORY · THE LIVING ARCHIVE <span>AN INTERACTIVE 3D EXHIBITION</span></footer>
  </main>;
}
