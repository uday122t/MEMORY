export type HistoricalRecord = {
  id: string; name: string; ar: string; region: string; period: string; coordinates: string;
  overview: string; arOverview: string;
  civilizations: { en: string; ar: string; period: string; detail: string; arDetail: string }[];
  chronology: { date: string; en: string; ar: string }[];
  conflicts: { name: string; ar: string; date: string; detail: string; arDetail: string }[];
  heritage: { en: string; ar: string; detail: string; arDetail: string }[];
  dailyLife: { en: string; ar: string; detail: string; arDetail: string }[];
  sources: { label: string; url: string }[];
};

export const historicalRecords: HistoricalRecord[] = [
{
 id:"giza",name:"Giza Plateau",ar:"هضبة الجيزة",region:"Africa · Egypt",period:"Old Kingdom to present",coordinates:"29.9792° N, 31.1342° E",
 overview:"The Giza Plateau is a monumental landscape on the western edge of the Nile Valley. Its pyramids, temples, causeways, workers’ settlements and cemeteries form a connected archaeological complex rather than three isolated monuments. The best-known royal pyramids were built during Egypt’s Fourth Dynasty, while the wider plateau continued to be used, altered and reinterpreted for millennia.",
 arOverview:"هضبة الجيزة مش مجرد ثلاثة أهرامات؛ هي مشهد أثري متكامل على حافة وادي النيل، يضم الأهرامات والمعابد والطرق الجنائزية ومقابر النخبة ومناطق سكن العمال. شُيّدت الأهرامات الملكية الأشهر في الأسرة الرابعة، واستمر استخدام الهضبة وتغييرها وإعادة تفسيرها عبر آلاف السنين.",
 civilizations:[
 {en:"Predynastic communities",ar:"مجتمعات ما قبل الأسرات",period:"Before c. 3100 BCE",detail:"The wider Nile Valley supported farming communities, regional exchange and emerging political centres before the formation of the Egyptian state.",arDetail:"شهد وادي النيل مجتمعات زراعية وتبادلًا إقليميًا ومراكز سياسية ناشئة قبل تشكّل الدولة المصرية."},
 {en:"Old Kingdom Egypt",ar:"مصر في الدولة القديمة",period:"c. 2686–2181 BCE",detail:"The Fourth Dynasty transformed Giza into a royal funerary landscape through pyramid complexes, temples, boat pits and elite cemeteries.",arDetail:"حوّلت الأسرة الرابعة الجيزة إلى مشهد جنائزي ملكي عبر مجمعات الأهرامات والمعابد وحفر المراكب ومقابر كبار المسؤولين."},
 {en:"Later Egyptian periods",ar:"العصور المصرية اللاحقة",period:"Middle Kingdom to Late Period",detail:"The plateau remained a place of memory, ritual activity, burial and restoration; monuments were visited and reused.",arDetail:"ظلت الهضبة مكانًا للذاكرة والطقوس والدفن والترميم، وزار الناس آثارها وأعادوا استخدام بعض منشآتها."}
 ],
 chronology:[
 {date:"c. 2600 BCE",en:"Construction of the major Fourth Dynasty pyramid complexes begins at Giza.",ar:"بدء إنشاء مجمعات الأهرامات الكبرى في الجيزة خلال الأسرة الرابعة."},
 {date:"c. 2580–2560 BCE",en:"The Great Pyramid is built for King Khufu.",ar:"تشييد الهرم الأكبر للملك خوفو."},
 {date:"c.  mid-26th century BCE",en:"The pyramid complex of Khafre and the Great Sphinx take shape.",ar:"تشكّل مجمع خفرع وأبو الهول العظيم."},
 {date:"c. 25th century BCE",en:"Menkaure’s pyramid complex completes the principal royal pyramid group.",ar:"اكتمال المجموعة الرئيسية للأهرامات الملكية بهرم منقرع."},
 {date:"19th century CE onward",en:"Modern archaeological recording and conservation reshape how the plateau is studied and protected.",ar:"تطوّر التوثيق الأثري الحديث وأعمال الحماية والترميم."}
 ],
 conflicts:[
 {name:"End of the Old Kingdom",ar:"نهاية الدولة القديمة",date:"After c. 2181 BCE",detail:"Political decentralization and changing royal power affected Egypt’s institutions. This was a broad historical transition, not a single battle at Giza.",arDetail:"أثّر تراجع المركزية وتغيّر السلطة الملكية في مؤسسات مصر. كان تحولًا تاريخيًا واسعًا وليس معركة واحدة في الجيزة."},
 {name:"Modern pressures and conservation",ar:"الضغوط الحديثة والحماية",date:"19th–21st centuries",detail:"Urban expansion, tourism pressure, environmental change and infrastructure projects have created continuing conservation challenges.",arDetail:"أوجد التوسع العمراني وضغط السياحة والتغير البيئي ومشاريع البنية التحتية تحديات مستمرة للحفاظ على الموقع."}
 ],
 heritage:[
 {en:"Pyramid complexes",ar:"مجمعات الأهرامات",detail:"Each royal complex included more than a pyramid: associated temples, causeways, subsidiary pyramids and service spaces.",arDetail:"لم يتكوّن كل مجمع ملكي من الهرم وحده، بل شمل معابد وطرقًا صاعدة وأهرامات فرعية ومنشآت خدمية."},
 {en:"The Great Sphinx",ar:"أبو الهول العظيم",detail:"A monumental sculpture with a lion’s body and royal human head, integrated into the Giza landscape.",arDetail:"تمثال ضخم بجسم أسد ورأس ملكي بشري، يشكّل جزءًا من المشهد الأثري للجيزة."},
 {en:"Workers’ settlements and cemeteries",ar:"مساكن العمال والمقابر",detail:"Archaeology reveals organized labour, food supply, administration and communities involved in pyramid construction.",arDetail:"تكشف الآثار عن تنظيم العمل والإمداد الغذائي والإدارة والمجتمعات المشاركة في بناء الأهرامات."}
 ],
 dailyLife:[
 {en:"Food and labour",ar:"الغذاء والعمل",detail:"Evidence from settlements and administrative remains points to organized provisioning, skilled craftspeople and rotating work teams.",arDetail:"تشير بقايا المستوطنات والإدارة إلى توفير منظم للغذاء وحرفيين مهرة وفرق عمل متناوبة."},
 {en:"Belief and kingship",ar:"المعتقد والملكية",detail:"Royal funerary architecture expressed ideas about kingship, divine order and the ruler’s continued existence after death.",arDetail:"عبّرت العمارة الجنائزية الملكية عن مفاهيم الحكم والنظام الإلهي واستمرار وجود الملك بعد الموت."}
 ],
 sources:[{label:"UNESCO · Memphis and its Necropolis",url:"https://whc.unesco.org/en/list/86/"},{label:"Harvard Giza Project",url:"https://giza.fas.harvard.edu/"},{label:"The Metropolitan Museum of Art · Egyptian art",url:"https://www.metmuseum.org/toah/hd/egyp/hd_egyp.htm"}]
},
{
 id:"petra",name:"Petra",ar:"البتراء",region:"Asia · Jordan",period:"Nabataean period to present",coordinates:"30.3285° N, 35.4444° E",
 overview:"Petra grew into a major Nabataean centre where routes linking Arabia, the Levant, Egypt and the Mediterranean converged. Its famous rock-cut façades are only one part of a wider landscape of tombs, sanctuaries, water systems, streets, agricultural terraces and settlement areas. The city’s history includes Nabataean state formation, Roman annexation, late antique change and later periods of reduced urban activity.",
 arOverview:"نشأت البتراء مركزًا مهمًا للأنباط عند تقاطع طرق ربطت الجزيرة العربية وبلاد الشام ومصر والبحر المتوسط. الواجهات المنحوتة في الصخر جزء من مشهد أوسع يضم المقابر والمعابد وأنظمة المياه والشوارع والمدرجات الزراعية ومناطق السكن. مرّت المدينة بتكوين الدولة النبطية ثم الضم الروماني وتحولات العصور المتأخرة وتراجع النشاط الحضري لاحقًا.",
 civilizations:[
 {en:"Edomite and regional communities",ar:"الأدوميون والمجتمعات الإقليمية",period:"Iron Age",detail:"The region had a long history of settlement and exchange before Petra became the Nabataean capital.",arDetail:"عرفت المنطقة الاستيطان والتبادل قبل أن تصبح البتراء عاصمة نبطية."},
 {en:"Nabataean Kingdom",ar:"المملكة النبطية",period:"c. 4th century BCE–106 CE",detail:"The Nabataeans built a kingdom whose wealth drew on caravan commerce, local agriculture, hydraulic engineering and diplomacy.",arDetail:"أسس الأنباط مملكة اعتمدت قوتها على تجارة القوافل والزراعة المحلية والهندسة المائية والدبلوماسية."},
 {en:"Roman Arabia and Byzantine periods",ar:"العربية الرومانية والعصر البيزنطي",period:"106–7th century CE",detail:"After Roman annexation, Petra remained part of the provincial network; churches and later buildings show changing religious and civic life.",arDetail:"بعد الضم الروماني بقيت البتراء ضمن شبكة الإقليم، وتكشف الكنائس والمباني اللاحقة عن تغير الحياة الدينية والمدنية."}
 ],
 chronology:[
 {date:"4th century BCE",en:"Nabataean presence and the development of Petra as a major centre.",ar:"بروز الحضور النبطي وتطور البتراء مركزًا مهمًا."},
 {date:"1st century BCE–1st century CE",en:"Monumental tomb façades, sanctuaries and water infrastructure expand.",ar:"توسع المقابر الضخمة والمعابد والبنية المائية."},
 {date:"106 CE",en:"Rome annexes the Nabataean kingdom and creates the province of Arabia.",ar:"ضمّت روما المملكة النبطية وأنشأت ولاية العربية."},
 {date:"4th–6th centuries CE",en:"Christian institutions and new urban uses appear in the city.",ar:"ظهور مؤسسات مسيحية واستخدامات عمرانية جديدة."},
 {date:"1985",en:"Petra is inscribed on the UNESCO World Heritage List.",ar:"إدراج البتراء على قائمة التراث العالمي لليونسكو."}
 ],
 conflicts:[
 {name:"Roman annexation",ar:"الضم الروماني",date:"106 CE",detail:"The Nabataean kingdom was incorporated into the Roman Empire under Trajan. The transition changed political administration but did not erase Petra’s regional importance overnight.",arDetail:"أُلحقت المملكة النبطية بالإمبراطورية الرومانية في عهد تراجان. غيّر ذلك الإدارة السياسية دون أن ينهي أهمية البتراء فورًا."},
 {name:"Earthquakes and urban change",ar:"الزلازل والتحول العمراني",date:"4th–8th centuries CE",detail:"Earthquakes, including a major event in 363 CE, damaged parts of the city. Economic and regional shifts also contributed to changing settlement patterns.",arDetail:"ألحقت الزلازل، ومنها زلزال كبير سنة 363م، أضرارًا بأجزاء من المدينة، وأسهمت التحولات الاقتصادية والإقليمية في تغير أنماط السكن."}
 ],
 heritage:[
 {en:"Al-Khazneh",ar:"الخزنة",detail:"A celebrated rock-cut monumental façade whose original function is generally understood as a royal tomb, not a literal treasury.",arDetail:"واجهة أثرية شهيرة منحوتة في الصخر، ويُرجّح أن وظيفتها الأصلية كانت مقبرة ملكية وليست خزنة أموال."},
 {en:"The Siq and urban approach",ar:"السيق ومدخل المدينة",detail:"A narrow natural corridor that frames the approach to the city and carries evidence of Nabataean water management.",arDetail:"ممر طبيعي ضيق يشكّل مدخل المدينة، وتظهر فيه شواهد على إدارة المياه النبطية."},
 {en:"Water engineering",ar:"الهندسة المائية",detail:"Channels, pipes, cisterns and dams helped manage scarce water in an arid environment.",arDetail:"ساعدت القنوات والأنابيب والصهاريج والسدود في إدارة المياه النادرة في بيئة جافة."}
 ],
 dailyLife:[
 {en:"Caravan commerce",ar:"تجارة القوافل",detail:"Petra’s position connected incense, aromatics and other goods moving between southern Arabia, the Mediterranean and inland markets.",arDetail:"ربط موقع البتراء تجارة البخور والمواد العطرية وسلعًا أخرى بين جنوب الجزيرة العربية والبحر المتوسط والأسواق الداخلية."},
 {en:"Multilingual society",ar:"مجتمع متعدد اللغات",detail:"Inscriptions and material culture point to contact among Nabataean, Aramaic, Greek, Latin and other cultural traditions.",arDetail:"تشير النقوش واللقى إلى تواصل بين تقاليد نبطية وآرامية ويونانية ولاتينية وثقافات أخرى."}
 ],
 sources:[{label:"UNESCO · Petra",url:"https://whc.unesco.org/en/list/326/"},{label:"The Petra Archaeological Park",url:"https://visitpetra.jo/"},{label:"The Metropolitan Museum of Art · The Nabataeans",url:"https://www.metmuseum.org/toah/hd/naba/hd_naba.htm"}]
},
{
 id:"babylon",name:"Babylon",ar:"بابل",region:"Asia · Mesopotamia / Iraq",period:"Early second millennium BCE to late antiquity",coordinates:"32.5364° N, 44.4208° E",
 overview:"Babylon became one of the most influential cities of ancient Mesopotamia. Its political fortunes changed repeatedly, from an early Old Babylonian kingdom to a major imperial capital under the Neo-Babylonian dynasty. The city’s history is documented through cuneiform tablets, monumental architecture, administrative records and later classical accounts, which must be read critically.",
 arOverview:"أصبحت بابل من أكثر مدن بلاد الرافدين تأثيرًا. تبدلت مكانتها السياسية مرارًا، من مملكة بابلية قديمة إلى عاصمة إمبراطورية كبرى في العصر البابلي الحديث. يوثق تاريخها آلاف الألواح المسمارية والعمارة الضخمة والسجلات الإدارية والروايات الكلاسيكية اللاحقة التي ينبغي قراءتها نقديًا.",
 civilizations:[
 {en:"Old Babylonian kingdom",ar:"مملكة بابل القديمة",period:"c. 1894–1595 BCE",detail:"Babylon rose under dynasties that consolidated power in southern Mesopotamia; Hammurabi became its best-known ruler.",arDetail:"برزت بابل في ظل سلالات عززت السلطة في جنوب بلاد الرافدين، وكان حمورابي أشهر حكامها."},
 {en:"Kassite and later dynasties",ar:"الكاشيون والسلالات اللاحقة",period:"After c. 1595 BCE",detail:"Babylon remained an important political and religious centre through changing dynasties and shifting regional powers.",arDetail:"حافظت بابل على أهميتها السياسية والدينية عبر سلالات متعاقبة وتوازنات إقليمية متغيرة."},
 {en:"Neo-Babylonian Empire",ar:"الإمبراطورية البابلية الحديثة",period:"626–539 BCE",detail:"The city was renewed as an imperial capital under Nabopolassar and Nebuchadnezzar II.",arDetail:"تجددت المدينة عاصمة إمبراطورية في عهد نبوبلاصر ونبوخذ نصر الثاني."}
 ],
 chronology:[
 {date:"c. 1894 BCE",en:"A dynasty establishes Babylon as a growing political centre.",ar:"تأسيس سلالة جعلت بابل مركزًا سياسيًا صاعدًا."},
 {date:"18th century BCE",en:"Hammurabi rules and issues the famous law collection.",ar:"حكم حمورابي وارتبط اسمه بمجموعة القوانين الشهيرة."},
 {date:"626 BCE",en:"Nabopolassar begins the Neo-Babylonian dynasty.",ar:"بداية حكم نبوبلاصر والسلالة البابلية الحديثة."},
 {date:"605–562 BCE",en:"Nebuchadnezzar II expands and monumentalizes the city.",ar:"توسيع المدينة وإقامة منشآتها الضخمة في عهد نبوخذ نصر الثاني."},
 {date:"539 BCE",en:"Cyrus II captures Babylon; it becomes part of the Achaemenid Empire.",ar:"استولى كورش الثاني على بابل وأصبحت ضمن الإمبراطورية الأخمينية."}
 ],
 conflicts:[
 {name:"Hittite raid",ar:"الغارة الحيثية",date:"c. 1595 BCE",detail:"A Hittite campaign under Mursili I contributed to the end of the First Babylonian Dynasty; the political aftermath included the rise of Kassite rule.",arDetail:"أسهمت حملة حثية بقيادة مورشيلي الأول في نهاية سلالة بابل الأولى، وتبع ذلك صعود الحكم الكاشي."},
 {name:"Assyrian domination and revolts",ar:"الهيمنة الآشورية والتمردات",date:"8th–7th centuries BCE",detail:"Babylon experienced repeated interventions and rebellions within the struggle between Babylonian and Assyrian powers.",arDetail:"شهدت بابل تدخلات وتمردات متكررة ضمن الصراع بين القوى البابلية والآشورية."},
 {name:"Persian conquest",ar:"الفتح الفارسي",date:"539 BCE",detail:"Cyrus II took Babylon and incorporated it into the Achaemenid imperial system.",arDetail:"استولى كورش الثاني على بابل وضمها إلى النظام الإمبراطوري الأخميني."}
 ],
 heritage:[
 {en:"Ishtar Gate",ar:"بوابة عشتار",detail:"A glazed-brick ceremonial gate decorated with animal figures; major surviving elements are displayed in Berlin, while the original site remains in Iraq.",arDetail:"بوابة احتفالية من الآجر المزجج زُينت بأشكال حيوانية؛ تُعرض أجزاء كبيرة منها في برلين بينما يقع الموقع الأصلي في العراق."},
 {en:"Processional Way",ar:"طريق الموكب",detail:"A ceremonial route associated with Babylon’s monumental urban and religious landscape.",arDetail:"طريق احتفالي ارتبط بالمشهد العمراني والديني الضخم لبابل."},
 {en:"Ziggurat tradition",ar:"تقليد الزقورات",detail:"Temple towers were central to Mesopotamian sacred landscapes; the Etemenanki complex is linked with Babylon’s religious identity.",arDetail:"كانت الأبراج المعبدية عنصرًا أساسيًا في المشهد المقدس لبلاد الرافدين، وارتبط مجمع إيتيمينانكي بهوية بابل الدينية."}
 ],
 dailyLife:[
 {en:"Scholarship and astronomy",ar:"العلم والفلك",detail:"Babylonian scholars developed sophisticated mathematical astronomy and maintained long observational traditions.",arDetail:"طور علماء بابل فلكًا رياضيًا متقدمًا وحافظوا على تقاليد رصد طويلة."},
 {en:"Administration and trade",ar:"الإدارة والتجارة",detail:"Cuneiform archives document land, taxation, labour, credit, trade and temple economies.",arDetail:"توثق الأرشيفات المسمارية الأراضي والضرائب والعمل والائتمان والتجارة واقتصاد المعابد."}
 ],
 sources:[{label:"UNESCO · Babylon",url:"https://whc.unesco.org/en/list/278/"},{label:"The British Museum · Mesopotamia",url:"https://www.britishmuseum.org/collection/galleries/mesopotamia"},{label:"Louvre · Near Eastern Antiquities",url:"https://www.louvre.fr/en/departments/near-eastern-antiquities"}]
},
{
 id:"jericho",name:"Jericho / Tell es-Sultan",ar:"أريحا / تل السلطان",region:"Asia · Jordan Valley",period:"Neolithic to present",coordinates:"31.8611° N, 35.4619° E",
 overview:"Tell es-Sultan, beside modern Jericho, preserves a deep sequence of settlement in the Jordan Valley. Neolithic communities built substantial architecture and managed food production long before urban states emerged. The site should not be reduced to one biblical episode: its archaeological record spans many millennia and multiple cultural phases.",
 arOverview:"يحفظ تل السلطان بجوار أريحا الحديثة تسلسلًا عميقًا للاستيطان في غور الأردن. بنت مجتمعات العصر الحجري الحديث منشآت كبيرة ونظمت إنتاج الغذاء قبل ظهور الدول والمدن بوقت طويل. لا يصح اختزال الموقع في رواية دينية واحدة؛ فسجله الأثري يمتد آلاف السنين ومراحل ثقافية متعددة.",
 civilizations:[
 {en:"Pre-Pottery Neolithic communities",ar:"مجتمعات العصر الحجري الحديث ما قبل الفخار",period:"c. 10th–7th millennia BCE",detail:"Early communities built houses, communal structures and fortification-like features while cultivating plants and managing animals.",arDetail:"بنت المجتمعات المبكرة مساكن ومنشآت جماعية وعناصر دفاعية، مع زراعة النباتات وإدارة الحيوانات."},
 {en:"Pottery Neolithic and Bronze Age societies",ar:"مجتمعات العصر الحجري الحديث الفخاري والبرونزي",period:"7th–2nd millennia BCE",detail:"Settlement patterns changed repeatedly, with phases of rebuilding, abandonment and renewed occupation.",arDetail:"تغيرت أنماط الاستيطان مرارًا، وشهد الموقع مراحل بناء وترك ثم عودة للسكن."},
 {en:"Later historical Jericho",ar:"أريحا في العصور التاريخية",period:"Iron Age to modern era",detail:"The oasis and surrounding valley remained important for agriculture, routes and settlement across successive periods.",arDetail:"ظلت الواحة والغور المحيط بها مهمين للزراعة والطرق والاستيطان عبر عصور متعاقبة."}
 ],
 chronology:[
 {date:"c. 10,000 BCE",en:"Early settlement develops at the oasis of Jericho.",ar:"تطور الاستيطان المبكر في واحة أريحا."},
 {date:"9th millennium BCE",en:"Monumental stone tower and associated settlement features are constructed.",ar:"بناء البرج الحجري الضخم ومنشآت استيطانية مرتبطة به."},
 {date:"7th–4th millennia BCE",en:"Repeated cultural phases reshape the settlement.",ar:"مراحل ثقافية متعاقبة تعيد تشكيل المستوطنة."},
 {date:"3rd–2nd millennia BCE",en:"Bronze Age occupation and regional connections expand and change.",ar:"تطور الاستيطان في العصر البرونزي والصلات الإقليمية وتغيرها."},
 {date:"2023",en:"Ancient Jericho / Tell es-Sultan is inscribed on the UNESCO World Heritage List.",ar:"إدراج أريحا القديمة / تل السلطان على قائمة التراث العالمي."}
 ],
 conflicts:[
 {name:"Regional Bronze Age upheavals",ar:"اضطرابات العصر البرونزي الإقليمية",date:"2nd millennium BCE",detail:"The wider southern Levant experienced changing city-state alliances, Egyptian influence and episodes of destruction and rebuilding. The causes and chronology vary by site and should not be assigned to one event without evidence.",arDetail:"شهد جنوب بلاد الشام تحولات في تحالفات المدن ونفوذًا مصريًا ومراحل دمار وإعادة بناء. تختلف الأسباب والتواريخ من موقع لآخر ولا يجوز نسبتها إلى حدث واحد دون دليل."}
 ],
 heritage:[
 {en:"Neolithic tower",ar:"البرج الحجري من العصر الحجري الحديث",detail:"A remarkable early monumental structure whose function and social meaning remain subjects of archaeological discussion.",arDetail:"منشأة ضخمة مبكرة لافتة، وما زالت وظيفتها ودلالتها الاجتماعية موضوعًا للنقاش الأثري."},
 {en:"Fortifications and settlement layers",ar:"التحصينات وطبقات الاستيطان",detail:"Successive walls, buildings and occupation layers reveal how communities adapted to the oasis environment.",arDetail:"تكشف الجدران والمباني وطبقات السكن المتعاقبة كيفية تكيف المجتمعات مع بيئة الواحة."}
 ],
 dailyLife:[
 {en:"Early farming",ar:"الزراعة المبكرة",detail:"Plant cultivation, storage and animal management were central to the transformation of life in the Neolithic settlement.",arDetail:"كانت زراعة النباتات والتخزين وإدارة الحيوانات عناصر أساسية في تحول الحياة بالمستوطنة النيوليتية."},
 {en:"Oasis economy",ar:"اقتصاد الواحة",detail:"Water, fertile soils and the Jordan Valley route supported successive communities and agricultural systems.",arDetail:"دعمت المياه والتربة الخصبة وطريق غور الأردن مجتمعات متعاقبة ونظمًا زراعية."}
 ],
 sources:[{label:"UNESCO · Ancient Jericho / Tell es-Sultan",url:"https://whc.unesco.org/en/list/1687/"},{label:"UNESCO World Heritage Centre",url:"https://whc.unesco.org/"},{label:"Palestinian Department of Antiquities and Cultural Heritage",url:"https://www.mota.ps/"}]
},
{
 id:"rome",name:"Rome",ar:"روما",region:"Europe · Italy",period:"Iron Age to present",coordinates:"41.8902° N, 12.4922° E",
 overview:"Rome developed from settlements in central Italy into the capital of a republic and a vast empire, then became a major centre of the medieval and modern Christian world and the capital of modern Italy. Its landscape is layered: monuments, roads, churches, domestic buildings and infrastructure belong to different political and social systems.",
 arOverview:"تطورت روما من مستوطنات في وسط إيطاليا إلى عاصمة جمهورية وإمبراطورية واسعة، ثم مركز مهم للعالم المسيحي في العصور الوسطى والحديثة وعاصمة إيطاليا المعاصرة. مشهدها التاريخي متعدد الطبقات؛ فالمعالم والطرق والكنائس والمساكن والبنية التحتية تنتمي إلى أنظمة سياسية واجتماعية مختلفة.",
 civilizations:[
 {en:"Early Rome and Roman Kingdom",ar:"روما المبكرة والعهد الملكي",period:"1st millennium BCE",detail:"Archaeology shows gradual urban development from communities on the hills of Rome.",arDetail:"تكشف الآثار عن تطور حضري تدريجي لمجتمعات تركزت على تلال روما."},
 {en:"Roman Republic",ar:"الجمهورية الرومانية",period:"509–27 BCE (traditional dates)",detail:"Republican institutions, expansion in Italy and Mediterranean warfare transformed Rome into a major power.",arDetail:"حوّلت المؤسسات الجمهورية والتوسع في إيطاليا والحروب المتوسطية روما إلى قوة كبرى."},
 {en:"Roman Empire and late antiquity",ar:"الإمبراطورية الرومانية والعصور القديمة المتأخرة",period:"27 BCE onward",detail:"Imperial government, urban building, legal systems and Christianity reshaped the city and its wider world.",arDetail:"أعادت الإدارة الإمبراطورية والعمران والقانون والمسيحية تشكيل المدينة والعالم المحيط بها."}
 ],
 chronology:[
 {date:"8th century BCE",en:"Traditional foundation era; archaeological settlement predates the later legend.",ar:"العصر التقليدي لتأسيس المدينة؛ والاستيطان الأثري أقدم من الرواية اللاحقة."},
 {date:"509 BCE",en:"Traditional date for the beginning of the Roman Republic.",ar:"التاريخ التقليدي لبداية الجمهورية الرومانية."},
 {date:"27 BCE",en:"Augustus becomes the first Roman emperor in the conventional periodization.",ar:"بداية عهد أغسطس بوصفه أول إمبراطور روماني وفق التقسيم الشائع."},
 {date:"4th century CE",en:"Christian imperial patronage and monumental churches transform Rome.",ar:"غيّر دعم الأباطرة للمسيحية وبناء الكنائس الضخمة ملامح روما."},
 {date:"1871",en:"Rome becomes the capital of the Kingdom of Italy.",ar:"أصبحت روما عاصمة مملكة إيطاليا."}
 ],
 conflicts:[
 {name:"Punic Wars",ar:"الحروب البونية",date:"264–146 BCE",detail:"A series of wars with Carthage reshaped Mediterranean power and ended with Roman destruction of Carthage in 146 BCE.",arDetail:"أعادت سلسلة الحروب مع قرطاج تشكيل ميزان القوة في المتوسط وانتهت بتدمير قرطاج سنة 146 ق.م."},
 {name:"Civil wars of the late Republic",ar:"الحروب الأهلية في أواخر الجمهورية",date:"1st century BCE",detail:"Competing generals and political factions destabilized republican institutions and preceded the imperial system.",arDetail:"زعزعت صراعات القادة والفصائل السياسية مؤسسات الجمهورية ومهدت للنظام الإمبراطوري."},
 {name:"Sack of Rome",ar:"نهب روما",date:"410 CE and 455 CE",detail:"The city was sacked by Visigothic forces in 410 and Vandal forces in 455, events that symbolized pressures on the western empire.",arDetail:"تعرضت المدينة للنهب على يد القوط الغربيين سنة 410 والوندال سنة 455، وأصبحت هذه الأحداث رمزًا لضغوط الإمبراطورية الغربية."}
 ],
 heritage:[
 {en:"Colosseum",ar:"الكولوسيوم",detail:"An imperial amphitheatre used for public spectacles and a major symbol of Roman engineering and power.",arDetail:"مدرج إمبراطوري للعروض العامة، وأحد أبرز رموز الهندسة والسلطة الرومانية."},
 {en:"Roman Forum",ar:"المنتدى الروماني",detail:"A civic, political, religious and commercial centre whose buildings accumulated over centuries.",arDetail:"مركز مدني وسياسي وديني وتجاري تراكمت مبانيه عبر قرون."},
 {en:"Pantheon",ar:"البانثيون",detail:"A remarkably preserved Roman building whose concrete dome remains an architectural landmark.",arDetail:"مبنى روماني محفوظ بصورة لافتة، وتظل قبته الخرسانية علامة معمارية بارزة."}
 ],
 dailyLife:[
 {en:"Water and infrastructure",ar:"المياه والبنية التحتية",detail:"Aqueducts, baths, sewers, roads and ports connected the city and supported a large urban population.",arDetail:"ربطت القنوات المائية والحمامات والمجاري والطرق والموانئ المدينة ودعمت سكانها."},
 {en:"Social hierarchy",ar:"التراتب الاجتماعي",detail:"Citizenship, legal status, wealth, gender and enslavement shaped access to power and everyday opportunities.",arDetail:"أثرت المواطنة والوضع القانوني والثروة والنوع الاجتماعي والاستعباد في فرص الناس ومكانتهم."}
 ],
 sources:[{label:"UNESCO · Historic Centre of Rome",url:"https://whc.unesco.org/en/list/91/"},{label:"The British Museum · Roman Empire",url:"https://www.britishmuseum.org/collection/galleries/roman-empire"},{label:"Musei Capitolini",url:"https://www.museicapitolini.org/en"}]
},
{
 id:"athens",name:"Athens",ar:"أثينا",region:"Europe · Greece",period:"Bronze Age to present",coordinates:"37.9715° N, 23.7257° E",
 overview:"Athens was shaped by Bronze Age communities, archaic political change, classical democracy and empire, Hellenistic kingdoms, Roman rule, Byzantine Christianity, Ottoman administration and the modern Greek state. The Acropolis is central to its global image, but the city’s history also belongs to its neighbourhoods, ports, roads and changing civic institutions.",
 arOverview:"تشكل تاريخ أثينا عبر مجتمعات العصر البرونزي والتحولات السياسية القديمة والديمقراطية والإمبراطورية الكلاسيكية والممالك الهلنستية والحكم الروماني والمسيحية البيزنطية والإدارة العثمانية والدولة اليونانية الحديثة. الأكروبوليس أشهر رموزها، لكن تاريخها يشمل الأحياء والموانئ والطرق والمؤسسات المدنية المتغيرة.",
 civilizations:[
 {en:"Mycenaean and Archaic Athens",ar:"أثينا الميسينية والقديمة",period:"2nd millennium–6th century BCE",detail:"Early fortified settlement and later reforms laid foundations for the classical polis.",arDetail:"وضعت المستوطنة المحصنة المبكرة والإصلاحات اللاحقة أسس المدينة-الدولة الكلاسيكية."},
 {en:"Classical Athens",ar:"أثينا الكلاسيكية",period:"5th–4th centuries BCE",detail:"Democratic institutions, drama, philosophy, architecture and maritime power made Athens influential across the Aegean.",arDetail:"جعلت المؤسسات الديمقراطية والمسرح والفلسفة والعمارة والقوة البحرية أثينا مؤثرة في بحر إيجه."},
 {en:"Hellenistic, Roman and Byzantine Athens",ar:"أثينا الهلنستية والرومانية والبيزنطية",period:"323 BCE–1453 CE",detail:"The city’s role changed under successive powers while retaining cultural and religious significance.",arDetail:"تغير دور المدينة تحت قوى متعاقبة مع استمرار أهميتها الثقافية والدينية."}
 ],
 chronology:[
 {date:"c. 1200 BCE",en:"Late Bronze Age transformations affect the settlement.",ar:"تحولات أواخر العصر البرونزي تؤثر في المستوطنة."},
 {date:"508/507 BCE",en:"Reforms associated with Cleisthenes reorganize Athenian political institutions.",ar:"إصلاحات كليسثينيس تعيد تنظيم المؤسسات السياسية الأثينية."},
 {date:"5th century BCE",en:"The Acropolis monuments are built during Athens’ classical flourishing.",ar:"إنشاء معالم الأكروبوليس خلال ازدهار أثينا الكلاسيكية."},
 {date:"431–404 BCE",en:"The Peloponnesian War ends Athenian imperial dominance.",ar:"الحرب البيلوبونيسية تنهي الهيمنة الإمبراطورية الأثينية."},
 {date:"1834",en:"Athens becomes the capital of the modern Greek state.",ar:"أصبحت أثينا عاصمة الدولة اليونانية الحديثة."}
 ],
 conflicts:[
 {name:"Persian Wars",ar:"الحروب الفارسية",date:"Early 5th century BCE",detail:"Persian invasions and Greek resistance shaped Athenian power and the later Delian League.",arDetail:"شكّلت الحملات الفارسية والمقاومة اليونانية قوة أثينا والرابطة الديلية لاحقًا."},
 {name:"Peloponnesian War",ar:"الحرب البيلوبونيسية",date:"431–404 BCE",detail:"The prolonged conflict between Athens and Sparta with their allies weakened the Greek city-state system.",arDetail:"أضعف الصراع الطويل بين أثينا وإسبرطة وحلفائهما نظام المدن اليونانية."},
 {name:"Ottoman conquest",ar:"الفتح العثماني",date:"1456 CE",detail:"Athens came under Ottoman rule, entering a long period of political and demographic change.",arDetail:"دخلت أثينا الحكم العثماني ومرحلة طويلة من التغير السياسي والسكاني."}
 ],
 heritage:[
 {en:"Parthenon",ar:"البارثينون",detail:"A temple dedicated to Athena, built in the 5th century BCE and repeatedly reused and altered.",arDetail:"معبد مخصص لأثينا شُيّد في القرن الخامس ق.م وأعيد استخدامه وتغييره مرارًا."},
 {en:"Agora",ar:"الأغورا",detail:"The civic heart of ancient Athens, associated with assembly, commerce, law and public life.",arDetail:"القلب المدني لأثينا القديمة، وارتبط بالتجمع والتجارة والقانون والحياة العامة."},
 {en:"Theatre of Dionysus",ar:"مسرح ديونيسوس",detail:"A key setting for the development and performance of ancient Greek drama.",arDetail:"موقع أساسي لتطور المسرح الإغريقي القديم وعروضه."}
 ],
 dailyLife:[
 {en:"Citizenship and exclusion",ar:"المواطنة والإقصاء",detail:"Athenian democracy involved citizen participation but excluded women, enslaved people and resident foreigners from political citizenship.",arDetail:"أتاحت الديمقراطية مشاركة المواطنين الذكور، لكنها استبعدت النساء والمستعبدين والأجانب المقيمين من المواطنة السياسية."},
 {en:"The maritime economy",ar:"الاقتصاد البحري",detail:"The port of Piraeus, trade, silver mining and naval power supported Athens’ influence.",arDetail:"دعم ميناء بيرايوس والتجارة ومناجم الفضة والقوة البحرية نفوذ أثينا."}
 ],
 sources:[{label:"UNESCO · Acropolis of Athens",url:"https://whc.unesco.org/en/list/404/"},{label:"Acropolis Museum",url:"https://www.theacropolismuseum.gr/en"},{label:"The British Museum · Ancient Greece",url:"https://www.britishmuseum.org/collection/galleries/greece-ancient"}]
},
{
 id:"baghdad",name:"Baghdad",ar:"بغداد",region:"Asia · Iraq",period:"762 CE to present",coordinates:"33.3152° N, 44.3661° E",
 overview:"Founded by the Abbasid caliph al-Mansur in 762 CE, Baghdad became a major imperial capital and a centre of scholarship, commerce, administration and translation. Its history includes Abbasid court culture, the devastating Mongol conquest of 1258, later regional dynasties, Ottoman rule and the modern Iraqi state.",
 arOverview:"أسس الخليفة العباسي أبو جعفر المنصور بغداد سنة 762م، فأصبحت عاصمة إمبراطورية ومركزًا للعلم والتجارة والإدارة والترجمة. يشمل تاريخها الثقافة العباسية وسقوطها المدمر بيد المغول سنة 1258، ثم السلالات الإقليمية والحكم العثماني والدولة العراقية الحديثة.",
 civilizations:[
 {en:"Abbasid Caliphate",ar:"الخلافة العباسية",period:"762–1258 CE (Baghdad as capital)",detail:"Baghdad grew into a vast city and a centre of administration, intellectual exchange and long-distance trade.",arDetail:"نمت بغداد مدينة واسعة ومركزًا للإدارة والتبادل الفكري والتجارة البعيدة."},
 {en:"Post-Abbasid dynasties",ar:"السلالات التي تلت العباسيين",period:"13th–16th centuries",detail:"Ilkhanid, Jalayirid and other powers shaped the city after the Mongol conquest.",arDetail:"أثرت قوى إيلخانية وجلايرية وغيرها في المدينة بعد الغزو المغولي."},
 {en:"Ottoman and modern Iraq",ar:"العهد العثماني والعراق الحديث",period:"16th century–present",detail:"Baghdad remained a provincial centre and later became the capital of modern Iraq.",arDetail:"بقيت بغداد مركزًا إقليميًا ثم أصبحت عاصمة العراق الحديث."}
 ],
 chronology:[
 {date:"762 CE",en:"Al-Mansur establishes the Round City of Baghdad.",ar:"تأسيس مدينة بغداد المدورة على يد أبي جعفر المنصور."},
 {date:"8th–10th centuries",en:"Baghdad becomes a major centre of translation, scholarship and trade.",ar:"تحول بغداد إلى مركز كبير للترجمة والعلم والتجارة."},
 {date:"1258",en:"Mongol forces capture Baghdad and end Abbasid political rule in the city.",ar:"استولى المغول على بغداد وانتهى الحكم العباسي السياسي فيها."},
 {date:"1534",en:"Baghdad comes under Ottoman rule.",ar:"دخلت بغداد الحكم العثماني."},
 {date:"1921",en:"Baghdad becomes the capital of the Kingdom of Iraq.",ar:"أصبحت بغداد عاصمة المملكة العراقية."}
 ],
 conflicts:[
 {name:"Mongol siege and conquest",ar:"الحصار والغزو المغولي",date:"1258 CE",detail:"The Mongol capture brought the Abbasid caliphate in Baghdad to an end and caused immense destruction and loss. Exact casualty figures in medieval accounts are disputed and should not be repeated as settled fact.",arDetail:"أنهى الاستيلاء المغولي الخلافة العباسية في بغداد وأحدث دمارًا وخسائر هائلة. أرقام الضحايا في الروايات الوسيطة محل خلاف ولا ينبغي تقديمها كحقائق محسومة."},
 {name:"Ottoman–Safavid struggles",ar:"الصراع العثماني الصفوي",date:"16th–17th centuries",detail:"Baghdad changed hands during regional imperial conflicts, reflecting its strategic position in Mesopotamia.",arDetail:"انتقلت بغداد بين القوى خلال الصراعات الإمبراطورية الإقليمية، بسبب موقعها الاستراتيجي في بلاد الرافدين."},
 {name:"Modern wars and upheaval",ar:"الحروب والاضطرابات الحديثة",date:"20th–21st centuries",detail:"The city has experienced coups, war, sanctions, invasion and prolonged instability, each affecting its people, institutions and built heritage.",arDetail:"شهدت المدينة انقلابات وحروبًا وعقوبات وغزوًا واضطرابات طويلة أثرت في سكانها ومؤسساتها وتراثها العمراني."}
 ],
 heritage:[
 {en:"Round City plan",ar:"مخطط المدينة المدورة",detail:"The original Abbasid foundation was planned around a central palace and mosque, with gates connecting the capital to major routes.",arDetail:"خُططت العاصمة العباسية الأصلية حول قصر ومسجد مركزيين، وبوابات تربطها بالطرق الكبرى."},
 {en:"Mustansiriya Madrasa",ar:"المدرسة المستنصرية",detail:"A major educational institution founded in the 13th century and an important surviving monument of medieval Baghdad.",arDetail:"مؤسسة تعليمية كبرى تأسست في القرن الثالث عشر، ومن أبرز آثار بغداد الوسيطة الباقية."},
 {en:"Abbasid Palace",ar:"القصر العباسي",detail:"A surviving architectural complex associated with the later Abbasid period in Baghdad.",arDetail:"مجمع معماري باقٍ يرتبط بالفترة العباسية المتأخرة في بغداد."}
 ],
 dailyLife:[
 {en:"Libraries and learning",ar:"المكتبات والتعليم",detail:"Scholars worked across medicine, mathematics, astronomy, philosophy, geography and translation, supported by courts, patrons and scholarly networks.",arDetail:"عمل العلماء في الطب والرياضيات والفلك والفلسفة والجغرافيا والترجمة بدعم البلاط والرعاة وشبكات العلماء."},
 {en:"Markets and river trade",ar:"الأسواق والتجارة النهرية",detail:"The Tigris connected Baghdad to river transport, crafts, markets and regional commercial networks.",arDetail:"ربط نهر دجلة بغداد بالنقل النهري والحرف والأسواق وشبكات التجارة الإقليمية."}
 ],
 sources:[{label:"Encyclopaedia Britannica · Baghdad",url:"https://www.britannica.com/place/Baghdad"},{label:"The Metropolitan Museum of Art · Art of the Islamic World",url:"https://www.metmuseum.org/toah/hd/orna/hd_orna.htm"},{label:"UNESCO · Historic Baghdad resources",url:"https://www.unesco.org/en"}]
},
{
 id:"timbuktu",name:"Timbuktu",ar:"تمبكتو",region:"Africa · Mali",period:"Medieval to present",coordinates:"16.7666° N, 3.0026° W",
 overview:"Timbuktu developed at the edge of the Sahara as a meeting point between trans-Saharan trade, the Niger River region and networks of Islamic scholarship. Its mosques, manuscript collections and scholarly families testify to a rich intellectual history. The city’s fortunes changed with shifting empires, trade routes, colonial rule and modern conflict.",
 arOverview:"تطورت تمبكتو على حافة الصحراء الكبرى ملتقى للتجارة العابرة للصحراء ومنطقة نهر النيجر وشبكات العلم الإسلامي. تشهد مساجدها ومجموعات مخطوطاتها والعائلات العلمية على تاريخ فكري غني. تغيرت أحوال المدينة مع تبدل الإمبراطوريات والطرق التجارية والاستعمار والصراعات الحديثة.",
 civilizations:[
 {en:"Mali Empire",ar:"إمبراطورية مالي",period:"13th–15th centuries",detail:"Timbuktu grew within the commercial and political sphere of Mali, benefiting from regional and long-distance exchange.",arDetail:"نمت تمبكتو ضمن المجال التجاري والسياسي لإمبراطورية مالي واستفادت من التبادل الإقليمي والبعيد."},
 {en:"Songhai Empire",ar:"إمبراطورية صنغاي",period:"15th–16th centuries",detail:"The city became a major centre under Songhai rulers, especially during the era of Askia Muhammad.",arDetail:"أصبحت المدينة مركزًا مهمًا في عهد حكام صنغاي، خصوصًا خلال عصر الأسكيا محمد."},
 {en:"Moroccan, Tuareg and later administrations",ar:"الإدارات المغربية والطوارقية واللاحقة",period:"1591 onward",detail:"The Moroccan invasion, local scholarly lineages and later colonial and national administrations reshaped the city.",arDetail:"أعاد الغزو المغربي والسلالات العلمية المحلية ثم الإدارات الاستعمارية والوطنية تشكيل المدينة."}
 ],
 chronology:[
 {date:"12th–13th centuries",en:"Timbuktu develops as a settlement and trading centre.",ar:"تطور تمبكتو مستوطنة ومركزًا تجاريًا."},
 {date:"14th century",en:"The city gains importance in Mali’s trans-Saharan networks.",ar:"اكتساب المدينة أهمية في شبكات مالي العابرة للصحراء."},
 {date:"15th–16th centuries",en:"Scholarship and mosque institutions flourish under Songhai influence.",ar:"ازدهار العلم ومؤسسات المساجد في ظل نفوذ صنغاي."},
 {date:"1591",en:"Moroccan forces defeat Songhai power and occupy the region.",ar:"هزمت القوات المغربية قوة صنغاي وسيطرت على المنطقة."},
 {date:"2012",en:"Armed groups damage several historic mausoleums and religious sites.",ar:"تضررت أضرحة ومواقع دينية تاريخية على يد جماعات مسلحة."}
 ],
 conflicts:[
 {name:"Moroccan invasion",ar:"الغزو المغربي",date:"1591",detail:"The Saadi expedition defeated Songhai forces and transformed political authority across the Niger bend.",arDetail:"هزمت الحملة السعدية قوات صنغاي وغيّرت السلطة السياسية في منطقة منحنى النيجر."},
 {name:"Armed conflict and heritage destruction",ar:"الصراع المسلح وتدمير التراث",date:"2012",detail:"Several mausoleums and religious monuments were deliberately damaged. Their reconstruction later became a major heritage-restoration effort.",arDetail:"تعرضت أضرحة ومعالم دينية للتدمير المتعمد، وأصبحت إعادة بنائها لاحقًا مشروعًا مهمًا لصون التراث."}
 ],
 heritage:[
 {en:"Djinguereber Mosque",ar:"مسجد جينغاريبر",detail:"A major historic mosque associated with the city’s religious and scholarly identity.",arDetail:"مسجد تاريخي بارز ارتبط بالهوية الدينية والعلمية للمدينة."},
 {en:"Sankore Mosque and learning tradition",ar:"مسجد سانكوري والتقاليد التعليمية",detail:"Sankore is linked with scholarly networks and institutions that made Timbuktu renowned for learning.",arDetail:"ارتبط سانكوري بشبكات ومؤسسات علمية جعلت تمبكتو مشهورة بالتعلم."},
 {en:"Timbuktu manuscripts",ar:"مخطوطات تمبكتو",detail:"Private and institutional collections preserve works on law, theology, astronomy, medicine, history and poetry.",arDetail:"تحفظ مجموعات خاصة ومؤسسية مؤلفات في الفقه والعقيدة والفلك والطب والتاريخ والشعر."}
 ],
 dailyLife:[
 {en:"Caravan and river exchange",ar:"تجارة القوافل والنهر",detail:"Salt, gold, books and other goods moved through networks connecting the Sahara, Niger and wider regions.",arDetail:"تحرك الملح والذهب والكتب وسلع أخرى عبر شبكات ربطت الصحراء والنيجر ومناطق أوسع."},
 {en:"Manuscript culture",ar:"ثقافة المخطوطات",detail:"Families copied, collected, taught and transmitted manuscripts across generations.",arDetail:"نسخت العائلات المخطوطات وجمعتها ودرّستها ونقلتها عبر الأجيال."}
 ],
 sources:[{label:"UNESCO · Timbuktu",url:"https://whc.unesco.org/en/list/119/"},{label:"UNESCO · Manuscripts of Timbuktu",url:"https://www.unesco.org/en"},{label:"Hill Museum & Manuscript Library",url:"https://hmml.org/"}]
},
{
 id:"angkor",name:"Angkor",ar:"أنغكور",region:"Asia · Cambodia",period:"Khmer Empire, 9th–15th centuries",coordinates:"13.4125° N, 103.8670° E",
 overview:"Angkor was the urban and ceremonial heart of the Khmer Empire. It was not a single temple but an extensive landscape of capitals, reservoirs, canals, roads, settlements and sacred architecture. Its development depended on sophisticated water management and changing relationships between kingship, religion, agriculture and regional trade.",
 arOverview:"كانت أنغكور القلب العمراني والاحتفالي لإمبراطورية الخمير. لم تكن معبدًا واحدًا، بل مشهدًا واسعًا من العواصم والخزانات والقنوات والطرق والمستوطنات والعمارة المقدسة. اعتمد تطورها على إدارة متقدمة للمياه وعلاقات متغيرة بين الملكية والدين والزراعة والتجارة الإقليمية.",
 civilizations:[
 {en:"Early Khmer polities",ar:"الكيانات الخميرية المبكرة",period:"Before 802 CE",detail:"Earlier political centres and religious traditions prepared the way for the Angkorian state.",arDetail:"مهّدت المراكز السياسية والتقاليد الدينية الأقدم لقيام دولة أنغكور."},
 {en:"Angkorian Khmer Empire",ar:"إمبراطورية الخمير الأنغكورية",period:"802–15th century",detail:"A succession of rulers built capitals and temples and organized extensive hydraulic and agricultural landscapes.",arDetail:"أنشأ ملوك متعاقبون عواصم ومعابد ونظموا مشاهد مائية وزراعية واسعة."},
 {en:"Post-Angkorian Cambodia",ar:"كمبوديا ما بعد أنغكور",period:"15th century onward",detail:"Political centres shifted southward, while Angkor remained a sacred and remembered landscape.",arDetail:"انتقلت المراكز السياسية جنوبًا، بينما بقيت أنغكور مشهدًا مقدسًا ومحفوظًا في الذاكرة."}
 ],
 chronology:[
 {date:"802 CE",en:"Jayavarman II is associated with the foundation of the Angkorian kingship.",ar:"ارتباط جيافارمان الثاني بتأسيس الملكية الأنغكورية."},
 {date:"Early 12th century",en:"Suryavarman II commissions Angkor Wat.",ar:"تكليف سوريافارمان الثاني ببناء أنغكور وات."},
 {date:"Late 12th century",en:"Jayavarman VII builds major monuments including Bayon and infrastructure.",ar:"إنشاء جيافارمان السابع معالم كبرى منها بايون وبنية تحتية."},
 {date:"14th–15th centuries",en:"Political, environmental and regional changes reshape the Angkorian centre.",ar:"تحولات سياسية وبيئية وإقليمية تعيد تشكيل مركز أنغكور."},
 {date:"1992",en:"Angkor is inscribed on the UNESCO World Heritage List.",ar:"إدراج أنغكور على قائمة التراث العالمي."}
 ],
 conflicts:[
 {name:"Champa–Khmer conflicts",ar:"الصراعات بين تشامبا والخمير",date:"12th century",detail:"Rivalry and warfare with Champa affected the Khmer court; Jayavarman VII’s reign followed a major Cham attack on Angkor.",arDetail:"أثرت المنافسة والحروب مع تشامبا في البلاط الخميري، وجاء عهد جيافارمان السابع بعد هجوم تشامي كبير على أنغكور."},
 {name:"Ayutthaya–Angkor conflicts",ar:"الصراعات مع أيوثايا",date:"14th–15th centuries",detail:"Regional warfare and shifting power contributed to the relocation of political centres, alongside environmental and economic factors.",arDetail:"أسهمت الحروب الإقليمية وتغير موازين القوة في انتقال المراكز السياسية إلى جانب عوامل بيئية واقتصادية."}
 ],
 heritage:[
 {en:"Angkor Wat",ar:"أنغكور وات",detail:"A vast temple complex originally dedicated to Vishnu and later used as a Buddhist sacred site.",arDetail:"مجمع معبدي ضخم خُصص أولًا لفيشنو ثم أصبح موقعًا مقدسًا بوذيًا."},
 {en:"Bayon",ar:"بايون",detail:"The state temple at Angkor Thom, known for towers bearing large carved faces and extensive reliefs.",arDetail:"معبد الدولة في أنغكور ثوم، يشتهر بأبراجه ذات الوجوه المنحوتة والنقوش البارزة."},
 {en:"Barays and canals",ar:"الخزانات والقنوات",detail:"Large reservoirs and water channels formed part of an engineered landscape supporting settlement and agriculture.",arDetail:"شكّلت الخزانات والقنوات المائية مشهدًا هندسيًا دعم الاستيطان والزراعة."}
 ],
 dailyLife:[
 {en:"Water and rice agriculture",ar:"المياه وزراعة الأرز",detail:"Seasonal water storage, canals and local irrigation supported dense populations and agricultural production.",arDetail:"دعمت خزانات المياه الموسمية والقنوات والري المحلي السكان الكثيفين والإنتاج الزراعي."},
 {en:"Religion and kingship",ar:"الدين والملكية",detail:"Hindu and Buddhist traditions shaped temples, royal legitimacy, ritual calendars and artistic programmes.",arDetail:"شكّلت التقاليد الهندوسية والبوذية المعابد وشرعية الحكم والطقوس والفنون."}
 ],
 sources:[{label:"UNESCO · Angkor",url:"https://whc.unesco.org/en/list/668/"},{label:"APSARA National Authority",url:"https://apsaraauthority.gov.kh/"},{label:"The Metropolitan Museum of Art · Southeast Asian art",url:"https://www.metmuseum.org/toah/hd/angk/hd_angk.htm"}]
},
{
 id:"machu",name:"Machu Picchu",ar:"ماتشو بيتشو",region:"Americas · Peru",period:"Inca period, 15th century onward",coordinates:"13.1631° S, 72.5450° W",
 overview:"Machu Picchu is an Inca royal and ceremonial landscape in the Andes, built in a dramatic mountain setting above the Urubamba valley. Its architecture integrates terraces, drainage, water channels, plazas and finely fitted stone buildings. It should be understood within the wider Inca road system and imperial organization, not as an isolated lost city.",
 arOverview:"ماتشو بيتشو مشهد ملكي واحتفالي للإنكا في جبال الأنديز، أُنشئ في بيئة جبلية فوق وادي أوروبامبا. تدمج عمارته المصاطب وأنظمة التصريف وقنوات المياه والساحات والمباني الحجرية الدقيقة. ينبغي فهمه ضمن شبكة طرق الإنكا وتنظيم الإمبراطورية، لا كمدينة ضائعة معزولة.",
 civilizations:[
 {en:"Andean societies before the Inca",ar:"مجتمعات الأنديز قبل الإنكا",period:"Before the 15th century",detail:"Long-standing Andean agricultural, architectural and exchange traditions preceded Inca expansion.",arDetail:"سبقت التوسع الإنكي تقاليد زراعية ومعمارية وتجارية عريقة في الأنديز."},
 {en:"Inca Empire",ar:"إمبراطورية الإنكا",period:"15th–16th centuries",detail:"Machu Picchu is commonly associated with the royal period of Pachacuti and the imperial landscape of Tawantinsuyu.",arDetail:"ترتبط ماتشو بيتشو عادة بالعصر الملكي لباتشاكوتي والمشهد الإمبراطوري لتاوانتينسويو."},
 {en:"Spanish colonial and modern periods",ar:"العهد الاستعماري الإسباني والعصر الحديث",period:"16th century onward",detail:"The site’s local history continued after Spanish conquest, while international archaeological attention grew in the 20th century.",arDetail:"استمر التاريخ المحلي للموقع بعد الغزو الإسباني، ثم ازداد الاهتمام الأثري الدولي في القرن العشرين."}
 ],
 chronology:[
 {date:"c. 1450",en:"Construction and use of the royal estate during the Inca period.",ar:"إنشاء واستخدام المنشأة الملكية خلال عصر الإنكا."},
 {date:"1530s",en:"Spanish conquest transforms the Inca imperial order across the Andes.",ar:"الغزو الإسباني يغيّر النظام الإمبراطوري للإنكا في الأنديز."},
 {date:"1911",en:"Hiram Bingham publicizes the site internationally; local knowledge and presence predate this expedition.",ar:"اشتهر الموقع عالميًا عبر بعثة هيرام بينغهام، مع أن المعرفة والحضور المحليين سبقاها."},
 {date:"1983",en:"Machu Picchu is inscribed on the UNESCO World Heritage List.",ar:"إدراج ماتشو بيتشو على قائمة التراث العالمي."}
 ],
 conflicts:[
 {name:"Spanish conquest of the Inca Empire",ar:"الغزو الإسباني لإمبراطورية الإنكا",date:"1530s–1572",detail:"Spanish campaigns, alliances with Indigenous rivals, epidemic disease and civil conflict dismantled the Inca imperial state. The exact relationship between conquest and the abandonment of Machu Picchu remains nuanced.",arDetail:"فككت الحملات الإسبانية وتحالفاتها مع خصوم الإنكا والأوبئة والصراعات الداخلية الدولة الإمبراطورية. وتظل العلاقة الدقيقة بين الغزو وهجر ماتشو بيتشو مسألة تاريخية مركبة."}
 ],
 heritage:[
 {en:"Royal residential and ceremonial sector",ar:"القطاع السكني والاحتفالي الملكي",detail:"Buildings and plazas indicate differentiated uses for elite residence, ceremony and administration.",arDetail:"تشير المباني والساحات إلى استخدامات متمايزة للسكن النخبوي والاحتفالات والإدارة."},
 {en:"Agricultural terraces",ar:"المصاطب الزراعية",detail:"Terraces stabilized steep slopes, supported cultivation and helped manage water and erosion.",arDetail:"ثبّتت المصاطب المنحدرات الشديدة ودعمت الزراعة وساعدت في إدارة المياه والتعرية."},
 {en:"Intihuatana and sacred landscape",ar:"إنتيهواتانا والمشهد المقدس",detail:"Ritual features connect the built site to surrounding mountains and Inca understandings of sacred geography.",arDetail:"تربط العناصر الطقسية الموقع بالجبال المحيطة ومفاهيم الإنكا للجغرافيا المقدسة."}
 ],
 dailyLife:[
 {en:"Food and provisioning",ar:"الغذاء والإمداد",detail:"The estate depended on agricultural production and wider imperial networks that moved people and goods.",arDetail:"اعتمدت المنشأة على الإنتاج الزراعي وشبكات الإمبراطورية التي نقلت الناس والسلع."},
 {en:"Stonework and engineering",ar:"البناء الحجري والهندسة",detail:"Precisely fitted stonework, drainage and mountain adaptation reveal skilled labour and planning.",arDetail:"تكشف الأحجار المتقنة وأنظمة التصريف والتكيف مع الجبل عن مهارة العمال والتخطيط."}
 ],
 sources:[{label:"UNESCO · Historic Sanctuary of Machu Picchu",url:"https://whc.unesco.org/en/list/274/"},{label:"Ministerio de Cultura del Perú",url:"https://www.gob.pe/cultura"},{label:"The Metropolitan Museum of Art · The Inka",url:"https://www.metmuseum.org/toah/hd/inkas/hd_inkas.htm"}]
}
];

export function getHistoricalRecord(id: string) {
 return historicalRecords.find((record) => record.id === id);
}
