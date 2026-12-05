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

/* ======================= 📿 Pachchakhan sutra (lene ke paath) ======================= */
const PS=(()=>{
  const H={A4:"चउव्विहं पि आहारं, असणं, पाणं, खाइमं, साइमं",A3:"तिविहं पि आहारं, असणं, खाइमं, साइमं",A2:"दुविहं पि आहारं, असणं, खाइमं",
    G4:"अन्नत्थणाभोगेणं, सहसागारेणं, महत्तरागारेणं, सव्वसमाहिवत्तियागारेणं",
    GP:"अन्नत्थणाभोगेणं, सहसागारेणं, पच्छन्नकालेणं, दिसामोहेणं, साहुवयणेणं, महत्तरागारेणं, सव्वसमाहिवत्तियागारेणं",
    VG:"विगइओ पच्चक्खाइ; अन्नत्थणाभोगेणं, सहसागारेणं, लेवालेवेणं, गिहत्थसंसट्ठेणं, उक्खित्तविवेगेणं, पडुच्चमक्खिएणं, पारिट्ठावणियागारेणं, महत्तरागारेणं, सव्वसमाहिवत्तियागारेणं",
    AY:"आयंबिलं पच्चक्खाइ; अन्नत्थणाभोगेणं, सहसागारेणं, लेवालेवेणं, गिहत्थसंसट्ठेणं, उक्खित्तविवेगेणं, पारिट्ठावणियागारेणं, महत्तरागारेणं, सव्वसमाहिवत्तियागारेणं",
    GE:"अन्नत्थणाभोगेणं, सहसागारेणं, सागारियागारेणं, आउंटणपसारेणं, गुरुअब्भुट्ठाणेणं, पारिट्ठावणियागारेणं, महत्तरागारेणं, सव्वसमाहिवत्तियागारेणं",
    GU:"अन्नत्थणाभोगेणं, सहसागारेणं, पारिट्ठावणियागारेणं, महत्तरागारेणं, सव्वसमाहिवत्तियागारेणं",
    PN:"पाणस्स लेवेण वा, अलेवेण वा, अच्छेण वा, बहुलेवेण वा, ससित्थेण वा, असित्थेण वा",
    PORP:"उग्गए सूरे, नमुक्कारसहियं, पोरिसिं, साड्ढपोरिसिं, मुट्ठिसहियं पच्चक्खाइ; उग्गए सूरे "};
  const R={A4:"chauvviham pi aharam, asanam, panam, khaimam, saimam",A3:"tiviham pi aharam, asanam, khaimam, saimam",A2:"duviham pi aharam, asanam, khaimam",
    G4:"annatthanabhogenam, sahasagarenam, mahattaragarenam, savvasamahivattiyagarenam",
    GP:"annatthanabhogenam, sahasagarenam, pachchhannakalenam, disamohenam, sahuvayanenam, mahattaragarenam, savvasamahivattiyagarenam",
    VG:"vigaio pachchakkhai; annatthanabhogenam, sahasagarenam, levalevenam, gihatthasamsatthenam, ukkhittavivegenam, paduchchamakkhienam, paritthavaniyagarenam, mahattaragarenam, savvasamahivattiyagarenam",
    AY:"ayambilam pachchakkhai; annatthanabhogenam, sahasagarenam, levalevenam, gihatthasamsatthenam, ukkhittavivegenam, paritthavaniyagarenam, mahattaragarenam, savvasamahivattiyagarenam",
    GE:"annatthanabhogenam, sahasagarenam, sagariyagarenam, auntanapasarenam, guruabbhutthanenam, paritthavaniyagarenam, mahattaragarenam, savvasamahivattiyagarenam",
    GU:"annatthanabhogenam, sahasagarenam, paritthavaniyagarenam, mahattaragarenam, savvasamahivattiyagarenam",
    PN:"panassa levena va, alevena va, achchhena va, bahulevena va, sasitthena va, asitthena va",
    PORP:"uggae sure, namukkarasahiyam, porisim, saddhaporisim, mutthisahiyam pachchakkhai; uggae sure "};
  const T=(X,parts)=>parts.map(p=>X[p]!==undefined?X[p]:p).join("");
  /* [key, naam, kab, samay-key (PCH), hindi parts, roman parts] */
  const L=[
   ["navkarsi","Navkarsi (Namukkarsi)","Subah – suryoday se pehle lein; Navkarsi ke samay ke baad paarein","navkarsi",
     ["उग्गए सूरे, नमुक्कारसहियं, मुट्ठिसहियं पच्चक्खाइ; ","A4","; ","G4"," वोसिरइ।"],["uggae sure, namukkarasahiyam, mutthisahiyam pachchakkhai; ","A4","; ","G4"," vosirai."]],
   ["porsi","Porsi · Sadh Porsi","Subah lein; Porsi / Sadh Porsi ke samay ke baad paarein (sirf ek naam bolein)","porsi",
     ["PORP","A4","; ","GP"," वोसिरइ।"],["PORP","A4","; ","GP"," vosirai."]],
   ["purimaddh","Purimaddh · Avaddh","Subah lein; Purimaddh / Avaddh ke samay ke baad paarein","purimaddh",
     ["सूरे उग्गए, पुरिमड्ढं (अवड्ढं) मुट्ठिसहियं पच्चक्खाइ; ","A4","; ","GP"," वोसिरइ।"],["sure uggae, purimaddham (avaddham) mutthisahiyam pachchakkhai; ","A4","; ","GP"," vosirai."]],
   ["ekasana","Ekasana / Biyasana","Subah lein – din mein ek (Biyasana mein do) baar ek jagah baithkar bhojan","porsi",
     ["PORP","A4","; ","GP","; ","VG","; एगासणं (बियासणं) पच्चक्खाइ; ","A3","; ","GE","; ","PN"," वोसिरइ।"],
     ["PORP","A4","; ","GP","; ","VG","; egasanam (biyasanam) pachchakkhai; ","A3","; ","GE","; ","PN"," vosirai."]],
   ["ayambil","Ayambil (Aambil)","Subah lein – ek baar, bina vigai (ghee, tel, doodh, dahi, gud, shakkar) ka bhojan","porsi",
     ["PORP","A4","; ","GP","; ","AY","; एगासणं पच्चक्खाइ; ","A3","; ","GE","; ","PN"," वोसिरइ।"],
     ["PORP","A4","; ","GP","; ","AY","; egasanam pachchakkhai; ","A3","; ","GE","; ","PN"," vosirai."]],
   ["upvas3","Upvas – Tivihar (paani ke saath)","Subah lein – din bhar bhojan nahi, sirf ubla paani (Porsi ke baad)","porsi",
     ["सूरे उग्गए, अब्भत्तट्ठं पच्चक्खाइ; ","A3","; ","GU","; पाणहार पोरिसिं, साड्ढपोरिसिं, मुट्ठिसहियं पच्चक्खाइ; ","GP","; ","PN"," वोसिरइ।"],
     ["sure uggae, abbhattattham pachchakkhai; ","A3","; ","GU","; panahar porisim, saddhaporisim, mutthisahiyam pachchakkhai; ","GP","; ","PN"," vosirai."]],
   ["upvas4","Upvas – Chauvihar (bina paani)","Subah lein – din-raat kuch bhi nahi, paani bhi nahi","",
     ["सूरे उग्गए, अब्भत्तट्ठं पच्चक्खाइ; ","A4","; ","GU"," वोसिरइ।"],["sure uggae, abbhattattham pachchakkhai; ","A4","; ","GU"," vosirai."]],
   ["chauvihar","Chauvihar (shaam)","Suryast se pehle – raat bhar chaaron aahaar ka tyag","chauvihar",
     ["दिवसचरिमं पच्चक्खाइ; ","A4","; ","G4"," वोसिरइ।"],["divasacharimam pachchakkhai; ","A4","; ","G4"," vosirai."]],
   ["tivihar","Tivihar (shaam)","Suryast se pehle – raat ko sirf paani chhut","chauvihar",
     ["दिवसचरिमं पच्चक्खाइ; ","A3","; ","G4"," वोसिरइ।"],["divasacharimam pachchakkhai; ","A3","; ","G4"," vosirai."]],
   ["duvihar","Duvihar (shaam)","Suryast se pehle – paani aur dawai/mukhvas chhut","chauvihar",
     ["दिवसचरिमं पच्चक्खाइ; ","A2","; ","G4"," वोसिरइ।"],["divasacharimam pachchakkhai; ","A2","; ","G4"," vosirai."]],
   ["panahar","Panahar (shaam – Ekasana/Ayambil/Upvas wale)","Suryast se pehle – din mein liye paani ka bhi tyag","chauvihar",
     ["पाणहार दिवसचरिमं पच्चक्खाइ; ","G4"," वोसिरइ।"],["panahar divasacharimam pachchakkhai; ","G4"," vosirai."]],
   ["ganthsi","Ganthsi / Mutthisi (gaanth / mutthi ke saath)","Kabhi bhi – gaanth kholne / mutthi kholne tak tyag","",
     ["गंठिसहियं (मुट्ठिसहियं) पच्चक्खाइ; ","A4","; ","G4"," वोसिरइ।"],["ganthisahiyam (mutthisahiyam) pachchakkhai; ","A4","; ","G4"," vosirai."]],
   ["desavagasik","Desavagasik","Samayik / pauṣadh ke baad – upbhog-paribhog ki maryada","",
     ["देसावगासियं उवभोगं परिभोगं पच्चक्खाइ; ","G4"," वोसिरइ।"],["desavagasiyam uvabhogam paribhogam pachchakkhai; ","G4"," vosirai."]],
  ];
  const PAAR=["उग्गए सूरे, नमुक्कारसहियं ______ पच्चक्खाण कियुं (किया); फासियं, पालियं, सोहियं, तीरियं, किट्टियं, आराहियं; जं च न आराहियं, तस्स मिच्छा मि दुक्कडं।",
              "uggae sure, namukkarasahiyam ______ pachchakkhan kiyum (kiya); phasiyam, paliyam, sohiyam, tiriyam, kittiyam, arahiyam; jam cha na arahiyam, tassa michchha mi dukkadam."];
  return {list:L,get:(it,dev,self)=>{ let s=T(dev?H:R,dev?it[4]:it[5]); if(self) s=dev?s.replace(/पच्चक्खाइ/g,"पच्चक्खामि").replace(/वोसिरइ/g,"वोसिरामि"):s.replace(/pachchakkhai/g,"pachchakkhami").replace(/vosirai/g,"vosirami"); return s; },PAAR};
})();
function openSutra(){
  const dev=localStorage.getItem("gp_ps_dev")!=="0", self=localStorage.getItem("gp_ps_self")!=="0", big=localStorage.getItem("gp_ps_big")==="1";
  const T=pchToday(); const tm=k=>{ if(!T||!k) return ""; const x=T.list.find(y=>y.k===k); return x?pchFmt(x.J,T.D):""; };
  openSheet(`<div class="sheet-head"><h2>📿 Pachchakhan sutra</h2><button class="x" id="cls">×</button></div>
    <div class="pk-jump"><button class="chip ${dev?"on":""}" data-ps="dev1">अ हिंदी लिपि</button><button class="chip ${!dev?"on":""}" data-ps="dev0">A Roman</button>
      <button class="chip ${self?"on":""}" data-ps="self1">🙋 Khud lena</button><button class="chip ${!self?"on":""}" data-ps="self0">🙏 Guru se</button><button class="chip ${big?"on":""}" data-ps="big">🔠 Bade akshar</button></div>
    <p class="sub" style="font-size:12px;margin:4px 0 10px">${self?"Khud lete samay <b>pachchakkhami … vosirami</b> bolein.":"Guru maharaj dete samay <b>pachchakkhai … vosirai</b> bolte hain; aap ‘vosirami’ kahein."}</p>
    ${PS.list.map(it=>`<details class="ps-card"><summary><b>${it[1]}</b>${tm(it[3])?` <span class="ps-tm">⏰ ${tm(it[3])}</span>`:""}<small>${it[2]}</small></summary>
      <div class="ps-txt ${big?"big":""}">${esc(PS.get(it,dev,self))}</div><div class="footer-actions"><button class="btn sm plain" data-psc="${it[0]}">📋 Copy</button><button class="btn sm plain" data-psw="${it[0]}">💬 Bhejo</button></div></details>`).join("")}
    <details class="ps-card"><summary><b>✅ Pachchakhan paarne ka sutra</b><small>Samay poora hone par – khali jagah mein apna pachchakhan bolein (jaise “Porsi”, “Ekasana”)</small></summary><div class="ps-txt ${big?"big":""}">${esc(PS.PAAR[dev?0:1])}</div></details>
    <div class="pk-note" style="margin-top:10px">🙏 Yeh paath Shwetambar parampara ke hisab se diye gaye hain. Gachh / sampraday ke hisab se kuch shabd alag ho sakte hain – kisi bhi shanka mein guru maharaj ya apni pothi se mila lein.</div>`);
  $("#cls").onclick=closeSheet;
  document.querySelectorAll("[data-ps]").forEach(b=>b.onclick=()=>{ const v=b.dataset.ps; if(v.startsWith("dev")) localStorage.setItem("gp_ps_dev",v.slice(3)); else if(v.startsWith("self")) localStorage.setItem("gp_ps_self",v.slice(4)); else localStorage.setItem("gp_ps_big",big?"0":"1"); openSutra(); });
  const txtOf=k=>{ const it=PS.list.find(x=>x[0]===k); return `📿 ${it[1]}\n\n${PS.get(it,dev,self)}`; };
  document.querySelectorAll("[data-psc]").forEach(b=>b.onclick=async()=>{ try{ await navigator.clipboard.writeText(txtOf(b.dataset.psc)); toast("Copy ho gaya ✓"); }catch(e){ toast("Copy nahi hua"); } });
  document.querySelectorAll("[data-psw]").forEach(b=>b.onclick=()=>window.open("https://wa.me/?text="+encodeURIComponent(txtOf(b.dataset.psw)),"_blank"));
}
(function(){ const orig=renderPch; renderPch=function(soft){ orig(soft); const fa=document.querySelector("#pchBody .footer-actions"); if(fa&&!$("#pchSutra")){ const b=document.createElement("button"); b.id="pchSutra"; b.className="btn"; b.textContent="📿 Pachchakhan sutra (lene ke paath)"; b.style.width="100%"; fa.parentNode.insertBefore(b,fa); b.onclick=openSutra; } }; })();
if(typeof MORE_TILES!=="undefined"&&!MORE_TILES.some(t=>t[0]==="sutra")) MORE_TILES.splice(1,0,["sutra","📿","Pachchakhan sutra","पच्चक्खाण सूत्र"]);
(function(){ const orig=openMore; openMore=function(k){ if(k==="sutra"){ openSutra(); return; } return orig(k); }; })();
(function(){ const s=document.createElement("style"); s.textContent=`
.ps-card{background:#fff;border:1px solid #eadfd6;border-radius:14px;padding:10px 12px;margin:0 0 8px}.ps-card summary{cursor:pointer;list-style:none}.ps-card summary::-webkit-details-marker{display:none}
.ps-card summary b{font-size:16px}.ps-card summary small{display:block;font-size:12px;color:#8a7a72;margin-top:2px}.ps-tm{font-size:12px;background:#fbe6ec;color:#7a1533;border-radius:8px;padding:1px 6px;margin-left:4px}
.ps-txt{margin-top:10px;font-size:17px;line-height:1.9;background:#fff8ec;border-radius:12px;padding:12px;color:#2b2220}.ps-txt.big{font-size:22px;line-height:2}`; document.head.appendChild(s); })();
