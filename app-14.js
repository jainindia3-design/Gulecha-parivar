/* ======================= 🪔 Roz ka Tithi/Parv poster  ·  ⏳ Family event countdown poster ======================= */
const PARV_INFO=[ /* [naam mein ye shabd, hindi naam, chinh, visheshta[], aaj kya karein[], vichar] */
 [/Maun Ekadashi/,"मौन एकादशी","🤫",["इस दिन तीर्थंकरों के 150 कल्याणक माने जाते हैं","श्री मल्लिनाथ भगवान के जन्म, दीक्षा व केवलज्ञान कल्याणक","वाणी पर संयम – आत्मा की शांति का पर्व"],["मौन रखकर नवकार मंत्र का जाप","उपवास / आयंबिल / एकासना यथाशक्ति","मंदिर दर्शन व गुरु वंदन"],"मौन से मन शांत होता है, और शांत मन में ही धर्म बसता है।"],
 [/Samvatsari/,"संवत्सरी महापर्व","🙏",["पर्युषण का सबसे पावन दिन – वर्ष भर की भूलों की क्षमा","संवत्सरी प्रतिक्रमण से आत्मा की शुद्धि","“खामेमि सव्वजीवे” – सब जीवों से क्षमा"],["संवत्सरी प्रतिक्रमण करें","सबसे दिल से मिच्छामि दुक्कडं कहें","उपवास / तप यथाशक्ति"],"क्षमा माँगना बड़प्पन है, क्षमा करना उससे भी बड़ा।"],
 [/Paryushan Mahaparva aarambh/,"पर्युषण महापर्व आरंभ","🕉️",["आत्मा के पास रहने के आठ पावन दिन","कल्पसूत्र वांचन, तप और आराधना का समय","क्रोध, मान, माया, लोभ को छोड़ने का अवसर"],["प्रतिदिन प्रतिक्रमण व व्याख्यान श्रवण","यथाशक्ति तप – एकासना से अट्ठाई तक","दान, दया और जीवदया"],"पर्युषण – मन के मैल धोने का पर्व।"],
 [/Mahavir Janma Vanchan/,"महावीर जन्म वांचन","📖",["कल्पसूत्र में प्रभु महावीर के जन्म का वांचन","त्रिशला माता के 14 स्वप्नों का दर्शन","पूरे संघ में उत्सव का दिन"],["व्याख्यान में जन्म वांचन सुनें","14 स्वप्न दर्शन व पालना झुलाएं","साधर्मिक भक्ति"],"प्रभु का जन्म – जगत के कल्याण का प्रकाश।"],
 [/Mahavir Swami Janma/,"महावीर जन्म कल्याणक","👶",["24वें तीर्थंकर प्रभु महावीर का जन्म दिवस","अहिंसा, अपरिग्रह और अनेकांत के संदेशवाहक","पूरे विश्व में शांति का संदेश"],["प्रभु की पूजा व स्नात्र महोत्सव","जीवदया व दान","शोभायात्रा में भाग लें"],"जियो और जीने दो।"],
 [/Mahavir Swami Nirvan|Diwali/,"दीपावली · महावीर निर्वाण","🪔",["प्रभु महावीर का निर्वाण कल्याणक","गौतम स्वामी को केवलज्ञान की प्राप्ति (अगले दिन)","ज्ञान का दीपक जलाने का पर्व"],["छठ (बेला) तप व जाप","देवदर्शन व दीपक","नए वर्ष का शुभ संकल्प"],"भीतर का दीया जले, तो हर दिन दिवाली है।"],
 [/Mahavir Swami Diksha/,"महावीर दीक्षा कल्याणक","🙏",["प्रभु महावीर ने संसार त्याग कर दीक्षा ली","त्याग और वैराग्य का प्रेरक दिन","साधना के 12½ वर्षों की शुरुआत"],["सामायिक व स्वाध्याय","एक चीज़ का त्याग","गुरु वंदन"],"त्याग में ही सच्चा सुख है।"],
 [/Mahavir Swami Kevalgyan/,"महावीर केवलज्ञान कल्याणक","✨",["प्रभु महावीर को केवलज्ञान की प्राप्ति","ऋजुबालिका नदी के तट पर","सत्य के पूर्ण दर्शन का दिन"],["ज्ञान की पूजा","स्वाध्याय","प्रभु दर्शन"],"ज्ञान ही आत्मा का असली प्रकाश है।"],
 [/Mahavir Swami Chyavan/,"महावीर च्यवन कल्याणक","🌟",["प्रभु महावीर का माता के गर्भ में आगमन","त्रिशला माता ने 14 स्वप्न देखे","कल्याण की शुरुआत का दिन"],["प्रभु पूजा","नवकार जाप","दान"],"हर शुभ शुरुआत एक कल्याण है।"],
 [/Gautam Swami|Nutan Varsh/,"नूतन वर्ष · गौतम स्वामी केवलज्ञान","✨",["गौतम स्वामी को केवलज्ञान की प्राप्ति","नूतन वर्ष का मंगल आरंभ","गुरु भक्ति और विनय का प्रतीक"],["गौतम स्वामी का रास सुनें","मंगल पाठ व बड़ों के आशीर्वाद","नए वर्ष का शुभ संकल्प"],"विनय से ही ज्ञान के द्वार खुलते हैं।"],
 [/Adinath.*Janma|Varshitap aarambh/,"आदिनाथ जन्म-दीक्षा कल्याणक","🙏",["प्रथम तीर्थंकर श्री ऋषभदेव का जन्म व दीक्षा","वर्षीतप का आरंभ","असि, मसि, कृषि – जीवन जीने की कला सिखाई"],["प्रभु पूजा व स्नात्र","वर्षीतप का संकल्प","दान"],"धैर्य का फल मीठा होता है।"],
 [/Meru Trayodashi|Adinath.*Nirvan/,"मेरु त्रयोदशी","🏔️",["प्रथम तीर्थंकर श्री आदिनाथ का निर्वाण","अष्टापद पर्वत पर मोक्ष","मेरु की रचना कर आराधना"],["उपवास / एकासना","मेरु पूजा","नवकार जाप"],"आत्मा का अंतिम लक्ष्य – मोक्ष।"],
 [/Posh Dashmi|Parshvanath.*Janma/,"पोष दशमी","🐍",["23वें तीर्थंकर श्री पार्श्वनाथ का जन्म व दीक्षा","अट्ठम तप का विशेष महत्व","करुणा और क्षमा के प्रतीक"],["पोष दशमी के तीन एकासने / अट्ठम","पार्श्वनाथ भगवान का जाप","प्रभु दर्शन"],"करुणा सबसे बड़ा धर्म है।"],
 [/Parshvanath.*Nirvan/,"पार्श्वनाथ निर्वाण कल्याणक","🏔️",["श्री पार्श्वनाथ भगवान का सम्मेत शिखर पर निर्वाण","शांति और धैर्य का संदेश","मोक्ष कल्याणक"],["प्रभु पूजा व लाडू","जाप","तप यथाशक्ति"],"शांति भीतर है, बाहर नहीं।"],
 [/Neminath/,"नेमिनाथ कल्याणक","🐚",["22वें तीर्थंकर श्री नेमिनाथ भगवान","पशुओं की करुणा से विवाह त्याग","गिरनार – नेमिनाथ की तपोभूमि"],["प्रभु दर्शन","जीवदया","नवकार जाप"],"करुणा – सबसे सुंदर आभूषण।"],
 [/Akshaya Tritiya/,"अक्षय तृतीया","🍯",["आदिनाथ भगवान का इक्षुरस से पारणा","वर्षीतप के पारणे का पावन दिन","अक्षय – जो कभी क्षय न हो"],["वर्षीतप पारणा महोत्सव","दान – अक्षय फल","शुभ कार्य की शुरुआत"],"दान का पुण्य कभी कम नहीं होता।"],
 [/Chaumasi|Chaturmas/,"चौमासी चौदस","🌧️",["चौमासी प्रतिक्रमण का दिन","चातुर्मास – आराधना के चार महीने","साधु-साध्वीजी का एक स्थान पर स्थिरवास"],["चौमासी प्रतिक्रमण","उपवास / आयंबिल","चातुर्मास के नियम लें"],"नियम छोटे हों, पर पक्के हों।"],
 [/Gyan Panchami/,"ज्ञान पंचमी","📚",["सम्यक् ज्ञान की आराधना का पर्व","ज्ञान व पुस्तकों की पूजा","सौभाग्य पंचमी"],["ज्ञान पूजा","उपवास / एकासना","धार्मिक पुस्तक पढ़ें"],"ज्ञान बाँटने से बढ़ता है।"],
 [/Kartik Purnima/,"कार्तिक पूर्णिमा","⛰️",["शत्रुंजय यात्रा का आरंभ","चातुर्मास की पूर्णाहुति","सिद्धाचल पर करोड़ों आत्माओं का मोक्ष"],["शत्रुंजय पट दर्शन","यात्रा का संकल्प","दान"],"तीर्थ यात्रा – आत्मा की यात्रा।"],
 [/Ayambil.*Oli|Navpad/,"आयंबिल ओली","🍚",["नवपदजी (सिद्धचक्र) की आराधना के 9 दिन","आयंबिल तप – स्वाद पर विजय","श्रीपाल-मयणा की कथा"],["आयंबिल तप","नवपद पूजा व जाप","सिद्धचक्र पूजन"],"स्वाद पर संयम, जीवन में स्वास्थ्य।"],
 [/Ashtahnika|Atthai/,"अष्टाह्निका","🪔",["नंदीश्वर द्वीप पर देवों की आराधना के 8 दिन","विशेष पूजा और भक्ति का समय","वर्ष में तीन बार"],["प्रभु भक्ति व पूजा","तप यथाशक्ति","सामायिक"],"भक्ति में शक्ति है।"],
 [/Das Lakshan/,"दसलक्षण पर्व","🌸",["उत्तम क्षमा, मार्दव, आर्जव आदि दस धर्म","दिगंबर परंपरा का महापर्व","आत्मशुद्धि के दस दिन"],["प्रतिदिन एक धर्म का चिंतन","पूजा व स्वाध्याय","तप यथाशक्ति"],"क्षमा वीरस्य भूषणम्।"],
 [/Kshamavani/,"क्षमावाणी","🙏",["दसलक्षण के बाद क्षमा का पर्व","सबसे क्षमा माँगना और क्षमा करना","रिश्तों में नई मिठास"],["सबसे क्षमा माँगें","मन की गाँठें खोलें","मिलन व भोजन"],"क्षमा – मन की सबसे बड़ी शक्ति।"],
 [/Chaitri Poonam|Pundarik/,"चैत्री पूनम","⛰️",["शत्रुंजय पर पुंडरीक स्वामी का मोक्ष","सिद्धाचल यात्रा का विशेष दिन","5 करोड़ मुनियों का मोक्ष"],["शत्रुंजय पट दर्शन","जाप","तप"],"पवित्र स्थान, पवित्र मन।"],
 [/Bhai Beej|Bhai Dooj/,"भाई बीज","👫",["नंदीवर्धन और बहन सुदर्शना की स्मृति","भाई-बहन के प्रेम का पर्व","प्रभु महावीर के निर्वाण के बाद का प्रसंग"],["बहन के घर भोजन","एक-दूसरे को आशीर्वाद","प्रभु दर्शन"],"रिश्ते प्रेम से ही सजते हैं।"],
 [/Chha Gau/,"छ गाउ की यात्रा","⛰️",["शत्रुंजय की छ गाउ की पावन यात्रा","फागण सुद 13 का विशेष महत्व","हजारों यात्रियों का संगम"],["यात्रा या पट दर्शन","जाप","साधर्मिक भक्ति"],"हर कदम धर्म की ओर।"],
 [/Holi/,"होली","🎨",["रंगों और प्रेम का पर्व","बुराई पर अच्छाई की जीत","मिलन और भाईचारा"],["प्राकृतिक रंगों से खेलें","पानी बचाएं","बड़ों का आशीर्वाद लें"],"रंग बदलें, दिल नहीं।"],
 [/Raksha Bandhan/,"रक्षा बंधन","🪢",["भाई-बहन के अटूट प्रेम का पर्व","रक्षा का वचन","परिवार को जोड़ने वाला दिन"],["राखी बाँधें","मिठाई व आशीर्वाद","दूर बैठे भाई-बहन को फोन करें"],"एक धागा, हज़ार दुआएं।"],
 [/Makar Sankranti/,"मकर संक्रांति","🪁",["सूर्य का मकर राशि में प्रवेश","दान-पुण्य का पर्व","पतंग और तिल-गुड़ का त्योहार"],["दान करें","पक्षियों का ध्यान रखें – मांझे से बचाएं","तिल-गुड़ बाँटें"],"तिल-गुड़ खाओ, मीठा-मीठा बोलो।"],
];
const TITHI_INFO={2:["बीज","सम्यक् दर्शन – धर्म की नींव मजबूत करने का दिन"],5:["पांचम","ज्ञान आराधना का दिन – ज्ञान पंचमी का भाव"],8:["आठम","आठ कर्मों के क्षय की भावना – तप का दिन"],11:["अगियारस","ग्यारह अंगों की आराधना – संयम का दिन"],14:["चौदस","पक्खी प्रतिक्रमण – पखवाड़े की भूलों की क्षमा"],15:["पूनम","पूर्णिमा – मन की पूर्णता और शांति का दिन"],30:["अमावस","अमावस्या – भीतर का दीया जलाने का दिन"]};
const DAILY_VICHAR=["अहिंसा परमो धर्मः।","जैसा अन्न, वैसा मन।","क्रोध को क्षमा से जीतो।","आज का अच्छा कर्म, कल का सुख है।","कम बोलो, मीठा बोलो, सच बोलो।","संतोष सबसे बड़ा धन है।","हर जीव में भगवान बसते हैं।","नवकार मंत्र – हर सुबह की सबसे अच्छी शुरुआत।","दूसरों की भलाई में ही अपनी भलाई है।","समय और शब्द – दोनों सोच कर खर्च करें।","मन जीता तो जग जीता।","माता-पिता की सेवा ही सच्ची पूजा है।","छोटा त्याग, बड़ा सुख।","जो मिला है उसका धन्यवाद करें।","विनय से विद्या आती है।","धर्म वही जो जीवन में उतरे।","सादा जीवन, उच्च विचार।","परिवार का साथ – सबसे बड़ी ताकत।"];
const COUNT_SLOGANS={shaadi:["खुशियों की घड़ी पास है, पूरे परिवार का साथ ख़ास है! 🎉","शहनाई की गूँज करीब है, तैयारी शुरू करें! 🎶","दो दिल, दो परिवार – एक प्यारा बंधन! 💞","मेहंदी के रंग, ढोल की थाप – बस थोड़ा और इंतज़ार! 🥁","एक और दिन कम, खुशियाँ और करीब! ✨","आशीर्वाद के लिए तैयार रहिए! 🙏","घोड़ी सजेगी, बाराती नाचेंगे! 🐎","सात फेरे, सात वचन – शुभ घड़ी नज़दीक! 🔥"],
  default:["गिनती शुरू – इंतज़ार ख़त्म होने को है! ⏳","पूरा परिवार, एक जगह – मिलते हैं जल्द! 👪","यादें बनाने का समय आ रहा है! 📸","एक और दिन कम, खुशियाँ और करीब! ✨","कैलेंडर में तारीख पक्की कर लें! 📅","साथ मिलकर मनाएंगे, यादगार बनाएंगे! 🎉"]};
const COUNT_ART={shaadi:[["💍","🪔","🌸"],["🥁","🎶","💃"],["🐎","🎊","✨"],["🔥","🌺","🙏"],["💞","🌼","🎉"],["🪷","💐","🔔"]],griha:[["🏠","🪔","🌸"],["🔑","🌼","✨"],["🪷","🏡","🙏"]],default:[["🎉","👪","✨"],["🎊","🌸","📸"],["🪔","🎈","💐"],["🌟","🤝","🎶"]]};
const evKind=t=>/shaadi|vivah|wedding|marriage|विवाह|शादी|sagai|engagement/i.test(t)?"shaadi":/griha|gruh|grah pravesh|गृह|vastu/i.test(t)?"griha":"default";
const dayNo=iso=>Math.floor(Date.parse(iso+"T00:00:00Z")/864e5);
const HM=d=>new Date(d+"T00:00:00Z").toLocaleDateString("hi-IN",{weekday:"long",day:"numeric",month:"long",year:"numeric",timeZone:"UTC"});

function parvToday(iso){ const y=+iso.slice(0,4); let L=[];
  try{ if(typeof jainDates==="function") L=L.concat(jainDates(y).filter(j=>j.iso===iso).map(j=>({name:j.name,hi:j.hi,icon:j.icon,jain:1}))); }catch(e){}
  try{ L=L.concat(festivalDates(y).filter(f=>f.iso===iso).map(f=>({name:f.name,hi:f.hi,icon:f.icon}))); }catch(e){}
  for(const p of L){ const inf=PARV_INFO.find(x=>x[0].test(p.name)); if(inf) return {...p,inf}; }
  return L[0]?{...L[0],inf:null}:null; }
const MAAS_H=["चैत्र","वैशाख","ज्येष्ठ","आषाढ़","श्रावण","भाद्रपद","आश्विन","कार्तिक","मार्गशीर्ष","पौष","माघ","फाल्गुन"];
const TITHI_H=["प्रतिपदा","द्वितीया","तृतीया","चतुर्थी","पंचमी","षष्ठी","सप्तमी","अष्टमी","नवमी","दशमी","एकादशी","द्वादशी","त्रयोदशी","चतुर्दशी","पूर्णिमा"];
function tithiLine(iso){ const c=Panchang.compute(iso)||{}; const VS=c.vs||0; const mi=Panchang.MAAS.indexOf(c.monthName); const vns=VS+((mi>=7||(mi===0&&c.raw>15))?470:469);
  const tn=c.raw===30?"अमावस्या":TITHI_H[((c.raw||1)-1)%15]; const pk=(c.raw||1)<=15?"शुक्ल":"कृष्ण"; const mh=(c.adhik?"अधिक ":"")+(MAAS_H[mi]||c.month||"");
  return {c,tn,mh,pk,txt:`${mh} ${pk} ${tn} · वीर संवत ${vns} · वि.सं. ${VS}`}; }

function pTheme(iso){ const list=[...THEMES.bday,...THEMES.ann]; return list[dayNo(iso)%list.length]; }
function baseCanvas(th){ const W=1080,H=1920,c=document.createElement("canvas"); c.width=W; c.height=H; const x=c.getContext("2d");
  const g=x.createLinearGradient(0,0,0,H); g.addColorStop(0,th.bg[0]); g.addColorStop(1,th.bg[1]); x.fillStyle=g; x.fillRect(0,0,W,H); return {c,x,W,H}; }
function isDark(th){ const h=th.bg[1].replace("#",""); const r=parseInt(h.slice(0,2),16),g=parseInt(h.slice(2,4),16),b=parseInt(h.slice(4,6),16); return r*.299+g*.587+b*.114<140; }
function drawBox(x,X,Y,W,H,dark,acc){ x.save(); x.fillStyle=dark?"rgba(0,0,0,.28)":"rgba(255,255,255,.85)"; x.strokeStyle=acc; x.lineWidth=4; x.beginPath(); x.roundRect?x.roundRect(X,Y,W,H,30):x.rect(X,Y,W,H); x.fill(); x.stroke(); x.restore(); }
function decoSprinkle(x,W,H,th,seed){ const R=rng(seed); for(let i=0;i<40;i++){ const px=R()*W, py=260+R()*(H-360); if(px>110&&px<W-110) continue; x.globalAlpha=.7; star5(x,px,py,5+R()*12,th.deco[i%th.deco.length]); } x.globalAlpha=1; }

async function drawParvPoster(iso){
  const th=pTheme(iso), dark=isDark(th), ink=dark?"#ffffff":"#4a1a0a", acc=dark?th.acc:"#7a1533";
  const {c,x,W,H}=baseCanvas(th); await drawDevBand(x,W,200,th); decoSprinkle(x,W,H,th,dayNo(iso));
  const P=parvToday(iso), T=tithiLine(iso), tr=T.c.raw;
  x.textAlign="center"; x.fillStyle=acc; x.font='800 44px "Mukta",sans-serif'; x.fillText(HM(iso),W/2,275);
  x.fillStyle=ink; fitFont(x,T.txt,'500 34px "Mukta",sans-serif',34,W-120,22); x.fillText(T.txt,W/2,328);
  const icon=P?(P.inf?P.inf[2]:P.icon||"🪔"):(TITHI_INFO[tr]?"🪷":["🌅","🌸","🙏","🪔","📿","🌼","✨"][dayNo(iso)%7]);
  x.save(); x.beginPath(); x.arc(W/2,580,200,0,6.283); x.fillStyle="#fff"; x.shadowColor="rgba(0,0,0,.25)"; x.shadowBlur=30; x.fill(); x.restore();
  x.strokeStyle=th.ring; x.lineWidth=14; x.beginPath(); x.arc(W/2,580,206,0,6.283); x.stroke(); x.setLineDash([10,12]); x.lineWidth=3; x.beginPath(); x.arc(W/2,580,244,0,6.283); x.stroke(); x.setLineDash([]);
  emojiAt(x,icon,W/2,586,200);
  let title, sub, pts, todo, vichar;
  if(P&&P.inf){ title=P.inf[1]; sub=P.jain?"जैन धर्म का पावन पर्व":"पावन पर्व"; pts=P.inf[3]; todo=P.inf[4]; vichar=P.inf[5]; }
  else if(P){ title=P.hi||P.name; sub="आज का पर्व"; pts=["परिवार के साथ मिलकर मनाएं","बड़ों का आशीर्वाद लें","खुशियाँ बाँटें"]; todo=null; vichar=DAILY_VICHAR[dayNo(iso)%DAILY_VICHAR.length]; }
  else { const ti=TITHI_INFO[tr]; title=ti?ti[0]:`${T.pk} ${T.tn}`; sub=ti?"पर्व तिथि":`${T.mh} मास`;
    const GEN=[["नवकार मंत्र से दिन की शुरुआत करें","माता-पिता व बड़ों को प्रणाम करें","किसी ज़रूरतमंद की मदद करें"],["आज एक चीज़ का त्याग करें","सामायिक / ध्यान के लिए 48 मिनट","मीठा बोलें, कम बोलें"],["प्रभु दर्शन व स्वाध्याय","परिवार के साथ समय बिताएं","जीवदया – पशु-पक्षियों को दाना-पानी"]];
    pts=ti?[ti[1],"इस दिन तप और त्याग का विशेष फल","हरी सब्ज़ी का त्याग शुभ माना जाता है"]:null; todo=ti?["नवकार मंत्र जाप","यथाशक्ति तप / त्याग","प्रभु दर्शन"]:GEN[dayNo(iso)%3]; vichar=DAILY_VICHAR[dayNo(iso)%DAILY_VICHAR.length]; }
  x.fillStyle=acc; fitFont(x,title,'800 {s}px "Mukta",sans-serif',110,W-120,60); x.fillText(title,W/2,925);
  x.fillStyle=ink; x.font='500 36px "Mukta",sans-serif'; x.fillText(sub,W/2,980);
  const bx=70,bw=W-140, RH=64; x.font='italic 500 40px "Mukta",sans-serif'; const VL=vichar?wrapLines(x,`“${vichar}”`,bw-80).slice(0,3):[];
  const tot=[pts,todo].reduce((a,arr)=>a+(arr&&arr.length?90+arr.length*RH+30:0),0)+(VL.length?50+VL.length*56:0);
  let y=1000+Math.max(0,(H-130-1000-tot)/2);
  const list=(head,arr)=>{ if(!arr||!arr.length) return; const h=90+arr.length*RH; drawBox(x,bx,y,bw,h,dark,th.acc); x.fillStyle=acc; x.font='800 42px "Mukta",sans-serif'; x.fillText(head,W/2,y+58);
    x.fillStyle=ink; arr.forEach((t,i)=>{ fitFont(x,"• "+t,'500 {s}px "Mukta",sans-serif',38,bw-60,24); x.fillText("• "+t,W/2,y+122+i*RH); }); y+=h+30; };
  list("🪷 "+(P?"पर्व की विशेषता":"आज का महत्व"),pts); list("🙏 आज क्या करें",todo);
  if(VL.length){ const h=50+VL.length*56; drawBox(x,bx,y,bw,h,dark,th.acc); x.fillStyle=ink; x.font='italic 500 40px "Mukta",sans-serif'; VL.forEach((l,i)=>x.fillText(l,W/2,y+66+i*56)); }
  x.fillStyle=acc; x.font='600 36px "Mukta",sans-serif'; x.fillText("शुभेच्छु – गुलेच्छा परिवार 🙏",W/2,H-50);
  return c;
}

/* ---- Family event countdown ---- */
function upcomingEvents(iso){ const t=dayNo(iso); return (events||[]).filter(e=>e.date&&dayNo(e.date)>=t).sort((a,b)=>a.date.localeCompare(b.date)); }
async function drawCountdownPoster(ev,iso){
  const left=dayNo(ev.date)-dayNo(iso), kind=evKind((ev.title||"")+" "+(ev.desc||"")), dn=dayNo(iso);
  const pal=kind==="shaadi"?THEMES.ann:THEMES.bday, th=pal[dn%pal.length], dark=isDark(th), ink=dark?"#ffffff":"#4a1a0a", acc=dark?th.acc:"#7a1533";
  const {c,x,W,H}=baseCanvas(th); await drawDevBand(x,W,200,th); decoSprinkle(x,W,H,th,dn+7);
  const T=tithiLine(iso); x.textAlign="center"; x.fillStyle=acc; x.font='800 42px "Mukta",sans-serif'; x.fillText(HM(iso),W/2,272);
  x.fillStyle=ink; x.font='500 32px "Mukta",sans-serif'; x.fillText(`${T.mh} ${T.pk} ${T.tn}`,W/2,320);
  x.fillStyle=acc; fitFont(x,ev.title||"Parivar karyakram",'800 {s}px "Mukta",sans-serif',58,W-120,34); x.fillText(ev.title||"Parivar karyakram",W/2,405);
  /* rozana alag chitra: album ki photo (ghoom kar) ya alag emoji scene */
  let img=null; try{ const ps=await loadPhotos(ev.id); if(ps.length) img=await loadImgSrc(ps[dn%ps.length].data); }catch(e){}
  const cy=700;
  if(img){ x.save(); x.beginPath(); x.roundRect?x.roundRect(W/2-300,cy-230,600,460,40):x.rect(W/2-300,cy-230,600,460); x.clip(); const s=Math.max(600/img.width,460/img.height); x.drawImage(img,W/2-img.width*s/2,cy-img.height*s/2,img.width*s,img.height*s); x.restore();
    x.strokeStyle=th.ring; x.lineWidth=10; x.beginPath(); x.roundRect?x.roundRect(W/2-300,cy-230,600,460,40):x.rect(W/2-300,cy-230,600,460); x.stroke(); }
  else { const art=(COUNT_ART[kind]||COUNT_ART.default)[dn%(COUNT_ART[kind]||COUNT_ART.default).length];
    x.save(); x.fillStyle=dark?"rgba(255,255,255,.12)":"rgba(255,255,255,.7)"; x.beginPath(); x.ellipse(W/2,cy,330,220,0,0,6.283); x.fill(); x.restore();
    emojiAt(x,art[0],W/2,cy,200); emojiAt(x,art[1],W/2-240,cy+90,110); emojiAt(x,art[2],W/2+240,cy+90,110); }
  /* din baaki ka gola */
  const gy=1150; x.save(); x.shadowColor="rgba(0,0,0,.3)"; x.shadowBlur=30; const g=x.createRadialGradient(W/2,gy,20,W/2,gy,220); g.addColorStop(0,"#a3243e"); g.addColorStop(1,"#6b0f1a"); x.fillStyle=g; x.beginPath(); x.arc(W/2,gy,210,0,6.283); x.fill(); x.restore();
  x.strokeStyle="#d4a017"; x.lineWidth=12; x.beginPath(); x.arc(W/2,gy,214,0,6.283); x.stroke();
  x.fillStyle="#ffe08a"; if(left>0){ x.font=`900 ${left>99?150:200}px "Mukta",sans-serif`; x.fillText(String(left),W/2,gy+50); x.fillStyle="#fff"; x.font='800 54px "Mukta",sans-serif'; x.fillText(left===1?"कल है!":"दिन बाकी",W/2,gy+125); }
  else { x.font='900 120px "Mukta",sans-serif'; x.fillText("आज है!",W/2,gy+20); x.fillStyle="#fff"; x.font='800 60px "Mukta",sans-serif'; x.fillText("🎉🎉🎉",W/2,gy+110); }
  x.fillStyle=ink; x.font='500 38px "Mukta",sans-serif'; x.fillText("शुभ आरंभ",W/2,1440);
  x.fillStyle=acc; fitFont(x,HM(ev.date),'800 {s}px "Mukta",sans-serif',56,W-120,30); x.fillText(HM(ev.date),W/2,1505);
  const sl=left<=0?"आज का दिन यादगार बनाएं – सबका स्वागत है! 🎉":left===1?"कल है शुभ दिन – सब तैयार? ✨":left<=3?`बस ${left} दिन और – उल्टी गिनती शुरू! ⏳`:(COUNT_SLOGANS[kind==="shaadi"?"shaadi":"default"])[dn%COUNT_SLOGANS[kind==="shaadi"?"shaadi":"default"].length];
  x.strokeStyle="#d4a017"; x.lineWidth=3; x.beginPath(); x.moveTo(110,1560); x.lineTo(W-110,1560); x.moveTo(110,1730); x.lineTo(W-110,1730); x.stroke();
  x.fillStyle=acc; x.font='italic 600 44px "Mukta",sans-serif'; wrapLines(x,`“${sl}”`,W-240).slice(0,2).forEach((l,i)=>x.fillText(l,W/2,1635+i*58));
  x.font='600 36px "Mukta",sans-serif'; x.fillText("शुभेच्छु – गुलेच्छा परिवार 🙏",W/2,H-50);
  return c;
}

/* ---- "Aaj ke poster" mein jodna ---- */
(function(){
  const origList=todaysPosterEvents;
  todaysPosterEvents=function(){ const t=isoOf(new Date()); return [{type:"__parv",id:"parv",iso:t,name:"Aaj ka parv / tithi",icon:"🪔"},...upcomingEvents(t).slice(0,3).map(ev=>({type:"__count",id:ev.id,iso:t,ev,name:ev.title,icon:"⏳"})),...origList()]; };
  const origDraw=drawPoster;
  drawPoster=async function(e,th,msg){ if(e.type==="__parv") return drawParvPoster(e.iso); if(e.type==="__count") return drawCountdownPoster(e.ev,e.iso); return origDraw(e,th,msg); };
  if(typeof POSTER_TYPES!=="undefined"){ POSTER_TYPES.__parv="bday"; POSTER_TYPES.__count="bday"; }
})();
