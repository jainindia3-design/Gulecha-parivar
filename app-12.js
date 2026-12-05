/* ======================= 🪷 Pachchakhan section: Navkarsi · Porsi · Sadh Porsi · Purimaddh · Avaddh · Chauvihar ======================= */
const PCH=[["navkarsi","🙏","Navkarsi","नवकारसी",D=>D.rise+48/1440,"Suryoday ke 48 minute baad"],
 ["porsi","🕘","Porsi","पोरसी",D=>D.rise+(D.set-D.rise)/4,"Din ka ¼ (1 prahar)"],
 ["sadh","🕙","Sadh Porsi","साढ़ पोरसी",D=>D.rise+(D.set-D.rise)*3/8,"Din ka ⅜ (1½ prahar)"],
 ["purimaddh","🕛","Purimaddh","पुरिमड्ढ",D=>D.rise+(D.set-D.rise)/2,"Din ka ½ (2 prahar)"],
 ["avaddh","🕒","Avaddh","अवड्ढ",D=>D.rise+(D.set-D.rise)*3/4,"Din ka ¾ (3 prahar)"],
 ["chauvihar","🌇","Chauvihar · Suryast","चौविहार · सूर्यास्त",D=>D.set,"Isse pehle bhojan-paani poora karein"]];
const jdNow=()=>Date.now()/864e5+2440587.5;
const pchFmt=(J,D)=>pkFmt(J,D).replace(/ <small>.*<\/small>/,"");
function pchLeft(mins){ mins=Math.max(0,Math.round(mins)); const h=Math.floor(mins/60), m=mins%60; return h?`${h} ghanta ${m} min`:`${m} min`; }
function pchToday(){ const pl=getPlace(), iso=isoOf(new Date()); const D=PK.day(iso,pl); if(!D) return null;
  const now=jdNow(); let list=PCH.map(p=>({k:p[0],ic:p[1],n:p[2],hi:p[3],J:p[4](D),note:p[5]}));
  let next=list.find(x=>x.J>now);
  if(!next){ const t=new Date(); t.setDate(t.getDate()+1); const D2=PK.day(isoOf(t),pl); if(D2) next={k:"navkarsi",ic:"🙏",n:"Kal ki Navkarsi",J:D2.rise+48/1440,D:D2}; }
  return {pl,D,list,next,now}; }

/* ---- Home par chhota card ---- */
function pchBar(){
  if(window.PENDING) return; const he=$("#homeExtras"); if(!he) return;
  let bar=$("#pchBar"); if(!bar){ bar=document.createElement("div"); bar.id="pchBar"; he.parentNode.insertBefore(bar,he); }
  const T=pchToday(); if(!T){ bar.innerHTML=""; return; }
  const {D,list,next,now}=T, cur=next?((next.J-now)*1440):0;
  bar.innerHTML=`<button class="pch-bar" id="pchOpen"><div class="pch-ic">🪷</div><div style="flex:1;text-align:left">
      <div class="pch-t">${next?`<b>${esc(next.n)}</b> – ${pchFmt(next.J,next.D||D)}`:"Pachchakhan"}</div>
      <small>${next?`${pchLeft(cur)} baaki`:""} · ${esc(T.pl.name.split(",")[0])} · Navkarsi ${pchFmt(list[0].J,D)} · Chauvihar ${pchFmt(list[5].J,D)}</small></div><span>›</span></button>`;
  $("#pchOpen").onclick=()=>openPachchakhan();
}

/* ---- Poora section ---- */
let pchDate=null, _pchTimer=null;
function openPachchakhan(iso){
  pchDate=iso||isoOf(new Date());
  openSheet(`<div class="sheet-head"><h2>🪷 ${L("Pachchakhan samay","पच्चक्खाण समय")}</h2><button class="x" id="cls">×</button></div><div id="pchBody"></div>`);
  $("#cls").onclick=()=>{ clearInterval(_pchTimer); closeSheet(); }; renderPch();
  clearInterval(_pchTimer); _pchTimer=setInterval(()=>{ if($("#pchBody")) renderPch(true); else clearInterval(_pchTimer); },30000);
}
function renderPch(soft){
  const box=$("#pchBody"); if(!box) return; const pl=getPlace(), iso=pchDate, D=PK.day(iso,pl), today=iso===isoOf(new Date()), now=jdNow();
  const dt=new Date(iso+"T00:00:00Z");
  if(!D){ box.innerHTML=`<div class="empty">Is jagah par suryoday/suryast nahi mila.</div>`; return; }
  const list=PCH.map(p=>({k:p[0],ic:p[1],n:p[2],hi:p[3],J:p[4](D),note:p[5]}));
  const nxt=today?list.find(x=>x.J>now):null;
  const rows=list.map(x=>{ const done=today&&x.J<=now, isN=nxt&&nxt.k===x.k;
    return `<div class="pch-row ${done?"done":""} ${isN?"next":""}"><div class="pch-ic2">${x.ic}</div><div style="flex:1"><b>${L(x.n,x.hi)}</b><small>${x.note}</small></div>
      <div style="text-align:right"><div class="pch-time">${pchFmt(x.J,D)}</div><small>${done?"✓ ho gaya":isN?pchLeft((x.J-now)*1440)+" baaki":""}</small></div></div>`; }).join("");
  const week=[...Array(7)].map((_,i)=>{ const t=new Date(dt); t.setUTCDate(t.getUTCDate()+i); const di=t.toISOString().slice(0,10), Dd=PK.day(di,pl); if(!Dd) return "";
    return `<tr class="${di===iso?"cur":""}" data-pd="${di}"><td>${t.toLocaleDateString("en-IN",{weekday:"short",day:"numeric",month:"short",timeZone:"UTC"})}</td><td>${pchFmt(Dd.rise,Dd)}</td><td><b>${pchFmt(Dd.rise+48/1440,Dd)}</b></td><td>${pchFmt(Dd.rise+(Dd.set-Dd.rise)/4,Dd)}</td><td><b>${pchFmt(Dd.set,Dd)}</b></td></tr>`; }).join("");
  const ts=(typeof tsLabel==="function")?tsLabel(iso,pl):"";
  const remOn=localStorage.getItem("gp_pch_rem")==="1";
  box.innerHTML=`<div class="sec" style="padding:12px"><div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><div style="flex:1;min-width:150px"><b>📍 ${esc(pl.name)}</b>
      <div class="sub" style="font-size:12px">${dt.toLocaleDateString("en-IN",{weekday:"long",day:"numeric",month:"long",year:"numeric",timeZone:"UTC"})}</div></div>
      <button class="btn sm plain" id="pchGps">🎯 Meri location</button><button class="btn sm plain" id="pchCity">🔎 Sheher</button></div>
      ${(typeof recentPlaces==="function"&&recentPlaces().length>1)?`<div class="pk-jump" style="margin:8px 0 0">${recentPlaces().map((r,i)=>`<button class="chip ${r.name===pl.name?"on":""}" data-prp="${i}">📍 ${esc(r.name.split(",")[0])}</button>`).join("")}</div>`:""}
      <div id="pchCityBox" style="display:none;margin-top:8px"><input id="pchCityIn" placeholder="Sheher ka naam likho" style="width:100%"></div>
      ${ts?`<div class="sub" style="font-size:13px;margin-top:8px">🗓️ ${ts}</div>`:""}</div>
    <div class="pk-date"><button class="btn sm plain" id="pchPrev">‹</button><input type="date" id="pchD" value="${iso}"><button class="btn sm plain" id="pchNext">›</button><button class="btn sm plain" id="pchToday">Aaj</button></div>
    ${nxt?`<div class="pch-big"><small>Agla pachchakhan</small><div><b>${nxt.ic} ${L(nxt.n,nxt.hi)}</b> · ${pchFmt(nxt.J,D)}</div><div class="pch-cd">${pchLeft((nxt.J-now)*1440)} baaki</div></div>`:""}
    <div class="sec" style="padding:6px 12px">
      <div class="pch-row" style="border:0"><div class="pch-ic2">🌅</div><div style="flex:1"><b>Suryoday</b><small>Sunrise</small></div><div class="pch-time">${pchFmt(D.rise,D)}</div></div>
      ${rows}</div>
    <div class="sec"><h4>📅 Agle 7 din</h4><table class="pk-grid pch-wk"><tr><th>Din</th><th>Suryoday</th><th>Navkarsi</th><th>Porsi</th><th>Chauvihar</th></tr>${week}</table>
      <p class="sub" style="font-size:11px;margin:6px 0 0">Kisi din par tap karo – us din ke poore samay dikhenge.</p></div>
    <div class="footer-actions"><button class="btn" id="pchWa">💬 WhatsApp par bhejo</button><button class="btn plain" id="pchRem">${remOn?"🔔 Yaad dilana: ON":"🔕 Yaad dilana: OFF"}</button></div>
    <p class="sub" style="font-size:11px">Samay suryoday–suryast se ganit karke nikale gaye hain; 2–3 minute ka antar rakhna achha hai. “Yaad dilana” tab kaam karta hai jab app khula ya haal mein khola gaya ho.</p>`;
  const go=d=>{ pchDate=d; renderPch(); };
  const shift=n=>{ const t=new Date(pchDate+"T00:00:00Z"); t.setUTCDate(t.getUTCDate()+n); go(t.toISOString().slice(0,10)); };
  $("#pchPrev").onclick=()=>shift(-1); $("#pchNext").onclick=()=>shift(1); $("#pchToday").onclick=()=>go(isoOf(new Date())); $("#pchD").onchange=e=>e.target.value&&go(e.target.value);
  box.querySelectorAll("[data-pd]").forEach(r=>r.onclick=()=>go(r.dataset.pd));
  box.querySelectorAll("[data-prp]").forEach(b=>b.onclick=()=>{ const r=recentPlaces()[+b.dataset.prp]; if(r){ setPlace(r); renderPch(); pchBar(); } });
  $("#pchCity").onclick=()=>{ $("#pchCityBox").style.display=""; const inp=$("#pchCityIn"); inp.focus(); if(typeof attachPlace==="function") attachPlace(inp,r=>{ setPlace({name:r.name,lat:r.lat,lon:r.lon,tz:r.tz||"Asia/Kolkata"}); renderPch(); pchBar(); }); };
  $("#pchGps").onclick=()=>{ if(!navigator.geolocation){ toast("Location nahi mili"); return; } toast("Location dhoondh rahe hain…");
    navigator.geolocation.getCurrentPosition(async p=>{ const lat=p.coords.latitude, lon=p.coords.longitude; let name="Meri location";
      try{ const r=await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&zoom=10&lat=${lat}&lon=${lon}`); const j=await r.json(), a=j.address||{}; name=[a.city||a.town||a.village||a.county,a.state].filter(Boolean).join(", ")||name; }catch(e){}
      setPlace({name,lat,lon,tz:Intl.DateTimeFormat().resolvedOptions().timeZone||"Asia/Kolkata"}); renderPch(); pchBar(); },()=>toast("Location ki permission nahi mili"),{timeout:15000}); };
  $("#pchWa").onclick=()=>{ const txt=`🪷 *Pachchakhan samay* – ${pl.name.split(",")[0]}\n📅 ${dt.toLocaleDateString("en-IN",{weekday:"long",day:"numeric",month:"long",timeZone:"UTC"})}\n\n🌅 Suryoday: ${pchFmt(D.rise,D)}\n`+list.map(x=>`${x.ic} ${x.n}: ${pchFmt(x.J,D)}`).join("\n")+`\n\n– Gulecha Parivar app 🙏`;
    window.open("https://wa.me/?text="+encodeURIComponent(txt),"_blank"); };
  $("#pchRem").onclick=async()=>{ const on=localStorage.getItem("gp_pch_rem")==="1";
    if(!on){ if(!("Notification" in window)){ toast("Is phone par notification nahi chalti"); return; } const p=await Notification.requestPermission(); if(p!=="granted"){ toast("Notification ki permission do"); return; } localStorage.setItem("gp_pch_rem","1"); toast("Yaad dilana ON ✓"); }
    else { localStorage.setItem("gp_pch_rem","0"); toast("Yaad dilana OFF"); } schedulePchRem(); renderPch(); };
}

/* ---- Yaad dilana (app khula ho tab) ---- */
let _pchT=[];
function schedulePchRem(){
  _pchT.forEach(clearTimeout); _pchT=[]; if(localStorage.getItem("gp_pch_rem")!=="1"||!("Notification" in window)||Notification.permission!=="granted") return;
  const T=pchToday(); if(!T) return;
  T.list.forEach(x=>{ const ms=(x.J-jdNow())*864e5; if(ms<=0||ms>20*3600e3) return;
    const fire=(pre)=>{ const title=pre?`⏰ ${x.n} – ${pre} minute mein`:`🪷 ${x.n} ka samay ho gaya`, opt={body:`${pchFmt(x.J,T.D)} · ${T.pl.name.split(",")[0]}`,icon:"icon-192.png",tag:"pch-"+x.k+(pre||"")};
      navigator.serviceWorker&&navigator.serviceWorker.ready?navigator.serviceWorker.ready.then(r=>r.showNotification(title,opt)).catch(()=>new Notification(title,opt)):new Notification(title,opt); };
    if(x.k==="chauvihar"&&ms>15*60e3) _pchT.push(setTimeout(()=>fire(15),ms-15*60e3));
    _pchT.push(setTimeout(()=>fire(0),ms)); });
}

/* ---- jodna ---- */
if(typeof MORE_TILES!=="undefined"&&!MORE_TILES.some(t=>t[0]==="pch")) MORE_TILES.splice(0,0,["pch","🪷","Navkarsi · Porsi · Chauvihar","नवकारसी · पोरसी · चौविहार"]);
(function(){ const orig=openMore; openMore=function(k){ if(k==="pch"){ openPachchakhan(); return; } return orig(k); }; })();
(function(){ const start=()=>{ if(window.PENDING) return; pchBar(); schedulePchRem(); };
  setTimeout(start,1200); setInterval(()=>{ if(!window.PENDING) pchBar(); },60000);
  document.addEventListener("visibilitychange",()=>{ if(!document.hidden&&!window.PENDING){ pchBar(); schedulePchRem(); } }); })();
(function(){ const s=document.createElement("style"); s.textContent=`
.pch-bar{display:flex;gap:12px;align-items:center;width:100%;border:1px solid #e7cfa8;background:linear-gradient(90deg,#fff8ec,#fff);border-radius:16px;padding:10px 14px;margin:0 0 12px;font:inherit;color:#2b2220;cursor:pointer}
.pch-bar small{color:#7a6a62;font-size:12px}.pch-ic{font-size:28px}.pch-t{font-size:15px}.pch-bar>span{font-size:22px;color:#b0a098}
.pch-big{background:linear-gradient(135deg,#7a1533,#c2416b);color:#fff;border-radius:16px;padding:14px 16px;margin:0 0 12px}.pch-big small{opacity:.85}.pch-big b{font-size:19px}.pch-cd{font-size:24px;font-weight:800;margin-top:4px}
.pch-row{display:flex;gap:10px;align-items:center;padding:10px 0;border-top:1px dashed #eadfd6}.pch-row small{display:block;font-size:11.5px;color:#8a7a72}.pch-ic2{font-size:22px;width:30px;text-align:center}
.pch-time{font-size:17px;font-weight:800;color:#7a1533;white-space:nowrap}.pch-row.done{opacity:.5}.pch-row.next{background:#fbe6ec;border-radius:12px;padding:10px 8px;border-top-color:transparent}
.pch-wk td,.pch-wk th{font-size:12px;padding:6px 4px;text-align:center}.pch-wk tr[data-pd]{cursor:pointer}`; document.head.appendChild(s); })();
