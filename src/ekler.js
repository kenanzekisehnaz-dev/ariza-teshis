// --- devre şeması çizimi: veri-sema.js içindeki sırayı SVG'ye çevirir
const R=62; // iki öğe arası yükseklik
const SIM={ // simgeler (0,0) merkezli, tel yukarıdan aşağı geçer
 arti:'<path d="M0 0V31"/><circle class="dl" r="7"/><path d="M-3.5 0h7M0-3.5v7"/>',
 eks:'<path d="M0-31V0"/><circle class="dl" r="7"/><path d="M-3.5 0h7"/>',
 sig:'<path d="M0-31V31"/><rect class="dl" x="-8" y="-16" width="16" height="32" rx="2"/><path d="M0-16V16"/>',
 ana:'<path d="M0-31V-13M0 13V31M0 13L-13-11"/><circle class="no" cy="-13" r="3"/><circle class="no" cy="13" r="3"/>',
 kon:'<path d="M0-31V-13M0 13V31M0 13L-13-11"/><circle class="no" cy="-13" r="3"/><circle class="no" cy="13" r="3"/>',
 bob:'<path d="M0-31V31"/><rect class="dl" x="-15" y="-11" width="30" height="22"/><path d="M-15 11L15-11"/>',
 dir:'<path d="M0-31V31"/><rect class="dl" x="-8" y="-17" width="16" height="34"/>',
 sok:'<path d="M0-31V-5M0 6V31M-9-14L0-5L9-14M-9-3L0 6L9-3"/>',
 lam:'<path d="M0-31V31"/><circle class="dl" r="15"/><path d="M-10.5-10.5L10.5 10.5M10.5-10.5L-10.5 10.5"/>',
 mot:'<path d="M0-31V31"/><circle class="dl" r="15"/><text class="har" y="5">M</text>',
 alt:'<path d="M0-31V31"/><circle class="dl" r="15"/><text class="har" y="5">G</text>',
 aku:'<path d="M0-31V-5M0 5V31M-15-5H15"/><path class="kal" d="M-8 5H8"/>',
 kut:'<path d="M0-31V31"/><rect class="dl" x="-17" y="-14" width="34" height="28" rx="3"/>',
 bos:'<path d="M0-31V31"/>',ok:'<path d="M0-31V8M-7 0L0 9L7 0"/>',
 sas:'<path d="M0-31V0M-14 0H14M-9 6H9M-4 12H4"/>'};
SIM.altbas=SIM.alt.replace("M0-31V31","M0 0V31"); SIM.altson=SIM.alt.replace("M0-31V31","M0-31V0"); SIM.akubas=SIM.aku.replace("M0-31V-5","");
const nokta=(x,y,n)=>`<g class="nk"><circle cx="${x}" cy="${y}" r="10"/><text x="${x}" y="${y+4.5}">${n}</text></g>`;
function semaCiz(z,renk={}){const s=SEMA[z],p=[],no=t=>p.push(t)&&p.length;let g="",nk="",y=0;const c=h=>renk[h]||"";
 if(s.ozel==="can"){y=250;p.push(...s.p);
  g=`<g><path d="M90 40V210M210 40V210M90 40H210M90 210H210"/><rect class="dl" x="126" y="31" width="48" height="18"/><rect class="dl" x="126" y="201" width="48" height="18"/></g><text x="150" y="22" class="or">120 Ω</text><text x="150" y="240" class="or">120 Ω</text><text x="82" y="62" class="sag">H</text><text x="218" y="62">L</text>`
   +[["Motor",95],["Fren",155]].map(([a,q],i)=>`<g class="${c("Kontrol ünitesi")}"><path d="${i?`M210 ${q}H250M90 ${q+14}H250`:`M90 ${q}H50M210 ${q+14}H50`}"/><circle class="no" cx="90" cy="${i?q+14:q}" r="3"/><circle class="no" cx="210" cy="${i?q:q+14}" r="3"/><rect class="dl" x="${i?250:4}" y="${q-12}" width="58" height="38" rx="3"/></g><text x="${i?279:33}" y="${q+12}" class="or">${a}</text>`).join("")
   +nokta(150,132,1)+nokta(90,190,2)+nokta(210,190,3)}
 else if(s.ozel==="tel"){const n=s.tel.length,d=300/n;y=190;
  g=[[s.ust,8],[s.alt,146]].map(([[ad,h],q])=>`<g class="${c(h)}"><rect class="dl" x="10" y="${q}" width="300" height="36" rx="4"/></g><text x="160" y="${q+23}" class="or">${E(ad)}</text>`).join("");
  g=`<g>${s.tel.map((_,i)=>`<path d="M${10+d*(i+.5)} 44V146"/>`).join("")}</g>`+g+s.tel.map(([ad,t],i)=>{const x=10+d*(i+.5),[a,...k]=ad.split(" ");return(t?nokta(x,120,no(t)):"")+(n>4?`<text x="${x+5}" y="62">${E(a)}</text>`:`<text x="${x+6}" y="82">${E(ad)}</text>`)}).join("")}
 else for(const [k,x] of [["a",30],["b",196]]){const l=s[k];if(!l)continue;
  l.forEach(([t,ad,h,olc],i)=>{const cy=24+i*R,ilk=!i||l[i-1][1]==="",son=i===l.length-1,tip=t==="alt"?(son?"altson":ilk?"altbas":t):t==="aku"&&ilk?"akubas":t;
   if(ad)g+=`<g class="${c(h)}" transform="translate(${x} ${cy})">${SIM[tip]}</g><text x="${x+(["arti","eks","bos","sok","sig","dir","ana","kon","ok"].includes(t)?15:23)}" y="${cy+5}">${E(ad)}</text>`;
   if(olc)nk+=nokta(x,cy+R/2,no(olc))});
  y=Math.max(y,24+(l.length-1)*R+22)}
 g+=nk;if(s.bag){const q=24+s.bag[0]*R;g=`<path class="ks" d="M24 ${q+16}H196"/>`+g}
 return`<figure class="sema"><svg viewBox="0 0 320 ${y}" role="img" aria-label="${E(s.ad)} şeması, ölçüm noktaları aşağıda yazılı">${g}</svg><figcaption>${s.uy?`<p class="not"><b>Dikkat.</b> ${E(s.uy)}</p>`:""}<b>${E(s.k)}:</b><ol>${p.map(t=>`<li>${E(t)}</li>`).join("")}</ol><p>${E(s.n)}</p><p class="soluk">Örnek çizimdir. Ölçü aletinin eksisi, aksi yazmıyorsa akü eksisindedir. Aracındaki uç numarası ve kablo rengi için kendi şemasına bak.</p></figcaption></figure>`}
EKRAN.semalar=()=>[bas("Devre şemaları",""),`<div class="ic"><p class="soluk">Numaralı noktalar ölçüm yerleridir. Teşhis sırasında aynı çizim, şüpheli parçaları kırmızı gösterir.</p>${Object.keys(SEMA).map(z=>`<details class="gr"><summary>${E(SEMA[z].ad)}</summary>${semaCiz(z)}</details>`).join("")}</div>`];

// --- arıza kodu
const kodSonuc=()=>{const s=(D.spn||"").trim(),f=(D.fmi||"").trim(),k=SPN[+s],m=FMI[+f];let h="";
 if(s)h+=`<h2>SPN ${E(s)}</h2>`+(k?`<p><b>${E(k[0])}</b></p>`:+s>=520192?`<p>Bu numara üreticiye ayrılmış aralıktadır. Anlamı markadan markaya değişir, servis kitabına bak.</p>`:`<p>Bu numara doğrulanmış listemde yok. Uydurma bir anlam vermemek için boş bırakıyorum.</p>`);
 if(f)h+=`<h2>FMI ${E(f)}</h2>`+(m?`<p><b>${E(m[0])}</b></p><p>${E(m[1])}</p>`:`<p>${+f>21&&+f<31?"22 ile 30 arası için doğrulanmış bir anlam yok.":"FMI 0 ile 31 arasındadır. Numarayı kontrol et."}</p>`);
 if(k?.[1])h+=`<h2>İlgili belirti</h2><button class="sec" data-b="${k[1]}">${E(belirtiBul(k[1]).ad)}<small>Sebepleri ve ölçümleri aç</small></button>`;
 return h||`<p class="soluk">Ekranda “SPN 100 FMI 1” veya “100-1” gibi yazar. FMI'yı bilmiyorsan boş bırak.</p>`};
EKRAN.kod=()=>[bas("Arıza kodu",""),`<div class="ic"><div class="iki"><label>SPN<input id="spn" inputmode="numeric" maxlength="6" autocomplete="off" value="${E(D.spn||"")}"></label><label>FMI<input id="fmi" inputmode="numeric" maxlength="2" autocomplete="off" value="${E(D.fmi||"")}"></label></div><div id="kods" class="metin" aria-live="polite">${kodSonuc()}</div><h2>Kod nasıl okunur?</h2><p class="soluk">SPN parçayı veya sinyali, FMI arızanın türünü söyler. SPN'de yazan parça her zaman bozuk değildir. FMI 3, 4, 5 ve 6 çoğunlukla elektrik devresini, 0, 1 ve 15-18 gerçek değeri gösterir. Bu numaralar J1939 kullanan ağır araçlar içindir. P ile başlayan veya markaya özel kodlar burada yoktur.</p></div>`];

// --- arıza defteri: teşhis durumundan ayrı bir anahtarda durur, uygulama güncellenince silinmez
const DKAYIT="ariza-defter-1";
const defterOku=()=>{try{const d=JSON.parse(localStorage.getItem(DKAYIT));return Array.isArray(d)?d:[]}catch{return[]}};
const defterYaz=d=>{try{localStorage.setItem(DKAYIT,JSON.stringify(d));return true}catch{return false}};
const tarih=t=>new Date(t).toLocaleDateString("tr-TR",{day:"numeric",month:"long",year:"numeric"});
const sebAd=(b,id)=>doldur(SEBEP[id].a,b.par);
const gecmis=b=>{const s={};for(const k of defterOku())if(k.b===b.id)s[k.sebep]=(s[k.sebep]||0)+1;const l=Object.entries(s).sort((a,c)=>c[1]-a[1]);return l.length?`<p class="defn"><b>Defterinde bu belirti var.</b> ${l.map(([a,n])=>`${E(a)}${n>1?` (${n} kez)`:""}`).join(", ")}</p>`:""};
EKRAN.kayit=()=>{const b=belirtiBul(D.b),r=hesapla(b,D.y);
 return[bas("Deftere kaydet",b.ad),`<form class="ic form" id="kform"><label>Asıl sebep neydi?<select id="ksebep"><option value="">Seç</option>${[...r.acik,...r.elenen].map(c=>`<option value="${c.id}">${E(sebAd(b,c.id))}</option>`).join("")}<option value="-">Listede yoktu</option></select></label><label>Araç (isteğe bağlı)<input id="karac" maxlength="60" autocomplete="off" placeholder="Örnek: kırmızı çekici"></label><label>Not (sebep listede yoksa buraya yaz)<textarea id="knot" maxlength="500" rows="3"></textarea></label><p class="not" id="khata" role="alert" hidden></p><button class="ana">Kaydet</button></form>`]};
const defterMetin=()=>`Arıza defteri\n`+defterOku().map(k=>`\n${tarih(k.t)} | ${k.tur}${k.arac?` | ${k.arac}`:""}\nBelirti: ${k.bad}\nAsıl sebep: ${k.sebep}${k.not?`\nNot: ${k.not}`:""}`).join("\n");
EKRAN.defter=()=>{const d=defterOku();
 return[bas("Arıza defteri",d.length?`${d.length} kayıt`:""),`<div class="ic">${d.length?`<button class="ana" data-is="paylas">Defteri paylaş veya kopyala</button><p class="soluk" id="pay" role="status"></p>${d.map((k,i)=>[k,i]).reverse().map(([k,i])=>`<div class="kyt"><small>${E(tarih(k.t))}, ${E(k.tur)}${k.arac?`, ${E(k.arac)}`:""}</small><b>${E(k.bad)}</b><p>Asıl sebep: ${E(k.sebep)}</p>${k.not?`<p>${E(k.not)}</p>`:""}<button class="duz" data-ksil="${i}">Kaydı sil</button></div>`).join("")}`:`<p>Henüz kayıt yok. Bir arızayı çözünce belirtinin sayfasındaki “Deftere kaydet” düğmesine bas.</p>`}<p class="soluk" style="margin-top:20px">Kayıtlar yalnız bu telefonda durur, hiçbir yere gönderilmez. Güncelleme onları silmez. Uygulamanın veya tarayıcının verisini temizlersen silinirler, bu yüzden ara sıra paylaşıp bir yere sakla.</p></div>`]};
function kaydetKayit(){const b=belirtiBul(D.b),s=$("#ksebep").value,not=$("#knot").value.trim(),hata=t=>{$("#khata").textContent=t;$("#khata").hidden=false};
 if(!s)return hata("Asıl sebebi seç.");if(s==="-"&&!not)return hata("Sebep listede yoksa not alanına yaz.");
 const d=defterOku();d.push({t:Date.now(),tur:turBul(D.tur).ad,b:b.id,bad:b.ad,sebep:s==="-"?"Listede yoktu":sebAd(b,s),arac:$("#karac").value.trim(),not});
 if(!defterYaz(d))return hata("Telefon kaydı kabul etmedi. Depolama dolu veya gizli sekme açık olabilir.");
 navigator.storage?.persist?.().catch(()=>{});D.ekran="defter";D.dOnce="teshis";ciz(true)}
async function paylas(){const t=defterMetin(),y=m=>{const e=$("#pay");if(e)e.textContent=m};
 if(navigator.share){try{await navigator.share({title:"Arıza defteri",text:t});return}catch(e){if(e.name==="AbortError")return}}
 try{await navigator.clipboard.writeText(t);y("Kopyalandı. Bir mesaja veya nota yapıştır.")}catch{y("Kopyalanamadı. Tarayıcı izin vermedi.")}}
