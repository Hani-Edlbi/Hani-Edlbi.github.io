// Alle Inhalte kommen aus den Dateien in data/ – diese bearbeitest du im Admin-Panel (Pages CMS).
// Online (http/https) werden sie direkt geladen. Lokal per Doppelklick (file://) gilt die Kopie in js/fallback.js.
(function(){
const FB = window.__FB || {};
function load(name){
  if(location.protocol.startsWith("http")){
    try{
      const x=new XMLHttpRequest(); x.open("GET","data/"+name+".json?v="+Date.now(),false); x.send();
      if(x.status===200){ const d=JSON.parse(x.responseText); return Array.isArray(d) ? d : Object.assign({}, FB[name]||{}, d||{}); }
    }catch(e){ console.warn("data/"+name+".json not loaded", e); }
  }
  return FB[name] || {};
}
window.img = s => (s||"").replace(/^\//,"");

// Einstellungen (Kontakt, Startseite, Downloads)
window.SITE = load("site");

// Bereiche
const rawDis = load("disciplines"), dis = Array.isArray(rawDis) ? rawDis : (rawDis.disciplines || []);
window.CATS = {};
dis.forEach(d=>{ if(d.key) CATS[d.key] = {de:d.title_de||d.key, en:d.title_en||d.title_de||d.key, sde:d.text_de||"", sen:d.text_en||d.text_de||"", img:d.image||""}; });

// Projekte
window.P = (load("projects").projects || []).map((q,i)=>({
  id:q.id||("p"+i), no:String(i+1).padStart(2,"0"), cat:(q.cat && CATS[q.cat]) ? q.cat : Object.keys(CATS)[0],
  de:q.title_de||q.title_en||"", en:q.title_en||q.title_de||"", mde:q.meta_de||"", men:q.meta_en||q.meta_de||"",
  tags:q.tags||[], ort:q.ort||"[…]", jahr:q.jahr||"[…]", buero:q.buero||"[…]",
  cover:q.cover||"", images:q.images||[], desc_de:q.desc_de||"", desc_en:q.desc_en||"",
  role_de:q.role_de||"", role_en:q.role_en||"", area:q.area||""
}));

// Lebenslauf
window.CVDATA = load("cv");
window.CV = (CVDATA.jobs||[]).map(j=>({t:j.time||"", de:j.title_de||"", en:j.title_en||j.title_de||"", org:j.org||"", dde:j.text_de||"", den:j.text_en||j.text_de||""}));
window.COURSES = (CVDATA.courses||[]).map(c=>({t:c.year||"", de:c.title_de||"", en:c.title_en||c.title_de||"", org:c.org||""}));
window.SKILLS = (CVDATA.skills||[]).map(s=>({de:s.label_de||"", en:s.label_en||s.label_de||"", v:s.value||""}));

// Automatisierung
window.AUTODATA = load("automation");
window.AUTO = (AUTODATA.cases||[]).map(a=>({img:a.image||"", video:a.video||"", tools:a.tools||[], k:a.kpi||"", pid:a.project_id||"",
  de:{t:a.title_de||"", kl:a.kpi_label_de||"", p:a.problem_de||"", l:a.solution_de||"", r:a.result_de||""},
  en:{t:a.title_en||a.title_de||"", kl:a.kpi_label_en||a.kpi_label_de||"", p:a.problem_en||a.problem_de||"", l:a.solution_en||a.solution_de||"", r:a.result_en||a.result_de||""}}));
})();
