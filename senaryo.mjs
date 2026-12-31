// Senaryo sınaması: her sebep için "gerçek arıza bu olsaydı" diye yanıt verir, motorun ona ulaşıp ulaşmadığına bakar.
import fs from "node:fs";
const src=["veri-turler","veri-sebepler","veri-sorular","veri-belirtiler","veri-paket1","veri-paket2","veri-paket3","veri-izin","veri-gozlem","veri-tur","motor"].map(f=>fs.readFileSync(new URL(`src/${f}.js`,import.meta.url),"utf8")).join("\n");
const M=new Function(src+";return{SEBEP,BELIRTI,SORU,GOZLEM,ACIKLA,KIMLIK,AYNI,BK,TUR,turlar,turEtki,turBulAday,kodAday,AYAR,siradaki,hesapla,sonuc,sebMetin,sistemAd,doldur,B_ID,GOZ_AD}")();
const {SORU,B_ID,BK,AYNI,KIMLIK,GOZLEM,ACIKLA}=M;
const kk=(b,l)=>l.flatMap(id=>BK[b][id]||AYNI[id]||[id]);
// gerçek sebebi k olan bir aracın soruya vereceği yanıt; k hakkında söyleyecek şeyi yoksa null (bilmiyorum)
function yanit(r,y,ks,varlik){
 if(y.g)return varlik.includes(y.g)||ks.some(k=>r.pay(GOZLEM[y.g],k)[0]>.5)?0:1;
 const o=SORU[y.q].o;let en=null,ep=-9;
 o.forEach(([,e],i)=>{let p=0;for(const k of ks){const v=n=>e[n]&&kk(y.b,e[n]).includes(k);
  if(v("ele"))p-=10;if(e.kalan)p+=v("kalan")?4:(Object.values(BK[y.b]).flat().includes(k)?-8:-1);if(v("cok"))p+=5;if(v("art"))p+=3;if(v("azal"))p-=3}
  if(e.git)p-=2;if(p>ep){ep=p;en=i}});
 return ep<0?null:en}
export function oyna(sec,ks,{log,en=14,kos=[],bas=[]}={}){const yan=[...bas];let r;
 for(let n=0;n<=en;n++){r=M.siradaki(sec,yan,kos);if(!r.soru||r.bit)break;if(n===en)break;
  const o=yanit(r,r.soru,ks,sec);const {v,...sq}=r.soru;yan.push({...sq,o});if(log)console.log("     •",r.soru.g?"Şu da var mı: "+GOZLEM[r.soru.g].ad+" → "+["Var","Yok"][o]:M.doldur(SORU[r.soru.q].s,B_ID[r.soru.b].par)+" → "+(o==null?"bilmiyorum":M.doldur(SORU[r.soru.q].o[o][0],B_ID[r.soru.b].par)))}
 return{r,yan}}
// Toplu kontrolleri gerçek arızaya göre yanıtlar: kusur o kontrolde bulunuyorsa bulur, yoksa sınanan grubu eler
export function toplu(sec,ks,kos=[],log){const yan=[],iz=[M.hesapla(sec,[],kos).acik.length];for(let tur=0;tur<3;tur++){const r=M.siradaki(sec,yan,kos);if(r.bit)break;const l=M.turlar(sec,yan,kos,r);if(!l.length)break;
  for(const x of l){const T=M.TUR[x.t],bul=M.turBulAday(x.t,r.acik).find(h=>ks.includes(h.k)),kod=T.kod&&ks.map(k=>KIMLIK[k].b).find(b=>M.kodAday(r.acik,T.kod).includes(b)&&!ACIKLA[ks[0]]&&(!T.olcum||/^(sensor|skablo)$/.test(KIMLIK[ks[0]].id)));
   if(bul){yan.push({t:x.t,k:bul.k});iz.push("BULUNDU")}
   else if(kod){yan.push({t:x.t,kod})}
   else{const o=T.s.findIndex((_,i)=>ks.every(k=>M.turEtki({t:x.t,o:i,b:x.b},M.hesapla(sec,[],kos).acik.find(h=>h.k===k)||{},kos)<=0));if(o<0)continue;yan.push({t:x.t,o,b:x.b})}
   iz.push(T.ad.split(" ")[0]+":"+M.hesapla(sec,yan,kos).acik.length)}}
 return{yan,iz}}
export {M};
const ad=k=>M.sebMetin({...KIMLIK[k],k}).a;
// Birden çok sistemi etkileyen senaryolar: [ad, seçilen belirtiler, koşullar, gerçek arıza(lar)]
const COK=[["Akü başlığı gevşek",["hepsi-soluk","mars-yavas","gos-hepsi"],["sarsinti"],["kutup"]],["Ana şase kötü",["gos-hepsi","hepsi-soluk","silecek-yavas"],[],["anasase"]],["Akü zayıf",["mars-tikirti","marsta-kararma"],["soguk"],["aku"]],["Kayış kopuk",["sarj-lamba","hararet-yuksek"],[],["kayis"]],["Regülatör yüksek şarj yapıyor",["ampul-sik","curuk"],[],["regulator"]],
["Kontak rölesi arızalı",["silecek-yok","fan-yok","sinyal-hepsi"],[],["kontakrole"]],["Sigorta kutusu beslemesi gevşek",["korna-yok","kabin","silecek-yok"],["sarsinti"],["kutubes"]],["5 V sensör beslemesi düşmüş",["gazyok","cekmiyor","ariza-lamba"],[],["bes5v"]],["CAN teli kopuk",["can-cok","vites","hiz-gosterge"],[],["cankopuk"]],["Krank sensörü",["stop","devir-gosterge"],["sicak"],["sensor|krank sensörü"]],
["Hava basıncı düşük",["vites","koltuk","el-freni-ikaz"],[],["havadusuk"]],["Su eksik",["hararet-yuksek","kalorifer-isitmiyor"],[],["sueksik"]],["Yakıt gelmiyor",["cekmiyor","stop"],["yuk"],["yakit"]],["Hidrolik yağ eksik",["hid-yavas","hid-sicak"],[],["hfiltre"]],["Sol ön lamba grubu soketi",["uzun-sol","kisa-sol","park-sol"],["islak"],["solon"]],
["İki ayrı arıza: ampul + korna rölesi",["uzun-sol","korna-yok"],[],["ampul|uzun-sol","prole|korna"]],["İki ayrı arıza: kayış + silecek sigortası",["sarj-lamba","silecek-yok"],[],["kayis","psigorta|silecek motoru"]],["Boş vites sensörü: yalnız damper",["damper"],[],["iz_notr"]],["Boş vites sensörü: damper + marş",["damper","mars-ses-yok"],[],["iz_notr"]],["Boş vites sensörü: PTO + N yok",["pto","n-yok"],[],["iz_notr"]],["Park freni müşürü: PTO",["pto"],[],["iz_park"]],["Boş vites sensörü kablosu: damper",["damper"],[],["ik_notr"]],["Damper valfi",["damper"],[],["pparca|damper valfi"]],["Kilit kolu anahtarı: hidrolik + marş",["emn-hidrolik","mars-ses-yok"],[],["eanahtar|Kilit kolu anahtarı"]],["Yalnız tek lamba",["uzun-sol"],[],["ampul|uzun-sol"]]];
if(process.argv[2]==="cok"&&process.argv[1]===new URL(import.meta.url).pathname){let k=0;for(const [n,sec,kos,g] of COK){for(const x of g)if(!KIMLIK[x])console.log("KİMLİK?",x);console.log("\n#",n,"|",sec.map(s=>GOZLEM[s].ad).join(" + "));const ilk=M.siradaki(sec,[],kos),{r,yan}=oyna(sec,g,{log:process.argv[3],kos}),so=r.bit||r.acik.slice(0,3),ok=g.every(x=>so.some(h=>h.k===x))&&(!r.bit||so.length===g.length);k+=!ok;console.log(ok?"✓":"✗",yan.length,"soru | başta",g.map(x=>ilk.acik.findIndex(h=>h.k===x)+1+". sıra /"+ilk.acik.length).join(", "),"| son:",r.bit?"KESİN":"liste",so.map(h=>M.sebMetin(h).a+" %"+Math.round(h.p*100)+" "+h.ac.length+"/"+r.obs.length).join("; "))}process.exit(k?1:0)}
if(process.argv[2]==="toplu"&&process.argv[1]===new URL(import.meta.url).pathname){let k=0;for(const [n,sec,kos,g] of [...COK,["Çekmiyor: turbo sensörü",["cekmiyor"],[],["sensor|turbo basınç sensörü"]],["Çekmiyor: yakıt",["cekmiyor"],[],["yakit"]],["Çekmiyor: EGR kurumdan takılı",["cekmiyor"],[],["pmek|EGR valfi kurumdan takılmış"]]]){const t=toplu(sec,g,kos),tek=oyna(sec,g,{kos}).yan.length,{r,yan}=oyna(sec,g,{kos,bas:t.yan}),so=r.bit||r.acik.slice(0,3),ok=g.every(x=>so.some(h=>h.k===x));k+=!ok;console.log(ok?"✓":"✗",n,"|",t.iz.join(" → "),"| sonra",yan.length-t.yan.length,"soru (eskiden",tek+") |",r.bit?"KESİN":"liste",so.map(h=>h.k).join("; "))}process.exit(k?1:0)}
if(process.argv[1]===new URL(import.meta.url).pathname){
 const say={tek:[0,0,0],cok:[0,0,0]},kotu=[];let ts=0,tn=0;
 const bak=(t,sec,k)=>{const {r,yan}=oyna(sec,[k]);const i=r.acik.findIndex(h=>h.k===k);ts+=yan.length;tn++;say[t][2]++;if(i===0)say[t][0]++;if(i>=0&&i<3)say[t][1]++;if(i<0||i>2)kotu.push(`${t} ${sec.join("+")} ⇒ ${ad(k)} (${k}): ${i<0?"ELENDİ":i+1+". sıra"}`)};
 for(const b of M.BELIRTI)for(const id in b.s)for(const k of BK[b.id][id].slice(0,1))bak("tek",[b.id],k);
 for(const k in ACIKLA){const o=Object.entries(ACIKLA[k].o).filter(([,v])=>v>=.3).sort((a,b)=>b[1]-a[1]).slice(0,3).map(x=>x[0]);if(o.length>1)bak("cok",o,k)}
 for(const t in say)console.log(t==="tek"?"Tek gözlem":"Çok gözlem",`${say[t][2]} senaryo, ilk sırada ${say[t][0]}, ilk üçte ${say[t][1]}`);
 console.log("Ortalama soru",(ts/tn).toFixed(1));console.log(kotu.slice(0,+process.argv[2]||40).join("\n"),"\nsorunlu",kotu.length);
}
