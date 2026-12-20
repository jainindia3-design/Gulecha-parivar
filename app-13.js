/* ======================= ✨ Poster par "aane wala saal" – kundli se chhota shubh bhavishyafal ======================= */
const BF=(()=>{
  const RASHI_H=["मेष","वृषभ","मिथुन","कर्क","सिंह","कन्या","तुला","वृश्चिक","धनु","मकर","कुंभ","मीन"];
  const STRENGTH=["आपका जोश नई शुरुआत को जीत में बदलेगा","धैर्य और मेहनत से पक्की समृद्धि आएगी","नए विचार और संपर्क नई राह खोलेंगे","परिवार का प्यार आपकी सबसे बड़ी ताकत बनेगा",
    "आपका आत्मविश्वास सबको प्रेरित करेगा","आपकी लगन हर काम को सफल बनाएगी","आपका संतुलन रिश्तों में मिठास लाएगा","आपकी दृढ़ इच्छा हर बाधा पार करेगी",
    "धर्म और ज्ञान से भाग्य चमकेगा","आपकी मेहनत ऊँचा मुकाम दिलाएगी","नई सोच से बड़ा मौका मिलेगा","आपकी करुणा से सुख-शांति बढ़ेगी"];
  const GURU_GOOD={2:"धन और परिवार में बढ़त के योग",5:"बुद्धि, संतान और खुशियों में वृद्धि",7:"साझेदारी और रिश्तों में शुभता",9:"भाग्य का पूरा साथ, शुभ यात्राएं",11:"इच्छाएं पूरी होंगी, लाभ के अवसर"};
  const GURU_MID={1:"नई पहचान और आत्मविकास का साल",3:"हिम्मत से नए काम शुरू करें",4:"घर-परिवार में सुख के प्रयास सफल",6:"मेहनत से हर चुनौती पर जीत",8:"धैर्य से छुपी शक्ति जागेगी",10:"काम में बड़ी जिम्मेदारी और सम्मान",12:"सेवा, दान और आध्यात्म से शांति"};
  const SHANI={1:"अनुशासन से मजबूत नींव बनेगी",2:"सोच-समझ कर बचत – लाभ पक्का",3:"मेहनत का भरपूर फल मिलेगा",6:"विरोधी भी आपके कायल होंगे",11:"लंबे समय की मेहनत अब रंग लाएगी"};
  const ANN_TATVA={same:"एक-दूसरे की सोच से मेल – साथ और गहरा होगा",fw:"जोश और समझ का सुंदर मेल – नए सपने साकार",ew:"स्थिरता और प्रेम का संगम – घर में सुख-समृद्धि",fe:"ऊर्जा और धैर्य मिलकर बड़े लक्ष्य पाएंगे",aw:"बातचीत से रिश्ता और मधुर होगा",ae:"नई सोच और ठोस कदम – प्रगति का साल",fa:"उत्साह और नए अनुभवों से भरा साल",default:"साथ मिलकर हर मुश्किल आसान होगी"};
  const TAT=s=>["f","e","a","w"][s%4];
  const LUCKY=[["लाल","9","मूंगा"],["सफेद / गुलाबी","6","ओपल"],["हरा","5","पन्ना"],["सफेद / चांदी","2","मोती"],["सुनहरा / नारंगी","1","माणिक"],["हरा","5","पन्ना"],
    ["सफेद / गुलाबी","6","ओपल / हीरा"],["लाल / मैरून","9","मूंगा"],["पीला","3","पुखराज"],["नीला","8","नीलम (सलाह से)"],["नीला / आसमानी","8","नीलम (सलाह से)"],["पीला","3","पुखराज"]];
  const AK="Chu Che Cho La Li Lu Le Lo A I U E O Va Vi Vu Ve Vo Ka Ki Ku Gha Ng Chha Ke Ko Ha Hi Hu He Ho Da Di Du De Do Ma Mi Mu Me Mo Ta Ti Tu Te To Pa Pi Pu Sha Na Tha Pe Po Ra Ri Ru Re Ro Ta Ti Tu Te To Na Ni Nu Ne No Ya Yi Yu Ye Yo Bha Bhi Bhu Dha Pha Dha Be Bo Ja Ji Khi Khu Khe Kho Ga Gi Gu Ge Go Sa Si Su Se So Da Di Du Tha Jha Na De Do Cha Chi".split(" ");
  const luckyLine=(ms,L)=>{ const l=LUCKY[ms]; return [`🎨 शुभ रंग: ${l[0]}   ·   🔢 शुभ अंक: ${l[1]}`,`💎 शुभ रत्न: ${l[2]}`+(L!=null?`   ·   🔤 शुभ अक्षर: ${AK[Math.floor(L/(360/108))]}`:"")]; };
  function moonSign(m){ if(!m||!m.dob) return null; const [y,mo,d]=m.dob.split("-").map(Number); const [hh,mm]=(m.tob||"12:00").split(":").map(Number);
    const J=Panchang.jd(y,mo,d,(hh||12)+(mm||0)/60-5.5); const L=((Panchang.moon(J)-Panchang.ayan(J))%360+360)%360; moonSign.L=L; return Math.floor(L/30); }
  async function transit(body){ try{ await loadLib("astro"); const t=Astronomy.MakeTime(new Date()); const T=t.tt/36525, ay=23.85306+1.39722*T;
      const v=Astronomy.GeoVector(body,t,true), r=Astronomy.RotateVector(Astronomy.Rotation_EQJ_ECT(t),v); const L=Math.atan2(r.y,r.x)*180/Math.PI;
      return Math.floor((((L-ay)%360)+360)%360/30); }catch(e){ return null; } }
  async function bday(m){ const ms=moonSign(m); if(ms==null) return null; const mL=moonSign.L; const [g,s]=await Promise.all([transit("Jupiter"),transit("Saturn")]);
    const out=[]; if(g!=null){ const h=((g-ms+12)%12)+1; out.push("🌟 "+(GURU_GOOD[h]||GURU_MID[h])); }
    out.push("💪 "+STRENGTH[ms]); if(s!=null){ const h=((s-ms+12)%12)+1; if(SHANI[h]) out.push("🏆 "+SHANI[h]); else out.push("🙏 कुलदेवी की कृपा से हर दिन शुभ"); }
    return {title:`✨ आने वाला साल · ${RASHI_H[ms]} राशि`,lines:out.slice(0,3),lucky:luckyLine(ms,mL)}; }
  async function ann(m,sp){ const a=moonSign(m), b=sp?moonSign(sp):null; if(a==null) return null; const g=await transit("Jupiter"); const out=[];
    if(b!=null){ const ta=TAT(a),tb=TAT(b); const k=ta===tb?"same":[ta,tb].sort().join(""); out.push("💞 "+(ANN_TATVA[k]||ANN_TATVA.default)); }
    if(g!=null){ const h=((g-a+12)%12)+1; out.push("🌟 "+([5,7,9,11,2].includes(h)?"गुरु की कृपा – शुभ समाचार और खुशियों के योग":"साथ मिलकर लिए फैसले सफलता दिलाएंगे")); }
    out.push("🏡 परिवार में सुख, सम्मान और प्रेम बढ़ेगा"); if(out.length<3) out.unshift("💞 एक-दूसरे का साथ हर मुश्किल आसान करेगा");
    return {title:`✨ आपकी जोड़ी का आने वाला साल`,lines:out.slice(0,3),lucky:["🎨 शुभ रंग: लाल / गुलाबी   ·   🔢 शुभ अंक: 6","💎 शुभ रत्न: ओपल / हीरा   ·   📅 शुभ दिन: शुक्रवार"]}; }
  const MONTHS=["अप्रैल","मई","जून","जुलाई","अगस्त","सितंबर","अक्टूबर","नवंबर","दिसंबर","जनवरी","फरवरी","मार्च"]; // Surya Mesh se Meen tak (lagbhag)
  function bestMonths(ms){ return [2,5,9,10].map(h=>(ms+h)%12).sort((a,b)=>a-b).map(i=>MONTHS[i]).join(", "); }
  const BLESS=["मंगलं भगवान वीरो, मंगलं गौतमो प्रभुः। मंगलं स्थूलिभद्राद्या, जैन धर्मोऽस्तु मंगलम्॥","शिवमस्तु सर्वजगतः, परहितनिरता भवन्तु भूतगणाः। दोषाः प्रयान्तु नाशं, सर्वत्र सुखी भवतु लोकः॥","खामेमि सव्वजीवे, सव्वे जीवा खमंतु मे। मित्ती मे सव्वभूएसु, वेरं मज्झ न केणई॥"];
  function ageLine(age){ if(age==null) return null; if(age<13) return "📚 पढ़ाई और खेल दोनों में चमकेंगे"; if(age<23) return "🎓 पढ़ाई में शानदार सफलता के योग"; if(age<60) return "💼 काम-धंधे में तरक्की और नई पहचान"; return "🌿 अच्छी सेहत, सुकून और परिवार का भरपूर प्यार"; }
  return {bday,ann,bestMonths,BLESS,ageLine,moonSign};
})();

/* Poster ke beech mein (sandesh ke neeche, footer ke upar) bhavishyafal ka dabba + frame, milestone, tyohar */
const MILE_B={1:"पहला जन्मदिन",16:"स्वीट सिक्सटीन",18:"अठारहवाँ",21:"इक्कीसवाँ",25:"पच्चीसवाँ",50:"स्वर्ण जयंती",51:"",60:"षष्ठिपूर्ति",61:"",70:"सप्तति",75:"अमृत महोत्सव",80:"सहस्र चंद्र दर्शन",90:"नवति",100:"शताब्दी"};
const MILE_A={1:"पहली सालगिरह",5:"काष्ठ (लकड़ी)",10:"दसवीं सालगिरह",25:"रजत जयंती",40:"माणिक जयंती",50:"स्वर्ण जयंती",60:"हीरक जयंती",75:"अमृत जयंती"};
function nearFest(iso){ const y=+iso.slice(0,4), t=Date.parse(iso); let list=[]; try{ list=festivalDates(y).map(f=>({...f,hi:f.hi||f.name})); }catch(e){}
  try{ if(typeof jainDates==="function") list=list.concat(jainDates(y).filter(j=>/Diwali|Samvatsari|Paryushan Mahaparva aarambh|Janma Kalyanak|Akshaya|Gyan Panchami/.test(j.name))); }catch(e){}
  const f=list.filter(f=>Math.abs(Date.parse(f.iso)-t)<=2*864e5).sort((a,b)=>Math.abs(Date.parse(a.iso)-t)-Math.abs(Date.parse(b.iso)-t))[0]; return f||null; }
function drawFrame(x,cx,cy,r,th,style){ x.save();
  if(style===0){ const n=Math.round(2*Math.PI*(r+20)/34); for(let i=0;i<n;i++){ const a=i/n*6.283; flower(x,cx+Math.cos(a)*(r+22),cy+Math.sin(a)*(r+22),15,th.deco[i%th.deco.length],"#fff3b0"); } }
  else if(style===1){ x.strokeStyle="#d4a017"; x.lineWidth=10; x.beginPath(); x.arc(cx,cy,r+26,0,6.283); x.stroke(); x.lineWidth=3; x.beginPath(); x.arc(cx,cy,r+40,0,6.283); x.stroke();
    const n=48; for(let i=0;i<n;i++){ const a=i/n*6.283; x.fillStyle=i%2?"#fff3b0":"#d4a017"; x.beginPath(); x.arc(cx+Math.cos(a)*(r+40),cy+Math.sin(a)*(r+40),5,0,6.283); x.fill(); } }
  else { const n=36; for(let i=0;i<n;i++){ const a=i/n*6.283; x.save(); x.translate(cx+Math.cos(a)*(r+26),cy+Math.sin(a)*(r+26)); x.rotate(a+Math.PI/2); x.fillStyle=i%2?"#2d6a4f":"#52b788"; x.beginPath(); x.ellipse(0,0,9,20,0,0,6.283); x.fill(); x.restore(); }
    [0,Math.PI].forEach(a=>flower(x,cx+Math.cos(a-Math.PI/2)*(r+26),cy+Math.sin(a-Math.PI/2)*(r+26),26,th.deco[0],"#fff3b0")); }
  x.restore(); }
function emojiAt(x,t,px,py,sz){ x.save(); x.font=`${sz}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`; x.textAlign="center"; x.textBaseline="middle"; x.fillText(t,px,py); x.restore(); }
function sealAt(x,cx,cy,num,txt,silver){ x.save(); const g=x.createRadialGradient(cx-20,cy-20,10,cx,cy,90); g.addColorStop(0,silver?"#ffffff":"#fff6c8"); g.addColorStop(.5,silver?"#c0c7d1":"#f2c14e"); g.addColorStop(1,silver?"#8c96a5":"#b8860b");
  x.shadowColor="rgba(0,0,0,.35)"; x.shadowBlur=18; x.fillStyle=g; x.beginPath(); for(let i=0;i<32;i++){ const a=i/32*6.283, rr=i%2?82:92; x.lineTo(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr);} x.closePath(); x.fill(); x.shadowBlur=0;
  x.strokeStyle="rgba(90,50,0,.5)"; x.lineWidth=2; x.beginPath(); x.arc(cx,cy,70,0,6.283); x.stroke();
  x.fillStyle="#5a2a00"; x.textAlign="center"; x.font='800 60px "Mukta",sans-serif'; x.fillText(String(num),cx,cy+14); x.font='700 20px "Mukta",sans-serif'; if(txt) x.fillText(txt.length>12?txt.slice(0,12):txt,cx,cy+44); x.restore(); }
(function(){
  const orig=drawPoster;
  drawPoster=async function(e,themeIdx,msg){
    const c=await orig(e,themeIdx,msg);
    const P=posterInfo(e); if(P.kind!=="bday"&&P.kind!=="ann") return c;
    const th=THEMES[P.kind][themeIdx%THEMES[P.kind].length], TOP=200, cx0=c.getContext("2d"), W=c.width; cx0.setTransform(1,0,0,1,0,0);
    const yr=+e.iso.slice(0,4), age=P.kind==="bday"&&P.mb.dob?yr-+P.mb.dob.slice(0,4):null, yrs=P.kind==="ann"&&P.mb.anniversary?yr-+P.mb.anniversary.slice(0,4):null;
    /* 1) photo frame */
    const fs=themeIdx%3; if(P.kind==="bday") drawFrame(cx0,W/2,TOP+575,240,th,fs); else { drawFrame(cx0,W/2-150,TOP+560,190,th,fs); drawFrame(cx0,W/2+150,TOP+560,190,th,fs); }
    /* 2) umar ke hisab se */
    if(age!=null&&age<13) [["🧸",90,TOP+330],["🦄",990,TOP+330],["🍭",80,TOP+1180],["🎂",1000,TOP+1180]].forEach(([t,px,py])=>emojiAt(cx0,t,px,py,78));
    else if(age!=null&&age>=60) [["🪔",90,TOP+330],["🌺",990,TOP+330],["🙏",80,TOP+1180],["🌼",1000,TOP+1180]].forEach(([t,px,py])=>emojiAt(cx0,t,px,py,70));
    /* 3) milestone */
    const mb=P.kind==="bday"?(age!=null&&MILE_B[age]!==undefined?[age,MILE_B[age]]:null):(yrs!=null&&MILE_A[yrs]!==undefined?[yrs,MILE_A[yrs]]:null);
    if(mb) sealAt(cx0,P.kind==="bday"?W/2+230:W/2+300,TOP+(P.kind==="bday"?400:420),mb[0],mb[1],P.kind==="ann"&&mb[0]===25);
    if(posterState&&posterState.noBf) return c;
    let F=null; try{ F=P.kind==="bday"?await BF.bday(P.mb):await BF.ann(P.mb,P.sp); }catch(x){} if(!F) return c;
    /* 5,7) umar wali line + shubh mahine */
    const ms=BF.moonSign(P.mb); const al=P.kind==="bday"?BF.ageLine(age):null;
    if(al) F.lines[1]=al; if(ms!=null) F.lines[2]="📅 सबसे शुभ महीने: "+BF.bestMonths(ms);
    const bless=BF.BLESS[hashStr(P.mb.id||"x")%BF.BLESS.length];
    const fest=nearFest(e.iso);
    const FOOT=120, H0=c.height, cut=H0-FOOT, FEST=fest?84:0, BOX=FEST+90+3*54+(F.lucky?F.lucky.length*72:0)+90;
    const n=document.createElement("canvas"); n.width=W; n.height=H0+BOX; const x=n.getContext("2d");
    x.drawImage(c,0,0,W,cut,0,0,W,cut);
    { const d=cx0.getImageData(W/2,cut-1,1,1).data; x.fillStyle=`rgb(${d[0]},${d[1]},${d[2]})`; x.fillRect(0,cut,W,BOX); }
    x.drawImage(c,0,cut,W,FOOT,0,cut+BOX,W,FOOT);
    const px=cx0.getImageData(W/2,cut-1,1,1).data, dark=(px[0]*.299+px[1]*.587+px[2]*.114)<140;
    let by=cut+10;
    /* 4) tyohar */
    if(fest){ x.save(); x.fillStyle=dark?"rgba(255,255,255,.15)":"rgba(255,170,0,.18)"; x.strokeStyle="#f4a300"; x.lineWidth=3; x.beginPath(); x.roundRect?x.roundRect(90,by,W-180,64,32):x.rect(90,by,W-180,64); x.fill(); x.stroke(); x.restore();
      x.textAlign="center"; x.fillStyle=dark?"#ffe08a":"#9a3412"; fitFont(x,`${fest.icon||"🪔"} साथ में ${fest.hi||fest.name} की भी हार्दिक शुभकामनाएं`,'700 {s}px "Mukta",sans-serif',34,W-240,22); x.fillText(`${fest.icon||"🪔"} साथ में ${fest.hi||fest.name} की भी हार्दिक शुभकामनाएं`,W/2,by+44); by+=FEST; }
    const bx=90,bw=W-180,bh=BOX-FEST-20; x.save(); x.fillStyle=dark?"rgba(0,0,0,.30)":"rgba(255,255,255,.78)"; x.strokeStyle=th.acc; x.lineWidth=4;
    const bs=themeIdx%3; if(bs===2) x.setLineDash([16,10]);
    x.beginPath(); x.roundRect?x.roundRect(bx,by,bw,bh,bs===1?8:32):x.rect(bx,by,bw,bh); x.fill(); x.stroke();
    if(bs===1){ x.setLineDash([]); x.lineWidth=2; x.beginPath(); x.roundRect?x.roundRect(bx+10,by+10,bw-20,bh-20,4):x.rect(bx+10,by+10,bw-20,bh-20); x.stroke(); }
    x.restore();
    x.textAlign="center"; x.fillStyle=dark?th.acc:"#7a1533"; x.font='700 42px "Mukta",sans-serif'; x.fillText(F.title,W/2,by+62);
    x.fillStyle=dark?"#ffffff":"#2b2220"; F.lines.forEach((l,i)=>{ fitFont(x,l,'600 {s}px "Mukta",sans-serif',36,bw-60,24); x.fillText(l,W/2,by+122+i*54); });
    let ly=by+122+3*54+16; const pillBg=dark?th.acc:"#7a1533", pillInk=dark?"#2b1020":"#ffffff";
    (F.lucky||[]).forEach(t=>{ x.save(); x.shadowColor="rgba(0,0,0,.25)"; x.shadowBlur=10; x.fillStyle=pillBg; x.beginPath(); x.roundRect?x.roundRect(bx+24,ly-44,bw-48,62,31):x.rect(bx+24,ly-44,bw-48,62); x.fill(); x.restore();
      x.fillStyle=pillInk; fitFont(x,t,'800 {s}px "Mukta",sans-serif',34,bw-100,22); x.fillText(t,W/2,ly); ly+=72; });
    /* 6) mangal shloka */
    x.fillStyle=dark?"rgba(255,255,255,.85)":"#7a1533"; x.font='italic 500 24px "Mukta",sans-serif'; const bl=wrapLines(x,"🙏 "+bless,bw-80).slice(0,2); bl.forEach((l,i)=>x.fillText(l,W/2,ly-8+i*30));
    return n;
  };
})();
/* Poster sheet mein on/off button */
(function(){ const orig=openPoster; openPoster=async function(e){ await orig(e); const P=posterInfo(e); if(P.kind!=="bday"&&P.kind!=="ann") return; const tb=$("#themeBtns"); if(!tb||$("#bfTog")) return;
  const b=document.createElement("button"); b.id="bfTog"; b.className="btn sm plain"; b.style.marginTop="10px"; const lab=()=>b.textContent=posterState.noBf?"✨ Bhavishyafal dikhao: OFF":"✨ Bhavishyafal dikhao: ON"; lab();
  tb.parentNode.insertBefore(b,tb.nextSibling);
  b.onclick=async()=>{ posterState.noBf=!posterState.noBf; lab(); const c=await drawPoster(posterState.e,posterState.theme,posterState.msg); posterState.canvas=c; const im=$("#posterImg"); if(im) im.src=c.toDataURL("image/jpeg",0.85); }; }; })();

/* 9) Status size (9:16) */
function statusCanvas(c,th){ const W=1080,H=1920,n=document.createElement("canvas"); n.width=W; n.height=H; const x=n.getContext("2d");
  const g=x.createLinearGradient(0,0,0,H); g.addColorStop(0,th.bg[0]); g.addColorStop(1,th.bg[1]); x.fillStyle=g; x.fillRect(0,0,W,H);
  const sc=Math.min(W/c.width,H/c.height), w=c.width*sc, h=c.height*sc; x.drawImage(c,(W-w)/2,(H-h)/2,w,h); return n; }
(function(){ const orig=openPoster; openPoster=async function(e){ await orig(e); const fa=document.querySelector("#sheet .footer-actions"); if(!fa||$("#stBtn")) return;
  const b=document.createElement("button"); b.id="stBtn"; b.className="btn plain"; b.textContent="📱 Status size"; fa.appendChild(b);
  b.onclick=async()=>{ if(!posterState.canvas) return; const P=posterInfo(posterState.e); const th=THEMES[P.kind][posterState.theme%THEMES[P.kind].length];
    const n=statusCanvas(posterState.canvas,th); const blob=await new Promise(r=>n.toBlob(r,"image/jpeg",0.92));
    try{ await downloads.save({filename:`status_${(posterState.e.name||"wish").replace(/\W+/g,"_")}.jpg`,data:blob}); toast("Status poster ready ✓"); }catch(x){} }; }; })();

/* 8) Aaj ke sab poster ek saath WhatsApp group mein */
function todaysPosterEvents(){ const t=isoOf(new Date()), seen=new Set();
  return yearEvents(+t.slice(0,4)).filter(e=>e.iso===t&&POSTER_TYPES[e.type]).filter(e=>{ let k=e.type+"|"+e.id; if(POSTER_TYPES[e.type]==="ann"){ const m=byId(e.id)||{}; k="ann|"+[e.id,m.spouse_id||""].sort().join("+"); }
    if(e.type==="Tyohar") k="fest|"+e.name; if(seen.has(k)) return false; seen.add(k); return true; }); }
async function sendTodayPosters(btn){
  const list=todaysPosterEvents(); if(!list.length){ toast("Aaj koi birthday / anniversary nahi"); return; }
  btn&&(btn.disabled=true); toast(`${list.length} poster ban rahe hain…`); const files=[], names=[];
  for(const e of list){ try{ const NT=THEMES[POSTER_TYPES[e.type]||'bday'].length; window.posterState={noBf:false};
      const c=await drawPoster(e,hashStr((e.id||"")+e.type+e.iso)%NT,null); const blob=await new Promise(r=>c.toBlob(r,"image/jpeg",0.9));
      files.push(new File([blob],`${(e.name||"wish").replace(/\W+/g,"_")}_${e.type.replace(/\W+/g,"_")}.jpg`,{type:"image/jpeg"})); names.push(e.type==="__parv"?"🪔 आज का पर्व / तिथि":e.type==="__count"?`⏳ ${e.name} – ${Math.max(0,Math.round((Date.parse(e.ev.date)-Date.parse(e.iso))/864e5))} दिन बाकी`:`${e.icon||"🎉"} ${e.name} – ${e.type}`); }catch(x){ console.error(x); } }
  btn&&(btn.disabled=false);
  const text=`🙏 जय सच्चियाय माता 🙏\nआज के शुभ अवसर:\n${names.join("\n")}\n\nसभी को गुलेच्छा परिवार की ओर से हार्दिक शुभकामनाएं! 🎉`;
  if(navigator.canShare&&navigator.canShare({files})){ try{ await navigator.share({files,text}); return; }catch(x){ if(x&&x.name==="AbortError") return; } }
  for(const f of files){ try{ await downloads.save({filename:f.name,data:f}); }catch(x){} } }
function todayBar(){ if(window.PENDING) return; const he=$("#homeExtras"); if(!he) return; let bar=$("#tpBar");
  const list=todaysPosterEvents(); if(!list.length){ if(bar) bar.remove(); return; }
  if(!bar){ bar=document.createElement("div"); bar.id="tpBar"; he.parentNode.insertBefore(bar,he); }
  bar.innerHTML=`<button class="pch-bar" id="tpGo" style="border-color:#c2416b;background:linear-gradient(90deg,#fde7ef,#fff)"><div class="pch-ic">📤</div><div style="flex:1;text-align:left">
    <div class="pch-t"><b>Aaj ke ${list.length} poster</b> – ek tap mein WhatsApp group</div><small>${list.map(e=>esc((e.name||"").split(" ")[0])).join(", ")}</small></div><span>›</span></button>`;
  $("#tpGo").onclick=e=>sendTodayPosters(e.currentTarget); }
setTimeout(todayBar,1500); setInterval(todayBar,10*60e3); document.addEventListener("visibilitychange",()=>{ if(!document.hidden) todayBar(); });

/* 10) Animated video poster  ·  11) Awaaz ke saath */
function makeAnimator(base,kind,th){
  const W=720, H=Math.round(base.height*720/base.width), cv=document.createElement("canvas"); cv.width=W; cv.height=H; const x=cv.getContext("2d");
  const R=rng(hashStr(kind+th.acc)); const cols=th.deco;
  const balloons=[...Array(8)].map((_,i)=>({x:i%2?W-30-R()*80:30+R()*80,d:R()*2,s:.7+R()*.6,c:cols[i%cols.length]}));
  const bits=[...Array(70)].map((_,i)=>({x:R()*W,y:R()*H,v:40+R()*80,r:R()*6.28,c:cols[i%cols.length]}));
  const hearts=[...Array(14)].map((_,i)=>({x:R()*W,d:R()*4,s:14+R()*22,c:i%2?th.acc:"#ff6b8b"}));
  return {cv,frame:t=>{ /* t: seconds */
    const z=1+.06*Math.max(0,1-t/1.2); x.setTransform(1,0,0,1,0,0); x.clearRect(0,0,W,H);
    x.save(); x.translate(W/2,H/2); x.scale(z,z); x.translate(-W/2,-H/2); x.drawImage(base,0,0,W,H); x.restore();
    if(kind==="bday"){ bits.forEach(b=>{ const y=(b.y+b.v*t)%H; x.save(); x.translate(b.x+Math.sin(t*2+b.r)*10,y); x.rotate(b.r+t*3); x.fillStyle=b.c; x.fillRect(-5,-2.5,10,5); x.restore(); });
      balloons.forEach(b=>{ const p=((t+b.d)/5)%1, y=H+80-p*(H+220), bx=b.x+Math.sin(t*1.5+b.d)*18; x.strokeStyle="rgba(0,0,0,.3)"; x.lineWidth=1.5; x.beginPath(); x.moveTo(bx,y+38*b.s); x.quadraticCurveTo(bx+8,y+80*b.s,bx-4,y+120*b.s); x.stroke();
        const g=x.createRadialGradient(bx-10*b.s,y-12*b.s,3,bx,y,40*b.s); g.addColorStop(0,"rgba(255,255,255,.9)"); g.addColorStop(.3,b.c); g.addColorStop(1,b.c); x.fillStyle=g; x.beginPath(); x.ellipse(bx,y,30*b.s,38*b.s,0,0,6.283); x.fill(); }); }
    else { hearts.forEach(h=>{ const p=((t+h.d)/5)%1, y=H-p*H; x.globalAlpha=Math.sin(p*Math.PI); heart(x,h.x+Math.sin(t*2+h.d)*14,y,h.s,h.c); x.globalAlpha=1; }); }
    for(let i=0;i<18;i++){ const sx=(i*97+13)%W, sy=(i*173+41)%H, a=(Math.sin(t*4+i)+1)/2; x.globalAlpha=a*.9; star5(x,sx,sy,4+6*a,"#fff6c8"); } x.globalAlpha=1;
  }};
}
async function recordVideo(base,kind,th,secs,audioBlob){
  const A=makeAnimator(base,kind,th); const stream=A.cv.captureStream(30); let ac=null, src=null;
  if(audioBlob){ ac=new AudioContext(); const buf=await ac.decodeAudioData(await audioBlob.arrayBuffer()); secs=Math.max(secs,Math.min(60,buf.duration+1));
    const dest=ac.createMediaStreamDestination(); src=ac.createBufferSource(); src.buffer=buf; src.connect(dest); dest.stream.getAudioTracks().forEach(tr=>stream.addTrack(tr)); }
  const types=["video/mp4;codecs=avc1,mp4a.40.2","video/mp4","video/webm;codecs=vp9,opus","video/webm"]; const mime=types.find(t=>window.MediaRecorder&&MediaRecorder.isTypeSupported(t))||"";
  const rec=new MediaRecorder(stream,mime?{mimeType:mime,videoBitsPerSecond:2500000}:undefined), chunks=[]; rec.ondataavailable=e=>e.data.size&&chunks.push(e.data);
  const done=new Promise(r=>rec.onstop=r); rec.start(200); if(src) src.start(); const t0=performance.now();
  await new Promise(res=>{ const step=()=>{ const t=(performance.now()-t0)/1000; A.frame(t); if(t<secs) requestAnimationFrame(step); else res(); }; step(); });
  rec.stop(); await done; if(ac) ac.close(); const type=(mime||"video/webm").split(";")[0]; return new Blob(chunks,{type}); }
async function recordVoice(){ const s=await navigator.mediaDevices.getUserMedia({audio:true}); const rec=new MediaRecorder(s), ch=[]; rec.ondataavailable=e=>ch.push(e.data);
  return {stop:()=>new Promise(r=>{ rec.onstop=()=>{ s.getTracks().forEach(t=>t.stop()); r(new Blob(ch,{type:rec.mimeType||"audio/webm"})); }; rec.stop(); }),start:()=>rec.start()}; }
(function(){ const orig=openPoster; openPoster=async function(e){ await orig(e); const fa=document.querySelector("#sheet .footer-actions"); if(!fa||$("#vdBtn")) return;
  const P=posterInfo(e); const th=()=>THEMES[P.kind][posterState.theme%THEMES[P.kind].length];
  const vb=document.createElement("button"); vb.id="vdBtn"; vb.className="btn plain"; vb.textContent="🎬 Video poster"; fa.appendChild(vb);
  const ab=document.createElement("button"); ab.id="vcBtn"; ab.className="btn plain"; ab.textContent="🎤 Awaaz ke saath"; fa.appendChild(ab);
  const share=async(blob)=>{ const ext=blob.type.includes("mp4")?"mp4":"webm"; const f=new File([blob],`${(e.name||"wish").replace(/\W+/g,"_")}.${ext}`,{type:blob.type});
    if(navigator.canShare&&navigator.canShare({files:[f]})){ try{ await navigator.share({files:[f]}); return; }catch(x){ if(x&&x.name==="AbortError") return; } }
    const a=document.createElement("a"); a.href=URL.createObjectURL(blob); a.download=f.name; a.click(); };
  vb.onclick=async()=>{ if(!posterState.canvas) return; vb.disabled=true; vb.textContent="🎬 Ban raha hai… (5 sec)"; try{ await share(await recordVideo(posterState.canvas,P.kind,th(),5)); }catch(x){ toast("Video nahi bana – Chrome mein try karo"); } vb.disabled=false; vb.textContent="🎬 Video poster"; };
  let rv=null; ab.onclick=async()=>{ if(!rv){ try{ rv=await recordVoice(); rv.start(); ab.textContent="⏹️ Bas – rok do (bolte raho…)"; ab.classList.add("rec"); }catch(x){ toast("Mic ki permission do"); rv=null; } return; }
    const blob=await rv.stop(); rv=null; ab.classList.remove("rec"); ab.textContent="🎬 Video ban raha hai…"; ab.disabled=true;
    try{ await share(await recordVideo(posterState.canvas,P.kind,th(),5,blob)); }catch(x){ toast("Video nahi bana"); } ab.disabled=false; ab.textContent="🎤 Awaaz ke saath"; }; }; })();
(function(){ const s=document.createElement("style"); s.textContent=`.btn.rec{background:#b3261e!important;color:#fff!important;animation:vsp 1.2s infinite}`; document.head.appendChild(s); })();
