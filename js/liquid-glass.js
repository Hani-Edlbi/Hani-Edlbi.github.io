// Liquid Glass: Glas-Klassen, Lichtkante folgt der Maus, Linsen-Filter (Chrome/Edge), optionaler Stil-Umschalter
(function(){
  const root=document.documentElement, $$=s=>[...document.querySelectorAll(s)];
  const BG=[["subtil","Subtil"],["verlauf","Verlauf"],["foto","Foto"],["weiss","Weißglas"],["hell","Hell"]];
  const CARDS=[["apple","Apple"],["kachel","Kachel"]];
  // Festgelegter Stil: Weißglas + Apple-Karten. Andere Varianten nur zum Testen über die Adresse:
  // z. B. projekte.html?stil=1 zeigt den Umschalter, ?lg=hell&cards=kachel wählt direkt eine Variante.
  const qs=new URLSearchParams(location.search);
  const state={lg: qs.get("lg")||root.dataset.lg||"weiss", cards: qs.get("cards")||"apple"};
  const apply=()=>{root.dataset.lg=state.lg;root.dataset.cards=state.cards;
    $$("#lg-switch button").forEach(b=>b.classList.toggle("on",state[b.dataset.k]===b.dataset.v));};
  document.body.insertAdjacentHTML("beforeend",'<div id="lg-edge"></div>');
  if(qs.has("stil")){
    const row=(k,label,list)=>'<div class="row"><span>'+label+'</span>'+list.map(([v,l])=>'<button data-k="'+k+'" data-v="'+v+'">'+l+'</button>').join("")+'</div>';
    document.body.insertAdjacentHTML("beforeend",'<div id="lg-switch" class="lg">'+row("lg","HINTERGRUND",BG)+row("cards","KARTEN",CARDS)+'</div>');
    document.getElementById("lg-switch").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;state[b.dataset.k]=b.dataset.v;apply();});
  }
  apply();

  // Glas-Material auf die Bedienelemente legen (auch nach dem Neuaufbau der Karten)
  const SEL="#hdr, .btn, .filters, .search, .card .no, .grid-card .arrow, .grid-card .badge";
  const tag=()=>$$(SEL).forEach(el=>el.classList.add("lg"));
  tag(); new MutationObserver(tag).observe(document.body,{childList:true,subtree:true});

  // Spiegelung an der Kante + Glanzpunkt folgen der Maus
  document.addEventListener("pointermove",e=>{
    const el=e.target.closest&&e.target.closest(".lg, .card, .grid-card"); if(!el) return;
    [el,...el.querySelectorAll(".lg")].forEach(t=>{const r=t.getBoundingClientRect(),x=(e.clientX-r.left)+"px",y=(e.clientY-r.top)+"px";
      t.style.setProperty("--mx",x);t.style.setProperty("--my",y);t.style.setProperty("--rx",x);t.style.setProperty("--ry",y);});
  },{passive:true});
  document.addEventListener("pointerout",e=>{const el=e.target.closest&&e.target.closest(".lg, .card, .grid-card");
    if(el&&!el.contains(e.relatedTarget)) [el,...el.querySelectorAll(".lg")].forEach(t=>{t.style.removeProperty("--rx");t.style.removeProperty("--ry");});});

  // Lichtbrechung (nur Chrome/Edge)
  if(!(window.chrome && /Chrome|Edg/.test(navigator.userAgent))) return;
  document.body.insertAdjacentHTML("beforeend",
   '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="lg-lens" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">'+
   '<feTurbulence type="fractalNoise" baseFrequency="0.008 0.02" numOctaves="2" seed="7" result="n"/><feGaussianBlur in="n" stdDeviation="2" result="nb"/>'+
   '<feDisplacementMap in="SourceGraphic" in2="nb" scale="38" xChannelSelector="R" yChannelSelector="G"/></filter></svg>');
  root.classList.add("lg-lens");
})();
