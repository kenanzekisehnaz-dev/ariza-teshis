// Teşhis motoru: arayüzü bilmez, yalnız veriyle çalışır.
// Fikir: her sebebin bir puanı var. Yanıt ya sebebi temize çıkarır ya da puanını çarpar. Liste her yanıtta baştan hesaplanır,
// bu yüzden bir yanıtı geri almak için ayrıca "ters işlem" yazmaya gerek yoktur.
const KAT={cok:10,art:4,azal:.25};
const halka=(z,id)=>HALKA_EK[z]?.[id]||SEBEP[id].h;
const belirtiBul=id=>BELIRTI.find(b=>b.id===id);
const doldur=(t,p)=>t.replace(/\{(\w+)\}/g,(_,k)=>p[k]??"");
function hesapla(b,yanitlar){
 const st={}; let sira=0;
 for(const [id,w] of Object.entries(b.s)) st[id]={id,puan:w,sira:sira++,elendi:null};
 yanitlar.forEach((y,i)=>{
  if(y.o==null) return; // atlandı
  const e=SORU[y.q].o[y.o][1];
  for(const c of Object.values(st)){
   if(c.elendi===null&&(!SEBEP[c.id].yalniz||SEBEP[c.id].yalniz===y.q)&&((e.ele&&e.ele.includes(c.id))||(e.kalan&&!e.kalan.includes(c.id)))) c.elendi=i;
   for(const k in KAT) if(e[k]&&e[k].includes(c.id)) c.puan*=KAT[k];
  }
 });
 const hepsi=Object.values(st), acik=hepsi.filter(c=>c.elendi===null).sort((a,c)=>c.puan-a.puan||a.sira-c.sira);
 const enust=acik.length?acik[0].puan:0;
 for(const c of acik) c.derece=c.puan>=enust*.6?2:c.puan>=enust*.15?1:0;
 return {acik,elenen:hepsi.filter(c=>c.elendi!==null),soru:siradaki(b,yanitlar,acik)};
}
// Sıradaki soru: sorulmamış, ön şartı uyan ve en az bir şüpheliyi etkileyebilen ilk soru
function siradaki(b,yanitlar,acik){
 if(acik.length<2) return null;
 const var_=new Set(acik.map(c=>c.id));
 for(const q of b.q){
  const s=SORU[q];
  if(yanitlar.some(y=>y.q===q)) continue;
  if(s.ister&&!s.ister.some(x=>var_.has(x))) continue;
  if(s.sonra&&!yanitlar.some(y=>y.q===s.sonra[0]&&y.o===s.sonra[1])) continue;
  const etkili=s.o.some(([,e])=>e.git||(e.kalan&&acik.some(c=>!e.kalan.includes(c.id)))||["ele","art","cok","azal"].some(k=>e[k]&&e[k].some(x=>var_.has(x))));
  if(etkili) return q;
 }
 return null;
}
