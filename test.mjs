import fs from "fs";
const d=new URL("./src/",import.meta.url).pathname;
const src=["veri-turler","veri-sebepler","veri-sorular","veri-belirtiler","veri-paket1","veri-paket2","veri-paket3","veri-kodlar","veri-sema","veri-ders","motor"].map(f=>fs.readFileSync(d+f+".js","utf8")).join("\n");
const {TURLER,SEBEP,SORU,BELIRTI,ZINCIR,hesapla,belirtiBul,doldur,halka}=new Function(src+";return {TURLER,SEBEP,SORU,BELIRTI,ZINCIR,hesapla,belirtiBul,doldur,halka}")();
let hata=0; const h=m=>{hata++;console.log("HATA",m)};
{const {SPN,FMI,SEMA,SEMA_YOK}=new Function(src+";return {SPN,FMI,SEMA,SEMA_YOK}")();
 for(const [n,[ad,b]] of Object.entries(SPN))if(!ad||(b&&!belirtiBul(b)))h(`SPN ${n}: ${b}`);
 {const {DERS}=new Function(src+";return {DERS}")(),g=new Set();for(const k in DERS)for(const q of DERS[k].soru){if(!SORU[q])h(`ders ${k}: ${q}`);if(g.has(q))h("iki derste: "+q);g.add(q)}}
 for(const b of SEMA_YOK)if(!belirtiBul(b))h("şema yok listesi: "+b);
 for(const z in ZINCIR){const s=SEMA[z];if(!s){h("şema yok: "+z);continue}for(const [t,ad,k] of [...(s.a||[]),...(s.b||[])])if(ad&&!ZINCIR[z].includes(k))h(`şema ${z}: ${ad} halkası ${k}`);if(s.bag&&(s.a[s.bag[0]][0]!=="kon"||s.b[s.bag[1]][0]!=="bob"))h("şema bağ: "+z)}
 console.log("SPN",Object.keys(SPN).length,"FMI",Object.keys(FMI).length,"şema",Object.keys(SEMA).length)}
const say=TURLER.map(g=>g.alt.reduce((n,a)=>n+a.tur.length,0)); console.log("tür",say,"belirti",BELIRTI.length,"sebep",Object.keys(SEBEP).length,"soru",Object.keys(SORU).length);
if(say.join()!=="29,19,7")h("tür sayısı");
const ids=TURLER.flatMap(g=>g.alt.flatMap(a=>a.tur.map(t=>t[0]))); if(new Set(ids).size!==55)h("tür id");
if(new Set(BELIRTI.map(b=>b.id)).size!==BELIRTI.length)h("belirti id");
for(const [k,q] of Object.entries(SORU)) for(const o of q.o) for(const e in o[1]) if(e!=="git") for(const x of o[1][e]) if(!SEBEP[x])h(`${k}: ${x}`);
const kulSoru=new Set(),kulSeb=new Set();
let yol=0,cel={},uz={},acikKalan={};
for(const b of BELIRTI){
 for(const c in b.s){kulSeb.add(c); if(!SEBEP[c])h(b.id+" sebep "+c); else{if(!ZINCIR[b.z].includes(halka(b.z,c)))h(`${b.id}: ${c} halkası ${halka(b.z,c)} zincirde yok`);for(const m of JSON.stringify(SEBEP[c]).matchAll(/\{(\w+)\}/g))if(!b.par[m[1]])h(`${b.id}: ${c} boşluk ${m[1]}`)}}
 for(const q of b.q){kulSoru.add(q); if(!SORU[q]){h(b.id+" soru "+q);continue}
  const t=JSON.stringify([SORU[q].s,SORU[q].n,SORU[q].o]); for(const m of t.matchAll(/\{(\w+)\}/g)) if(b.par[m[1]]===undefined)h(`${b.id}/${q} boşluk ${m[1]}`);
  for(const o of SORU[q].o) if(o[1].git&&!belirtiBul(doldur(o[1].git,b.par)))h(b.id+" git"); }
 // bütün yanıt yollarını dolaş (örneklemeyle sınırlı): takılma, çelişki ve tek sebebe inme oranı
 const cozulen=new Set();
 const r=(()=>{let x=7;return()=>(x=x*16807%2147483647)/2147483647})();
 for(let n=0;n<400;n++){const y=[];let s;
  while((s=hesapla(b,y)).soru){const o=Math.floor(r()*SORU[s.soru].o.length); if(SORU[s.soru].o[o][1].git)break; y.push({q:s.soru,o}); if(y.length>20){h("döngü "+b.id);break}}
  yol++; if(!s.acik.length)cel[b.id]=(cel[b.id]||0)+1; if(s.acik.length===1)cozulen.add(s.acik[0].id); uz[b.id]=Math.max(uz[b.id]||0,s.acik.length);}
 const ulas=Object.keys(b.s).filter(c=>!cozulen.has(c)); if(ulas.length)acikKalan[b.id]=ulas.join();
}
for(const q in SORU)if(!kulSoru.has(q))h("kullanılmayan soru "+q);
for(const c in SEBEP)if(!kulSeb.has(c))h("kullanılmayan sebep "+c);
console.log("yol",yol,"\nçelişki (400'de)",cel,"\ntek başına kalamayan sebepler",acikKalan);
// Senaryolar: [belirti, {soru:seçenek}, beklenen]
const sen=[["uzun-sol",{karsi:0,komsu:0,tip:0,tel:0},"ampul"],["uzun-sol",{karsi:0,tip:0,tel:1,sigorta:1,uc:1,sasetest:0},"sase,soket"],["uzun-sol",{sigorta:0,yenisig:0},"kisa"],
["uzun-sol",{karsi:0,tip:0,tel:1,sigorta:1,soketgoz:1,uc:1,sasetest:1,siguc:0,surek:1},"kablo"],["uzun-iki",{oburfar:0,selektor:0,sigorta:1,roledegis:1,kumanda:1},"anahtar"],
["mars-ses-yok",{gosterge:2,kararma:1,emniyetdene:0},"emniyet"],["mars-tik",{kararma:1,akuolc:0,takviye:1,kutupolc:1,artikayip:1,eksikayip:1,solcikis:0},"solenoid"],
["sarj-lamba",{kayisbak:1,sarjolc:1,bolc:0},"bplus,sarjsig"],["aku-bosaliyor",{bekleme:0,kayisbak:1,sarjolc:0,ikiaku:2,kacakolc:0,acolc:1},"kacak"],["guc-yok",{farvar:2,salterbak:1,akuuc:0,kutugiris:1,anasiguc:0},"anasig"],["yag-basinc",{sgercek:0},"gercek"],["hararet-yuksek",{sgercek:1,digergos:0,ssokgoz:1,scek:0},"sensor"],["yakit-gosterge",{digergos:0,deposev:1,ssokgoz:1,scek:1,skopru:1,skabloolc:0},"skablo"],["silecek-yok",{psig:1,pses:1,pserbest:1,proledegis:0},"prole"],["emn-hidrolik",{hangihareket:0,esartbak:1,acilhepsi:1,kilitdene:1,ekod:1,esig:1,esokgoz:1,evalfuc:0,evalfohm:0},"evalf"],["emn-acil-durdurmuyor",{koprubak:0,basiliolc:0},"ekopru"],["can-cok",{canek:1,canohm:1,cansokbak:1},"canterm,cankopuk"],["fan-yok",{fanhiz:0},"direncblok"],["hid-tek",{hhangi:0,hsigbak:1,hsokgoz:1,hbobohm:0},"bobin"],["isi-zor",{marshizi:0,iuc:2,isigbak:1,irolekom:0},"irole"],["gaz-pedali",{pedalbak:1,sinirbak:0,degerizle:1,ssokgoz:1,s5v:0,ssinyal:1},"sensor"],["ariza-lamba",{cokkod:0,fmi:1},"kkisa"],["pto",{psartbak:0,psig:1,psokgoz:1,pohm:0},"pparca"],["abs-ikaz",{absne:0,abskod:3,ssokgoz:1,absit:0},"tsensor"],["dorse-ebs",{ebsfisbak:1,ebsbaska:2,ebsuc:1},"ebscek"],["yuk-yanlis",{yukbak:0},"ygercek"],["fr-calismiyor",{fekran:0,fsigbak:1,fakuolc:1},"faku"],["ak-yok",{cek:0,cfis:0},"cakfis"],["adblue",{adbak:1},"adkalite"],["dorse-hic",{digerdorse:0,spiral:1,dsaseolc:0},"dsase"]];
for(const [b,c,bek] of sen){const B=belirtiBul(b),y=[];let s; while((s=hesapla(B,y)).soru)y.push({q:s.soru,o:c[s.soru]??null});
 const son=s.acik.filter(x=>bek.includes(x.id)).length,ust=s.acik[0]?.id; console.log(bek.split(",").includes(ust)?"✓":(hata++,"✗"),b,"→",s.acik.map(x=>x.id+":"+x.puan.toFixed(1)).join(" "));}
{const B=belirtiBul("yag-basinc");for(const o of [2,null]){const y=[{q:"sgercek",o},{q:"scek",o:1},{q:"skopru",o:1},{q:"skabloolc",o:0}];if(!hesapla(B,y).acik.some(c=>c.id==="gercek"))h("gerçek tehlike dolaylı elendi")}}
for(const b of BELIRTI.filter(b=>b.z==="emniyet"))for(const q of b.q)if(/köprüle(?!me)/i.test(JSON.stringify(SORU[q].s)))h("köprüleme "+q);
console.log(hata?hata+" HATA":"TAMAM"); process.exit(hata?1:0);
