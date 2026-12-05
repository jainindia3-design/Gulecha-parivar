/* ======================= 🛕 Derasar · Upashray · 🗺️ Parivar ka naksha · 🎤 Bolkar dhoondo ======================= */

/* ---------- 🛕 Derasar / Upashray suchi (parivar milkar banaye) ---------- */
let mandirs=[], _mdWatch=false;
const MD_TYPES=["Derasar (Shwetambar)","Digambar Mandir","Upashray","Sthanak","Dadawadi","Tirth","Bhojanshala / Dharamshala"];
function watchMandirs(){ if(_mdWatch||!db||window.PENDING) return; _mdWatch=true;
  db.collection("mandirs").onSnapshot(s=>{ mandirs=docsFrom(s).sort((a,b)=>(a.city||"").localeCompare(b.city||"")||(a.name||"").localeCompare(b.name||"")); if($("#mdList")) renderMdList(); },()=>{}); }
function mapsLink(q,lat,lon){ return lat?`https://www.google.com/maps/search/?api=1&query=${lat},${lon}`:`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`; }
function openMandirs(){
  watchMandirs();
  openSheet(`<div class="sheet-head"><h2>🛕 Derasar · Upashray</h2><button class="x" id="cls">×</button></div>
    <div class="sec"><button class="btn" id="mdNear" style="width:100%">📍 Mere paas ke Jain mandir (Google Maps)</button>
      <p class="sub" style="font-size:12px;margin:6px 0 0">Aap jahan ho wahan ke derasar / upashray map par khulenge.</p></div>
    <div class="sec"><input id="mdQ" type="search" placeholder="Sheher ya naam se dhoondo…" style="width:100%"><div id="mdCities" class="pk-jump" style="margin-top:8px"></div></div>
    <div id="mdList"><p class="sub">Load ho raha hai…</p></div>
    <button class="btn" id="mdAdd" style="width:100%;margin-top:8px">➕ Naya derasar / upashray jodo</button>`);
  $("#cls").onclick=closeSheet;
  $("#mdNear").onclick=()=>{ const open=(la,lo)=>window.open(`https://www.google.com/maps/search/jain+temple+derasar/@${la},${lo},14z`,"_blank");
    if(navigator.geolocation) navigator.geolocation.getCurrentPosition(p=>open(p.coords.latitude,p.coords.longitude),()=>{ const pl=getPlace(); open(pl.lat,pl.lon); },{timeout:10000});
    else { const pl=getPlace(); open(pl.lat,pl.lon); } };
  $("#mdQ").oninput=renderMdList; $("#mdAdd").onclick=()=>mandirForm();
  renderMdList();
}
let mdCity="";
function renderMdList(){
  const box=$("#mdList"); if(!box) return; const q=($("#mdQ").value||"").toLowerCase().trim();
  const cities=[...new Set(mandirs.map(m=>(m.city||"").trim()).filter(Boolean))].sort();
  $("#mdCities").innerHTML=cities.length>1?[`<button class="chip ${!mdCity?"on":""}" data-mc="">Sab</button>`,...cities.map(c=>`<button class="chip ${mdCity===c?"on":""}" data-mc="${esc(c)}">${esc(c)}</button>`)].join(""):"";
  $("#mdCities").querySelectorAll("[data-mc]").forEach(b=>b.onclick=()=>{ mdCity=b.dataset.mc; renderMdList(); });
  const list=mandirs.filter(m=>(!mdCity||(m.city||"").trim()===mdCity)&&(!q||[m.name,m.city,m.address,m.type].join(" ").toLowerCase().includes(q)));
  if(!list.length){ box.innerHTML=`<div class="empty">${mandirs.length?"Kuch nahi mila.":"Abhi koi derasar nahi joda gaya.<br>Neeche <b>➕</b> se apne sheher ka derasar / upashray jodo – poore parivar ko dikhega."}</div>`; return; }
  let last=""; box.innerHTML=list.map(m=>{ const c=(m.city||"Anya").trim(); const h=c!==last?`<h5 class="pk-h5">📍 ${esc(c)}</h5>`:""; last=c;
    const mine=isAdmin||m._by===(user&&user.key);
    return h+`<div class="sec" style="padding:12px"><div style="display:flex;justify-content:space-between;gap:8px"><div><b style="font-size:16px">🛕 ${esc(m.name)}</b><div class="sub" style="font-size:12px">${esc(m.type||"")}</div></div>
      ${mine?`<button class="btn sm plain" data-mde="${esc(m.id)}">✏️</button>`:""}</div>
      ${m.mulnayak?`<div style="font-size:14px;margin-top:4px">🙏 Mulnayak: ${esc(m.mulnayak)}</div>`:""}
      ${m.address?`<div class="sub" style="font-size:13px;margin-top:4px">${esc(m.address)}</div>`:""}
      ${m.timing?`<div style="font-size:13px;margin-top:4px">🕰️ ${esc(m.timing)}</div>`:""}
      ${m.notes?`<div class="sub" style="font-size:13px;margin-top:4px">📝 ${esc(m.notes)}</div>`:""}
      <div class="footer-actions" style="margin-top:8px"><a class="btn sm" target="_blank" href="${esc(m.map||mapsLink([m.name,m.address,m.city].filter(Boolean).join(", ")))}">🗺️ Raasta</a>${m.phone?`<a class="btn sm plain" href="tel:${esc(m.phone)}">📞 Call</a>`:""}</div></div>`; }).join("");
  box.querySelectorAll("[data-mde]").forEach(b=>b.onclick=()=>mandirForm(b.dataset.mde));
}
function mandirForm(id){
  const m=id?(mandirs.find(x=>x.id===id)||{}):{city:(byId(uid)||{}).city||""};
  openSheet(`<div class="sheet-head"><h2>${id?"✏️ Badlo":"➕ Naya jodo"}</h2><button class="x" id="cls">×</button></div><div class="sec"><div class="fgrid">
    <label class="f full">Naam *<input id="mdN" value="${esc(m.name||"")}" placeholder="jaise Shri Parshvanath Jain Derasar"></label>
    <label class="f">Prakar<select id="mdT">${MD_TYPES.map(t=>`<option ${m.type===t?"selected":""}>${t}</option>`).join("")}</select></label>
    <label class="f">Sheher *<input id="mdC" value="${esc(m.city||"")}"></label>
    <label class="f full">Mulnayak Bhagwan<input id="mdMu" value="${esc(m.mulnayak||"")}"></label>
    <label class="f full">Pata<textarea id="mdA" rows="2">${esc(m.address||"")}</textarea></label>
    <label class="f full">Darshan / khulne ka samay<input id="mdTi" value="${esc(m.timing||"")}" placeholder="jaise Subah 6–12, Shaam 4–9"></label>
    <label class="f">Phone<input id="mdP" type="tel" value="${esc(m.phone||"")}"></label>
    <label class="f">Google Maps link (optional)<input id="mdMap" value="${esc(m.map||"")}" placeholder="maps.app.goo.gl/…"></label>
    <label class="f full">Note<input id="mdNo" value="${esc(m.notes||"")}" placeholder="parking, bhojanshala, aayambil shala…"></label></div>
    <div class="footer-actions"><button class="btn" id="mdS">💾 Save</button>${id?'<button class="btn danger" id="mdD">🗑️ Hatao</button>':""}<button class="btn plain" id="mdB">‹ Wapas</button></div></div>`);
  $("#cls").onclick=closeSheet; $("#mdB").onclick=openMandirs;
  $("#mdS").onclick=async()=>{ const v={name:$("#mdN").value.trim(),type:$("#mdT").value,city:$("#mdC").value.trim(),mulnayak:$("#mdMu").value.trim(),address:$("#mdA").value.trim(),timing:$("#mdTi").value.trim(),phone:$("#mdP").value.trim(),map:$("#mdMap").value.trim(),notes:$("#mdNo").value.trim(),updatedAt:Date.now()};
    if(!v.name||!v.city){ toast("Naam aur sheher zaroori hai"); return; } if(v.map&&!/^https?:\/\//.test(v.map)) v.map="https://"+v.map;
    const nid=id||("md_"+Date.now().toString(36)); try{ await db.collection("mandirs").doc(nid).set(v); toast("Save ho gaya ✓"); openMandirs(); }catch(e){ toast("Save nahi hua – Rules update kiye?"); } };
  const d=$("#mdD"); if(d) d.onclick=async()=>{ if(d.dataset.s!=="1"){ d.dataset.s="1"; d.textContent="Pakka?"; return; } try{ await db.collection("mandirs").doc(id).delete(); toast("Hata diya"); openMandirs(); }catch(e){ toast("Nahi hua"); } };
}

/* ---------- 🗺️ Parivar ka naksha ---------- */
function loadLeaflet(){ if(window._LL) return Promise.resolve();
  return new Promise((ok,no)=>{ const c=document.createElement("link"); c.rel="stylesheet"; c.href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"; document.head.appendChild(c);
    const s=document.createElement("script"); s.src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"; s.onload=()=>{ try{ window._LL=window.L.noConflict(); }catch(e){ window._LL=window.L; } ok(); }; s.onerror=no; document.head.appendChild(s); }); }
const _leafletL=()=>window._LL; // Leaflet "L" naam app ke L() se takraata hai – isliye alag rakha
function geoCache(){ try{ return JSON.parse(localStorage.getItem("gp_geo")||"{}"); }catch(e){ return {}; } }
async function cityCoords(city){ const k=city.toLowerCase(); const c=geoCache(); if(c[k]) return c[k];
  try{ const r=await geoSearch(city); if(r[0]){ c[k]=[r[0].lat,r[0].lon]; localStorage.setItem("gp_geo",JSON.stringify(c)); return c[k]; } }catch(e){} return null; }
const distKm=(a,b)=>{ const R=6371, t=x=>x*Math.PI/180, dl=t(b[0]-a[0]), dn=t(b[1]-a[1]); const h=Math.sin(dl/2)**2+Math.cos(t(a[0]))*Math.cos(t(b[0]))*Math.sin(dn/2)**2; return 2*R*Math.asin(Math.sqrt(h)); };
let mapMode="city", _map=null;
async function openFamilyMap(){
  openSheet(`<div class="sheet-head"><h2>🗺️ Parivar ka naksha</h2><button class="x" id="cls">×</button></div>
    <div class="pk-jump"><button class="chip ${mapMode==="city"?"on":""}" data-mm="city">🏙️ Abhi ka sheher</button><button class="chip ${mapMode==="native"?"on":""}" data-mm="native">🏡 Mool gaon</button><button class="chip" id="mmNear">📍 Mere paas kaun hai?</button></div>
    <div id="fmMap" style="height:340px;border-radius:14px;overflow:hidden;background:#f3ece6;margin:8px 0;display:flex;align-items:center;justify-content:center"><span class="sub">Naksha load ho raha hai…</span></div>
    <div id="fmList"></div>`);
  $("#cls").onclick=()=>{ if(_map){ _map.remove(); _map=null; } closeSheet(); };
  document.querySelectorAll("[data-mm]").forEach(b=>b.onclick=()=>{ mapMode=b.dataset.mm; if(_map){ _map.remove(); _map=null; } openFamilyMap(); });
  const field=mapMode==="native"?"native":"city";
  const groups={}; members.filter(m=>!isGone(m)&&(m[field]||"").trim()).forEach(m=>{ const c=m[field].trim().replace(/\s+/g," "); const k=c.toLowerCase(); (groups[k]=groups[k]||{name:c,list:[]}).list.push(m); });
  const keys=Object.keys(groups).sort((a,b)=>groups[b].list.length-groups[a].list.length);
  const missing=members.filter(m=>!isGone(m)&&!(m[field]||"").trim()).length;
  const listHTML=(order,dist)=>order.map(k=>{ const g=groups[k]; return `<div class="sec" style="padding:10px 12px"><b>📍 ${esc(g.name)}</b> <span class="sub">(${g.list.length})${dist&&dist[k]!=null?` · ${Math.round(dist[k])} km door`:""}</span>
      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:6px">${g.list.map(m=>`<button class="chip" data-fm="${esc(m.id)}">${esc(m.name.split(" ").slice(0,2).join(" "))}</button>`).join("")}</div></div>`; }).join("")
    +(missing?`<p class="sub" style="font-size:12px">${missing} sadasyon ne ${field==="native"?"mool gaon":"sheher"} nahi bhara – biodata mein bharein to naksha poora hoga.</p>`:"");
  const wire=()=>document.querySelectorAll("[data-fm]").forEach(b=>b.onclick=()=>openView(b.dataset.fm));
  $("#fmList").innerHTML=keys.length?listHTML(keys):`<div class="empty">Abhi kisi ne ${field==="native"?"mool gaon":"sheher"} nahi bhara.</div>`; wire();
  const coords={}; for(const k of keys){ coords[k]=await cityCoords(groups[k].name); if(!$("#fmList")) return; }
  $("#mmNear").onclick=()=>{ const go=me=>{ const dist={}; keys.forEach(k=>dist[k]=coords[k]?distKm(me,coords[k]):null);
      const ord=[...keys].sort((a,b)=>(dist[a]??1e9)-(dist[b]??1e9)); $("#fmList").innerHTML=`<h5 class="pk-h5">📍 Aapke sabse paas</h5>`+listHTML(ord,dist); wire(); if(_map) _map.setView(me,7); };
    if(navigator.geolocation) navigator.geolocation.getCurrentPosition(p=>go([p.coords.latitude,p.coords.longitude]),()=>{ const pl=getPlace(); go([pl.lat,pl.lon]); },{timeout:10000});
    else { const pl=getPlace(); go([pl.lat,pl.lon]); } };
  try{ await loadLeaflet(); }catch(e){ if($("#fmMap")) $("#fmMap").innerHTML='<span class="sub">Naksha load nahi hua (internet) – neeche list dekho.</span>'; return; }
  const box=$("#fmMap"); if(!box) return; box.innerHTML=""; const LL=_leafletL();
  _map=LL.map(box,{zoomControl:true,attributionControl:true}); LL.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:18,attribution:"© OpenStreetMap"}).addTo(_map);
  const pts=[]; keys.forEach(k=>{ const c=coords[k]; if(!c) return; pts.push(c); const g=groups[k], n=g.list.length;
    LL.circleMarker(c,{radius:Math.min(26,8+n*3),color:"#7a1533",weight:2,fillColor:"#c2416b",fillOpacity:.75}).addTo(_map)
      .bindPopup(`<b>${esc(g.name)}</b> (${n})<br>${g.list.map(m=>`<a href="#" data-fmp="${esc(m.id)}">${esc(m.name)}</a>`).join("<br>")}`)
      .bindTooltip(String(n),{permanent:true,direction:"center",className:"fm-tip"}); });
  if(pts.length) _map.fitBounds(pts,{padding:[30,30],maxZoom:8}); else _map.setView([23.5,78],4);
  _map.on("popupopen",e=>{ e.popup.getElement().querySelectorAll("[data-fmp]").forEach(a=>a.onclick=ev=>{ ev.preventDefault(); openView(a.dataset.fmp); }); });
  setTimeout(()=>_map&&_map.invalidateSize(),300);
}

/* ---------- 🎤 Bolkar dhoondo ---------- */
const DEV={"अ":"a","आ":"aa","इ":"i","ई":"i","उ":"u","ऊ":"u","ए":"e","ऐ":"ai","ओ":"o","औ":"au","ऋ":"ri","क":"k","ख":"kh","ग":"g","घ":"gh","ङ":"n","च":"ch","छ":"chh","ज":"j","झ":"jh","ञ":"n","ट":"t","ठ":"th","ड":"d","ढ":"dh","ण":"n","त":"t","थ":"th","द":"d","ध":"dh","न":"n","प":"p","फ":"ph","ब":"b","भ":"bh","म":"m","य":"y","र":"r","ल":"l","व":"v","श":"sh","ष":"sh","स":"s","ह":"h","ळ":"l","क़":"k","ख़":"kh","ग़":"g","ज़":"z","ड़":"d","ढ़":"dh","फ़":"f",
 "ा":"aa","ि":"i","ी":"i","ु":"u","ू":"u","े":"e","ै":"ai","ो":"o","ौ":"au","ृ":"ri","ं":"n","ँ":"n","ः":"h","्":"","़":""};
const CONS=new Set("कखगघङचछजझञटठडढणतथदधनपफबभमयरलवशषसहळ".split(""));
function translit(s){ let o=""; const ch=[...String(s).normalize("NFC")];
  for(let i=0;i<ch.length;i++){ const c=ch[i]; if(DEV[c]===undefined){ o+=c; continue; } o+=DEV[c];
    if(CONS.has(c)){ const n=ch[i+1]; const matra=n&&"ािीुूेैोौृ्ः़".includes(n); const wordEnd=!n||!(n in DEV)||(CONS.has(n)&&(!ch[i+2]||!(ch[i+2] in DEV)));
      if(!matra&&!(n===undefined||!(n in DEV))) o+="a"; } }
  return o.toLowerCase(); }
const norm=s=>translit(String(s||"")).toLowerCase().replace(/aa/g,"a").replace(/ee|ii/g,"i").replace(/oo|uu/g,"u").replace(/w/g,"v").replace(/[^a-z0-9 ]/g," ").replace(/\s+/g," ").trim();
const REL_WORDS=["mama","mami","chacha","chachi","taau","tai","bua","fufa","mausi","mausa","dada","dadi","nana","nani","papa","pita","mummy","mata","bhai","behen","bhabhi","jija","beta","beti","bahu","jamai","pota","poti","sasur","saas","sala","sali","devar","nanad","jeth","jethani","devrani","bhatija","bhatiji","bhanja","bhanji","pati","patni","samdhi"];
function voiceSearch(){
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SR){ toast("Is phone/browser mein awaaz se khoj nahi chalti – Chrome mein kholo"); return; }
  const r=new SR(); r.lang=(localStorage.getItem("gp_lang")==="hi")?"hi-IN":"hi-IN"; r.interimResults=true; r.maxAlternatives=3;
  const ov=document.createElement("div"); ov.className="vs-ov"; ov.innerHTML=`<div class="vs-box"><div class="vs-mic">🎤</div><b>Boliye…</b><div id="vsTxt" class="sub">jaise “Mamaji ka number” ya “Rahul”</div><button class="btn plain" id="vsX">Band karo</button></div>`;
  document.body.appendChild(ov); const close=()=>{ try{ r.stop(); }catch(e){} ov.remove(); }; ov.querySelector("#vsX").onclick=close;
  let finalTxt="";
  r.onresult=e=>{ let t=""; for(const res of e.results){ t+=res[0].transcript; if(res.isFinal) finalTxt=[...res].map(a=>a.transcript).join("|"); } const x=ov.querySelector("#vsTxt"); if(x) x.textContent=t; };
  r.onerror=e=>{ close(); toast(e.error==="not-allowed"?"Mic ki permission do (browser settings)":"Awaaz samajh nahi aayi – dobara try karo"); };
  r.onend=()=>{ ov.remove(); if(finalTxt) handleVoice(finalTxt.split("|")); };
  try{ r.start(); }catch(e){ close(); toast("Mic shuru nahi hua"); }
}
function handleVoice(alts){
  const me=byId(uid), q=norm(alts[0]); const words=alts.map(norm).join(" ").split(" ");
  const wantPhone=/number|nambar|nanbar|nmbar|phone|phon|fon|call|kol|mobail|mobile/.test(alts.map(norm).join(" "));
  const people=members.filter(m=>!isGone(m)&&m.name);
  const score=new Map();
  people.forEach(m=>{ const parts=norm(m.name).split(" ").filter(x=>x.length>1); const nick=norm(m.nickname||""); let s=0;
    parts.forEach((p,i)=>{ if(p==="gulecha") return; if(words.includes(p)) s+=i===0?5:2; else if(words.some(w=>w.length>2&&(p.startsWith(w)||w.startsWith(p)))) s+=i===0?3:1; });
    if(nick&&words.some(w=>w.length>2&&nick.startsWith(w))) s+=4; if(s) score.set(m.id,s); });
  const rw=REL_WORDS.filter(r=>words.some(w=>w===r||w===r+"ji"||w===r+"j"||w.replace(/ji$/,"")===r));
  if(rw.length&&me) people.forEach(m=>{ if(m.id===me.id) return; const t=relTo(m,me); if(!t||!t.exact) return; const tn=norm(t.term); if(rw.some(r=>new RegExp("\\b"+r).test(tn))) score.set(m.id,(score.get(m.id)||0)+6); });
  const hits=[...score.entries()].sort((a,b)=>b[1]-a[1]).map(([id])=>byId(id)).filter(Boolean);
  if(!hits.length){ showTab("members"); const s=$("#search"); if(s){ s.style.display=""; s.value=alts[0]; s.dispatchEvent(new Event("input")); } toast(`“${alts[0]}” – koi seedha nahi mila, list mein dhoondh rahe hain`); return; }
  if(hits.length===1&&!wantPhone){ openView(hits[0].id); return; }
  openSheet(`<div class="sheet-head"><h2>🎤 “${esc(alts[0])}”</h2><button class="x" id="cls">×</button></div>
    ${hits.slice(0,8).map(m=>{ const t=me&&m.id!==me.id?relTo(m,me):null; const ph=m.mobile||m.whatsapp;
      return `<div class="sec" style="display:flex;align-items:center;gap:10px;padding:10px">${avatar(m,"sm")}<div style="flex:1"><b>${esc(m.name)}</b>${t?`<div class="sub" style="font-size:12px">${esc(t.term)}</div>`:""}</div>
        ${ph?`<a class="btn sm" href="tel:${esc(ph)}">📞</a><a class="btn sm plain" target="_blank" href="https://wa.me/${esc(String(ph).replace(/\D/g,"").replace(/^(\d{10})$/,"91$1"))}">💬</a>`:`<span class="sub" style="font-size:11px">${m.hide&&/Mobile/.test(m.hide)?"🔒 number chhupa":"number nahi"}</span>`}
        <button class="btn sm plain" data-vo="${esc(m.id)}">›</button></div>`; }).join("")}`);
  $("#cls").onclick=closeSheet; document.querySelectorAll("[data-vo]").forEach(b=>b.onclick=()=>openView(b.dataset.vo));
}

/* ---------- jodna: tiles, mic button, styles ---------- */
if(typeof MORE_TILES!=="undefined"){
  if(!MORE_TILES.some(t=>t[0]==="mandir")) MORE_TILES.splice(2,0,["mandir","🛕","Derasar · Upashray","देरासर · उपाश्रय"]);
  if(!MORE_TILES.some(t=>t[0]==="fmap")) MORE_TILES.splice(3,0,["fmap","🗺️","Parivar ka naksha","परिवार का नक्शा"]);
}
(function(){ const orig=openMore; openMore=function(k){ if(k==="mandir"){ openMandirs(); return; } if(k==="fmap"){ openFamilyMap(); return; } return orig(k); }; })();
(function(){ const sec=$("#v-members"), grid=$("#grid"); if(!sec||!grid||$("#vsBtn")) return;
  const b=document.createElement("button"); b.id="vsBtn"; b.className="vs-fab"; b.title="Bolkar dhoondo"; b.innerHTML="🎤"; b.onclick=voiceSearch; document.body.appendChild(b);
  const upd=()=>{ const on=sec.style.display!=="none"&&!window.PENDING&&!document.querySelector("#overlay.open"); b.style.display=on?"":"none"; };
  new MutationObserver(upd).observe(sec,{attributes:true,attributeFilter:["style"]}); const ovl=$("#overlay"); if(ovl) new MutationObserver(upd).observe(ovl,{attributes:true,attributeFilter:["class"]}); setInterval(upd,800); upd(); })();
(function(){ const s=document.createElement("style"); s.textContent=`
.vs-fab{position:fixed;right:16px;bottom:84px;width:54px;height:54px;border-radius:50%;border:0;background:#7a1533;color:#fff;font-size:24px;box-shadow:0 6px 18px #0004;z-index:40}
.vs-ov{position:fixed;inset:0;background:#0007;z-index:9999;display:flex;align-items:center;justify-content:center}.vs-box{background:#fff;border-radius:20px;padding:24px;width:min(320px,86vw);text-align:center;display:flex;flex-direction:column;gap:10px;align-items:center}
.vs-mic{font-size:44px;width:84px;height:84px;border-radius:50%;background:#fbe6ec;display:flex;align-items:center;justify-content:center;animation:vsp 1.2s infinite}@keyframes vsp{0%,100%{box-shadow:0 0 0 0 #c2416b66}50%{box-shadow:0 0 0 16px #c2416b00}}
.fm-tip{background:transparent;border:0;box-shadow:none;color:#fff;font-weight:800}.fm-tip::before{display:none}`; document.head.appendChild(s); })();
