
let IMG={},WA="",CFG={},SITE_TITLE="Nyalon by Inner | Salon, Nail, Lash & Spa Semarang",REV=[];
const ICO={"heart": "<svg class=\"ic\" fill=\"none\" viewBox=\"0 0 24 24\" stroke-width=\"1.5\" stroke=\"currentColor\" aria-hidden=\"true\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z\"/></svg>", "sparkles": "<svg class=\"ic\" fill=\"none\" viewBox=\"0 0 24 24\" stroke-width=\"1.5\" stroke=\"currentColor\" aria-hidden=\"true\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z\"/></svg>", "smile": "<svg class=\"ic\" fill=\"none\" viewBox=\"0 0 24 24\" stroke-width=\"1.5\" stroke=\"currentColor\" aria-hidden=\"true\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M15.182 15.182a4.5 4.5 0 0 1-6.364 0M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75Zm-.375 0h.008v.015h-.008V9.75Zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75Zm-.375 0h.008v.015h-.008V9.75Z\"/></svg>", "paint": "<svg class=\"ic\" fill=\"none\" viewBox=\"0 0 24 24\" stroke-width=\"1.5\" stroke=\"currentColor\" aria-hidden=\"true\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M9.53 16.122a3 3 0 0 0-5.78 1.128 2.25 2.25 0 0 1-2.4 2.245 4.5 4.5 0 0 0 8.4-2.245c0-.399-.078-.78-.22-1.128Zm0 0a15.998 15.998 0 0 0 3.388-1.62m-5.043-.025a15.994 15.994 0 0 1 1.622-3.395m3.42 3.42a15.995 15.995 0 0 0 4.764-4.648l3.876-5.814a1.151 1.151 0 0 0-1.597-1.597L14.146 6.32a15.996 15.996 0 0 0-4.649 4.763m3.42 3.42a6.776 6.776 0 0 0-3.42-3.42\"/></svg>", "pin": "<svg class=\"ic\" fill=\"none\" viewBox=\"0 0 24 24\" stroke-width=\"1.5\" stroke=\"currentColor\" aria-hidden=\"true\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z\"/><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z\"/></svg>", "scissors": "<svg class=\"ic\" fill=\"none\" viewBox=\"0 0 24 24\" stroke-width=\"1.5\" stroke=\"currentColor\" aria-hidden=\"true\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m7.848 8.25 1.536.887M7.848 8.25a3 3 0 1 1-5.196-3 3 3 0 0 1 5.196 3Zm1.536.887a2.165 2.165 0 0 1 1.083 1.839c.005.351.054.695.14 1.024M9.384 9.137l2.077 1.199M7.848 15.75l1.536-.887m-1.536.887a3 3 0 1 1-5.196 3 3 3 0 0 1 5.196-3Zm1.536-.887a2.165 2.165 0 0 0 1.083-1.838c.005-.352.054-.695.14-1.025m-1.223 2.863 2.077-1.199m0-3.328a4.323 4.323 0 0 1 2.068-1.379l5.325-1.628a4.5 4.5 0 0 1 2.48-.044l.803.215-7.794 4.5m-2.882-1.664A4.33 4.33 0 0 0 10.607 12m3.736 0 7.794 4.5-.802.215a4.5 4.5 0 0 1-2.48-.043l-5.326-1.629a4.324 4.324 0 0 1-2.068-1.379M14.343 12l-2.882 1.664\"/></svg>", "eye": "<svg class=\"ic\" fill=\"none\" viewBox=\"0 0 24 24\" stroke-width=\"1.5\" stroke=\"currentColor\" aria-hidden=\"true\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z\"/><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z\"/></svg>", "arrowL": "<svg class=\"ic\" fill=\"none\" viewBox=\"0 0 24 24\" stroke-width=\"1.5\" stroke=\"currentColor\" aria-hidden=\"true\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18\"/></svg>", "arrowR": "<svg class=\"ic\" fill=\"none\" viewBox=\"0 0 24 24\" stroke-width=\"1.5\" stroke=\"currentColor\" aria-hidden=\"true\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3\"/></svg>"};
const wa=t=>"https://wa.me/"+WA+"?text="+encodeURIComponent(t);
// ===== Format chat WhatsApp per layanan =====
const META={};
function meta(n){if(!Object.keys(META).length)Object.values(S).forEach(c=>c.g.forEach(g=>g[1].forEach(i=>{META[i[0]]={c:c.n,g:g[0],p:i[1]}})));return META[n]||{}}
function bookMsg(n,f={}){
const m=meta(n),id=L=="id";
const pr=m.p?rp(m.p)+(/-/.test(m.p)?(id?" (kisaran)":" (estimate)"):""):"";
const L1=id?
 ["Halo Nyalon by Inner 🌸","","Saya tertarik untuk booking:","✨ *"+n+"*",pr?"Harga: "+pr:null,m.c?"Kategori: "+m.c+" › "+m.g:null,"","*Data booking*","Nama: "+(f.n||""),"Tanggal: "+(f.d||""),"Jam: "+(f.t||""),"Jumlah orang: 1"]:
 ["Hello Nyalon by Inner 🌸","","I'd like to book:","✨ *"+n+"*",pr?"Price: "+pr:null,m.c?"Category: "+m.c+" › "+m.g:null,"","*Booking details*","Name: "+(f.n||""),"Date: "+(f.d||""),"Time: "+(f.t||""),"Guests: 1"];
return L1.filter(x=>x!==null).join("\n")}
const askMsg=()=>L=="id"?"Halo Nyalon by Inner 🌸\n\nSaya mau tanya seputar layanan dan jadwal. Boleh dibantu?\n\nTerima kasih! 🙏":"Hello Nyalon by Inner 🌸\n\nI'd like to ask about your services and availability. Could you help?\n\nThank you! 🙏";
const fmtDate=v=>v?new Date(v+"T00:00").toLocaleDateString(L=="id"?"id-ID":"en-US",{weekday:"long",day:"numeric",month:"long",year:"numeric"}):"";

let D={id:{},en:{}};
let S={};
let PH={};
let BN={};
let DEF="";
let A=[];
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const STAR=`<svg class="ic" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z" clip-rule="evenodd"/></svg>`,HEART=`<svg class="ic" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m11.645 20.91-.007-.003-.022-.012a15.247 15.247 0 0 1-.383-.218 25.18 25.18 0 0 1-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0 1 12 5.052 5.5 5.5 0 0 1 16.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 0 1-4.244 3.17 15.247 15.247 0 0 1-.383.219l-.022.012-.007.004-.003.001a.752.752 0 0 1-.704 0l-.003-.001Z"/></svg>`;
const artCard=(a,im)=>`<a class='card' href='#blog-${esc(a.s)}' style='display:block'>${im&&PH[a.s]?`<img loading='lazy' src='${esc(PH[a.s])}' alt='${esc(a.t)}' style='width:100%;height:150px;object-fit:cover;border-radius:12px;margin-bottom:10px'>`:''}<small class='tag'>${esc(a.k)}</small><h3 style='padding-right:0'>${esc(a.t)}</h3><p>${esc(a.x)}</p><b class='rm'>Baca selengkapnya ${ICO.arrowR}</b></a>`;
function showArt(a){$("#art").innerHTML=`<a href='#blog' class='back'>${ICO.arrowL} Blog</a><h1>${esc(a.t)}</h1><div class='meta'>Tim Nyalon${a.d?` · Diperbarui ${esc(a.d)}`:""}</div>${PH[a.s]?`<img class='hero' src='${esc(PH[a.s])}' alt='${esc(a.t)}'>`:''}`+a.b.map(s=>`<h2>${esc(s[0])}</h2><p>${esc(rp(s[1]))}</p>`).join("")+`<div class='cta'><p>Masih ada pertanyaan soal perawatan? Tanya santai saja.</p><div class='row'><a class='btn' target='_blank' rel='noopener' href='${esc(wa("Halo Nyalon by Inner 🌸\n\nSaya baru baca artikel \""+a.t+"\" dan ingin tanya lebih lanjut soal perawatannya. Boleh dibantu?\n\nTerima kasih! 🙏"))}'>Tanya via WhatsApp</a><a class='btn ghost' href='#service'>Lihat Layanan</a></div></div><h3>Baca juga</h3><div class='rel'>`+A.filter(x=>x!==a).map(x=>`<a href='#blog-${esc(x.s)}'>${esc(x.t)}</a>`).join("")+`</div>`}
let L="id",tab="hair",pi=0;
const $=s=>document.querySelector(s);
const t=k=>(D[L]&&D[L][k])||(D.id&&D.id[k])||k;
function card(it,showBook=true){const[n,p,d,b]=it;return `<div class="card svc">${b?`<span class="badge">${t(b)}</span>`:""}<h3>${esc(n)}</h3>${d?`<p class="d">${esc(d)}</p>${d.length>95?`<button class="more" data-more>Selengkapnya</button>`:""}`:""}<div class="foot">${showBook?`<a class="btn sm" target="_blank" rel="noopener" href="${wa(bookMsg(n))}">${t("book_btn")}</a>`:"<span></span>"}<div class="price">${esc(rp(p))}</div></div></div>`}
function renderSvc(){
$("#tabs").innerHTML=Object.keys(S).map(k=>`<button class="tab ${k==tab?"on":""}" data-t="${k}">${ICO[S[k].e]||""} ${esc(S[k].n)}</button>`).join("");
$("#chips").innerHTML=S[tab].g.map((g,x)=>`<button class="chip" data-g="g${x}">${esc(g[0])}</button>`).join("");
$("#svc").innerHTML=(BN[tab].length?`<div class="sban">${BN[tab].map(u=>`<img loading="lazy" alt="${esc(S[tab].n)}" src="${esc(u)}">`).join("")}</div>`:"")+S[tab].g.map((g,x)=>{const rc0=g[1].filter(j=>j[2]),lone=rc0.length<2,sm=lone?g[1]:g[1].filter(j=>!j[2]),rc=lone?[]:rc0;return `<h3 class="grp" id="g${x}">${esc(g[0])}</h3>`+(sm.length?`<div class="card list">${sm.map(row).join("")}</div>`:"")+(rc.length?`<div class="grid">${rc.map(j=>card(j)).join("")}</div>`:"")}).join("")}
function row(it){const[n,p,d,b]=it;return `<div class="rw"><span class="nm">${esc(n)}${b?`<em class="bdg">${t(b)}</em>`:""}${d?`<small class="rd">${esc(d)}</small>${d.length>70?`<button class="more" data-more>Selengkapnya</button>`:""}`:""}</span><span class="pr">${esc(rp(p))}</span><a class="btn sm" target="_blank" rel="noopener" href="${wa(bookMsg(n))}">${t("book_btn")}</a></div>`}
function renderHome(){
renderReviews();renderFaq();
$("#cats").innerHTML=Object.keys(S).map(k=>`<div class="card cat" data-c="${k}"><img loading="lazy" alt="${esc(S[k].n)}" src="${esc(IMG[k])}"><span>${esc(S[k].n)}</span><small>${t("see")} ${ICO.arrowR}</small></div>`).join("");
$("#blogHome").innerHTML=A.map(a=>artCard(a,1)).join("");$("#rateTxt").innerHTML=RATING.score&&RATING.count?(L=="id"?`<b>${RATING.score}</b> dari ${RATING.count} ulasan Google`:`<b>${RATING.score}</b> from ${RATING.count} Google reviews`):t("rate_t");navVis();$("#blogList").innerHTML=A.map(a=>artCard(a,1)).join("");
const pick=[];Object.values(S).forEach(c=>c.g.forEach(g=>g[1].forEach(i=>{if(i[4])pick.push(i)})));pick.sort((a,b)=>a[4]-b[4]);
$("#best").innerHTML=pick.map(i=>card(i[3]?i:[i[0],i[1],i[2]||"","best"])).join("")}
function fillSelects(){
const hrs=[];for(let h=10;h<20;h++){hrs.push(String(h).padStart(2,"0")+":00");hrs.push(String(h).padStart(2,"0")+":30")}
$("#bt").innerHTML=hrs.map(h=>`<option>${h}</option>`).join("");
const d=new Date();$("#bd").min=d.toISOString().slice(0,10)}
function applyLang(){
document.documentElement.lang=L;
document.querySelectorAll("[data-i]").forEach(e=>e.textContent=t(e.dataset.i));
renderHome();renderSvc();showPromo();if(typeof setWA=="function")setWA()}
function showPromo(){const a=(D[L]&&D[L].promo)||[];if(!a.length)return;{const [k,x]=a[pi%a.length].split("|");$("#pt").innerHTML=(ICO[k]||"")+" "+esc(rp(x))}}
const promoLoop=()=>setInterval(()=>{const p=$("#pt");p.style.opacity=0;setTimeout(()=>{pi++;showPromo();p.style.opacity=1},250)},2000);
function route(){
const h=(location.hash.slice(1)||"home");let v,cur=null;
if(h.startsWith("blog-")){cur=A.find(x=>"blog-"+x.s==h);v=cur?"article":"blog";if(cur)showArt(cur)}else v=["home","service","location","book","blog"].includes(h)?h:"home";
document.title=cur?cur.t+" | "+(CFG.nama_bisnis||"Nyalon by Inner"):SITE_TITLE;document.querySelector('meta[name=description]').content=cur?cur.m:DEF;
navVis();document.querySelectorAll(".view").forEach(e=>e.classList.toggle("on",e.id=="v-"+v));
document.querySelectorAll("nav a").forEach(a=>a.classList.toggle("on",a.dataset.v==(v=="article"?"blog":v)));
window.scrollTo(0,0)}
document.addEventListener("click",e=>{
const c=e.target.closest("[data-c]");if(c){tab=c.dataset.c;renderSvc();location.hash="service"}
const b=e.target.closest("[data-t]");if(b){tab=b.dataset.t;renderSvc()}});
const setHH=()=>document.documentElement.style.setProperty("--hh",document.querySelector(".top").offsetHeight+"px");setHH();addEventListener("resize",setHH);addEventListener("load",setHH);
document.addEventListener("click",e=>{const c=e.target.closest("[data-g]");if(c){const g=document.getElementById(c.dataset.g);if(g)g.scrollIntoView({behavior:"smooth",block:"start"})}});
document.addEventListener("click",e=>{const m=e.target.closest("[data-more]");if(m){const p=m.previousElementSibling;p.classList.toggle("open");m.textContent=p.classList.contains("open")?"Tutup":"Selengkapnya"}});

$("#lang").onchange=e=>{L=e.target.value;applyLang()};
$("#mSend").onclick=()=>{const n=$("#mn").value.trim(),m=$("#mm").value.trim();if(!n||!m)return;window.open(wa(L=="id"?`Halo Nyalon by Inner 🌸

Nama saya ${n}.

${m}

Terima kasih! 🙏`:`Hello Nyalon by Inner 🌸

My name is ${n}.

${m}

Thank you! 🙏`),"_blank")};
$("#bSend").onclick=()=>{window.open(wa(bookMsg($("#bs").value,{n:$("#bn").value.trim(),d:fmtDate($("#bd").value),t:$("#bt").value})),"_blank")};
const setWA=()=>["#fab","#waLoc","#waF","#waHome"].forEach(s=>{$(s).href=wa(askMsg())});
window.addEventListener("hashchange",route);
let RATING={score:"",count:""};
const n1=a=>{const v=parseFloat(a.replace(/\./g,""));return v>=1e3?(v/1e3).toString().replace(".",",")+"jt":v+"rb"};
const rp=x=>String(x).replace(/(\d[\d.]*)K\s*-\s*(\d[\d.]*)K/g,(m,a,b)=>"Rp"+n1(a)+" - "+n1(b)).replace(/(\d[\d.]*)K\b/g,(m,a)=>"Rp"+n1(a));
function navVis(){document.querySelectorAll(".sl-nav").forEach(n=>{const e=n.nextElementSibling;n.style.display=e&&e.scrollWidth>e.clientWidth+4?"":"none"})}
addEventListener("resize",navVis);addEventListener("load",navVis);
document.addEventListener("click",e=>{const b=e.target.closest("[data-sl]");if(b)$(b.dataset.sl).scrollBy({left:b.dataset.d*290,behavior:"smooth"})});
new IntersectionObserver(([e])=>$("#fab").classList.toggle("hide",e.isIntersecting),{threshold:.3}).observe($(".hero"));

(function(){const h=document.querySelector("header"),b=h&&h.querySelector(".burger");if(!b)return;const set=o=>{h.classList.toggle("open",o);b.setAttribute("aria-expanded",o)};b.addEventListener("click",()=>set(!h.classList.contains("open")));h.querySelectorAll("nav a").forEach(a=>a.addEventListener("click",()=>set(false)));addEventListener("hashchange",()=>set(false));document.addEventListener("click",e=>{if(!h.contains(e.target))set(false)});addEventListener("resize",()=>{if(innerWidth>720)set(false)})})();

/* ===== Memuat konten dari folder /content (diedit lewat Pages CMS) ===== */
const jget=u=>fetch(u,{cache:"no-cache"}).then(r=>{if(!r.ok)throw new Error(u+" ("+r.status+")");return r.json()});
const SVC_KEYS=["hair","nail","lash","relax"];
const slugify=x=>String(x||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"");
function renderReviews(){
  const el=$("#rev");if(el)el.innerHTML=REV.map(r=>{const n=Math.max(0,Math.min(5,parseInt(r.bintang,10)||5));return `<div class="card"><div class="stars" aria-label="${n} bintang">${STAR.repeat(n)}</div><p>${esc(r.teks)}${r.hati?` <span style="color:var(--rose)">${HEART}</span>`:""}</p><b>${esc(r.nama)}</b><div class="note" style="text-align:left;margin-top:2px">${esc(r.sumber||"")}</div></div>`}).join("");
  const rt=$(".rate");if(rt)rt.hidden=!(RATING.score&&RATING.count)}
function renderFaq(){const f=(D[L]&&D[L].faq)||(D.id&&D.id.faq)||[];const el=$("#faq");if(el)el.innerHTML=f.map(x=>`<details><summary>${esc(x.q)}</summary><p>${esc(x.a)}</p></details>`).join("")}
function mkLang(o){const d={};Object.entries(o||{}).forEach(([g,v])=>{
  if(g==="promo")d.promo=(v||[]).map(p=>(p.ikon||"sparkles")+"|"+(p.teks||""));
  else if(g==="faq")d.faq=(v||[]).map(x=>({q:x.tanya||"",a:x.jawab||""}));
  else if(v&&typeof v==="object")Object.assign(d,v)});return d}
function applyCfg(){
  const val={alamat:[CFG.alamat_jalan,CFG.kota].filter(Boolean).join(", ")};
  const href={maps_dir:CFG.pencarian_maps?"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(CFG.pencarian_maps):"",instagram:CFG.instagram,tiktok:CFG.tiktok,link_ulasan_google:CFG.link_ulasan_google};
  document.querySelectorAll("[data-cfg]").forEach(e=>{const k=e.dataset.cfg,v=k in val?val[k]:CFG[k];if(v)e.textContent=v});
  document.querySelectorAll("[data-href]").forEach(e=>{const v=href[e.dataset.href];if(v)e.href=v});
  if(CFG.foto_hero)$("#heroImg").src=CFG.foto_hero;
  if(CFG.foto_lokasi)$("#rukoImg").src=CFG.foto_lokasi;
  const ld=$("#ld");if(ld)try{const o=JSON.parse(ld.textContent);if(CFG.nama_bisnis)o.name=CFG.nama_bisnis;if(CFG.alamat_jalan)o.address.streetAddress=CFG.alamat_jalan;if(CFG.kota)o.address.addressLocality=CFG.kota;o.openingHours="Mo-Su "+(CFG.jam_buka||"10:00")+"-"+(CFG.jam_tutup||"20:00");ld.textContent=JSON.stringify(o)}catch(e){}
}
async function start(){
  try{
    const [cfg,tid,ten,blog,rev,...svc]=await Promise.all([
      jget("content/pengaturan.json"),jget("content/teks-id.json"),
      jget("content/teks-en.json").catch(()=>({})),
      jget("content/blog.json").catch(()=>({})),
      jget("content/ulasan.json").catch(()=>({})),
      ...SVC_KEYS.map(k=>jget("content/layanan/"+k+".json").catch(()=>null))]);
    CFG=cfg;WA=String(cfg.whatsapp||"").replace(/\D/g,"");
    SITE_TITLE=cfg.judul_situs||SITE_TITLE;DEF=cfg.deskripsi_situs||"";
    D={id:mkLang(tid),en:mkLang(ten)};
    RATING={score:cfg.rating_skor||"",count:cfg.rating_jumlah||""};
    S={};IMG={};BN={};
    svc.forEach((c,i)=>{if(!c)return;const k=SVC_KEYS[i];
      S[k]={n:c.nama||k,e:c.ikon||"sparkles",g:(c.grup||[]).map(g=>[g.nama||"",(g.item||[]).map(x=>[x.nama||"",x.harga||"",x.deskripsi||"",x.label||"",Number(x.unggulan)||0])])};
      IMG[k]=c.foto_kategori||"";BN[k]=(c.banner||[]).filter(Boolean)});
    A=(blog.artikel||[]).map(a=>({s:a.slug||slugify(a.judul),k:a.kategori||"",t:a.judul||"",x:a.ringkasan||"",m:a.meta||a.ringkasan||"",d:a.diperbarui||"",b:(a.isi||[]).map(x=>[x.judul||"",x.teks||""])}));
    PH={};(blog.artikel||[]).forEach((a,i)=>{if(a.foto)PH[A[i].s]=a.foto});
    REV=rev.ulasan||[];
    applyCfg();
    const r=$(".ruko img"),m=$("#mapCard img");if(r&&m)m.setAttribute("src",r.getAttribute("src"));
    fillSelects();applyLang();route();promoLoop();
  }catch(err){
    console.error("Gagal memuat konten:",err);
    $("main").innerHTML='<p style="padding:60px 20px;text-align:center">Konten gagal dimuat. Muat ulang halaman, atau coba lagi beberapa saat.</p>';
  }
}
start();
