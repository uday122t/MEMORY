"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import Link from "next/link";
import { ArrowLeft, Globe2, Languages, MapPin, RotateCcw, Search, Clock3, Landmark, BookOpen, ExternalLink } from "lucide-react";
import { getHistoricalRecord, historicalRecords } from "@/data/historical-records";
import { globalSites } from "@/data/global-sites";

type Place = { id:string; name:string; ar:string; era:string; region:string; lat:number; lon:number; detail:string; arDetail:string; date:string; category:string };
const places:Place[] = [
{id:"giza",name:"Giza Pyramids",ar:"أهرامات الجيزة",era:"ancient",region:"Africa",lat:29.9792,lon:31.1342,detail:"The monumental pyramid complex built during Egypt's Old Kingdom.",arDetail:"مجمع الأهرامات الضخم الذي شُيّد خلال عصر الدولة القديمة في مصر.",date:"c. 2600–2500 BCE",category:"Monument"},
{id:"thebes",name:"Ancient Thebes",ar:"طيبة القديمة",era:"ancient",region:"Africa",lat:25.7,lon:32.65,detail:"A major religious and political centre of ancient Egypt, including Karnak and Luxor.",arDetail:"مركز ديني وسياسي بارز في مصر القديمة، ويضم الكرنك والأقصر.",date:"2nd millennium BCE",category:"City"},
{id:"jericho",name:"Jericho",ar:"أريحا",era:"prehistoric",region:"Asia",lat:31.8611,lon:35.4619,detail:"One of the world's oldest known continuously inhabited settlements.",arDetail:"من أقدم المستوطنات المعروفة التي استمر السكن فيها عبر فترات طويلة.",date:"From c. 10,000 BCE",category:"Settlement"},
{id:"ur",name:"Ur",ar:"أور",era:"ancient",region:"Asia",lat:30.9625,lon:46.1031,detail:"A major Sumerian city-state associated with monumental temples and early urban life.",arDetail:"مدينة سومرية كبرى ارتبطت بالمعابد الضخمة وبدايات الحياة الحضرية.",date:"3rd millennium BCE",category:"City"},
{id:"babylon",name:"Babylon",ar:"بابل",era:"ancient",region:"Asia",lat:32.5364,lon:44.4208,detail:"A Mesopotamian imperial capital renowned for its walls, scholarship and law.",arDetail:"عاصمة إمبراطورية في بلاد الرافدين اشتهرت بأسوارها ومعارفها وقوانينها.",date:"2nd–1st millennium BCE",category:"City"},
{id:"persepolis",name:"Persepolis",ar:"برسبوليس",era:"ancient",region:"Asia",lat:29.9352,lon:52.8916,detail:"Ceremonial capital of the Achaemenid Persian Empire.",arDetail:"العاصمة الاحتفالية للإمبراطورية الفارسية الأخمينية.",date:"Founded c. 518 BCE",category:"Capital"},
{id:"athens",name:"Classical Athens",ar:"أثينا الكلاسيكية",era:"classical",region:"Europe",lat:37.9715,lon:23.7257,detail:"A centre of philosophy, drama, art and political experimentation.",arDetail:"مركز للفلسفة والمسرح والفنون والتجارب السياسية.",date:"5th–4th century BCE",category:"City"},
{id:"rome",name:"Ancient Rome",ar:"روما القديمة",era:"classical",region:"Europe",lat:41.8902,lon:12.4922,detail:"The heart of a republic and empire whose institutions and infrastructure shaped later societies.",arDetail:"قلب جمهورية وإمبراطورية تركت مؤسساتها وبنيتها التحتية أثرًا عميقًا في مجتمعات لاحقة.",date:"753 BCE – 476 CE (western empire)",category:"Capital"},
{id:"petra",name:"Petra",ar:"البتراء",era:"classical",region:"Asia",lat:30.3285,lon:35.4444,detail:"Nabataean city carved into sandstone, connected to long-distance trade networks.",arDetail:"مدينة نبطية منحوتة في الحجر الرملي وارتبطت بشبكات التجارة البعيدة.",date:"4th century BCE onward",category:"City"},
{id:"palmyra",name:"Palmyra",ar:"تدمر",era:"classical",region:"Asia",lat:34.5539,lon:38.2671,detail:"An oasis city and trading hub linking the Roman world with routes across Asia.",arDetail:"مدينة واحة ومركز تجاري ربط العالم الروماني بطرق آسيا.",date:"1st–3rd century CE",category:"City"},
{id:"aksum",name:"Aksum",ar:"أكسوم",era:"classical",region:"Africa",lat:14.131,lon:38.718,detail:"The centre of a powerful East African kingdom involved in Red Sea trade.",arDetail:"مركز مملكة قوية في شرق أفريقيا شاركت في تجارة البحر الأحمر.",date:"1st–7th century CE",category:"Kingdom"},
{id:"byzantium",name:"Constantinople",ar:"القسطنطينية",era:"medieval",region:"Europe",lat:41.0082,lon:28.9784,detail:"Capital of the Byzantine Empire and a strategic crossroads between continents.",arDetail:"عاصمة الإمبراطورية البيزنطية ومفترق طرق استراتيجي بين القارات.",date:"330–1453 CE",category:"Capital"},
{id:"baghdad",name:"Baghdad",ar:"بغداد",era:"medieval",region:"Asia",lat:33.3152,lon:44.3661,detail:"An Abbasid capital and major centre of scholarship, translation, medicine and mathematics.",arDetail:"عاصمة عباسية ومركز بارز للعلم والترجمة والطب والرياضيات.",date:"Founded 762 CE",category:"Capital"},
{id:"cordoba",name:"Córdoba",ar:"قرطبة",era:"medieval",region:"Europe",lat:37.8882,lon:-4.7794,detail:"A major cultural and intellectual centre in al-Andalus.",arDetail:"مركز ثقافي وفكري بارز في الأندلس.",date:"8th–11th centuries CE",category:"City"},
{id:"timbuktu",name:"Timbuktu",ar:"تمبكتو",era:"medieval",region:"Africa",lat:16.7666,lon:-3.0026,detail:"A trans-Saharan trading and learning centre with renowned manuscript traditions.",arDetail:"مركز للتجارة العابرة للصحراء والتعلم، اشتهر بتقاليد المخطوطات.",date:"13th–16th centuries CE",category:"Learning centre"},
{id:"angkor",name:"Angkor",ar:"أنغكور",era:"medieval",region:"Asia",lat:13.4125,lon:103.867,detail:"The Khmer imperial complex, including Angkor Wat and an extensive urban landscape.",arDetail:"مجمع إمبراطورية الخمير، ويضم أنغكور وات ومشهدًا حضريًا واسعًا.",date:"9th–15th centuries CE",category:"Capital"},
{id:"machu",name:"Machu Picchu",ar:"ماتشو بيتشو",era:"earlymodern",region:"Americas",lat:-13.1631,lon:-72.545,detail:"An Inca royal and ceremonial site in the Andes.",arDetail:"موقع ملكي واحتفالي للإنكا في جبال الأنديز.",date:"15th century CE",category:"Site"},
{id:"tenochtitlan",name:"Tenochtitlan",ar:"تينوتشتيتلان",era:"earlymodern",region:"Americas",lat:19.4326,lon:-99.1332,detail:"The Mexica capital built on an island in Lake Texcoco.",arDetail:"عاصمة المكسيكا التي بُنيت على جزيرة في بحيرة تيكسكوكو.",date:"Founded 1325 CE",category:"Capital"},
{id:"constantinople1453",name:"Istanbul",ar:"إسطنبول",era:"earlymodern",region:"Europe",lat:41.0082,lon:28.9784,detail:"A major Ottoman imperial capital after 1453 and a bridge between regions.",arDetail:"عاصمة عثمانية كبرى بعد عام 1453 وجسر بين مناطق العالم.",date:"From 1453 CE",category:"Capital"},
{id:"versailles",name:"Palace of Versailles",ar:"قصر فرساي",era:"modern",region:"Europe",lat:48.8049,lon:2.1204,detail:"A symbol of French royal power and a stage for major diplomatic events.",arDetail:"رمز للسلطة الملكية الفرنسية ومسرح لأحداث دبلوماسية كبرى.",date:"17th century onward",category:"Palace"},
{id:"industrial",name:"Industrial Revolution",ar:"الثورة الصناعية",era:"modern",region:"Europe",lat:53.4808,lon:-2.2426,detail:"A transformation of production, energy, transport and urban life that began in Britain.",arDetail:"تحول في الإنتاج والطاقة والنقل والحياة الحضرية بدأ في بريطانيا.",date:"c. 1760 onward",category:"Historical region"},
{id:"indus",name:"Mohenjo-daro",ar:"موهينجو دارو",era:"ancient",region:"Asia",lat:27.329,lon:68.138,detail:"A major planned city of the Indus Valley Civilization.",arDetail:"مدينة مخططة كبرى من حضارة وادي السند.",date:"c. 2500 BCE",category:"City"},
{id:"teotihuacan",name:"Teotihuacan",ar:"تيوتيهواكان",era:"classical",region:"Americas",lat:19.6925,lon:-98.8438,detail:"A vast ancient Mesoamerican city with monumental pyramids and avenues.",arDetail:"مدينة قديمة واسعة في أمريكا الوسطى تضم أهرامات وطرقًا ضخمة.",date:"1st–7th centuries CE",category:"City"},
{id:"greatZimbabwe",name:"Great Zimbabwe",ar:"زيمبابوي العظمى",era:"medieval",region:"Africa",lat:-20.267,lon:30.933,detail:"A major stone-built centre connected to regional and Indian Ocean trade.",arDetail:"مركز عمراني ضخم مبني بالحجر ارتبط بالتجارة الإقليمية وتجارة المحيط الهندي.",date:"11th–15th centuries CE",category:"City"},
{id:"kyoto",name:"Historic Kyoto",ar:"كيوتو التاريخية",era:"medieval",region:"Asia",lat:35.0116,lon:135.7681,detail:"A long-standing Japanese imperial and cultural centre.",arDetail:"مركز إمبراطوري وثقافي ياباني عريق.",date:"Capital 794–1868 CE",category:"Capital"},
{id:"stonehenge",name:"Stonehenge",ar:"ستونهنج",era:"prehistoric",region:"Europe",lat:51.1789,lon:-1.8262,detail:"A prehistoric monument built and modified over many centuries.",arDetail:"نصب من عصور ما قبل التاريخ بُني وطُوّر على مدى قرون طويلة.",date:"c. 3000–2000 BCE",category:"Monument"},
{id:"abu-simbel",name:"Abu Simbel Temples",ar:"معابد أبو سمبل",era:"ancient",region:"Africa",lat:22.3372,lon:31.6258,detail:"Rock-cut temples commissioned by Ramesses II and relocated in a major international heritage operation.",arDetail:"معابد منحوتة في الصخر أمر رمسيس الثاني ببنائها، ونُقلت لاحقًا في واحدة من أبرز عمليات إنقاذ التراث.",date:"13th century BCE",category:"Temple"},
{id:"karnak",name:"Karnak Temple Complex",ar:"مجمع معابد الكرنك",era:"ancient",region:"Africa",lat:25.7188,lon:32.6573,detail:"A vast temple precinct expanded by successive rulers over many centuries.",arDetail:"مجمع معابد واسع أضاف إليه حكام متعاقبون عبر قرون طويلة.",date:"c. 2000 BCE onward",category:"Temple"},
{id:"luxor-temple",name:"Luxor Temple",ar:"معبد الأقصر",era:"ancient",region:"Africa",lat:25.6995,lon:32.6391,detail:"A major Theban temple associated with royal ideology and the Opet Festival.",arDetail:"معبد طيبي بارز ارتبط بالملكية واحتفالات عيد الأوبت.",date:"c. 1400 BCE onward",category:"Temple"},
{id:"valley-kings",name:"Valley of the Kings",ar:"وادي الملوك",era:"ancient",region:"Africa",lat:25.7402,lon:32.6014,detail:"The royal necropolis used for burials of New Kingdom rulers.",arDetail:"جبانة ملكية استُخدمت لدفن ملوك الدولة الحديثة.",date:"c. 16th–11th century BCE",category:"Necropolis"},
{id:"saqqara",name:"Saqqara Necropolis",ar:"جبانة سقارة",era:"ancient",region:"Africa",lat:29.8713,lon:31.2165,detail:"A vast burial ground including Djoser's Step Pyramid and elite tombs from multiple periods.",arDetail:"جبانة واسعة تضم هرم زوسر المدرج ومقابر للنخبة من عصور متعددة.",date:"c. 27th century BCE onward",category:"Necropolis"},
{id:"dahshur",name:"Dahshur Pyramids",ar:"أهرامات دهشور",era:"ancient",region:"Africa",lat:29.7934,lon:31.2076,detail:"Royal pyramid field documenting important experiments in pyramid construction.",arDetail:"منطقة أهرامات ملكية توثق تجارب مهمة في تطور بناء الأهرامات.",date:"c. 26th century BCE",category:"Pyramid field"},
{id:"meidum",name:"Meidum Pyramid",ar:"هرم ميدوم",era:"ancient",region:"Africa",lat:29.3884,lon:31.1565,detail:"An early major pyramid associated with the transition toward the true pyramid form.",arDetail:"هرم مبكر مهم يرتبط بالتحول نحو الشكل الهرمي الكامل.",date:"c. 26th century BCE",category:"Pyramid"},
{id:"philae",name:"Philae Temple",ar:"معبد فيلة",era:"ancient",region:"Africa",lat:24.0259,lon:32.8841,detail:"A sanctuary complex dedicated principally to Isis, later relocated to Agilkia Island.",arDetail:"مجمع مقدس خُصص أساسًا للإلهة إيزيس، ونُقل لاحقًا إلى جزيرة أجيليكا.",date:"Ptolemaic period onward",category:"Temple"},
{id:"edfu",name:"Temple of Edfu",ar:"معبد إدفو",era:"ancient",region:"Africa",lat:24.9778,lon:32.8731,detail:"One of Egypt's best-preserved ancient temples, dedicated to Horus.",arDetail:"من أفضل المعابد المصرية القديمة حفظًا، ومكرس للإله حورس.",date:"237–57 BCE",category:"Temple"},
{id:"kom-ombo",name:"Kom Ombo Temple",ar:"معبد كوم أمبو",era:"ancient",region:"Africa",lat:24.4521,lon:32.9284,detail:"A distinctive double temple dedicated to Sobek and Haroeris.",arDetail:"معبد مزدوج مميز كُرس لسوبك وحورس الأكبر.",date:"Ptolemaic period",category:"Temple"},
{id:"abydos",name:"Abydos",ar:"أبيدوس",era:"ancient",region:"Africa",lat:26.1859,lon:31.9194,detail:"An important early royal and religious centre, later associated with the cult of Osiris.",arDetail:"مركز ملكي وديني مبكر مهم، ارتبط لاحقًا بعبادة أوزيريس.",date:"4th millennium BCE onward",category:"Sacred city"},
{id:"tell-el-amarna",name:"Amarna",ar:"تل العمارنة",era:"ancient",region:"Africa",lat:27.645,lon:30.896,detail:"The short-lived capital founded by Akhenaten, preserving evidence of the Amarna period.",arDetail:"العاصمة التي أسسها أخناتون لفترة قصيرة، وتحفظ شواهد عصر العمارنة.",date:"c. 1346–1332 BCE",category:"Ancient capital"},
{id:"tanis",name:"Tanis",ar:"تانيس",era:"ancient",region:"Africa",lat:30.97,lon:31.88,detail:"A major Delta city and royal burial centre during Egypt's Third Intermediate Period.",arDetail:"مدينة كبرى في الدلتا ومركز لدفن الملوك خلال عصر الانتقال الثالث.",date:"1st millennium BCE",category:"City"},
{id:"alexandria",name:"Ancient Alexandria",ar:"الإسكندرية القديمة",era:"classical",region:"Africa",lat:31.2001,lon:29.9187,detail:"A Hellenistic foundation that became a major Mediterranean centre of scholarship, commerce and culture.",arDetail:"مدينة تأسست في العصر الهلنستي وأصبحت مركزًا كبيرًا للعلم والتجارة والثقافة في المتوسط.",date:"Founded 331 BCE",category:"City"},
{id:"coptic-cairo",name:"Coptic Cairo",ar:"القاهرة القبطية",era:"medieval",region:"Africa",lat:30.0061,lon:31.2307,detail:"A historic district preserving churches, monasteries and layers of late antique and medieval Cairo.",arDetail:"حي تاريخي يحفظ كنائس وأديرة وطبقات من تاريخ القاهرة المتأخر والوسيط.",date:"Late antiquity onward",category:"Historic district"},
{id:"citadel-cairo",name:"Citadel of Cairo",ar:"قلعة صلاح الدين",era:"medieval",region:"Africa",lat:30.0298,lon:31.2612,detail:"A fortified seat of power that shaped Cairo's political and urban history for centuries.",arDetail:"مقر محصن للسلطة شكّل تاريخ القاهرة السياسي والعمراني لقرون.",date:"Founded 1176 CE",category:"Citadel"}
,
{id:"jerusalem",name:"Old City of Jerusalem",ar:"البلدة القديمة في القدس",era:"medieval",region:"Asia",lat:31.7767,lon:35.2345,detail:"A historic walled city containing sacred places and layered architectural heritage.",arDetail:"مدينة تاريخية مسوّرة تضم مواقع مقدسة وطبقات معمارية متعاقبة.",date:"Ancient roots · major medieval layers",category:"Historic city"},
{id:"bethlehem",name:"Church of the Nativity",ar:"كنيسة المهد",era:"medieval",region:"Asia",lat:31.7043,lon:35.2075,detail:"A major early Christian basilica traditionally associated with the birthplace of Jesus.",arDetail:"بازيليكا مسيحية مبكرة بارزة ترتبط تقليديًا بميلاد السيد المسيح.",date:"4th century CE · rebuilt in the 6th century",category:"Church"},
{id:"hebron",name:"Old City of Hebron",ar:"البلدة القديمة في الخليل",era:"medieval",region:"Asia",lat:31.5326,lon:35.0998,detail:"A historic urban centre shaped by centuries of trade, craft and religious architecture.",arDetail:"مركز عمراني تاريخي تشكل عبر قرون من التجارة والحرف والعمارة الدينية.",date:"Medieval and Ottoman layers",category:"Historic city"},
{id:"gaza-omari",name:"Great Omari Mosque of Gaza",ar:"الجامع العمري الكبير في غزة",era:"medieval",region:"Asia",lat:31.5017,lon:34.4626,detail:"A historic mosque whose site preserves architectural layers from earlier periods.",arDetail:"مسجد تاريخي يحفظ موقعه طبقات معمارية تعود إلى فترات أقدم.",date:"Medieval heritage",category:"Mosque"},
{id:"sebastia",name:"Sebastia Archaeological Site",ar:"موقع سبسطية الأثري",era:"classical",region:"Asia",lat:32.2761,lon:35.1907,detail:"An archaeological landscape with remains from several ancient and classical periods.",arDetail:"مشهد أثري يضم بقايا من عصور قديمة وكلاسيكية متعددة.",date:"Iron Age · Hellenistic · Roman",category:"Archaeological site"},
...globalSites.map(site=>({...site,category:"Heritage site"}))
];
const countryByPlace:Record<string,string> = {giza:"EG",thebes:"EG","abu-simbel":"EG",karnak:"EG","luxor-temple":"EG","valley-kings":"EG",saqqara:"EG",dahshur:"EG",meidum:"EG",philae:"EG",edfu:"EG","kom-ombo":"EG",abydos:"EG","tell-el-amarna":"EG",tanis:"EG",alexandria:"EG","coptic-cairo":"EG","citadel-cairo":"EG",jericho:"PS",jerusalem:"PS",bethlehem:"PS",hebron:"PS","gaza-omari":"PS",sebastia:"PS",petra:"JO",babylon:"IQ",ur:"IQ",persepolis:"IR",athens:"GR",rome:"IT",palmyra:"SY",aksum:"ET",byzantium:"TR",constantinople1453:"TR",baghdad:"IQ",cordoba:"ES",timbuktu:"ML",angkor:"KH",machu:"PE",tenochtitlan:"MX",versailles:"FR",industrial:"GB",indus:"PK",teotihuacan:"MX",greatZimbabwe:"ZW",kyoto:"JP",stonehenge:"GB",...Object.fromEntries(globalSites.map(site=>[site.id,site.country]))};
const countryNames:Record<string,{ar:string;en:string}> = Object.fromEntries(Object.entries({"DZ":["الجزائر","Algeria"],"TN":["تونس","Tunisia"],"SD":["السودان","Sudan"],"ET":["إثيوبيا","Ethiopia"],"GH":["غانا","Ghana"],"ML":["مالي","Mali"],"MA":["المغرب","Morocco"],"ES":["إسبانيا","Spain"],"FR":["فرنسا","France"],"GB":["بريطانيا","United Kingdom"],"IE":["أيرلندا","Ireland"],"DE":["ألمانيا","Germany"],"IT":["إيطاليا","Italy"],"GR":["اليونان","Greece"],"TR":["تركيا","Türkiye"],"AM":["أرمينيا","Armenia"],"UZ":["أوزبكستان","Uzbekistan"],"CN":["الصين","China"],"IN":["الهند","India"],"NP":["نيبال","Nepal"],"BD":["بنغلاديش","Bangladesh"],"LK":["سريلانكا","Sri Lanka"],"MM":["ميانمار","Myanmar"],"ID":["إندونيسيا","Indonesia"],"VN":["فيتنام","Vietnam"],"JP":["اليابان","Japan"],"KR":["كوريا الجنوبية","South Korea"],"AU":["أستراليا","Australia"],"CL":["تشيلي","Chile"],"NZ":["نيوزيلندا","New Zealand"],"PE":["بيرو","Peru"],"BO":["بوليفيا","Bolivia"],"AR":["الأرجنتين","Argentina"],"BR":["البرازيل","Brazil"],"MX":["المكسيك","Mexico"],"GT":["غواتيمالا","Guatemala"],"BZ":["بليز","Belize"],"US":["الولايات المتحدة","United States"],"CA":["كندا","Canada"],"LB":["لبنان","Lebanon"],"SA":["السعودية","Saudi Arabia"],"OM":["عُمان","Oman"],"YE":["اليمن","Yemen"],"AF":["أفغانستان","Afghanistan"],"PK":["باكستان","Pakistan"],"PS":["فلسطين","Palestine"],"JO":["الأردن","Jordan"],"EG":["مصر","Egypt"],"IQ":["العراق","Iraq"],"IR":["إيران","Iran"],"SY":["سوريا","Syria"],"KH":["كمبوديا","Cambodia"],"ZW":["زيمبابوي","Zimbabwe"],"TZ":["تنزانيا","Tanzania"],"KE":["كينيا","Kenya"],"TH":["تايلاند","Thailand"],"LA":["لاوس","Laos"]}).map(([code,n])=>[code,{ar:n[0],en:n[1]}]));
const countries=[{id:"all",ar:"كل الدول",en:"All countries"},...Array.from(new Set([...Object.values(countryByPlace),...globalSites.map(s=>s.country)])).sort().map(code=>({id:code,ar:countryNames[code]?.ar??code,en:countryNames[code]?.en??code}))];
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
 const host=useRef<HTMLDivElement>(null); const objects=useRef(new Map<string,THREE.Mesh>()); const [selected,setSelected]=useState("giza"); const [era,setEra]=useState("all"); const [country,setCountry]=useState("all"); const [countryLabel,setCountryLabel]=useState(""); const [query,setQuery]=useState(""); const [ar,setAr]=useState(true);
 const visible=useMemo(()=>places.filter(p=>(country==="all"||(countryByPlace[p.id]??"")===country)&&(era==="all"||p.era===era)&&((p.name+" "+p.ar+" "+p.region+" "+p.category).toLowerCase().includes(query.toLowerCase()))),[era,query,country]);
 const mapVisible=useMemo(()=>country==="all"?[]:visible,[country,visible]);
 const current=places.find(p=>p.id===selected)??places[0];
 const hasFullRecord=Boolean(getHistoricalRecord(current.id));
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
  camera.position.set(0,4,14);
  const controls=new OrbitControls(camera,renderer.domElement);
  controls.enableDamping=true;
  controls.minDistance=7;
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
   const raw=p.ISO_A2_EH??p.ISO_A2??p.WB_A2??p["ISO3166-1-Alpha-2"];
   if(!raw||raw==="-99")return undefined;
   const code=String(raw).toUpperCase();
   return code==="IL"?"PS":code;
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
    new THREE.SphereGeometry(.12,18,18),
    new THREE.MeshBasicMaterial({color:place.id===selected?"#fff0a6":"#73e7ff",emissive:"#167ca0",emissiveIntensity:1.15})
   );
   pin.position.copy(xyz(place.lat,place.lon,5.12));
   pin.userData.id=place.id;
   pinGroup.add(pin);
   objects.current.set(place.id,pin);
   const halo=new THREE.Mesh(
    new THREE.SphereGeometry(.22,16,16),
    new THREE.MeshBasicMaterial({color:"#55dfff",transparent:true,opacity:.24,depthWrite:false})
   );
   halo.position.copy(pin.position);
   pinGroup.add(halo);
   const stem=new THREE.Mesh(
    new THREE.CylinderGeometry(.018,.018,.25,7),
    new THREE.MeshBasicMaterial({color:"#70dfff",transparent:true,opacity:.9})
   );
   stem.position.copy(xyz(place.lat,place.lon,5.015));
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
   const pinHit=raycaster.intersectObjects([...objects.current.values()],false)[0];
   if(pinHit?.object.userData.id){
    const placeId=String(pinHit.object.userData.id);
    setSelected(placeId);
    window.location.assign(`/atlas/${encodeURIComponent(placeId)}`);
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
   const firstPlace=places.find(place=>(countryByPlace[place.id]??"")===code);
   if(firstPlace)setSelected(firstPlace.id);
   const focusLat=Number(props.LABEL_Y??latitude);
   const focusLon=Number(props.LABEL_X??longitude);
   camera.position.copy(xyz(focusLat,focusLon,14));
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
 useEffect(()=>{objects.current.forEach((m,id)=>{(m.material as THREE.MeshBasicMaterial).color.set(id===selected?"#fff0a6":"#73e7ff");m.scale.setScalar(id===selected?1.8:1);});},[selected]);
 useEffect(()=>{const allowed=new Set(mapVisible.map(p=>p.id));objects.current.forEach((m,id)=>{m.visible=allowed.has(id);});},[mapVisible]);
 const label=(en:string,arText:string)=>ar?arText:en;
 return <main className="historical-atlas" dir={ar?"rtl":"ltr"}>
 <header className="atlas-nav"><Link href="/" className="atlas-brand"><span className="brand-mark">M</span><span>MEMORY<small>THE LIVING ARCHIVE</small></span></Link><div><button onClick={()=>setAr(!ar)}><Languages size={15}/>{ar?"English":"العربية"}</button><Link href="/"><ArrowLeft size={15}/>{label("Archive","الأرشيف")}</Link></div></header>
 <section className="atlas-heading"><span className="section-label">MEMORY / SPATIAL HISTORY ENGINE</span><h1>{label("A world shaped by time","عالم صنعه الزمن")}<em>.</em></h1><p>{label("Explore civilizations, archaeological sites, empires and turning points on a navigable 3D Earth. Filter the world by historical era and open each place to discover its story.","استكشف الحضارات والمواقع الأثرية والإمبراطوريات والمنعطفات التاريخية على كرة أرضية ثلاثية الأبعاد. انتقل بين العصور وافتح كل موقع لاكتشاف حكايته.")}</p><div className="atlas-stats"><span><Globe2/> {places.length} {label("mapped places","موقعًا على الخريطة")}</span><span><Clock3/> {eras.length-1} {label("historical layers","طبقات زمنية")}</span><span><Landmark/> {label("Interactive world atlas","أطلس عالمي تفاعلي")}</span><span><BookOpen/> {historicalRecords.length} {label("deep historical records","سجلًا تاريخيًا موسعًا")}</span></div></section>
 <section className="atlas-workspace"><div className="atlas-map-panel"><div className="atlas-map-top"><span><MapPin size={15}/> {label("SELECT A COUNTRY · ITS SITE PINS WILL APPEAR","اختر دولة وستظهر دبابيس مواقعها")}</span><button onClick={()=>{setSelected("giza");setCountry("all");setCountryLabel("");}}><RotateCcw size={14}/>{label("Reset selection","إعادة التحديد")}</button></div><div className="atlas-globe" ref={host}><div className="atlas-globe-hint">{label("Drag to rotate · scroll to zoom","اسحب للتدوير · مرر للتقريب")}</div></div><div className="atlas-map-legend"><i/> {label("Historical & archaeological locations","مواقع تاريخية وأثرية")} <span>{label("Illustrative globe · not a GIS survey","كرة توضيحية وليست مسحًا جغرافيًا")}</span></div></div>
 <aside className="atlas-detail"><div className="section-label">{label("PLACE RECORD","سجل الموقع")} / {String(places.findIndex(p=>p.id===selected)+1).padStart(2,"0")}</div><div className="atlas-detail-icon"><Landmark/></div><span className="atlas-region">{current.region} · {current.category}</span><h2>{ar?current.ar:current.name}</h2><div className="atlas-date">{current.date}</div><p>{ar?current.arDetail:current.detail}</p><div className="atlas-coords">LAT {current.lat.toFixed(3)}° · LON {current.lon.toFixed(3)}°</div>{hasFullRecord&&<Link className="atlas-record-link" href={`/atlas/${current.id}`}><BookOpen size={15}/>{label("Open complete historical record","افتح السجل التاريخي الكامل")}<ExternalLink size={13}/></Link>}<button className="atlas-source" onClick={()=>window.open("https://whc.unesco.org/en/list/","_blank","noopener,noreferrer")}>{label("Explore UNESCO World Heritage","استكشف مواقع التراث العالمي")} ↗</button></aside></section>
 <section className="atlas-index"><div className="atlas-index-heading"><div><span className="section-label">{label("THE HUMAN STORY, MAPPED","حكاية الإنسان على الخريطة")}</span><h2>{countryLabel?`${label("Explore its glowing pins","استكشف الدبابيس المضيئة فيها")}: ${countryLabel}`:label("Click any country on the globe","اضغط على أي دولة فوق الكرة الأرضية")}</h2></div><label className="atlas-search"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={label("Search sites, monuments, cities...","ابحث عن آثار أو معالم أو مدن...")}/></label></div><div className="atlas-country-tabs"><span className="atlas-selected-country">{country==="all"?label("No country selected — click the globe","لم يتم اختيار دولة — اضغط على الكرة"):`${countryLabel||country} · ${visible.length} ${label("mapped places","موقعًا مسجلًا")}`}</span><button onClick={()=>{setCountry("all");setCountryLabel("");}}> {label("Show all places","عرض كل المواقع")} </button></div><div className="atlas-era-tabs">{eras.map(x=><button key={x.id} className={era===x.id?"active":""} onClick={()=>setEra(x.id)}>{ar?x.ar:x.en}</button>)}</div><div className="atlas-place-grid">{visible.map(p=><button key={p.id} className={selected===p.id?"active":""} onClick={()=>{setSelected(p.id);document.querySelector(".atlas-workspace")?.scrollIntoView({behavior:"smooth",block:"center"});}}><span className="atlas-place-art"><i>{p.category==="Temple"||p.category==="Necropolis"?"⌂":p.category==="Pyramid"||p.category==="Pyramid field"?"△":"✧"}</i></span><span>{p.date}</span><strong>{ar?p.ar:p.name}</strong><small>{p.region} · {p.category}</small></button>)}</div>{visible.length===0&&<p className="atlas-empty">{label("No locations match this search.","لا توجد مواقع تطابق البحث.")}</p>}</section>
 <footer className="atlas-footer"><span>MEMORY · ATLAS OF HUMAN HISTORY</span><Link href="/timeline">{label("Open the universal timeline","افتح الخط الزمني الشامل")} ↗</Link></footer>
 </main>;
}
