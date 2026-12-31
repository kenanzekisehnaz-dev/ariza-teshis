import fs from "fs";
const d=new URL("./src/",import.meta.url).pathname;
const src=["veri-turler","veri-sebepler","veri-sorular","veri-belirtiler","motor"].map(f=>fs.readFileSync(d+f+".js","utf8")).join("\n");
const {TURLER,SEBEP,SORU,BELIRTI,ZINCIR,hesapla,belirtiBul,doldur}=new Function(src+";return {TURLER,SEBEP,SORU,BELIRTI,ZINCIR,hesapla,belirtiBul,doldur}")();
let hata=0; const h=m=>{hata++;console.log("HATA",m)};
const say=TURLER.map(g=>g.alt.reduce((n,a)=>n+a.tur.length,0)); console.log("tür",say,"belirti",BELIRTI.length,"sebep",Object.keys(SEBEP).length,"soru",Object.keys(SORU).length);
if(say.join()!=="29,19,7")h("tür sayısı");
const ids=TURLER.flatMap(g=>g.alt.flatMap(a=>a.tur.map(t=>t[0]))); if(new Set(ids).size!==55)h("tür id");
if(new Set(BELIRTI.map(b=>b.id)).size!==BELIRTI.length)h("belirti id");
for(const [k,q] of Object.entries(SORU)) for(const o of q.o) for(const e in o[1]) if(e!=="git") for(const x of o[1][e]) if(!SEBEP[x])h(`${k}: ${x}`);
const kulSoru=new Set(),kulSeb=new Set();
let yol=0,cel={},uz={},acikKalan={};
for(const b of BELIRTI){
 for(const c in b.s){kulSeb.add(c); if(!SEBEP[c])h(b.id+" sebep "+c); else if(!ZINCIR[b.z].includes(SEBEP[c].h))h(`${b.id}: ${c} halkası ${SEBEP[c].h} zincirde yok`);}
 for(const q of b.q){kulSoru.add(q); if(!SORU[q]){h(b.id+" soru "+q);continue}
  const t=JSON.stringify([SORU[q].s,SORU[q].o]); for(const m of t.matchAll(/\{(\w+)\}/g)) if(!b.par[m[1]])h(`${b.id}/${q} boşluk ${m[1]}`);
  for(const o of SORU[q].o) if(o[1].git&&!belirtiBul(doldur(o[1].git,b.par)))h(b.id+" git"); }
 // bütün yanıt yollarını dolaş (örneklemeyle sınırlı): takılma, çelişki ve tek sebebe inme oranı
 const cozulen=new Set();
 const r=(()=>{let x=7;return()=>(x=x*16807%2147483647)/2147483647})();
 for(let n=0;n<1500;n++){const y=[];let s;
  while((s=hesapla(b,y)).soru){const o=Math.floor(r()*SORU[s.soru].o.length); if(SORU[s.soru].o[o][1].git)break; y.push({q:s.soru,o}); if(y.length>20){h("döngü "+b.id);break}}
  yol++; if(!s.acik.length)cel[b.id]=(cel[b.id]||0)+1; if(s.acik.length===1)cozulen.add(s.acik[0].id); uz[b.id]=Math.max(uz[b.id]||0,s.acik.length);}
 const ulas=Object.keys(b.s).filter(c=>!cozulen.has(c)); if(ulas.length)acikKalan[b.id]=ulas.join();
}
for(const q in SORU)if(!kulSoru.has(q))h("kullanılmayan soru "+q);
for(const c in SEBEP)if(!kulSeb.has(c))h("kullanılmayan sebep "+c);
console.log("yol",yol,"\nçelişki (1500'de)",cel,"\ntek başına kalamayan sebepler",acikKalan);
// Senaryolar: [belirti, {soru:seçenek}, beklenen]
const sen=[["uzun-sol",{karsi:0,komsu:0,tip:0,tel:0},"ampul"],["uzun-sol",{karsi:0,tip:0,tel:1,sigorta:1,uc:1,sasetest:0},"sase,soket"],["uzun-sol",{sigorta:0,yenisig:0},"kisa"],
["uzun-sol",{karsi:0,tip:0,tel:1,sigorta:1,soketgoz:1,uc:1,sasetest:1,siguc:0,surek:1},"kablo"],["uzun-iki",{oburfar:0,selektor:0,sigorta:1,roledegis:1,kumanda:1},"anahtar"],
["mars-ses-yok",{gosterge:2,kararma:1,emniyetdene:0},"emniyet"],["mars-tik",{kararma:1,akuolc:0,takviye:1,kutupolc:1,artikayip:1,eksikayip:1,solcikis:0},"solenoid"],
["sarj-lamba",{kayisbak:1,sarjolc:1,bolc:0},"bplus,sarjsig"],["aku-bosaliyor",{bekleme:0,kayisbak:1,sarjolc:0,ikiaku:2,kacakolc:0,acolc:1},"kacak"],["dorse-hic",{digerdorse:0,spiral:1,dsaseolc:0},"dsase"]];
for(const [b,c,bek] of sen){const B=belirtiBul(b),y=[];let s; while((s=hesapla(B,y)).soru)y.push({q:s.soru,o:c[s.soru]??null});
 const son=s.acik.filter(x=>bek.includes(x.id)).length,ust=s.acik[0]?.id; console.log(bek.split(",").includes(ust)?"✓":(hata++,"✗"),b,"→",s.acik.map(x=>x.id+":"+x.puan.toFixed(1)).join(" "));}
console.log(hata?hata+" HATA":"TAMAM"); process.exit(hata?1:0);
