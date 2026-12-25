"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import Link from "next/link";
import { ArrowLeft, Globe2, Languages, MapPin, RotateCcw, Search, Clock3, Landmark, BookOpen, ExternalLink } from "lucide-react";
import { getHistoricalRecord, historicalRecords } from "@/data/historical-records";
import { globalSites } from "@/data/global-sites";

type Place = { id:string; name:string; ar:string; era:string; region:string; lat:number; lon:number; detail:string; arDetail:string; date:string; category:string; country:string };
const places:Place[] = globalSites.map(site=>({
 id:site.id,name:site.name,ar:site.ar,era:site.era,region:site.region,
 lat:site.lat,lon:site.lon,detail:site.detail,arDetail:site.arDetail,
 date:site.date,category:"Heritage site",country:site.country
}));
const eras = [
{id:"all",en:"All eras",ar:"كل العصور"},
{id:"prehistoric",en:"Prehistory",ar:"ما قبل التاريخ"},
{id:"ancient",en:"Ancient world",ar:"العالم القديم"},
{id:"classical",en:"Classical age",ar:"العصر الكلاسيكي"},
{id:"medieval",en:"Middle ages",ar:"العصور الوسطى"},
{id:"earlymodern",en:"Early modern",ar:"العصر الحديث المبكر"},
{id:"modern",en:"Modern era",ar:"العصر الحديث"}
];
function xyz(lat:number,lon:number,r=5.04){const p=THREE.MathUtils.degToRad(90-lat),t=THREE.MathUtils.degToRad(lon+180);return new THREE.Vector3(-r*Math.sin(p)*Math.cos(t),r*Math.cos(p),r*Math.sin(p)*Math.sin(t));}
export default function HistoricalAtlas3D(){
 const host=useRef<HTMLDivElement>(null); const objects=useRef(new Map<string,THREE.Mesh>()); const [selected,setSelected]=useState(globalSites[0]?.id??""); const [era,setEra]=useState("all"); const [country,setCountry]=useState("all"); const [countryLabel,setCountryLabel]=useState(""); const [query,setQuery]=useState(""); const [ar,setAr]=useState(true); const [selectedImage,setSelectedImage]=useState(""); const [imageLoading,setImageLoading]=useState(false); const [pinPreview,setPinPreview]=useState(false);
 const visible=useMemo(()=>places.filter(p=>(country==="all"||p.country===country)&&(era==="all"||p.era===era)&&((p.name+" "+p.ar+" "+p.region+" "+p.category).toLowerCase().includes(query.toLowerCase()))),[era,query,country]);
 const mapVisible=visible;
 const current=places.find(p=>p.id===selected)??places[0];
 const hasFullRecord=Boolean(getHistoricalRecord(current.id));
 useEffect(()=>{let active=true;setSelectedImage("");setImageLoading(true);const search=encodeURIComponent(`${current.name} ${current.region}`);fetch(`https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${search}&gsrlimit=1&prop=pageimages&piprop=thumbnail&pithumbsize=1000&format=json&origin=*`).then(r=>r.ok?r.json():Promise.reject()).then(data=>{const page=Object.values(data.query?.pages??{})[0] as any;if(active)setSelectedImage(page?.thumbnail?.source||"");}).catch(()=>{if(active)setSelectedImage("");}).finally(()=>{if(active)setImageLoading(false);});return()=>{active=false;};},[current.id,current.name]);
 useEffect(()=>{
  const el=host.current;
  if(!el)return;
  let renderer:THREE.WebGLRenderer;
  try{
   renderer=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:"low-power"});
  }catch{
   el.innerHTML='<div class="atlas-fallback">3D globe needs WebGL support. Use the location index below.</div>';
   return;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));
  renderer.setSize(el.clientWidth,el.clientHeight);
  renderer.outputColorSpace=THREE.SRGBColorSpace;
  el.appendChild(renderer.domElement);

  const scene=new THREE.Scene();
  scene.background=new THREE.Color("#030a15");
  const camera=new THREE.PerspectiveCamera(42,el.clientWidth/el.clientHeight,.1,100);
  camera.position.set(0,3.5,11.8);
  const controls=new OrbitControls(camera,renderer.domElement);
  controls.enableDamping=true;
  controls.minDistance=6;
  controls.maxDistance=23;
  controls.autoRotate=false;

  scene.add(new THREE.AmbientLight(0x9bbde0,1.45));
  const light=new THREE.DirectionalLight(0xc5e6ff,2.2);
  light.position.set(7,5,8);
  scene.add(light);

  const earthMaterial=new THREE.MeshStandardMaterial({color:"#174c70",roughness:.96,metalness:.01});
  const globe=new THREE.Mesh(new THREE.SphereGeometry(5,64,64),earthMaterial);
  scene.add(globe);
  const borderGroup=new THREE.Group();
  scene.add(borderGroup);
  let countryFeatures:any[]=[];
  let disposed=false;

  const getCountryCode=(feature:any)=>{
   const p=feature.properties??{};
   const candidates=[p.ISO_A2_EH,p.ISO_A2,p.WB_A2,p["ISO3166-1-Alpha-2"]];
   const raw=candidates.find(value=>value&&String(value).toUpperCase()!=="-99");
   if(!raw)return undefined;
   const code=String(raw).toUpperCase();
   // Keep Israel separate from Palestine; never relabel one country's polygon as the other.
   if(code==="IL")return undefined;
   return code;
  };
  const polygonsOf=(feature:any)=>{
   const geometry=feature.geometry;
   if(!geometry)return [];
   if(geometry.type==="Polygon")return [geometry.coordinates];
   if(geometry.type==="MultiPolygon")return geometry.coordinates;
   return [];
  };
  const pointInRing=(lon:number,lat:number,ring:number[][])=>{
   let inside=false;
   for(let i=0,j=ring.length-1;i<ring.length;j=i++){
    const [xi,yi]=ring[i], [xj,yj]=ring[j];
    if((yi>lat)!==(yj>lat) && lon<(xj-xi)*(lat-yi)/(yj-yi)+xi)inside=!inside;
   }
   return inside;
  };
  const containsPoint=(feature:any,lon:number,lat:number)=>{
   return polygonsOf(feature).some((polygon:any)=>{
    if(!polygon[0]||!pointInRing(lon,lat,polygon[0]))return false;
    return !polygon.slice(1).some((hole:number[][])=>pointInRing(lon,lat,hole));
   });
  };
  const drawBorders=()=>{
   borderGroup.clear();
   countryFeatures.forEach(feature=>{
    const code=getCountryCode(feature);
    if(!code)return;
    polygonsOf(feature).forEach((polygon:any)=>{
     polygon.forEach((ring:any)=>{
      const points=ring.map((coord:number[])=>xyz(coord[1],coord[0],5.012));
      if(points.length<2)return;
      const material=new THREE.LineBasicMaterial({
       color:code==="PS"?0x75e6ff:0x4e9bb8,
       transparent:true,
       opacity:code==="PS"?.82:.3
      });
      const line=new THREE.Line(new THREE.BufferGeometry().setFromPoints(points),material);
      line.userData.country=code;
      borderGroup.add(line);
     });
    });
   });
  };

  const loadCountries=async()=>{
   try{
    const response=await fetch("https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_110m_admin_0_countries.geojson");
    if(!response.ok)throw new Error("Country boundaries request failed");
    const data=await response.json();
    if(!Array.isArray(data.features)||!data.features.length)throw new Error("Country boundaries data is invalid");
    if(disposed)return;
    countryFeatures=data.features;
    drawBorders();
   }catch{
    if(!disposed)setCountryLabel("Map boundaries unavailable");
   }
  };
  void loadCountries();

  new THREE.TextureLoader().load(
   "https://threejs.org/examples/textures/planets/earth_atmos_2048.jpg",
   texture=>{
    if(disposed){texture.dispose();return;}
    earthMaterial.map=texture;
    earthMaterial.color.set("#ffffff");
    earthMaterial.needsUpdate=true;
   }
  );

  const wire=new THREE.Mesh(
   new THREE.SphereGeometry(5.025,36,24),
   new THREE.MeshBasicMaterial({color:"#58c9ed",wireframe:true,transparent:true,opacity:.11})
  );
  scene.add(wire);

  const pinGroup=new THREE.Group();
  scene.add(pinGroup);
  objects.current.clear();
  places.forEach(place=>{
   const pin=new THREE.Mesh(
    new THREE.SphereGeometry(.075,16,16),
    new THREE.MeshStandardMaterial({color:place.id===selected?"#fff0a6":"#73e7ff",emissive:"#167ca0",emissiveIntensity:1.15,roughness:.35,metalness:.05})
   );
   const sameCountry=places.filter(item=>item.country===place.country); const pinIndex=sameCountry.findIndex(item=>item.id===place.id); const spreadRadius=sameCountry.length>1?0.42:0; const spreadAngle=pinIndex*2.399; const visualLat=place.lat+Math.cos(spreadAngle)*spreadRadius*Math.sqrt(pinIndex); const visualLon=place.lon+Math.sin(spreadAngle)*spreadRadius*Math.sqrt(pinIndex); pin.position.copy(xyz(visualLat,visualLon,5.19));
   pin.userData.country=place.country;
   pin.userData.id=place.id;
   pinGroup.add(pin);
   objects.current.set(place.id,pin);
   const halo=new THREE.Mesh(
    new THREE.SphereGeometry(.15,14,14),
    new THREE.MeshBasicMaterial({color:"#55dfff",transparent:true,opacity:.24,depthWrite:false})
   );
   halo.position.copy(pin.position);
   pinGroup.add(halo);
   const stem=new THREE.Mesh(
    new THREE.CylinderGeometry(.012,.012,.24,6),
    new THREE.MeshBasicMaterial({color:"#70dfff",transparent:true,opacity:.9})
   );
   stem.position.copy(xyz(place.lat,place.lon,5.035));
   stem.lookAt(0,0,0);
   pinGroup.add(stem);
  });

  const raycaster=new THREE.Raycaster();
  const pointer=new THREE.Vector2();
  let pointerStart:{x:number;y:number}|null=null;
  const onPointerDown=(event:PointerEvent)=>{
   pointerStart={x:event.clientX,y:event.clientY};
  };
  const onPointerUp=(event:PointerEvent)=>{
   if(!pointerStart)return;
   const moved=Math.hypot(event.clientX-pointerStart.x,event.clientY-pointerStart.y);
   pointerStart=null;
   if(moved>8)return;
   const rect=renderer.domElement.getBoundingClientRect();
   pointer.set(
    ((event.clientX-rect.left)/rect.width)*2-1,
    -((event.clientY-rect.top)/rect.height)*2+1
   );
   raycaster.setFromCamera(pointer,camera);
   const pinHit=raycaster.intersectObjects([...objects.current.values()].filter(object=>object.visible),false)[0];
   if(pinHit?.object.userData.id){
    const placeId=String(pinHit.object.userData.id);
    setSelected(placeId);
    setPinPreview(true);
    return;
   }
   if(!countryFeatures.length)return;
   const earthHit=raycaster.intersectObject(globe,false)[0];
   if(!earthHit)return;
   const localPoint=globe.worldToLocal(earthHit.point.clone()).normalize();
   const latitude=THREE.MathUtils.radToDeg(Math.asin(THREE.MathUtils.clamp(localPoint.y,-1,1)));
   const longitude=THREE.MathUtils.radToDeg(Math.atan2(-localPoint.z,localPoint.x));
   const feature=countryFeatures.find(item=>containsPoint(item,longitude,latitude));
   if(!feature)return;
   const code=getCountryCode(feature);
   if(!code)return;
   const props=feature.properties??{};
   const displayName=code==="PS"?"Palestine":(props.NAME_EN??props.ADMIN??props.NAME??code);
   setCountry(code);
   setCountryLabel(displayName);
   borderGroup.children.forEach((line:any)=>{
    const selectedCountry=line.userData.country===code;
    (line.material as THREE.LineBasicMaterial).color.set(selectedCountry?0x9ff4ff:0x4e9bb8);
    (line.material as THREE.LineBasicMaterial).opacity=selectedCountry?.98:.16;
   });
   const firstPlace=places.find(place=>place.country===code);
   if(firstPlace)setSelected(firstPlace.id);
   const focusLat=Number(props.LABEL_Y??latitude);
   const focusLon=Number(props.LABEL_X??longitude);
   camera.position.copy(xyz(focusLat,focusLon,9.2));
   camera.lookAt(0,0,0);
   controls.update();
  };
  renderer.domElement.addEventListener("pointerdown",onPointerDown);
  renderer.domElement.addEventListener("pointerup",onPointerUp);

  let frame=0;
  const render=()=>{
   if(disposed)return;
   frame=requestAnimationFrame(render);
   controls.update();
   renderer.render(scene,camera);
  };
  render();

  const resize=()=>{
   if(disposed||!el.isConnected)return;
   camera.aspect=el.clientWidth/el.clientHeight;
   camera.updateProjectionMatrix();
   renderer.setSize(el.clientWidth,el.clientHeight);
  };
  const observer=new ResizeObserver(resize);
  observer.observe(el);

  return()=>{
   disposed=true;
   cancelAnimationFrame(frame);
   observer.disconnect();
   renderer.domElement.removeEventListener("pointerdown",onPointerDown);
   renderer.domElement.removeEventListener("pointerup",onPointerUp);
   controls.dispose();
   scene.traverse(object=>{
    if(object instanceof THREE.Mesh||object instanceof THREE.Line){
     object.geometry.dispose();
     const materials=Array.isArray(object.material)?object.material:[object.material];
     materials.forEach(material=>material.dispose());
    }
   });
   renderer.dispose();
   renderer.domElement.remove();
   objects.current.clear();
  };
 },[]);
 useEffect(()=>{objects.current.forEach((m,id)=>{const activeCountry=country==="all"||m.userData.country===country;m.visible=activeCountry;(m.material as THREE.MeshStandardMaterial).color.set(id===selected?"#fff0a6":"#73e7ff");m.scale.setScalar(country==="all"?1:(id===selected?3.1:2.45));});},[selected,country]);
 useEffect(()=>{const allowed=new Set(mapVisible.map(p=>p.id));objects.current.forEach((m,id)=>{m.visible=allowed.has(id)&&(country==="all"||m.userData.country===country);});},[mapVisible,country]);
 const label=(en:string,arText:string)=>ar?arText:en;
 return <main className="historical-atlas" dir={ar?"rtl":"ltr"}>
 <header className="atlas-nav"><Link href="/" className="atlas-brand"><span className="brand-mark">M</span><span>MEMORY<small>THE LIVING ARCHIVE</small></span></Link><div><button onClick={()=>setAr(!ar)}><Languages size={15}/>{ar?"English":"العربية"}</button><Link href="/"><ArrowLeft size={15}/>{label("Archive","الأرشيف")}</Link></div></header>
 <section className="atlas-heading"><span className="section-label">MEMORY / SPATIAL HISTORY ENGINE</span><h1>{label("A world shaped by time","عالم صنعه الزمن")}<em>.</em></h1><p>{label("Explore civilizations, archaeological sites, empires and turning points on a navigable 3D Earth. Filter the world by historical era and open each place to discover its story.","استكشف الحضارات والمواقع الأثرية والإمبراطوريات والمنعطفات التاريخية على كرة أرضية ثلاثية الأبعاد. انتقل بين العصور وافتح كل موقع لاكتشاف حكايته.")}</p><div className="atlas-stats"><span><Globe2/> {places.length} {label("mapped places","موقعًا على الخريطة")}</span><span><Clock3/> {eras.length-1} {label("historical layers","طبقات زمنية")}</span><span><Landmark/> {label("Interactive world atlas","أطلس عالمي تفاعلي")}</span><span><BookOpen/> {historicalRecords.length} {label("deep historical records","سجلًا تاريخيًا موسعًا")}</span></div></section>
 <section className="atlas-workspace"><div className="atlas-map-panel"><div className="atlas-map-top"><span><MapPin size={15}/> {label("SELECT A COUNTRY · ITS SITE PINS WILL APPEAR","اختر دولة وستظهر دبابيس مواقعها")}</span><button onClick={()=>{setSelected(globalSites[0]?.id??"");setCountry("all");setCountryLabel("");setPinPreview(false);}}><RotateCcw size={14}/>{label("Reset selection","إعادة التحديد")}</button></div><div className="atlas-globe" ref={host}><div className="atlas-globe-hint">{label("Drag to rotate · scroll to zoom · select a country","اسحب للتدوير · مرر للتقريب · اختر دولة")}</div></div><div className="atlas-map-legend"><i/> {label("Historical & archaeological locations","مواقع تاريخية وأثرية")} <span>{label("Illustrative globe · not a GIS survey","كرة توضيحية وليست مسحًا جغرافيًا")}</span></div></div>
 <aside className="atlas-detail"><div className="section-label">{label("PLACE RECORD","سجل الموقع")} / {String(places.findIndex(p=>p.id===selected)+1).padStart(2,"0")}</div>{pinPreview&&<div className="atlas-pin-preview">{selectedImage?<img src={selectedImage} alt={current.name}/>:<div className="atlas-image-placeholder">{imageLoading?label("Loading place image…","جاري تحميل صورة المكان…"):label("Image preview unavailable","الصورة غير متاحة")}</div>}<div className="atlas-pin-preview-copy"><strong>{ar?current.ar:current.name}</strong><span>{current.region} · {current.date}</span>{hasFullRecord&&<Link href={`/atlas/${current.id}`} className="atlas-record-link"><BookOpen size={14}/>{label("Explore this place","استكشف المكان")} ↗</Link>}</div></div>}<div className="atlas-detail-icon"><Landmark/></div><span className="atlas-region">{current.region} · {current.category}</span><h2>{ar?current.ar:current.name}</h2><div className="atlas-date">{current.date}</div><p>{ar?current.arDetail:current.detail}</p><div className="atlas-coords">LAT {current.lat.toFixed(3)}° · LON {current.lon.toFixed(3)}°</div>{hasFullRecord&&<Link className="atlas-record-link" href={`/atlas/${current.id}`}><BookOpen size={15}/>{label("Open complete historical record","افتح السجل التاريخي الكامل")}<ExternalLink size={13}/></Link>}<button className="atlas-source" onClick={()=>window.open("https://whc.unesco.org/en/list/","_blank","noopener,noreferrer")}>{label("Explore UNESCO World Heritage","استكشف مواقع التراث العالمي")} ↗</button></aside></section>
 <section className="atlas-index"><div className="atlas-index-heading"><div><span className="section-label">{label("THE HUMAN STORY, MAPPED","حكاية الإنسان على الخريطة")}</span><h2>{countryLabel?`${label("Explore its glowing pins","استكشف الدبابيس المضيئة فيها")}: ${countryLabel}`:label("Click any country on the globe","اضغط على أي دولة فوق الكرة الأرضية")}</h2></div><label className="atlas-search"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={label("Search sites, monuments, cities...","ابحث عن آثار أو معالم أو مدن...")}/></label></div><div className="atlas-country-tabs"><span className="atlas-selected-country">{country==="all"?label("No country selected — click the globe","لم يتم اختيار دولة — اضغط على الكرة"):`${countryLabel||country} · ${visible.length} ${label("mapped places","موقعًا مسجلًا")}`}</span><button onClick={()=>{setCountry("all");setCountryLabel("");}}> {label("Show all places","عرض كل المواقع")} </button></div><div className="atlas-era-tabs">{eras.map(x=><button key={x.id} className={era===x.id?"active":""} onClick={()=>setEra(x.id)}>{ar?x.ar:x.en}</button>)}</div><div className="atlas-place-grid">{visible.map(p=><button key={p.id} className={selected===p.id?"active":""} onClick={()=>{setSelected(p.id);setPinPreview(true);document.querySelector(".atlas-workspace")?.scrollIntoView({behavior:"smooth",block:"center"});}}><span className="atlas-place-art"><i>{p.category==="Temple"||p.category==="Necropolis"?"⌂":p.category==="Pyramid"||p.category==="Pyramid field"?"△":"✧"}</i></span><span>{p.date}</span><strong>{ar?p.ar:p.name}</strong><small>{p.region} · {p.category}</small></button>)}</div>{visible.length===0&&<p className="atlas-empty">{label("No locations match this search.","لا توجد مواقع تطابق البحث.")}</p>}</section>
 <footer className="atlas-footer"><span>MEMORY · ATLAS OF HUMAN HISTORY</span><Link href="/timeline">{label("Open the universal timeline","افتح الخط الزمني الشامل")} ↗</Link></footer>
 </main>;
}
