import fs from "fs";
const d=new URL("./src/",import.meta.url).pathname;
const src=["veri-turler","veri-sebepler","veri-sorular","veri-belirtiler","veri-paket1","veri-paket2","veri-paket3","veri-kodlar","veri-sema","veri-ders","veri-izin","veri-gozlem","veri-tur","veri-nasil","motor"].map(f=>fs.readFileSync(d+f+".js","utf8")).join("\n");
const {TURLER,SEBEP,SORU,BELIRTI,ZINCIR,hesapla,siradaki,belirtiBul,doldur,halka,GOZLEM,GOZ_GRUP,GRUP,ACIKLA,KIMLIK,AYNI,AYNI_B,KOSUL,KOK_SORU}=new Function(src+";return {TURLER,SEBEP,SORU,BELIRTI,ZINCIR,hesapla,siradaki,belirtiBul,doldur,halka,GOZLEM,GOZ_GRUP,GRUP,ACIKLA,KIMLIK,AYNI,AYNI_B,KOSUL,KOK_SORU}")();
let hata=0; const h=m=>{hata++;console.log("HATA",m)};
{const {SPN,FMI,SEMA,SEMA_YOK}=new Function(src+";return {SPN,FMI,SEMA,SEMA_YOK}")();
 for(const [n,[ad,b]] of Object.entries(SPN))if(!ad||(b&&!belirtiBul(b)))h(`SPN ${n}: ${b}`);
 {const {DERS}=new Function(src+";return {DERS}")(),g=new Set();for(const k in DERS)for(const q of DERS[k].soru){if(!SORU[q])h(`ders ${k}: ${q}`);if(g.has(q))h("iki derste: "+q);g.add(q)}}
 // Acemi anlatımı: her toplu kontrolün dersi, her ölçüm sorusunun uç yerleri olmalı
 {const {DERS,TUR,TUR_DERS,OLC,OLC_TIP}=new Function(src+";return {DERS,TUR,TUR_DERS,OLC,OLC_TIP}")(),CIHAZLI="jsin hsogus adtest dpfsifir cyuk".split(" ");
  for(const t in TUR)if(!TUR_DERS[t]?.length||TUR_DERS[t].some(k=>!DERS[k]))h("kontrolün dersi yok: "+t);
  for(const q in SORU)if(SORU[q].olc&&!OLC[q]&&!CIHAZLI.includes(q))h("ölçüm anlatımı yok: "+q);
  for(const q in OLC){if(!SORU[q]?.olc)h("ölçüm sorusu değil: "+q);if(!OLC_TIP[OLC[q][0]]||OLC[q].slice(1,4).some(x=>!x)||OLC[q].length!==4)h("ölçüm anlatımı eksik: "+q)}
  for(const k in DERS)for(const a of ["grup","neden","hazir","adim","sonuc","hata"])if(!DERS[k][a]?.length)h(`ders ${k}: ${a} yok`);
  console.log("ders",Object.keys(DERS).length,"ölçüm anlatımı",Object.keys(OLC).length)}
 // Emniyet haritası: her kayıt geçerli şart, belirti ve önceki işlev göstermeli, sebepleri gerçekten türemiş olmalı
 {const {SART,ISLEV,sartlar,etkiler,BELIRTI}=new Function(src+";return {SART,ISLEV,sartlar,etkiler,BELIRTI}")();
  for(const f in ISLEV){const F=ISLEV[f];if(F.once&&!ISLEV[F.once])h("harita once "+f);for(const s of sartlar(f)){if(!SART[s.k])h(`harita ${f}: ${s.k}`);if(s.var&&!s.sen)h("harita sensör "+s.k)}
   for(const id of F.b){const b=BELIRTI.find(b=>b.id===id);if(!b)h(`harita ${f}: ${id}`);else if(!b.q.includes(F.sonra)||!(F.eksik in b.s))h(`harita ${f}: ${id} eksik/sonra`)}}
  for(const k in SART)if(!etkiler(k).length)h("kullanılmayan şart "+k);
  const X=new Function(src+";return {AYAR,hesapla}")(),var_=(et,o,k)=>{X.AYAR.et=et;return X.hesapla([o],[]).acik.some(h=>h.k===k)},KIL="eanahtar|Kilit kolu anahtarı";
  if(!var_(["yol","kam","ustyapi"],"damper","iz_notr"))h("damperde nötr sensörü yok");
  if(var_(["yol","kam","ustyapi"],"mars-ses-yok","iz_kilit")||var_(["yol","kam"],"mars-ses-yok",KIL))h("kamyon marşında kilit kolu");
  if(!var_(["saha","is"],"mars-ses-yok",KIL)||var_(["saha","is"],"mars-ses-yok","iz_debriyaj"))h("iş makinesi marş şartları");
  console.log("harita",Object.keys(ISLEV).length,"işlev,",Object.keys(SART).length,"şart,",Object.keys(SEBEP).filter(k=>/^i[zk]_/.test(k)).length,"türetilen sebep")}
 for(const b of SEMA_YOK)if(!belirtiBul(b))h("şema yok listesi: "+b);
 for(const z in ZINCIR){const s=SEMA[z];if(!s){h("şema yok: "+z);continue}for(const [t,ad,k] of [...(s.a||[]),...(s.b||[])])if(ad&&!ZINCIR[z].includes(k))h(`şema ${z}: ${ad} halkası ${k}`);if(s.bag&&(s.a[s.bag[0]][0]!=="kon"||s.b[s.bag[1]][0]!=="bob"))h("şema bağ: "+z)}
 console.log("SPN",Object.keys(SPN).length,"FMI",Object.keys(FMI).length,"şema",Object.keys(SEMA).length)}
const say=TURLER.map(g=>g.alt.reduce((n,a)=>n+a.tur.length,0)); console.log("tür",say,"belirti",BELIRTI.length,"sebep",Object.keys(SEBEP).length,"soru",Object.keys(SORU).length);
if(say.join()!=="29,19,7")h("tür sayısı");
const ids=TURLER.flatMap(g=>g.alt.flatMap(a=>a.tur.map(t=>t[0]))); if(new Set(ids).size!==55)h("tür id");
if(new Set(BELIRTI.map(b=>b.id)).size!==BELIRTI.length)h("belirti id");
for(const [k,q] of Object.entries(SORU)) for(const o of q.o) for(const e in o[1]) if(e!=="git") for(const x of o[1][e]) if(!SEBEP[x])h(`${k}: ${x}`);
const kulSoru=new Set(),kulSeb=new Set();
for(const b of BELIRTI){
 for(const c in b.s){kulSeb.add(c); if(!SEBEP[c])h(b.id+" sebep "+c); else{if(!ZINCIR[b.z].includes(halka(b.z,c)))h(`${b.id}: ${c} halkası ${halka(b.z,c)} zincirde yok`);for(const m of JSON.stringify(SEBEP[c]).matchAll(/\{(\w+)\}/g))if(!b.par[m[1]])h(`${b.id}: ${c} boşluk ${m[1]}`)}}
 for(const q of b.q){kulSoru.add(q); if(!SORU[q]){h(b.id+" soru "+q);continue}
  const t=JSON.stringify([SORU[q].s,SORU[q].n,SORU[q].o]); for(const m of t.matchAll(/\{(\w+)\}/g)) if(b.par[m[1]]===undefined)h(`${b.id}/${q} boşluk ${m[1]}`);
  for(const o of SORU[q].o) if(o[1].git&&!belirtiBul(doldur(o[1].git,b.par)))h(b.id+" git"); }
}
// Gözlem katmanı
for(const [q,b] of KOK_SORU){kulSoru.add(q);if(!SORU[q]||!belirtiBul(b))h("ortak soru "+q)}
for(const g in GOZ_GRUP)for(const id of GOZ_GRUP[g].split(" "))if(!GOZLEM[id])h("gözlem listesi: "+id);
for(const o of Object.values(GOZLEM)){if(!GRUP[o.g])h("gözlem grubu "+o.id);for(const b in o.b)if(!belirtiBul(b))h(`gözlem ${o.id}: ${b}`);if(!hesapla([o.id],[]).acik.length)h("sebepsiz gözlem "+o.id)}
for(const k in ACIKLA){if(!KIMLIK[k])h("ortak sebep "+k);for(const o in ACIKLA[k].o)if(!GOZLEM[o])h(`ortak sebep ${k}: ${o}`)}
for(const k of [...Object.values(AYNI).flat(),...Object.values(AYNI_B)]){kulSeb.add(k);if(!KIMLIK[k])h("kimlik "+k)}
for(const k in ACIKLA)kulSeb.add(k);
for(const c in KOSUL)for(const k in KOSUL[c][2])if(!KIMLIK[k]&&!SEBEP[k])h(`koşul ${c}: ${k}`);
{const {TUR,TUR_YOK}=new Function(src+";return {TUR,TUR_YOK}")();for(const t in TUR){for(const k of [...TUR[t].bul,...TUR[t].s.flatMap(x=>[..."ele azal cok art".split(" ")].flatMap(n=>x[1][n]||[]))]){if(k==="gercek")h("toplu kontrol gerçek tehlikeyi eliyor");if(k!=="gercek"&&!SEBEP[k]&&!KIMLIK[k])h(`toplu ${t}: ${k}`)}}for(const l of Object.values(TUR_YOK))for(const o of l)if(!GOZLEM[o])h("toplu yok: "+o)}
console.log("gözlem",Object.keys(GOZLEM).length);
for(const q in SORU)if(!kulSoru.has(q))h("kullanılmayan soru "+q);
for(const c in SEBEP)if(!kulSeb.has(c))h("kullanılmayan sebep "+c);
// Senaryolar: [belirti, {soru:seçenek}, beklenen]
const sen=[["uzun-sol",{karsi:0,komsu:0,tip:0,tel:0},"ampul"],["uzun-sol",{karsi:0,tip:0,tel:1,sigorta:1,uc:1,sasetest:0},"sase,soket"],["uzun-sol",{sigorta:0,yenisig:0},"kisa"],
["uzun-sol",{karsi:0,tip:0,tel:1,sigorta:1,soketgoz:1,uc:1,sasetest:1,siguc:0,surek:1},"kablo"],["uzun-iki",{oburfar:0,selektor:0,sigorta:1,roledegis:1,kumanda:1},"anahtar"],
["mars-ses-yok",{gosterge:2,kararma:1,emniyetdene:0},"emniyet"],["mars-tik",{kararma:1,akuolc:0,takviye:1,kutupolc:1,artikayip:1,eksikayip:1,solcikis:0},"solenoid"],
["sarj-lamba",{kayisbak:1,sarjolc:1,bolc:0},"bplus,sarjsig"],["aku-bosaliyor",{bekleme:0,kayisbak:1,sarjolc:0,ikiaku:2,kacakolc:0,acolc:1},"kacak"],["guc-yok",{farvar:2,salterbak:1,akuuc:0,kutugiris:1,anasiguc:0},"anasig"],["yag-basinc",{sgercek:0},"gercek"],["hararet-yuksek",{sgercek:1,digergos:0,ssokgoz:1,scek:0},"sensor"],["yakit-gosterge",{digergos:0,deposev:1,ssokgoz:1,scek:1,skopru:1,skabloolc:0},"skablo"],["silecek-yok",{psig:1,pses:1,pserbest:1,proledegis:0},"prole"],["emn-hidrolik",{hangihareket:0,esartbak:1,acilhepsi:1,kilitdene:1,ekod:1,esig:1,esokgoz:1,evalfuc:0,evalfohm:0},"evalf"],["emn-acil-durdurmuyor",{koprubak:0,basiliolc:0},"ekopru"],["can-cok",{canek:1,canohm:1,cansokbak:1},"canterm,cankopuk"],["fan-yok",{fanhiz:0},"direncblok"],["hid-tek",{hhangi:0,hsigbak:1,hsokgoz:1,hbobohm:0},"bobin"],["isi-zor",{marshizi:0,iuc:2,isigbak:1,irolekom:0},"irole"],["gaz-pedali",{pedalbak:1,sinirbak:0,degerizle:1,ssokgoz:1,s5v:0,ssinyal:1},"sensor"],["ariza-lamba",{cokkod:0,fmi:1},"kkisa"],["pto",{psartbak:0,psig:1,psokgoz:1,pohm:0},"pparca"],["abs-ikaz",{absne:0,abskod:3,ssokgoz:1,absit:0},"tsensor"],["dorse-ebs",{ebsfisbak:1,ebsbaska:2,ebsuc:1},"ebscek"],["yuk-yanlis",{yukbak:0},"ygercek"],["fr-calismiyor",{fekran:0,fsigbak:1,fakuolc:1},"faku"],["ak-yok",{cek:0,cfis:0},"cakfis"],["adblue",{adbak:1},"adkalite"],["dorse-hic",{digerdorse:0,spiral:1,dsaseolc:0},"dsase"]];
const ESKI={kontak:"kontakt",ecubes:"ubes"};
for(const [b,c,bek] of sen){const y=Object.entries(c).map(([q,o])=>({q,b,o})),s=hesapla([b],y),ust=s.acik[0];
 console.log(ust&&bek.split(",").some(x=>x===ust.id||ESKI[x]===ust.id||(x==="faku"&&ust.id==="faku"))?"✓":(hata++,"✗"),b,"→",s.acik.slice(0,4).map(x=>x.k+":"+x.p.toFixed(2)).join(" "))}
for(const o of [2,null]){const b="yag-basinc",y=[{q:"sgercek",b,o},{q:"scek",b,o:1},{q:"skopru",b,o:1},{q:"skabloolc",b,o:0}];if(!hesapla([b],y).acik.some(c=>c.id==="gercek"))h("gerçek tehlike dolaylı elendi")}
for(const b of BELIRTI.filter(b=>b.z==="emniyet"))for(const q of b.q)if(/köprüle(?!me)/i.test(JSON.stringify(SORU[q].s)))h("köprüleme "+q);
console.log(hata?hata+" HATA":"TAMAM"); process.exit(hata?1:0);
