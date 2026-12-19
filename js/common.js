// Sicherheitsnetz: falls ein Skriptfehler auftritt, Ladebildschirm/Vorhang trotzdem entfernen
(function(){function unblock(){document.querySelectorAll("#loader").forEach(e=>e.remove());const c=document.getElementById("curtain");if(c)c.style.display="none";document.documentElement.classList.remove("lenis-stopped");if(window.lenis)try{lenis.start()}catch(e){}}
window.addEventListener("error",unblock);setTimeout(()=>{if(document.getElementById("loader"))unblock()},7000);})();
// Gemeinsames Verhalten aller Seiten: Sprache, Header, Cursor, sanftes Scrollen, Seitenübergänge.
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
$("#hdr").innerHTML = `
  <a href="index.html" class="brand"><img src="bilder/logo-hell.png" alt="">HANI EDLBI</a>
  <nav>
    <a href="ueber.html" class="${page==='about'?'cur':''}" data-en="About">Über mich</a>
    <a href="portfolio.html" class="${page==='portfolio'?'cur':''}" data-en="Portfolio">Portfolio</a>
    <a href="projekte.html" class="${page==='projects'||page==='project'?'cur':''}" data-en="Projects">Projekte</a>
    <a href="automatisierung.html" class="${page==='auto'?'cur':''}" data-en="Automation">Automatisierung</a>
    <a href="kontakt.html" class="${page==='contact'?'cur':''}" data-en="Contact">Kontakt</a>
    <div class="lang" role="group" aria-label="Sprache"><button data-lang="de">DE</button><button data-lang="en">EN</button></div>
  </nav>`;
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
document.body.insertAdjacentHTML("beforeend",`<div id="curtain"><img src="bilder/logo-hell.png" alt=""></div><div id="cursor"><span data-en="View">Ansehen</span></div>${SITE.show_prototype_note===false?"":`<div class="proto-note" data-en="Prototype · images and text are placeholders">Prototyp · Bilder und Texte sind Platzhalter</div>`}`);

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
  $$(".lang button").forEach(b=>b.classList.toggle("on", b.dataset.lang===LANG));
};
document.addEventListener("click",e=>{
  const b=e.target.closest(".lang button"); if(!b) return;
  LANG=b.dataset.lang; localStorage.setItem("lang",LANG);
  if(window.onLang) onLang();   // page re-renders its dynamic parts
  applyLang();
  if(window.ScrollTrigger) ScrollTrigger.refresh();
});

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
  h.classList.toggle("hide", y>lastY && y>innerHeight*.5);
  lastY=y;
},{passive:true});
if(document.body.dataset.solid==="always") $("#hdr").classList.add("solid");

// ---------- Cursor ----------
const c=$("#cursor");
addEventListener("mousemove",e=>{ c.style.transform=`translate(${e.clientX}px,${e.clientY}px)`; });
document.addEventListener("mouseover",e=>{ c.classList.toggle("big", !!e.target.closest(".card, .grid-card, .next-proj")); });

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
