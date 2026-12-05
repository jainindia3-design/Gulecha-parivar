/* ======================= Vistrit Janam Patrika + Phalit (predictions) ======================= */
const JP=(()=>{
const R=Kundli.RASHI, LORD=Kundli.LORD, NAK=Kundli.NAK;
const NAK_LORD=["Ketu","Shukra","Surya","Chandra","Mangal","Rahu","Guru","Shani","Budh"];
const AKSHAR=[["Chu","Che","Cho","La"],["Li","Lu","Le","Lo"],["A","I","U","E"],["O","Va","Vi","Vu"],["Ve","Vo","Ka","Ki"],["Ku","Gha","Ng","Chha"],["Ke","Ko","Ha","Hi"],["Hu","He","Ho","Da"],["Di","Du","De","Do"],
 ["Ma","Mi","Mu","Me"],["Mo","Ta","Ti","Tu"],["Te","To","Pa","Pi"],["Pu","Sha","Na","Tha"],["Pe","Po","Ra","Ri"],["Ru","Re","Ro","Ta"],["Ti","Tu","Te","To"],["Na","Ni","Nu","Ne"],["No","Ya","Yi","Yu"],
 ["Ye","Yo","Bha","Bhi"],["Bhu","Dha","Pha","Dha"],["Be","Bo","Ja","Ji"],["Khi","Khu","Khe","Kho"],["Ga","Gi","Gu","Ge"],["Go","Sa","Si","Su"],["Se","So","Da","Di"],["Du","Tha","Jha","Na"],["De","Do","Cha","Chi"]];
const TATVA=["Agni","Prithvi","Vayu","Jal"];
const UCHCHA={Surya:0,Chandra:1,Mangal:9,Budh:5,Guru:3,Shukra:11,Shani:6,Rahu:1,Ketu:7};
const SWA={Surya:[4],Chandra:[3],Mangal:[0,7],Budh:[2,5],Guru:[8,11],Shukra:[1,6],Shani:[9,10]};
const ASTA={Mangal:17,Budh:14,Guru:11,Shukra:10,Shani:15};
const BHAV=["Tan (sharir, swabhav)","Dhan (paisa, parivar, vaani)","Parakram (bhai-behen, himmat)","Sukh (mata, ghar, vahan)","Santaan · Vidya (buddhi, bachche)","Rog · Ripu (shatru, karz, sehat)",
 "Vivah (jeevansathi, saajhedaari)","Aayu (umra, achanak ghatna)","Bhagya (dharm, guru, yatra)","Karm (kaam, pad-pratishtha, pita)","Labh (aamdani, mitra, ichchha)","Vyay (kharcha, videsh, moksh)"];
const BH_SHORT=["swabhav aur sehat","dhan aur parivar","himmat aur bhai-behen","ghar, mata aur sukh","padhai, buddhi aur santaan","shatru, karz aur rog","vivah aur saajhedaari","aayu aur gupt baatein","bhagya aur dharm","kaam-dhandha aur maan","aamdani aur labh","kharcha aur videsh"];
const NATURE={Surya:"aatmavishwas, neta-gun, pita aur sarkar se juda asar",Chandra:"mann, bhavna, mata aur shanti ka asar",Mangal:"urja, himmat, zameen aur gusse ka asar",Budh:"buddhi, vaani, vyapar aur hisab-kitab ka asar",
 Guru:"gyan, dharm, shubhta aur guru-kripa ka asar",Shukra:"prem, sundarta, kala, sukh-suvidha ka asar",Shani:"mehnat, anushasan, der se par pakki safalta ka asar",Rahu:"achanak badlav, mahatvakanksha aur videshi cheezon ka asar",Ketu:"vairagya, adhyatm aur alag soch ka asar"};
const LAGNA_P=[
 "Mesh lagna: josh se bhare, aage badhkar kaam karne wale, jaldi faisla lene wale. Neta jaise gun, par gussa jaldi aata hai – dhairya rakhna laabh dega.",
 "Vrishabh lagna: shant, dhairyawan, sundar cheezon aur achhe khane ke shaukeen. Paisa sambhal kar rakhte hain, vishwas-yogya; kabhi-kabhi zidd zyaada.",
 "Mithun lagna: tez dimaag, baatcheet mein mahir, kai kaam ek saath karne wale. Sikhne ka shauk; mann jaldi badalta hai, ek kaam par tikna faydemand.",
 "Kark lagna: bhavuk, parivar se bahut jude, dekhbhaal karne wale. Ghar aur mata se lagav; mood jaldi badalta hai, mann ki baat kehna seekhein.",
 "Simha lagna: raja jaisa swabhav, aatmavishwasi, udaar dil. Maan-samman zaroori; neta banne ki kshamta; ahankar se bachein.",
 "Kanya lagna: vyavasthit, mehnati, har kaam dhyaan se karne wale. Hisab-kitab aur seva mein aage; zyaada chinta aur nukta-cheeni se bachein.",
 "Tula lagna: santulit, nyaypriya, sabse mel-jol rakhne wale. Kala aur sundarta pasand; faisle lene mein der lagti hai.",
 "Vrishchik lagna: gehre, rahasyamay, mazboot ichchhashakti wale. Jo thaan lete hain kar dikhate hain; shak aur badle ki bhavna se bachein.",
 "Dhanu lagna: aashavadi, dharmik, yatra aur gyan ke premi. Seedhi baat kehne wale; vaade sambhal kar karein.",
 "Makar lagna: mehnati, vyavaharik, lambi yojana banane wale. Der se par pakki safalta; kaam ke saath aaram bhi zaroori.",
 "Kumbh lagna: alag soch wale, samajik, insaaniyat ke liye kaam karne wale. Naye vichar aur technology pasand; kabhi-kabhi doori bana lete hain.",
 "Meen lagna: dayalu, kalpanasheel, adhyatmik. Doosron ki madad karne wale; sapno ki duniya se nikal kar vyavaharik bhi rahein."];
const RASHI_P=[
 "Mesh rashi: mann se utsahi aur sahsi; naye kaam shuru karne mein aage. Jaldbaazi kam karein.",
 "Vrishabh rashi: mann se sthir aur sukh-priya; parivar aur dhan ki suraksha chahte hain.",
 "Mithun rashi: mann chanchal aur jigyasu; baatchit, padhai aur nayi jaankari se khush.",
 "Kark rashi: bahut bhavuk aur pyaar karne wale; ghar-parivar mann ki shanti hai.",
 "Simha rashi: mann se swabhimani; tareef aur samman se khilte hain, udaar hain.",
 "Kanya rashi: mann vishleshak; chhoti-chhoti baaton par dhyaan, seva-bhav.",
 "Tula rashi: mann ko santulan aur shanti chahiye; rishton ko bahut mahatva.",
 "Vrishchik rashi: gehri bhavnayein, wafadar; bhitar ki baat jaldi nahi kehte.",
 "Dhanu rashi: mann aashavadi, aazaadi-pasand; dharm aur yatra se khushi.",
 "Makar rashi: mann gambhir aur zimmedaar; lakshya par tike rehte hain.",
 "Kumbh rashi: mann swatantra; dosti aur samaj-seva mein ruchi.",
 "Meen rashi: mann komal aur dayalu; sangeet, kala, bhakti se shanti."];
const NAK_P=["Tez, furtile, madad ke liye tayyar; ilaaj/seva mein safal.","Mazboot ichchha, zimmedaar; jeevan mein badlav jhelne ki shakti.","Tej aur spasht; sach bolne wale, neta-gun.","Aakarshak, kala-priya, sukh-suvidha pasand; parivar se lagav.",
 "Jigyasu, khojne wale, yatra-premi; mann chanchal.","Gehri soch, mehnati; sangharsh ke baad nikhar.","Saral, aashavadi; giri cheez dobara paane wale – 'phir se' ka nakshatra.","Poshan karne wale, dharmik, sammanit; sabse shubh nakshatron mein.",
 "Tez buddhi, vyavaharik; baat ko gehrai se samajhte hain.","Parampara aur purvajon ka samman, raja-jaisa vyaktitva.","Prem, kala, aaram pasand; dosti nibhane wale.","Udaar, madadgar, wafadar; rishton mein bharosa.",
 "Haath ke hunar mein mahir, chatur, mehnati.","Sundarta aur nirmaan ke shaukeen; design/kala mein ruchi.","Swatantra, santulit, vyapar-buddhi.","Lakshya-kendrit, mehnati; ek baar thaan liya to poora karte hain.",
 "Dosti nibhane wale, anushasit; door desh se bhi safalta.","Zimmedaar, raksha karne wale; bade-bujurg jaisa swabhav.","Satya ki khoj, jad tak jaane wale; shuruaat mein sangharsh.","Utsahi, haar na maanne wale; vijay ka bhav.",
 "Imaandaar, sthir safalta; der se par pakki jeet.","Sunne aur seekhne wale, gyani; parampara ke rakshak.","Dhani-yog, sangeet/lay mein ruchi, samajik.","Swatantra soch, ilaaj aur research mein ruchi; rahasyamay.",
 "Adarshvadi, gehre vichar; kabhi do tarah ki soch.","Shant, gyani, dhairyawan; adhyatm mein ruchi.","Komal, dayalu, rakshak; yatra aur seva mein shubh."];
const DASHA_P={Surya:"Maan-samman, sarkari kaam, pad-pratishtha mein badhat; pita se jude mamle. Ahankar aur aankh/dil ki sehat ka dhyaan rakhein.",
 Chandra:"Mann, parivar aur mata se juda samay; yatra, ghar aur janta se juda kaam. Bhavnaon mein santulan rakhein.",
 Mangal:"Urja, himmat aur zameen-jaydaad ke mauke; khel, police, engineering mein safalta. Gusse aur chot se bachein.",
 Rahu:"Achanak badlav, videsh, technology aur bade sapne; tez tarakki ho sakti hai. Dhokhe aur jaldbaazi se bachein.",
 Guru:"Gyan, dharm, santaan aur shubh karyon ka samay; vivah aur tarakki ke yog. Vazan aur aalas ka dhyaan rakhein.",
 Shani:"Mehnat, anushasan aur dheemi par pakki safalta; zimmedariyan badhengi. Dhairya rakhein, purani bimariyon ka dhyaan.",
 Budh:"Padhai, vyapar, likhna-bolna, hisab-kitab mein laabh; naye sampark. Ek saath bahut kaam na lein.",
 Ketu:"Adhyatm, dhyaan aur bhitar ki khoj; kuch mamlon se mann hat sakta hai. Achanak kharche aur bhram se bachein.",
 Shukra:"Sukh-suvidha, vahan, kala, prem aur vivah ke yog; dhan aur aaram badhega. Faltu kharche se bachein."};
const REMEDY={Surya:["Manik (Ruby)","Om Suryaya Namah","Ravivar","Laal / narangi","1"],Chandra:["Moti (Pearl)","Om Chandraya Namah","Somvar","Safed","2"],Mangal:["Moonga (Coral)","Om Bhaumaya Namah","Mangalvar","Laal","9"],
 Budh:["Panna (Emerald)","Om Budhaya Namah","Budhvar","Hara","5"],Guru:["Pukhraj (Yellow Sapphire)","Om Gurave Namah","Guruvar","Peela","3"],Shukra:["Heera / Opal","Om Shukraya Namah","Shukravar","Safed / gulabi","6"],
 Shani:["Neelam (sirf jaanch ke baad)","Om Shanaye Namah","Shanivar","Neela / kaala","8"],Rahu:["Gomed","Om Rahave Namah","Shanivar","Bhoora","4"],Ketu:["Lehsuniya (Cat's eye)","Om Ketave Namah","Mangalvar","Dhoosar","7"]};
const JAIN_MANTRA={Surya:"Shri Padmaprabh Swami",Chandra:"Shri Chandraprabh Swami",Mangal:"Shri Vasupujya Swami",Budh:"Shri Vimalnath / Anantnath Swami",Guru:"Shri Rishabhdev Swami",Shukra:"Shri Suvidhinath Swami",Shani:"Shri Munisuvrat Swami",Rahu:"Shri Neminath Swami",Ketu:"Shri Parshvanath Swami"};

const d10Sign=L=>{ const s=Math.floor(L/30), part=Math.floor((L%30)/3); return ((s%2===0?s:s+8)+part)%12; };
const navSign=L=>{ const s=Math.floor(L/30), part=Math.floor((L%30)/(30/9)); const st=[0,3,6,9].includes(s)?s:[1,4,7,10].includes(s)?(s+8)%12:(s+4)%12; return (st+part)%12; };
function dignity(p,sun){ const s=p.sign; let d="";
  if(UCHCHA[p.nm]!==undefined){ if(s===UCHCHA[p.nm]) d="Uchcha"; else if(s===(UCHCHA[p.nm]+6)%12) d="Neech"; }
  if(!d&&SWA[p.nm]&&SWA[p.nm].includes(s)) d="Swagrihi";
  if(!d&&Milan.FR[p.nm]){ const l=LORD[s]; d=Milan.FR[p.nm].f.includes(l)?"Mitra rashi":Milan.FR[p.nm].e.includes(l)?"Shatru rashi":"Sam rashi"; }
  if(ASTA[p.nm]&&sun){ let x=Math.abs(p.lon-sun.lon); if(x>180) x=360-x; if(x<ASTA[p.nm]) d+=(d?", ":"")+"Asta"; }
  return d; }
function antardasha(md){ const i=["Ketu","Shukra","Surya","Chandra","Mangal","Rahu","Guru","Shani","Budh"].indexOf(md.nm), Y=[7,20,6,10,7,18,16,19,17];
  const tot=md.to-md.from, out=[]; let cur=md.from.getTime();
  for(let j=0;j<9;j++){ const k=(i+j)%9; const len=tot*Y[k]/120; out.push({nm:["Ketu","Shukra","Surya","Chandra","Mangal","Rahu","Guru","Shani","Budh"][k],from:new Date(cur),to:new Date(cur+len)}); cur+=len; } return out; }
function nowSidSign(body){ try{ const t=Astronomy.MakeTime(new Date()); const T=(t.tt)/36525; const ay=23.85306+1.39722*T;
    let L; if(body==="Sun") L=Astronomy.SunPosition(t).elon; else { const v=Astronomy.GeoVector(body,t,true), r=Astronomy.RotateVector(Astronomy.Rotation_EQJ_ECT(t),v); L=Math.atan2(r.y,r.x)*180/Math.PI; }
    return Math.floor((((L-ay)%360)+360)%360/30); }catch(e){ return null; } }
function yogas(k){
  const P=Object.fromEntries(k.planets.map(p=>[p.nm,p])), out=[], kendra=h=>[1,4,7,10].includes(h);
  const fromMoon=p=>((p.sign-k.moonSign+12)%12)+1;
  if(kendra(fromMoon(P.Guru))) out.push(["Gajakesari yog","Guru Chandra se kendra mein – maan-samman, buddhi aur samriddhi ka shubh yog."]);
  if(P.Surya.sign===P.Budh.sign) out.push(["Budhaditya yog","Surya–Budh saath – tez buddhi, padhai aur vyapar mein safalta."]);
  if(P.Chandra.sign===P.Mangal.sign) out.push(["Chandra–Mangal yog","Dhan kamaane ki himmat aur vyapar-buddhi."]);
  [["Mangal","Ruchak","saahas, neta-gun, zameen-jaydaad"],["Budh","Bhadra","buddhi, vaani, vyapar"],["Guru","Hamsa","gyan, dharm, samman"],["Shukra","Malavya","sukh, kala, sundarta, vaibhav"],["Shani","Shasha","adhikar, mehnat se uncha pad"]].forEach(([g,n,t])=>{
    const p=P[g]; if(kendra(p.house)&&(p.sign===UCHCHA[g]||(SWA[g]||[]).includes(p.sign))) out.push([n+" yog (Panch Mahapurush)",`${g} kendra mein balwan – ${t}.`]); });
  const ra=P.Rahu.lon, inside=x=>{ const d=((x-ra)+360)%360; return d<180; }; const seven=k.planets.filter(p=>!["Rahu","Ketu"].includes(p.nm));
  if(seven.every(p=>inside(p.lon))||seven.every(p=>!inside(p.lon))) out.push(["Kaal Sarp yog","Sab grah Rahu–Ketu ke ek taraf – sangharsh ke baad safalta; Nag-devta / Parshvanath puja shubh mani jaati hai."]);
  const near=[2,12].map(h=>(k.moonSign+h-1)%12); if(!k.planets.some(p=>!["Surya","Rahu","Ketu","Chandra"].includes(p.nm)&&near.includes(p.sign))) out.push(["Kemadruma yog","Chandra ke aage-peeche koi grah nahi – mann mein akelapan; mitra-parivar se jude rahein, Chandra ke upay shubh."]);
  const l1=LORD[k.lagna.sign], l1p=P[l1]; if(l1p&&kendra(l1p.house)) out.push(["Lagnesh kendra mein",`${l1} (lagna swami) ${l1p.house}ve bhav mein – vyaktitva mazboot, jeevan mein sthirta.`]);
  const l9=LORD[(k.lagna.sign+8)%12], l10=LORD[(k.lagna.sign+9)%12]; if(l9!==l10&&P[l9]&&P[l10]&&P[l9].sign===P[l10].sign) out.push(["Dharma–Karma Adhipati yog","9ve aur 10ve bhav ke swami saath – bhagya aur karm dono se unnati."]);
  const mg=Milan.manglik(k); out.push([mg.is?"Manglik dosh":"Manglik nahi",mg.is?`Mangal lagna se ${mg.fromL}ve / Chandra se ${mg.fromM}ve bhav mein. Vivah milan mein dhyaan rakhein (doosre pakshe mein bhi Manglik ho to dosh samapt maana jaata hai).`:"Vivah ke liye Mangal ka dosh nahi."]);
  return out;
}
function sadeSati(k){ const sa=nowSidSign("Saturn"); if(sa==null) return ""; const d=((sa-k.moonSign+12)%12)+1;
  if(d===12) return "Shani ki <b>Sade Sati – pehla charan</b> chal raha hai (Shani Chandra se 12ve). Kharche aur chinta par kaabu rakhein.";
  if(d===1) return "Shani ki <b>Sade Sati – doosra (beech ka) charan</b> chal raha hai. Mehnat aur dhairya se kaam lein, sehat ka dhyaan.";
  if(d===2) return "Shani ki <b>Sade Sati – aakhri charan</b> chal raha hai. Dheere-dheere rahat milegi.";
  if(d===4||d===8) return `Shani ki <b>Dhaiya (${d===4?"Kantak":"Ashtam"})</b> chal rahi hai (Shani Chandra se ${d}ve). Dhairya aur saavdhaani rakhein.`;
  return `Abhi Sade Sati / Dhaiya nahi hai (Shani Chandra rashi se ${d}ve bhav mein – ${R[sa]}).`; }
function guruGochar(k){ const g=nowSidSign("Jupiter"); if(g==null) return ""; const d=((g-k.moonSign+12)%12)+1;
  return `Guru abhi ${R[g]} mein – Chandra se ${d}ve bhav mein: ${[2,5,7,9,11].includes(d)?"<b>shubh</b> – tarakki, shubh kaam aur dhan ke yog.":"madhyam – mehnat se laabh, bade faisle soch-samajh kar."}`; }
function lifeAreas(k){ const P=Object.fromEntries(k.planets.map(p=>[p.nm,p])), L=h=>LORD[(k.lagna.sign+h-1)%12], inH=h=>k.planets.filter(p=>p.house===h).map(p=>p.nm);
  const good=g=>{ const d=dignity(P[g],P.Surya); return /Uchcha|Swagrihi|Mitra/.test(d)?1:/Neech|Shatru/.test(d)?-1:0; };
  const hs=g=>P[g]?P[g].house:0, kon=h=>[1,4,5,7,9,10].includes(h), dus=h=>[6,8,12].includes(h);
  const txt=(h,label)=>{ const lord=L(h), lh=hs(lord), occ=inH(h); const s=good(lord)+(kon(lh)?1:dus(lh)?-1:0);
    return `${label} ka swami <b>${lord}</b> ${lh}ve bhav mein (${dignity(P[lord],P.Surya)||"sam"})${occ.length?`; ${h}ve bhav mein ${occ.join(", ")}`:""}. → ${s>=1?"Achhe yog – is kshetra mein safalta aur sahyog milega.":s<=-1?"Mehnat zyaada lagegi; dhairya aur sahi salah se kaam banega.":"Madhyam – mehnat ke anusaar phal milega."}`; };
  return [["💼 Kaam-dhandha / Career",txt(10,"10ve bhav (karm)")+(inH(10).includes("Shani")?" Shani 10ve mein – der se par pakka ooncha pad.":"")+(inH(10).includes("Surya")?" Surya 10ve mein – sarkari kshetra / neta-gun.":"")],
    ["💰 Dhan",txt(2,"2re bhav (dhan)")+" "+txt(11,"11ve bhav (labh)")],
    ["📚 Shiksha · Santaan",txt(5,"5ve bhav (vidya-santaan)")+(good("Budh")>0?" Budh balwan – padhai/hisab mein tez.":"")+(good("Guru")>0?" Guru balwan – ucch shiksha ke yog.":"")],
    ["💍 Vivah · Jeevansathi",txt(7,"7ve bhav (vivah)")+(good("Shukra")>0?" Shukra balwan – sukhi dampatya.":good("Shukra")<0?" Shukra kamzor – rishte mein dhairya aur samvaad zaroori.":"")],
    ["🩺 Sehat",txt(1,"Lagna")+" "+(inH(6).length?`6ve bhav mein ${inH(6).join(", ")} – rog-shatru par jeet ki kshamta.`:"")+(inH(8).length?` 8ve bhav mein ${inH(8).join(", ")} – niyamit jaanch karvaate rahein.`:"")],
    ["✈️ Yatra · Videsh",(inH(12).length||inH(9).length?`9ve/12ve bhav mein ${[...inH(9),...inH(12)].join(", ")} – door yatra / videsh ke yog.`:"Yatra madhyam; zaroorat ke hisab se.")+(hs("Rahu")===12||hs("Rahu")===9?" Rahu bhi videsh ki or ishara karta hai.":"")]];
}
function chartK(k,signOf){ return {lagna:{...k.lagna,sign:signOf(k.lagna.lon)},planets:k.planets.map(p=>({...p,sign:signOf(p.lon)})),moonSign:signOf(k.planets[1].lon)}; }

function extraPages(m,k){
  const P=k.planets, sun=P[0], moon=P[1], now=Date.now(), row=(a,b)=>`<tr><td class="l">${a}</td><td>${b}</td></tr>`;
  const nk=k.moonNak, ms=k.moonSign;
  const page=(t,body)=>`<div class="pk pk-more"><div class="pk-ptitle">${t} · <small>${esc(m.name||"")}</small></div>${body}<div class="pk-foot">Gulecha Parivar · Janam Patrika</div></div>`;
  /* page 2: avakhada + vistrit graha + bhav + navamsa */
  const avk=`<div class="pk-two"><table>${row("Varna",Milan.varnaOf(ms))}${row("Vashya",Milan.vashyaOf(ms,moon.deg)||"")}${row("Yoni",Milan.YONI[nk])}${row("Gan",Milan.GANA(nk))}${row("Nadi",Milan.NADI(nk))}${row("Tatva (rashi)",TATVA[ms%4])}${(()=>{ const f=(byId(m.father_id)||{}).name||m.father_name, mo=(byId(m.mother_id)||{}).name||m.mother_name; return (f?row("Pita",esc(f)):"")+(mo?row("Mata",esc(mo)):""); })()}</table>
    <table>${row("Nakshatra swami",NAK_LORD[nk%9])}${row("Rashi swami",LORD[ms])}${row("Lagna swami",LORD[k.lagna.sign])}${row("Naam akshar",`<b>${AKSHAR[nk][k.moonPada-1]}</b> <small>(nakshatra ke: ${AKSHAR[nk].join(", ")})</small>`)}${row("Tithi (janam)",`${k.paksha} ${((k.tithiN-1)%15)+1}${k.tithiN===15?" (Purnima)":k.tithiN===30?" (Amavasya)":""}`)}${row("Ayanamsa",Kundli.dms(k.ayanamsa)+" (Lahiri)")}</table></div>`;
  const gr=`<table class="pk-grid"><tr><th>Grah</th><th>Rashi · Ansh</th><th>Rashi swami</th><th>Nakshatra · swami</th><th>Bhav</th><th>Sthiti</th></tr>
    ${P.map(p=>`<tr><td>${p.nm}${p.retro&&!["Rahu","Ketu"].includes(p.nm)?" ᴿ":""}</td><td>${R[p.sign]} ${Kundli.dms(p.deg)}</td><td>${LORD[p.sign]}</td><td>${NAK[p.nak]} (${p.pada}) · ${NAK_LORD[p.nak%9]}</td><td>${p.house}</td><td>${dignity(p,sun)}${p.retro&&!["Rahu","Ketu"].includes(p.nm)?(dignity(p,sun)?", ":"")+"Vakri":""}</td></tr>`).join("")}</table>`;
  const bh=`<div class="pk-sub">Bhav vivaran (12 ghar)</div><table class="pk-grid"><tr><th>Bhav</th><th>Rashi</th><th>Swami (kahan)</th><th>Grah</th></tr>
    ${BHAV.map((b,i)=>{ const s=(k.lagna.sign+i)%12, l=LORD[s], lp=P.find(p=>p.nm===l); return `<tr><td><b>${i+1}</b> ${b}</td><td>${R[s]}</td><td>${l} (${lp?lp.house:"-"})</td><td>${P.filter(p=>p.house===i+1).map(p=>p.ab).join(" ")||"–"}</td></tr>`; }).join("")}</table>`;
  const k9=chartK(k,navSign);
  const p2=page("Avakhada chakra · Grah sthiti",`<div class="pk-sub">Avakhada chakra</div>${avk}<div class="pk-sub">Vistrit grah sthiti</div>${gr}<div class="pk-charts">${northChart(k9,"Navamsha (D9) – vivah/bhagya")}${northChart(chartK(k,d10Sign),"Dashamsha (D10) – kaam-dhandha")}</div>${bh}`);
  /* page 3: dasha + yog + gochar */
  const cur=k.dasha.find(d=>now>=d.from&&now<d.to)||k.dasha[0], nxt=k.dasha[k.dasha.indexOf(cur)+1];
  const adT=md=>`<table class="pk-grid"><tr><th>${md.nm} mein Antardasha</th><th>Se</th><th>Tak</th></tr>${antardasha(md).map(a=>`<tr class="${now>=a.from&&now<a.to?"cur":""}"><td>${md.nm} – ${a.nm}${now>=a.from&&now<a.to?" ← abhi":""}</td><td>${fmtD(a.from)}</td><td>${fmtD(a.to)}</td></tr>`).join("")}</table>`;
  const curAD=antardasha(cur).find(a=>now>=a.from&&now<a.to);
  const ys=yogas(k);
  const p3=page("Dasha · Yog · Gochar",`<div class="pk-sub">Vimshottari Antardasha</div>${adT(cur)}${nxt?adT(nxt):""}
    <div class="pk-sub">Kundli ke mukhya yog</div>${ys.map(([n,t])=>`<div class="pk-y"><b>${n}</b> – ${t}</div>`).join("")}
    <div class="pk-sub">Abhi ka gochar (${fmtD(new Date())})</div><div class="pk-note">${sadeSati(k)}<br>${guruGochar(k)}</div>`);
  /* page 4: phalit */
  const l1=LORD[k.lagna.sign], rem=REMEDY[l1], dl=REMEDY[cur.nm];
  const gph=P.map(p=>{ const d=dignity(p,sun); const mod=/Uchcha/.test(d)?" Grah uchcha hai – bahut shubh phal.":/Neech/.test(d)?" Grah neech hai – sangharsh ke baad safalta, upay laabhkari.":/Swagrihi/.test(d)?" Apni rashi mein – mazboot aur shubh.":/Asta/.test(d)?" Surya ke paas (asta) – phal thoda kam.":"";
    return `<div class="pk-y"><b>${p.nm} ${p.house}ve bhav (${BH_SHORT[p.house-1]}) mein:</b> ${NATURE[p.nm]} ${BH_SHORT[p.house-1]} par.${p.retro&&!["Rahu","Ketu"].includes(p.nm)?" Vakri – phal der se, par gehra.":""}${mod}</div>`; }).join("");
  const p4=page("Phalit · Bhavishya sanket",`<div class="pk-sub">🧑 Swabhav (Lagna – ${R[k.lagna.sign]})</div><p class="pk-p">${LAGNA_P[k.lagna.sign]}</p>
    <div class="pk-sub">🌙 Mann (Chandra rashi – ${R[ms]})</div><p class="pk-p">${RASHI_P[ms]}</p>
    <div class="pk-sub">⭐ Janam nakshatra – ${NAK[nk]}</div><p class="pk-p">${NAK_P[nk]}</p>
    <div class="pk-sub">🧭 Jeevan ke kshetra</div>${lifeAreas(k).map(([a,t])=>`<div class="pk-y"><b>${a}:</b> ${t}</div>`).join("")}
    <div class="pk-sub">⏳ Abhi ka samay – ${cur.nm} Mahadasha${curAD?` · ${curAD.nm} Antardasha (${fmtD(curAD.to)} tak)`:""}</div><p class="pk-p"><b>${cur.nm}:</b> ${DASHA_P[cur.nm]}${curAD&&curAD.nm!==cur.nm?`<br><b>${curAD.nm} antardasha:</b> ${DASHA_P[curAD.nm]}`:""}</p>`);
  const p5=page("Grah phal · Upay",`<div class="pk-sub">🪐 Har grah ka phal</div>${gph}
    <div class="pk-sub">🙏 Upay (shubh sanket)</div><table class="pk-grid"><tr><th></th><th>Lagna swami – ${l1}</th><th>Abhi ki dasha – ${cur.nm}</th></tr>
      <tr><td>Ratna</td><td>${rem[0]}</td><td>${dl[0]}</td></tr><tr><td>Mantra</td><td>${rem[1]}</td><td>${dl[1]}</td></tr><tr><td>Shubh din</td><td>${rem[2]}</td><td>${dl[2]}</td></tr>
      <tr><td>Shubh rang</td><td>${rem[3]}</td><td>${dl[3]}</td></tr><tr><td>Shubh ank</td><td>${rem[4]}</td><td>${dl[4]}</td></tr><tr><td>Jain upasana</td><td>${JAIN_MANTRA[l1]}</td><td>${JAIN_MANTRA[cur.nm]}</td></tr></table>
    <div class="pk-note">⚠️ Ratna pehenne se pehle kisi anubhavi jyotishi se kundli dikhakar hi pehnein. Yeh phalit ganit aur paramparagat niyamon par aadharit saamaanya sanket hain – pakke bhavishya ki guarantee nahi. Mehnat, dharm aur achhe karm sabse bada upay hai. 🙏</div>`);
  return p2+p3+p4+p5;
}
return {extraPages};
})();

/* patrika ko vistrit banao (purane page ke baad naye page) */
(function(){
  if(typeof patrikaHTML!=="function") return;
  const orig=patrikaHTML;
  patrikaHTML=function(m,k,pl){ let extra=""; try{ extra=JP.extraPages(m,k); }catch(e){ console.error("patrika extra",e); } return `<div class="pkbook">${orig(m,k,pl)}${extra}</div>`; };
  fitPk=function(){ document.querySelectorAll(".pk-wrap").forEach(w=>{ const book=w.querySelector(".pkbook")||w; const pks=[...book.querySelectorAll(":scope > .pk")]; if(!pks.length) return;
    const sc=Math.min(1,(w.clientWidth-2)/760); let h=0; pks.forEach(pk=>{ pk.style.transform=`scale(${sc})`; pk.style.transformOrigin="0 0"; pk.style.marginBottom=(-(pk.offsetHeight*(1-sc))+8)+"px"; h+=pk.offsetHeight*sc+8; });
    w.style.height=h+"px"; w.style.overflow="hidden"; }); };
  pdfFromHTML=async function(html,fname){
    try{ await loadLib("h2c"); await loadLib("pdf"); }catch(e){ toast("Internet check karo"); return; }
    const host=$("#exportHost"); host.innerHTML=html;
    try{ if(document.fonts&&document.fonts.ready) await document.fonts.ready; toast("PDF ban rahi hai…");
      const root=host.firstElementChild, pages=root.classList.contains("pkbook")?[...root.children]:[root];
      const pdf=new window.jspdf.jsPDF({unit:"mm",format:"a4"}); const W=210,H=297; let first=true;
      for(const el of pages){ const cv=await html2canvas(el,{scale:2,backgroundColor:"#ffffff"}); const ih=cv.height*W/cv.width, img=cv.toDataURL("image/jpeg",0.9);
        if(!first) pdf.addPage(); first=false;
        if(ih<=H){ pdf.addImage(img,"JPEG",0,0,W,ih); } else { pdf.addImage(img,"JPEG",0,0,W,ih); let y=H; while(y<ih-1){ pdf.addPage(); pdf.addImage(img,"JPEG",0,-y,W,ih); y+=H; } } }
      await downloads.save({filename:fname,data:pdf.output("blob")}); toast("PDF ban gayi ✓");
    }catch(e){ console.error(e); if(!e||e.code!=="declined") toast("PDF nahi bani"); } finally{ host.innerHTML=""; }
  };
})();
(function(){ const s=document.createElement("style"); s.textContent=`
.pkbook{display:block}.pk-more{margin-top:0}.pk-ptitle{font-size:20px;font-weight:800;color:#7a1533;border-bottom:2px solid #f1d9b5;padding-bottom:6px;margin-bottom:10px}.pk-ptitle small{font-size:14px;color:#7a6b66;font-weight:600}
.pk-y{font-size:14px;line-height:1.5;padding:5px 0;border-bottom:1px dashed #f1e8e2}.pk-p{font-size:14.5px;line-height:1.55;margin:0 0 10px}`; document.head.appendChild(s); })();

/* 🖨️ Print */
function printHTML(html,title){
  const css=[...document.querySelectorAll("style")].map(s=>s.textContent).join("\n");
  const links=[...document.querySelectorAll('link[rel="stylesheet"]')].map(l=>`<link rel="stylesheet" href="${l.href}">`).join("");
  const fr=document.createElement("iframe"); fr.style.cssText="position:fixed;right:0;bottom:0;width:0;height:0;border:0"; document.body.appendChild(fr);
  const d=fr.contentDocument; d.open(); d.write(`<!doctype html><html><head><meta charset="utf-8"><title>${esc(title||"Janam Patrika")}</title>${links}<style>${css}
    @page{size:A4;margin:8mm} body{margin:0;background:#fff} .pk{transform:none!important;margin:0 auto!important;width:760px;page-break-after:always;break-after:page}
    .pk:last-child{page-break-after:auto;break-after:auto} tr,.pk-y,.kchart{break-inside:avoid}</style></head><body>${html}</body></html>`); d.close();
  const go=()=>{ try{ fr.contentWindow.focus(); fr.contentWindow.print(); }catch(e){ toast("Print nahi khula – PDF banakar print karo"); } setTimeout(()=>fr.remove(),60000); };
  (fr.contentDocument.fonts&&fr.contentDocument.fonts.ready?fr.contentDocument.fonts.ready:Promise.resolve()).then(()=>setTimeout(go,400));
}
(function(){ if(typeof openPatrika!=="function") return; const orig=openPatrika;
  openPatrika=async function(id){ await orig(id); const fa=document.querySelector("#pkBody .footer-actions"); const book=document.querySelector("#pkBody .pkbook"); if(!fa||!book) return;
    const m=byId(id)||{}; const b=document.createElement("button"); b.className="btn plain"; b.textContent="🖨️ Print"; fa.appendChild(b);
    b.onclick=()=>{ const c=book.cloneNode(true); c.querySelectorAll(".pk").forEach(p=>p.removeAttribute("style")); printHTML(c.outerHTML,(m.name||"")+" – Janam Patrika"); }; };
})();
