// Teşhis motoru: arayüzü bilmez, yalnız veriyle çalışır.
// 1) Seçilen her gözlem, olası sebeplerini tek bir havuza atar. Aynı fiziksel parça havuzda tek kimlikle durur.
// 2) Sebebin puanı, gözlemleri ne kadar açıkladığının çarpımıdır. Açıklayamadığı gözlem onu elemez, puanını düşürür (iki arıza bir arada olabilir).
// 3) Yanıtlar puanı çarpar. Yalnız ölçüm veya açık gözlem sebebi eler. Her şey her seferinde baştan hesaplanır.
// 4) Sıradaki soru, yanıtı kalan belirsizliği en çok azaltacak sorudur.
const KAT={cok:10,art:4,azal:.25}, KACAK_P=.08; // KACAK_P: sebep açıklamadığı halde gözlemin var olma payı
const halka=(z,id)=>HALKA_EK[z]?.[id]||SEBEP[id].h;
const B_ID=Object.fromEntries(BELIRTI.map(b=>[b.id,b]));
const belirtiBul=id=>B_ID[id];
const doldur=(t,p)=>t.replace(/\{(\w+)\}/g,(_,k)=>p[k]??"");
// --- sebep kimlikleri
const KIMLIK={}; // kimlik -> {id, b}
const anahtarlar=(b,id)=>{const o=AYNI_B[id+"@"+b.id];if(o)return[o];if(AYNI[id])return AYNI[id];
 if(YEREL.has(id))return[id+"|"+b.id];const a=doldur(SEBEP[id].a,b.par);
 if(id==="gercek"||id==="pmek"||id==="psart")return[id+"|"+a];
 const p=b.par.sensor&&/^(sensor|ssoket|skablo|bosluk)$/.test(id)?b.par.sensor:b.par.parca&&/^p(sigorta|kisa|kumanda|role|kablo|soket|sase|parca|kisaarti)$/.test(id)?b.par.parca:id==="eanahtar"?b.par.Eanahtar:"";return[p?id+"|"+p:id]};
const BK={}; // belirti -> {sebep: [kimlikler]}
for(const b of BELIRTI){BK[b.id]={};for(const id in b.s){const k=BK[b.id][id]=anahtarlar(b,id);if(k.length===1&&!KIMLIK[k[0]])KIMLIK[k[0]]={id:SEBEP[k[0]]?k[0]:id,b:b.id}}}
for(const k in ACIKLA)if(!KIMLIK[k]&&SEBEP[k])KIMLIK[k]={id:k,b:null};
// --- gözlemler
const GOZLEM={};
for(const g in GOZ_GRUP)for(const id of GOZ_GRUP[g].split(" ")){const b=B_ID[id];if(b)GOZLEM[id]={id,ad:g==="k"?`Ekranda “${GOZ_AD[id]}” arızası yazıyor`:GOZ_AD[id]||b.ad,g,b:{[id]:1},ana:id,kim:b.kim,ara:b.ara+" "+b.ad}}
for(const b of BELIRTI)if(!GOZLEM[b.id])GOZLEM[b.id]={id:b.id,ad:b.ad,g:"i",b:{[b.id]:1},ana:b.id,kim:b.kim,ara:b.ara};
for(const [id,ad,g,bb,ara,kim] of GOZ_EK){const ana=Object.keys(bb).sort((x,y)=>bb[y]-bb[x])[0]||null;GOZLEM[id]={id,ad,g,b:bb,ana,kim:kim||B_ID[ana].kim,ara}}
GOZLEM["hararet-yuksek"].b["fan-donmuyor"]=.6;
// gözlemin ortak (dolaylı) sebepleri
const DOLAYLI={};for(const k in ACIKLA)for(const o in ACIKLA[k].o)(DOLAYLI[o]??={})[k]=ACIKLA[k].o[o];
const enb={};for(const b of BELIRTI)enb[b.id]=Math.max(...Object.values(b.s));
const VEKIL={bes:/^(p|e|i|h)?sigorta$|^hsig$|^isig$|^panelbes$|^anabes$|^grupsig$|^kontaksig$/,sas:/^(p|h|panel|ortak|u|d)?sase$/,veri:/^(kontrol|hunite|sunite|eunite|panel|pkumanda|absunite)$/}, KBL=/^(p|h|s|e|i)?kablo(ort|50)?$/;

// Toplu kontrolün bir sebebe etkisi: 2 eler, 1 geriletir, -1 destekler, 0 ilgisiz. Gelip giden arızada durağan ölçüm kesin elemez.
const AYAR={cihaz:false,et:null}; // teşhis cihazı yoksa onu isteyen soru ve kontrol çıkmaz
const CIHAZ_B="tekleme adblue dpf abs-ikaz dorse-ebs egzoz-isi".split(" "); // cihazsız çoğu zaman kesinleşmeyen belirtiler
const cihazli=q=>q.o.some(o=>/^Cihaz yok/.test(o[0]));
const GELGIT=["ara","sarsinti","islak","soguk","sicak","yuk","bekleme"];
const turParca=b=>/^(lamba|motorlu|hidrolik)$/.test(B_ID[b].z)&&!MOTORB.includes(b)&&!TURSUZ.includes(b);
function turEtki(y,h,kos){const t=TUR[y.t],e=t.s[y.o]?.[1];if(!e||!h.id||h.id==="gercek"&&!e.motor&&!e.azal?.includes(h.k))return 0;const id=x=>x===h.k||x===h.id;
 if(t.parca&&(SARTK[h.id]!==undefined?!(y.b||[]).some(b=>Object.values(BK[b]).flat().includes(h.k)):KIMLIK[h.k].b&&!ACIKLA[h.k]&&!(y.b||[]).includes(KIMLIK[h.k].b)))return 0;
 if(y.t==="sigorta"&&id("kontakt")&&(y.b||[]).some(b=>B_ID[b].z==="mars"))return 1; // marş konumu bu taramada sınanmaz
 let v=e.ele?.some(id)?2:e.azal?.some(id)?1:0;
 if(e.motor&&MOTORB.includes(h.b)&&!v&&/^(sensor|skablo|kacik|kkisa|bosluk|pparca|psoket|pkablo|psigorta|pkisa|psase|pkumanda|adpompa)$/.test(h.id)&&h.b!=="tekleme")v=2;
 for(const [b,re,x] of e.grup||[])if(b.includes(h.b)&&re.test(h.id))v=x;
 if(e.motor&&h.id==="gercek"&&/^(ray|turbo|egzoz-isi)$/.test(h.b))v=1; // canlı veri gerçek sapmayı geriletir, elemez
 if(v<0)return v;if(e.cok?.some(id))return-10;if(e.art?.some(id))return-4;
 return v===2&&!t.kesin&&kos.some(k=>GELGIT.includes(k))?1:v}
const turBulAday=(id,acik)=>acik.filter(h=>TUR[id].bul.some(x=>x===h.k||x===h.id));
const kodAday=(acik,l=MOTORB)=>[...new Set(acik.filter(h=>h.b&&l.includes(h.b)&&/^(sensor|pparca)$/.test(h.id)).map(h=>h.b))];

function hesapla(sec,yan,kos=[]){
 const obs=sec.map(id=>({...GOZLEM[id],b:{...GOZLEM[id].b}})), H={}, bos=new Set(), xbos={}, yanitlar=[];
 const hal=k=>H[k]||(H[k]={k,...KIMLIK[k],m:1,el:null,des:[],kar:[]});
 const aktif=()=>[...new Set(obs.flatMap(o=>Object.keys(o.b)))];
 const pay=(o,k)=>{let L=0,dol=false; // k sebebi o gözlemini ne kadar açıklıyor
  for(const b in o.b){if(bos.has(b+"#"+k))continue;for(const id in B_ID[b].s)if(BK[b][id].includes(k)){const v=o.b[b]*B_ID[b].s[id]/enb[b]*(BK[b][id].length>1?.7:1);if(v>L)L=v}}
  const d=DOLAYLI[o.id]?.[k]||0,t=ACIKLA[k]?.t;if(d>L&&!(o.ana&&(xbos[o.ana]?.has(t)||xbos[o.ana]?.has("hepsi")||bos.has(o.ana+"#"+k)))){L=d;dol=true}return[L,dol]};
 const kapsam=(q,b)=>{const m=doldur(SORU[q].s,B_ID[b].par),l=aktif().filter(x=>B_ID[x].q.includes(q)&&doldur(SORU[q].s,B_ID[x].par)===m);return l.length?[l,false]:[[b],true]};
 yan.forEach((y,i)=>{
  if(y.t){ // toplu kontrol
   if(!TUR[y.t])return;
   yanitlar.push(()=>{for(const k in H){const h=H[k];
    if(y.k&&TUR[y.t].ipucu){if(k===y.k||k===y.k.replace("iz_","ik_")){h.m*=k===y.k?10:4;h.des.push(i)}continue} // işaret yanlış: sensör veya kablosu, ölçüm ayırır
    if(y.k){if(y.k===k){h.m*=60;h.des.push(i)}continue} // bulunan kusur
    if(y.kod){if(h.b===y.kod&&!ACIKLA[k]){h.m*=10;h.des.push(i)}else if(MOTORB.includes(h.b)&&!ACIKLA[k]){h.m*=.1;h.kar.push(i)}continue}
    const e=turEtki(y,h,kos);if(e===2){if(h.el==null)h.el=i}else if(e===1){h.m*=.25;h.kar.push(i)}else if(e<0){h.m*=-e;h.des.push(i)}}});
   return}
  if(y.g){ // "şu da var mı?" yanıtı
   if(y.o===0)obs.push({...GOZLEM[y.g],b:{...GOZLEM[y.g].b}});
   else if(y.o===1)yanitlar.push(()=>{for(const k in H){const [L]=pay(GOZLEM[y.g],k);if(L>.1){H[k].m*=1-.75*L;H[k].kar.push(i)}}});
   return}
  if(y.o==null)return;const s=SORU[y.q],op=s?.o[y.o];if(!op||!B_ID[y.b])return;const e=op[1],[ls,uzak]=kapsam(y.q,y.b),gor=new Set(); // bir yanıt aynı sebebi yalnız bir kez etkiler
  const carp=(k,c,des)=>{const a=k+des;if(gor.has(a))return;gor.add(a);const h=hal(k);h.m*=c;h[des?"des":"kar"].push(i)};
  for(const b of ls){const K=BK[b],kk=l=>l.flatMap(id=>K[id]||AYNI[id]||(KIMLIK[id]?[id]:[]));
   const serbest=k=>{const v=SEBEP[KIMLIK[k]?.id]?.yalniz;return!v||[].concat(v).includes(y.q)};
   if(e.git){const hedef=doldur(e.git,B_ID[b].par);if(!B_ID[hedef])continue;const o=obs.find(o=>o.b[b]);if(o&&!uzak){delete o.b[b];o.b[hedef]=1;o.ana=hedef}continue}
   if(e.ele){for(const k of kk(e.ele))if(serbest(k)){const h=hal(k);if(h.el==null)h.el=i}
    for(const t in VEKIL)if(e.ele.some(x=>VEKIL[t].test(x))&&(t!=="bes"||e.ele.some(x=>KBL.test(x))))(xbos[b]??=new Set()).add(t)}
   if(e.kalan){const kal=new Set(kk(e.kalan)),c=kal.size<3?6:kal.size<5?2.5:1.3;
    for(const id in K)for(const k of K[id])if(!kal.has(k)&&serbest(k)){if(uzak)carp(k,.2,false);else{bos.add(b+"#"+k);hal(k).son=i}}
    for(const k of kal)carp(k,c,true);
    const x=xbos[b]??=new Set();if(!uzak)for(const t in VEKIL)if(!e.kalan.some(y=>VEKIL[t].test(y))||(t==="bes"&&!e.kalan.some(y=>KBL.test(y))))x.add(t);
    if(!uzak&&kal.size<3)x.add("hepsi")}
   for(const n in KAT)if(e[n])for(const k of new Set(kk(e[n])))carp(k,KAT[n],n!=="azal")}
 });
 // havuzu doldur
 for(const o of obs){for(const b in o.b)for(const id in B_ID[b].s)BK[b][id].forEach(hal);for(const k in DOLAYLI[o.id]||{})hal(k)}
 for(const f of yanitlar)f();
 for(const h of Object.values(H)){h.ac=[];h.yok=[];h.puan=h.m;let dol=0;
  for(const o of obs){const [L,d]=pay(o,h.k);if(L>0){h.ac.push(o.id);h.puan*=Math.max(L,KACAK_P);dol+=d}else{h.yok.push(o.id);h.puan*=KACAK_P}}
  if(h.ac.length===1&&dol)h.puan*=.35;
  const zb=SARTK[h.id]!==undefined&&aktif().find(b=>Object.values(BK[b]).some(l=>l.includes(h.k)))||h.b,z=zb?B_ID[zb].z:KAY_Z[h.k]||"guc",hl=h.id&&(zb&&ZINCIR[z].includes(halka(z,h.id))?halka(z,h.id):SEBEP[h.id].h);h.z=z;h.h=hl;
  for(const c of kos){const [,a,t]=KOSUL[c]||[];if(a)h.puan*=t[h.k]??t[h.id]??a[hl]??1}
  if(h.el==null&&!h.ac.length)h.el=h.son??-1}
 // Pay: her gözlem için, onu açıklayan sebepler arasında ayrı hesaplanır, sonra ortalaması alınır. Böylece ilgisiz iki arızadan biri çözülünce öteki kaybolmaz.
 const hepsi=Object.values(H).filter(h=>h.id&&!(AYAR.et&&SARTK[h.id]&&!SARTK[h.id].some(x=>AYAR.et.includes(x)))), acik=hepsi.filter(h=>h.el==null);for(const h of acik){h.p=0;h.derece=0}
 for(const o of obs){const l=acik.filter(h=>h.ac.includes(o.id)),t=l.reduce((a,h)=>a+h.puan,0),u=Math.max(0,...l.map(h=>h.puan));o.onde=t?u/t:1;
  for(const h of l){h.p+=h.puan/t/obs.length;h.derece=Math.max(h.derece,h.puan>=u*.55?2:h.puan>=u*.12?1:0)}}
 acik.sort((a,c)=>c.p-a.p);
 return{obs,acik,elenen:hepsi.filter(h=>h.el!=null&&h.el>=0),aktif:aktif(),pay,aciksiz:obs.filter(o=>!acik.some(h=>h.ac.includes(o.id))).map(o=>o.id)};
}
// Sonuç: her gözlem için, onu açıklayan sebepler içinde biri belirgin öndeyse o gözlem çözülmüştür. Farklı sebepler çıkarsa birden çok arıza vardır.
function sonuc(r){if(!r.obs.length)return null;const c=[];for(const o of r.obs){if(o.onde<.85)return null;const l=r.acik.filter(h=>h.ac.includes(o.id)).sort((a,b)=>b.puan-a.puan);if(!l.length)return null;if(!c.includes(l[0]))c.push(l[0])}return c}
// Aynı adlı sebepleri ayıran ek bilgi: hangi lamba, hangi sensör
const yerAd=h=>{const b=h.b&&B_ID[h.b];return!b?"":YEREL.has(h.id)?b.ad:/^(ssoket|skablo|bosluk|sunite)$/.test(h.id)&&b.par.Sensor||""};
const sebMetin=h=>{const p=h.b?B_ID[h.b].par:{},o={};for(const k of"anko")o[k]=doldur(SEBEP[h.id][k],p);return o};
const sistemAd=h=>SISTEM_K[h.k]||SISTEM[h.z];
// Bir arada olamayacak gözlemler sorulmaz: aynı parçanın iki hali ya da CELISIR kümeleri
const celisir=(o,obs)=>obs.some(x=>{const a=o.ana&&B_ID[o.ana].par,b=x.ana&&B_ID[x.ana].par;return a&&b&&a.parca&&a.parca===b.parca||CELISIR.some(k=>k.includes(o.id)&&k.includes(x.id))});
// Soru maliyeti: gözle bakmak ucuz, ölçmek orta, sökmek veya cihaz istemek pahalı
const pahali=q=>/cihaz|derişim|sök|değiştir|yük testi|servisinde/i.test(q.s)?.45:q.olc?.6:1;
const entropi=l=>{const t=l.reduce((a,b)=>a+b,0)||1;return-l.reduce((a,x)=>x>0?a+x/t*Math.log2(x/t):a,0)};
function siradaki(sec,yan,kos,gorunur=()=>true){
 const r=hesapla(sec,yan,kos),aday=sonuc(r);r.bit=null;
 // Öne çıkan sebep, en az bir kontrol yanıtı onu desteklemeden sonuç sayılmaz
 const kanitsiz=aday?aday.filter(h=>!h.des.some(i=>yan[i].q||yan[i].k&&!TUR[yan[i].t].ipucu)):[];if(!r.acik.length)return{...r,soru:null};
 const coz=r.obs.filter(o=>o.onde<.85),w=h=>aday?h.p:coz.reduce((a,o)=>{const l=r.acik.filter(x=>x.ac.includes(o.id));return a+(h.ac.includes(o.id)?h.puan/l.reduce((s,x)=>s+x.puan,0):0)},0)/coz.length;
 const A=r.acik.map(h=>({k:h.k,puan:h.puan,w:w(h)})).filter(h=>h.w>.002),ps=A.map(h=>h.w),H0=entropi(ps);let en=null;
 const kazanc=(P)=>{let k=H0;for(const f of P){const j=ps.map((p,i)=>p*f[i]),t=j.reduce((a,b)=>a+b,0);k-=t/ps.reduce((a,b)=>a+b,0)*entropi(j)}return k};
 const dene=(y,P,c)=>{const v=kazanc(P)*c+(kanitsiz.length?1:0);if(v>.03&&(!en||v>en.v))en={...y,v}};
 // Gerçek tehlike olabilecek ikazda (yağ basıncı, fren havası) önce gerçek değer sorulur
 for(const b of new Set(r.obs.map(o=>o.ana).filter(Boolean)))if(B_ID[b].par.uyari&&B_ID[b].q.includes("sgercek")&&!yan.some(y=>y.q==="sgercek"&&y.b===b))return{...r,soru:{q:"sgercek",b,v:9}};
 // 1) havuzdaki belirtilerin ve ortak sebeplerin kendi soruları
 const gor=new Set(),bak=(q,b,sira)=>{const s=SORU[q];if(!AYAR.cihaz&&cihazli(s))return;const m=q+"|"+doldur(s.s,B_ID[b].par);if(gor.has(m))return;gor.add(m);
  if(yan.some(y=>y.q===q&&doldur(s.s,B_ID[y.b].par)===doldur(s.s,B_ID[b].par)))return;
  if(aday&&!s.o.some(([,e])=>['kalan','cok','art'].some(n=>e[n]&&e[n].length<5&&e[n].flatMap(id=>BK[b][id]||AYNI[id]||[id]).some(k=>kanitsiz.some(h=>h.k===k)))))return;
  const canli=id=>(BK[b][id]||AYNI[id]||[id]).some(k=>A.some(h=>h.k===k));
  if(s.ister&&!s.ister.some(canli))return;if(s.degil&&r.aktif.includes(s.degil))return;if(s.sonra&&!yan.some(y=>y.q===s.sonra[0]&&y.o===s.sonra[1]))return;
  const ops=s.o.map((o,i)=>[o,i]).filter(([o])=>Object.keys(o[1]).length);if(!ops.length)return;
  const F=ops.map(([,i])=>{const t=hesapla(sec,[...yan,{q,b,o:i}],kos),mp=Object.fromEntries(t.acik.map(h=>[h.k,h.puan]));return A.map(h=>Math.max((mp[h.k]||0)/h.puan,.004))});
  const tp=A.map((_,j)=>F.reduce((a,f)=>a+f[j],0));dene({q,b},F.map(f=>f.map((x,j)=>x/tp[j])),pahali(s)/(1+.05*sira))};
 for(const b of r.aktif)B_ID[b].q.forEach((q,i)=>bak(q,b,i));
 for(const [q,b] of KOK_SORU)bak(q,b,2);
 // 2) "şu da var mı?": ortak sebepleri ayıran, henüz söylenmemiş gözlemler
 if(!aday&&yan.filter(y=>y.g).length<6)for(const o of Object.values(GOZLEM)){if(o.g==="k"||r.obs.some(x=>x.id===o.id)||yan.some(y=>y.g===o.id)||!gorunur(o)||celisir(o,r.obs))continue;
  const L=A.map(h=>r.pay(o,h.k)[0]);if(!L.some(x=>x>.4))continue;const ev=L.map(x=>Math.min(.04+.85*x,.95));dene({g:o.id},[ev,ev.map(x=>1-x)],A.length>20&&yan.length<3?1.3:.85)}
 // Cihazsız sorular bitti ve kanıt yoksa tahmini sonuç diye sunmaz, hangi iş için cihaz gerektiğini söyler
 if(!AYAR.cihaz&&!en&&!(aday&&!kanitsiz.length)){const q=r.aktif.flatMap(b=>B_ID[b].q.filter(q=>cihazli(SORU[q])&&!yan.some(y=>y.q===q)&&A.some(h=>KIMLIK[h.k].b===b)).map(q=>doldur(SORU[q].s,B_ID[b].par))),b=r.acik.slice(0,3).some(h=>CIHAZ_B.includes(h.b));
  if(q.length||b)r.cihazGerek=[...new Set(q)].slice(0,3)}
 if(aday&&(!kanitsiz.length||!en)&&!r.cihazGerek)r.bit=aday;
 return{...r,soru:en};
}

// Saha sırası: işe yarayan kontroller seçilir, sonra aletsiz > sökmeden ölçülen > sökme isteyen diye dizilir. Aynı basamakta çok eleyen önce gelir; yalnız akü şarjdan önce bakılır, zayıf aküyle şarj ölçümü yanıltır.
const asama=T=>T.sokme?3:/gerekmez/.test(T.alet)?1:2;
function turlar(sec,yan,kos,r){const n=r.acik.length;if(n<12)return[];
 return Object.keys(TUR).filter(t=>(AYAR.cihaz?t!=="ekran":!TUR[t].cihaz)&&!yan.some(y=>y.t===t)&&!(TUR_YOK[t]||[]).some(o=>r.obs.some(x=>x.id===o))).map(t=>{const T=TUR[t];
  let b=null;if(T.parca){b=r.obs.map(o=>o.ana).filter(x=>x&&turParca(x)&&(!T.yalnizB||T.yalnizB.includes(x)));if(!b.length||b.length>3)return null}
  if(T.olcum)b=T.olcum.filter(x=>r.acik.some(h=>h.b===x&&/^(sensor|pparca)$/.test(h.id)));if(T.olcum&&!b.length)return null;
  let [el,az,p]=[0,0,0];T.s.forEach((_,o)=>{let e2=0,e1=0,q=0;for(const h of r.acik){const e=turEtki({t,o,b:r.aktif},h,kos);if(e===2){e2++;q+=h.p}else if(e===1){e1++;q+=h.p*.4}}
   if(!o)[el,az,p]=[e2,e1,q];else if(T.parca){if(e2>el)[el,az]=[e2,e1];p=Math.min(p+q,1)}});
  if(t==="ekran"&&p<.12)return null;
  return el>=3&&p>=.04||az>=5||el>=1&&p>=.12||az&&p>=.05?{t,el,az,b:r.aktif,pb:b,as:asama(T),v:T.kolay*(p+(el+az*.4)/n)}:null}).filter(Boolean).sort((a,c)=>c.v-a.v).slice(0,7).sort((a,c)=>a.as-c.as||(c.t==="aku")-(a.t==="aku")||c.v-a.v)}
