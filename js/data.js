// Alle Projektdaten an einer Stelle. "[…]" = fehlt noch, bitte nachliefern.
window.CATS = {
  bim:    {de:"BIM & Planung", en:"BIM & Planning", sde:"Bestandsmodelle, Ausführungsplanung, Automatisierung.", sen:"As-built models, construction documents, automation.", img:"karten/01-ubahnhof-studentenstadt.jpg"},
  entwurf:{de:"Entwurf & Wettbewerb", en:"Design & Competition", sde:"Konzeptstudien und internationale Wettbewerbe.", sen:"Concept studies and international competitions.", img:"karten/06-das-hochhaus.jpg"},
  vis:    {de:"Visualisierung", en:"Visualisation", sde:"Renderings und Animationen für Doha, Lusail und Riyadh.", sen:"Renderings and animations for Doha, Lusail and Riyadh.", img:"karten/10-waterfront-hotel.jpg"},
  auto:   {de:"BIM-Automatisierung", en:"BIM Automation", sde:"Eigene Skripte und Tools, die Planungsprozesse beschleunigen.", sen:"Custom scripts and tools that speed up planning workflows.", img:"karten/04-bim-cad-automatisierung.jpg"},
  modell: {de:"Modellbau", en:"Physical Models", sde:"Handgefertigte Architekturmodelle.", sen:"Hand-made architectural models.", img:"karten/17-architekturmodelle.jpg"}
};
// id, Bereich, Titel DE, Titel EN, Kurzinfo DE, Kurzinfo EN, Software, Anzahl Bilder, Ort, Jahr, Büro/Rahmen
window.P = [
 ["01-ubahnhof-studentenstadt","bim","U-Bahnhof Studentenstadt","Studentenstadt Metro Station","BIM-Bestandsmodell · LPH 1–2","BIM as-built model · HOAI 1–2",["Revit","ReCap Pro","AutoLISP"],5,"München","2024–2026","Schmidt & Pütz, Berlin"],
 ["02-berlin-hbf-entwaesserung","bim","Berlin Hbf – Entwässerung","Berlin Hbf – Drainage","Ausführungsplanung & AVA · LPH 5–6","Construction docs & tendering · HOAI 5–6",["AutoCAD","ORCA AVA","DIN 276"],4,"Berlin","2024–2026","Schmidt & Pütz, Berlin"],
 ["03-stadion-telavi","bim","Stadion Telavi","Telavi Stadium","BIM-Koordination & Tragwerksmodell","BIM coordination & structural model",["Revit","Archicad"],4,"Telavi, Georgien","[…]","Freelance"],
 ["04-bim-cad-automatisierung","auto","BIM/CAD-Automatisierung","BIM/CAD Automation","Eigene Skripte für Modellprüfung & Zeichnungsprozesse","Custom scripts for model checks & drafting",["pyRevit","AutoLISP","Python"],4,"Berlin","2024–2026","Schmidt & Pütz, Berlin"],
 ["05-parametrische-revit-familien","bim","Parametrische Revit-Familien","Parametric Revit Families","Fenster & Tisch · verschachtelte Komponenten","Window & table · nested components",["Revit"],2,"[…]","[…]","[…]"],
 ["06-das-hochhaus","entwurf","Das Hochhaus","The High-Rise","16-geschossiges Wohn- & Gewerbehochhaus · Konzeptstudie","16-storey mixed-use tower · concept study",["Revit","AutoCAD","Photoshop"],4,"[…]","[…]","[…]"],
 ["07-the-office","entwurf","The Office","The Office","Bürogebäude mit Glasfassade · Konzeptstudie","Office building with glass façade · concept study",["Revit","AutoCAD","Photoshop"],3,"[…]","[…]","[…]"],
 ["08-preston-kulturzentrum","entwurf","Preston Kulturzentrum","Preston Cultural Centre","Internationaler RIBA-Wettbewerb","International RIBA competition",["Revit"],3,"Preston, GB","2021","RIBA-Wettbewerb"],
 ["09-roshen-mall","vis","Roshen Mall","Roshen Mall","Visualisierung Einkaufszentrum","Shopping mall visualisation",["3ds Max","V-Ray","Photoshop"],3,"Riyadh, KSA","2021","Plustudios (London)"],
 ["10-waterfront-hotel","vis","Waterfront Hotel","Waterfront Hotel","Hotelturm · 32 Etagen","Hotel tower · 32 floors",["3ds Max","V-Ray","AutoCAD"],3,"Doha, Katar","2021","Plustudios (London)"],
 ["11-markhiya-villa","vis","Markhiya Villa","Markhiya Villa","Villa · Exterieur-Visualisierung","Villa · exterior visualisation",["3ds Max","V-Ray"],2,"Doha, Katar","2022","Plustudios (London)"],
 ["12-lusail-plaza-towers","vis","Lusail Plaza Towers","Lusail Plaza Towers","Hochhausensemble · Visualisierung","High-rise ensemble · visualisation",["Revit","3ds Max"],2,"Lusail, Katar","2020","Core Studios (Dubai)"],
 ["13-mall-of-qatar","vis","Mall of Qatar","Mall of Qatar","Visualisierung & Animation","Visualisation & animation",["3ds Max","Animation"],2,"Doha, Katar","2020","Core Studios (Dubai)"],
 ["14-hia-qatar-airport","vis","Hamad International Airport","Hamad International Airport","Erweiterung · Visualisierung & Animation","Expansion · visualisation & animation",["3ds Max","Animation"],2,"Doha, Katar","2019","Core Studios (Dubai)"],
 ["15-weitere-werke","vis","Weitere Visualisierungen","Further Visualisations","Shams Al Riyadh · Cloud7 Tower · Shams Al Arous · Lusail Arcade","Shams Al Riyadh · Cloud7 Tower · Shams Al Arous · Lusail Arcade",["3ds Max","V-Ray"],1,"Katar & KSA","[…]","[…]"],
 ["16-lusail-wohnwagen","entwurf","Lusail Wohnwagen","Lusail Caravan","Wettbewerb · Exterieur & Interieur","Competition · exterior & interior",["3ds Max","V-Ray"],3,"Doha, Katar","2021","Wettbewerb"],
 ["17-architekturmodelle","modell","Architekturmodelle","Architectural Models","ADAA Motors, Eisenfabrik, Courtyard, Hauptquartier","Four physical models",["Modellbau","3ds Max","Illustrator"],4,"Damaskus, Syrien","2018","[…]"]
].map(a=>({id:a[0],no:a[0].slice(0,2),cat:a[1],de:a[2],en:a[3],mde:a[4],men:a[5],tags:a[6],ort:a[8],jahr:a[9],buero:a[10],
  cover:"bilder/karten/"+a[0]+".jpg", images:Array.from({length:a[7]},(_,k)=>"bilder/projektseiten/"+a[0]+"-"+(k+1)+".jpg"), desc_de:"",desc_en:"",role_de:"",role_en:"",area:""}));

// Auf der echten Seite (http/https) kommen die Projekte aus data/projects.json – diese Datei bearbeitet Pages CMS.
// Lokal per Doppelklick (file://) gilt die Liste oben als Ersatz.
window.img = s => (s||"").replace(/^\//,"");
if(location.protocol.startsWith("http")){
  try{
    const x=new XMLHttpRequest(); x.open("GET","data/projects.json?v="+Date.now(),false); x.send();
    if(x.status===200){
      const d=JSON.parse(x.responseText).projects||[];
      if(d.length) window.P=d.map((q,i)=>({id:q.id||("p"+i),no:String(i+1).padStart(2,"0"),cat:q.cat||"bim",de:q.title_de||q.title_en||"",en:q.title_en||q.title_de||"",
        mde:q.meta_de||"",men:q.meta_en||q.meta_de||"",tags:q.tags||[],ort:q.ort||"[…]",jahr:q.jahr||"[…]",buero:q.buero||"[…]",
        cover:q.cover||"",images:q.images||[],desc_de:q.desc_de||"",desc_en:q.desc_en||"",role_de:q.role_de||"",role_en:q.role_en||"",area:q.area||""}));
    }
  }catch(e){ console.warn("projects.json not loaded, using built-in list",e); }
}

window.CV = [
 {t:"11.2024 – 02.2026", de:"Architekt", en:"Architect", org:"Schmidt & Pütz Planungsgesellschaft mbH · Berlin",
  dde:"Ausführungsplanung (LPH 5) und AVA (LPH 6) für die Entwässerungssanierung am Berliner Hauptbahnhof; BIM-Bestandsmodell des U-Bahnhofs Studentenstadt München aus ca. 100 Mio. Laserscan-Punkten; rund 120 AutoLISP-Skripte zur Automatisierung.",
  den:"Construction documents (HOAI 5) and tendering (HOAI 6) for the drainage renovation at Berlin Central Station; BIM as-built model of Munich's Studentenstadt station from ~100 million laser-scan points; around 120 AutoLISP scripts for automation."},
 {t:"02.2021 – 02.2022", de:"Architekt", en:"Architect", org:"Plustudios · London",
  dde:"Zeichnungen, 3D-Modelle und V-Ray-Renderings für über 15 Architektur- und Innenarchitekturprojekte.",
  den:"Drawings, 3D models and V-Ray renderings for more than 15 architecture and interior projects."},
 {t:"10.2018 – 09.2020", de:"Junior Architekt", en:"Junior Architect", org:"Core Studios · Dubai",
  dde:"Design Development für Projekte in Doha, Lusail und Riyadh; technische Zeichnungen, Walkthrough-Animationen und Renderings.",
  den:"Design development for projects in Doha, Lusail and Riyadh; technical drawings, walkthrough animations and renderings."},
 {t:"10.2011 – 03.2019", de:"Bachelor of Architecture", en:"Bachelor of Architecture", org:"Universität Damaskus",
  dde:"Abschluss von der ZAB anerkannt. Bachelorarbeit: Sportstadt entlang einer Autobahn mit Stadion, Hotel und Freiräumen.",
  den:"Degree recognised by the German ZAB. Thesis: a sports city along a motorway with stadium, hotel and public spaces."}
];
window.COURSES = [
 {t:"2026", de:"BIM-Koordinator · openBIM, Solibri, Dalux", en:"BIM Coordinator · openBIM, Solibri, Dalux", org:"Alfatraining, Berlin"},
 {t:"2026", de:"Kostenermittlung, AVA und HOAI", en:"Cost planning, tendering and HOAI", org:"Alfatraining, Berlin"},
 {t:"2024", de:"Deutsch C1 Berufssprachkurs", en:"German C1 professional language course", org:"BW Bildungswelt, Berlin"},
 {t:"2023", de:"BIM-Modeler Revit", en:"BIM Modeler Revit", org:"WBS Training, Berlin"}
];
window.SKILLS = [
 {de:"BIM / CAD", en:"BIM / CAD", v:"Revit · Archicad · Navisworks · Solibri · AutoCAD · ReCap Pro"},
 {de:"Normen & Methoden", en:"Standards & methods", v:"DIN 276 · DIN 277 · WoFlV · BKI · openBIM (IFC, BCF, IDS) · AIA / BAP · HOAI"},
 {de:"3D & Visualisierung", en:"3D & visualisation", v:"3ds Max · V-Ray · SketchUp"},
 {de:"Grafik & Layout", en:"Graphics & layout", v:"Photoshop · Illustrator · InDesign"},
 {de:"Automatisierung & Daten", en:"Automation & data", v:"AutoLISP · pyRevit · Excel · ORCA AVA"},
 {de:"Sprachen", en:"Languages", v:"Deutsch C1 · English C1 · العربية"}
];

// Automatisierung: Fallstudien (aus dem Lebenslauf; Zahlen bitte prüfen)
window.AUTO = [
 {id:"autolisp", img:"projektseiten/04-bim-cad-automatisierung-1.jpg", tools:["AutoLISP","AutoCAD","Excel"], k:"−30 %",
  de:{t:"AutoCAD-Skriptbibliothek", kl:"weniger manuelle Bearbeitungszeit", p:"Wiederkehrende Zeichenarbeiten (Layer bereinigen, Blöcke ersetzen, Daten nach Excel exportieren) kosteten bei rund 60 Ausführungsplänen viel Zeit.", l:"Rund 120 eigene AutoLISP-Skripte, die diese Schritte automatisch erledigen.", r:"Ca. 30 % weniger manuelle Bearbeitungszeit, einheitlichere Pläne."},
  en:{t:"AutoCAD script library", kl:"less manual editing time", p:"Repetitive drafting work (cleaning layers, replacing blocks, exporting data to Excel) took a lot of time across about 60 construction drawings.", l:"Around 120 custom AutoLISP scripts that do these steps automatically.", r:"About 30% less manual editing time and more consistent drawings."}},
 {id:"nhn", img:"projektseiten/04-bim-cad-automatisierung-2.jpg", tools:["Python","ReCap Pro","Revit"], k:"−40 %",
  de:{t:"Höhensysteme NHN/NN umrechnen", kl:"schnellerer Abgleich", p:"Punktwolken aus 3D-Laserscans und historische Pläne aus den 1960ern nutzten unterschiedliche Höhensysteme.", l:"Eigene Skripte rechnen Höhen zwischen NHN und NN automatisch um.", r:"Abgleichzeit um ca. 40 % reduziert."},
  en:{t:"Converting NHN/NN height systems", kl:"faster alignment", p:"Point clouds from 3D laser scans and historic plans from the 1960s used different height systems.", l:"Custom scripts convert heights between NHN and NN automatically.", r:"Alignment time cut by about 40%."}},
 {id:"pyrevit", img:"projektseiten/04-bim-cad-automatisierung-3.jpg", tools:["pyRevit","Python","Revit"], k:"[…]",
  de:{t:"Modellprüfung mit pyRevit", kl:"[Ergebnis ergänzen]", p:"[Welches Problem gab es bei der Modellprüfung?]", l:"[Was macht dein pyRevit-Tool?]", r:"[Welche Zeit oder Fehler spart es?]"},
  en:{t:"Model checking with pyRevit", kl:"[add result]", p:"[What was the problem with model checking?]", l:"[What does your pyRevit tool do?]", r:"[How much time or how many errors does it save?]"}}
];
