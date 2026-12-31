// Sicherheitsnetz: falls ein Skriptfehler auftritt, Ladebildschirm/Vorhang trotzdem entfernen
(function(){function unblock(){document.querySelectorAll("#loader").forEach(e=>e.remove());const c=document.getElementById("curtain");if(c)c.style.display="none";document.documentElement.classList.remove("lenis-stopped");if(window.lenis)try{lenis.start()}catch(e){}}
window.addEventListener("error",unblock);setTimeout(()=>{if(document.getElementById("loader"))unblock()},7000);})();
// Gemeinsames Verhalten aller Seiten: Sprache, Header, sanftes Scrollen, Seitenübergänge.
(function(){
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
window.$ = $; window.$$ = $$;
window.REDUCE = matchMedia("(prefers-reduced-motion: reduce)").matches;
window.MOTION = !!(window.gsap && window.ScrollTrigger) && !REDUCE;
window.LANG = localStorage.getItem("lang") || "de";
window.tr = o => o[LANG];
window.metaOf = p => LANG==="de" ? p.mde : p.men;
window.catOf = p => CATS[p.cat][LANG];

// ---------- Header + Footer markup (same on every page) ----------
const page = document.body.dataset.page;
const icon = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICONS = {
  moon: icon('<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/>'),
  sun: icon('<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4"/>'),
  down: icon('<path d="M7 10l5 5 5-5"/>'), menu: icon('<path d="M4 7h16M4 12h16M4 17h16"/>'), close: icon('<path d="M6 6l12 12M18 6L6 18"/>')
};
const FLAGS = {
  de: '<svg class="flag" viewBox="0 0 30 30" aria-hidden="true"><path d="M0 0h30v10H0z" fill="#111"/><path d="M0 10h30v10H0z" fill="#D00000"/><path d="M0 20h30v10H0z" fill="#FFCE00"/></svg>',
  en: '<svg class="flag" viewBox="15 0 30 30" aria-hidden="true"><path d="M0 0h60v30H0z" fill="#012169"/><path d="M0 0l60 30M60 0L0 30" stroke="#fff" stroke-width="6"/><path d="M0 0l60 30M60 0L0 30" stroke="#C8102E" stroke-width="2.4"/><path d="M30 0v30M0 15h60" stroke="#fff" stroke-width="10"/><path d="M30 0v30M0 15h60" stroke="#C8102E" stroke-width="6"/></svg>'
};
const PAGES = [["ueber.html","about","Über mich","About"],["portfolio.html","portfolio","Portfolio","Portfolio"],["projekte.html","projects","Projekte","Projects"],["automatisierung.html","auto","Automatisierung","Automation"],["kontakt.html","contact","Kontakt","Contact"]];
const isCur = k => page===k || (page==="project" && k==="projects");
const navLinks = PAGES.map(([href,k,de,en])=>`<a href="${href}" class="${isCur(k)?"cur":""}"${isCur(k)?' aria-current="page"':""} data-en="${en}">${de}</a>`).join("");
const langButtons = `<button type="button" data-lang="de">${FLAGS.de}Deutsch</button><button type="button" data-lang="en">${FLAGS.en}English</button>`;
const themeButton = `<button type="button" class="theme-btn" role="switch" aria-label="Dunkle Ansicht / Dark mode"><i></i>${ICONS.moon}${ICONS.sun}</button>`;
$("#hdr").innerHTML = `
  <a href="index.html" class="brand"><img src="bilder/logo-hell.png" alt=""><span>HANI EDLBI</span></a>
  <span class="here" id="here"></span>
  <nav>${navLinks}
    <button type="button" class="lang-btn" aria-label="Sprache / Language" aria-expanded="false" aria-controls="lang-menu">${FLAGS.de}${FLAGS.en}${ICONS.down}</button>
    ${themeButton}
    <button type="button" class="burger" aria-label="Menü / Menu" aria-expanded="false" aria-controls="menu">${ICONS.menu}</button>
  </nav>`;
// Sprachmenü und Handy-Menü liegen neben der Leiste (nicht darin), damit ihr Glas den Seiteninhalt spiegelt
document.body.insertAdjacentHTML("beforeend",`
  <div id="lang-menu" class="lg" role="group" aria-label="Sprache / Language" hidden>${langButtons}</div>
  <div id="menu-shade"></div>
  <aside id="menu" class="lg" role="dialog" aria-modal="true" aria-label="Menü / Menu" inert>
    <div class="menu-top"><button type="button" class="menu-close" aria-label="Menü schließen / Close menu">${ICONS.close}</button></div>
    <nav>${navLinks}</nav>
    <div class="menu-foot"><div class="flags" role="group" aria-label="Sprache / Language"><button type="button" data-lang="de" aria-label="Deutsch">${FLAGS.de}</button><button type="button" data-lang="en" aria-label="English">${FLAGS.en}</button></div>${themeButton}</div>
  </aside>`);
const f = $("#footer");
if(f) f.innerHTML = `
  <div class="marquee" id="marquee"><span data-en="New project? <em>Let's talk.</em>">Neues Projekt? <em>Sprechen wir.</em></span><span data-en="New project? <em>Let's talk.</em>">Neues Projekt? <em>Sprechen wir.</em></span></div>
  <div class="foot-grid">
    <div><div class="eyebrow-dark" data-en="Contact">Kontakt</div><a data-link="email" data-s="email" href="#"></a><a data-link="linkedin" href="#" target="_blank" rel="noopener">LinkedIn ↗</a><span data-s="location"></span></div>
    <div><div class="eyebrow-dark" data-en="Pages">Seiten</div><a href="ueber.html" data-en="About &amp; CV">Über mich &amp; Lebenslauf</a><a href="portfolio.html">Portfolio</a><a href="projekte.html" data-en="Projects">Projekte</a><a href="automatisierung.html" data-en="Automation">Automatisierung</a></div>
    <div><div class="eyebrow-dark" data-en="Downloads">Downloads</div><a href="#" data-link="cv" data-en="CV (PDF)">Lebenslauf (PDF)</a><a href="#" data-link="portfolio" data-en="Portfolio (PDF)">Portfolio (PDF)</a><span data-en="References on request">Zeugnisse auf Anfrage</span></div>
    <div class="foot-cta"><a href="kontakt.html" class="btn dark" data-en="Write me →">Schreib mir →</a></div>
  </div>
  <div class="foot"><span>© 2026 Hani Edlbi</span><span data-en="Built with care in Berlin">Mit Sorgfalt in Berlin gebaut</span></div>`;
document.body.insertAdjacentHTML("beforeend",`<div id="curtain"><img src="bilder/logo-hell.png" alt=""></div>${SITE.show_prototype_note===false?"":`<div class="proto-note" data-en="Prototype · images and text are placeholders">Prototyp · Bilder und Texte sind Platzhalter</div>`}`);

// ---------- Language ----------
// Werte aus data/site.json: S("intro") liefert intro_de oder intro_en
window.S = k => { const v = SITE[k+"_"+LANG] ?? SITE[k+"_de"] ?? SITE[k]; return v==null ? "" : v; };
const LINKS = { email:()=>SITE.email?"mailto:"+SITE.email:"", linkedin:()=>SITE.linkedin, cv:()=>img(SITE.cv_pdf), portfolio:()=>img(SITE.portfolio_pdf), github:()=>window.AUTODATA&&AUTODATA.github_url };
window.applyLang = function(){
  document.documentElement.lang = LANG;
  $$("[data-en]").forEach(el=>{ if(el.dataset.de===undefined) el.dataset.de = el.innerHTML; el.innerHTML = el.dataset[LANG]; });
  $$("[data-s]").forEach(el=>{ const v=S(el.dataset.s); if(v!=="") el.innerHTML=v; });
  $$("[data-link]").forEach(a=>{ const f=LINKS[a.dataset.link], v=f&&f();
    if(v){ a.href=v; a.classList.remove("missing"); if(/\.pdf$/i.test(v)) a.target="_blank"; } else { a.href="#"; a.classList.add("missing"); a.title=LANG==="de"?"Noch nicht hinterlegt":"Not added yet"; } });
  $$("[data-lang]").forEach(b=>{ b.classList.toggle("on", b.dataset.lang===LANG); b.setAttribute("aria-pressed", b.dataset.lang===LANG); });
  if(window.showHere) showHere();
};
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-lang]"); if(!b) return;
  LANG=b.dataset.lang; localStorage.setItem("lang",LANG);
  if(window.onLang) onLang();   // page re-renders its dynamic parts
  applyLang();
  if(window.ScrollTrigger) ScrollTrigger.refresh();
});

// ---------- Hell/Dunkel ----------
const root = document.documentElement;
const showTheme = () => $$(".theme-btn").forEach(b=>b.setAttribute("aria-checked", root.dataset.lg!=="hell"));
showTheme();
$$(".theme-btn").forEach(b=>b.addEventListener("click",()=>{
  const light = root.dataset.lg!=="hell";
  root.dataset.lg = light ? "hell" : "weiss";
  try{ localStorage.setItem("theme", light?"light":"dark"); }catch(e){}
  showTheme();
}));

// ---------- Sprachmenü (Flagge) ----------
const langBtn = $(".lang-btn"), langMenu = $("#lang-menu");
const openLang = on => {
  langMenu.hidden = !on; langBtn.setAttribute("aria-expanded", on);
  if(on){ const r=langBtn.getBoundingClientRect(); langMenu.style.top=(r.bottom+14)+"px"; langMenu.style.left=Math.max(12, Math.min(r.right-langMenu.offsetWidth, innerWidth-langMenu.offsetWidth-12))+"px"; }
};
langBtn.addEventListener("click",()=>openLang(langMenu.hidden));
document.addEventListener("click",e=>{ if(!langMenu.hidden && !e.target.closest(".lang-btn") && (!langMenu.contains(e.target) || e.target.closest("[data-lang]"))) openLang(false); });

// ---------- Handy-Menü (Seitenleiste) ----------
const menu = $("#menu"), burger = $(".burger");
const openMenu = on => {
  if(on === !menu.inert) return;
  menu.inert = !on; root.classList.toggle("menu-open", on); burger.setAttribute("aria-expanded", on);
  if(window.lenis) on ? lenis.stop() : lenis.start();
  (on ? $(".menu-close") : burger).focus({preventScroll:true});
};
burger.addEventListener("click",()=>openMenu(true));
$(".menu-close").addEventListener("click",()=>openMenu(false));
$("#menu-shade").addEventListener("click",()=>openMenu(false));
$$("#menu nav a").forEach(a=>a.addEventListener("click",e=>{ if(a.classList.contains("cur") && page!=="project"){ e.preventDefault(); e.stopPropagation(); openMenu(false); } }));
addEventListener("keydown",e=>{ if(e.key==="Escape"){ if(!langMenu.hidden){ openLang(false); langBtn.focus(); } openMenu(false); } });
addEventListener("resize",()=>{ openLang(false); if(innerWidth>960) openMenu(false); });
addEventListener("pageshow",e=>{ if(e.persisted) openMenu(false); });

// ---------- Aktueller Abschnitt in der kleinen Leiste (Handy) ----------
const SECTIONS = [["#hero","Start","Home"],["#welcome","Willkommen","Welcome"],["#fan","Projekte","Projects"],["#cats","Bereiche","Disciplines"],["#work","Projektindex","Project index"],["#stats","Zahlen","Figures"],["#about","Über mich","About"],["#footer","Kontakt","Contact"]];
window.showHere = function(){
  let t;
  if(page==="home"){ t=SECTIONS[0]; SECTIONS.forEach(s=>{ const el=$(s[0]); if(el && el.getBoundingClientRect().top < innerHeight*.45) t=s; }); t=[t[1],t[2]]; }
  else { const p=PAGES.find(x=>isCur(x[1])); t=p?[p[2],p[3]]:["",""]; }
  const v=t[LANG==="de"?0:1], h=$("#here"); if(h.textContent!==v) h.textContent=v;
};

// ---------- Filterleiste (Handy): gewählten Filter ins Bild rücken ----------
const centerFilter = smooth => { const f=$(".filters"), b=f&&f.querySelector(".on"); if(b && f.scrollWidth>f.clientWidth) f.scrollTo({left:b.offsetLeft-(f.clientWidth-b.offsetWidth)/2, behavior:smooth&&!REDUCE?"smooth":"auto"}); };
document.addEventListener("click",e=>{ if(e.target.closest(".filters button")) centerFilter(true); });
addEventListener("load",()=>centerFilter(false));

// ---------- Smooth scroll ----------
if(MOTION && window.Lenis){
  gsap.registerPlugin(ScrollTrigger);
  window.lenis = new Lenis({lerp:.085, smoothWheel:true});
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add(t=>lenis.raf(t*1000));
  gsap.ticker.lagSmoothing(0);
} else if(window.ScrollTrigger){ gsap.registerPlugin(ScrollTrigger); }
window.scrollToEl = sel => { const el = typeof sel==="string" ? document.querySelector(sel) : sel; if(!el) return;
  if(window.lenis) lenis.scrollTo(el,{duration:1.6}); else el.scrollIntoView({behavior:"smooth"}); };

// ---------- Header hide/show ----------
let lastY=0;
addEventListener("scroll",()=>{
  const y=scrollY, h=$("#hdr"), solidAt = document.body.dataset.solid==="always" ? -1 : innerHeight*.8;
  h.classList.toggle("solid", y > solidAt);
  h.classList.toggle("away", y > 60); showHere();
  h.classList.toggle("hide", y>lastY && y>innerHeight*.5);
  lastY=y;
},{passive:true});
if(document.body.dataset.solid==="always") $("#hdr").classList.add("solid");

// ---------- Page hero intro (inner pages) ----------
window.heroIntro = function(){
  if(!MOTION) return;
  gsap.set(".ph .row>span",{yPercent:110});
  gsap.timeline({delay:.45})
   .from(".ph .bgimg img",{scale:1.3,duration:2.2,ease:"expo.out"},0)
   .to(".ph .row>span",{yPercent:0,stagger:.12,duration:1.2,ease:"expo.out"},.2)
   .from(".ph .ph-sub, .ph .eyebrow",{opacity:0,y:20,duration:.8},.7);
  gsap.to(".ph .bgimg",{yPercent:18,ease:"none",scrollTrigger:{trigger:".ph",start:"top top",end:"bottom top",scrub:true}});
};

// ---------- Links: same-page anchors scroll smoothly, other pages get a curtain transition ----------
document.addEventListener("click",e=>{
  const a=e.target.closest("a[href]"); if(!a || e.ctrlKey || e.metaKey || a.target==="_blank") return;
  const href=a.getAttribute("href"); if(href==="#") { e.preventDefault(); return; }
  const url=new URL(href, location.href);
  if(url.pathname===location.pathname && url.hash){ e.preventDefault(); scrollToEl(url.hash); return; }
  if(url.protocol.startsWith("http") && url.host!==location.host) return;
  e.preventDefault();
  leave(url.href);
});
window.leave = function(href){
  if(!MOTION){ location.href=href; return; }
  gsap.fromTo("#curtain",{yPercent:100,visibility:"visible"},{yPercent:0,duration:.75,ease:"expo.inOut",onComplete:()=>location.href=href});
};
// arriving: curtain lifts (index has its own loader instead)
window.arrive = function(after){
  const cu=$("#curtain");
  if(!MOTION){ cu.style.visibility="hidden"; after && after(); return; }
  gsap.set(cu,{visibility:"visible",yPercent:0});
  gsap.to(cu,{yPercent:-100,duration:1,ease:"expo.inOut",delay:.15,onComplete:()=>{cu.style.visibility="hidden";}});
  if(after) gsap.delayedCall(.55, after);
};
// back/forward cache: make sure the curtain is not left covering the page
addEventListener("pageshow",e=>{ if(e.persisted && window.gsap){ gsap.set("#curtain",{visibility:"hidden"}); } });

// ---------- Generic scroll reveals ----------
window.revealAll = function(){
  if(!MOTION) return;
  gsap.utils.toArray("[data-reveal]").forEach(el=>{
    gsap.from(el,{y:50,opacity:0,duration:1.1,ease:"power3.out",scrollTrigger:{trigger:el,start:"top 90%"}});
  });
  gsap.utils.toArray(".clip.parallax").forEach(cl=>{
    gsap.fromTo(cl,{clipPath:"inset(18% 12% 18% 12% round 6px)"},{clipPath:"inset(0% 0% 0% 0% round 6px)",ease:"none",scrollTrigger:{trigger:cl,start:"top 95%",end:"top 35%",scrub:true}});
    const im=cl.querySelector("img"); if(im) gsap.fromTo(im,{yPercent:-12},{yPercent:0,ease:"none",scrollTrigger:{trigger:cl,start:"top bottom",end:"bottom top",scrub:true}});
  });
  // footer marquee, speeds up with scroll velocity
  if($("#marquee")){
    const mq=gsap.to("#marquee span",{xPercent:-100,repeat:-1,duration:18,ease:"none"});
    ScrollTrigger.create({trigger:"#footer",start:"top bottom",end:"bottom top",onUpdate:s=>{ gsap.to(mq,{timeScale:1+Math.abs(s.getVelocity()/600),duration:.2,overwrite:true}); gsap.to(mq,{timeScale:1,duration:1,delay:.2}); }});
  }
  addEventListener("load",()=>ScrollTrigger.refresh());
};
})();
