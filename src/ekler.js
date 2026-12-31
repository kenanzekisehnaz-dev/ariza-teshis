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
 if(k?.[1])h+=`<h2>İlgili belirti</h2><button class="sec" data-b="${k[1]}">${E(GOZLEM[k[1]].ad)}<small>Sebepleri ve ölçümleri aç</small></button>`;
 return h||`<p class="soluk">Ekranda “SPN 100 FMI 1” veya “100-1” gibi yazar. FMI'yı bilmiyorsan boş bırak.</p>`};
EKRAN.kod=()=>[bas("Arıza kodu",""),`<div class="ic"><div class="iki"><label>SPN<input id="spn" inputmode="numeric" maxlength="6" autocomplete="off" value="${E(D.spn||"")}"></label><label>FMI<input id="fmi" inputmode="numeric" maxlength="2" autocomplete="off" value="${E(D.fmi||"")}"></label></div><div id="kods" class="metin" aria-live="polite">${kodSonuc()}</div><h2>Kod nasıl okunur?</h2><p class="soluk">SPN parçayı veya sinyali, FMI arızanın türünü söyler. SPN'de yazan parça her zaman bozuk değildir. FMI 3, 4, 5 ve 6 çoğunlukla elektrik devresini, 0, 1 ve 15-18 gerçek değeri gösterir. Bu numaralar J1939 kullanan ağır araçlar içindir. P ile başlayan veya markaya özel kodlar burada yoktur.</p></div>`];

// --- arıza defteri: teşhis durumundan ayrı bir anahtarda durur, uygulama güncellenince silinmez
const DKAYIT="ariza-defter-1";
const defterOku=()=>{try{const d=JSON.parse(localStorage.getItem(DKAYIT));return Array.isArray(d)?d:[]}catch{return[]}};
const defterYaz=d=>{try{localStorage.setItem(DKAYIT,JSON.stringify(d));return true}catch{return false}};
const tarih=t=>new Date(t).toLocaleDateString("tr-TR",{day:"numeric",month:"long",year:"numeric"});
const gecmis=sec=>{const s={};for(const k of defterOku())if((k.bl||[k.b]).some(x=>sec.includes(x)))s[k.sebep]=(s[k.sebep]||0)+1;const l=Object.entries(s).sort((a,c)=>c[1]-a[1]);return l.length?`<p class="defn"><b>Defterinde bu belirti var.</b> ${l.map(([a,n])=>`${E(a)}${n>1?` (${n} kez)`:""}`).join(", ")}</p>`:""};
const kayitAd=h=>sebMetin(h).a+(yerAd(h)?` (${yerAd(h)})`:"");
EKRAN.kayit=()=>{const r=hesapla(D.sec,D.y,D.kos),op=l=>l.map(h=>`<option value="${E(h.k)}">${E(kayitAd(h))}</option>`).join("");
 return[bas("Deftere kaydet",r.obs.map(o=>o.ad).join(", ")),`<form class="ic form" id="kform"><label>Asıl sebep neydi?<select id="ksebep"><option value="">Seç</option><option value="-">Listede yoktu</option>${op(r.acik)}${r.elenen.length?`<optgroup label="Elenenler">${op(r.elenen)}</optgroup>`:""}</select></label><label>Araç (isteğe bağlı)<input id="karac" maxlength="60" autocomplete="off" placeholder="Örnek: kırmızı çekici"></label><label>Not (sebep listede yoksa buraya yaz)<textarea id="knot" maxlength="500" rows="3"></textarea></label><p class="not" id="khata" role="alert" hidden></p><button class="ana">Kaydet</button></form>`]};
const defterMetin=()=>`Arıza defteri\n`+defterOku().map(k=>`\n${tarih(k.t)} | ${k.tur}${k.arac?` | ${k.arac}`:""}\nBelirti: ${k.bad}\nAsıl sebep: ${k.sebep}${k.not?`\nNot: ${k.not}`:""}`).join("\n");
EKRAN.defter=()=>{const d=defterOku();
 return[bas("Arıza defteri",d.length?`${d.length} kayıt`:""),`<div class="ic">${d.length?`<button class="ana" data-is="paylas">Defteri paylaş veya kopyala</button><p class="soluk" id="pay" role="status"></p>${d.map((k,i)=>[k,i]).reverse().map(([k,i])=>`<div class="kyt"><small>${E(tarih(k.t))}, ${E(k.tur)}${k.arac?`, ${E(k.arac)}`:""}</small><b>${E(k.bad)}</b><p>Asıl sebep: ${E(k.sebep)}</p>${k.not?`<p>${E(k.not)}</p>`:""}<button class="duz" data-ksil="${i}">Kaydı sil</button></div>`).join("")}`:`<p>Henüz kayıt yok. Bir arızayı çözünce belirtinin sayfasındaki “Deftere kaydet” düğmesine bas.</p>`}<p class="soluk" style="margin-top:20px">Kayıtlar yalnız bu telefonda durur, hiçbir yere gönderilmez. Güncelleme onları silmez. Uygulamanın veya tarayıcının verisini temizlersen silinirler, bu yüzden ara sıra paylaşıp bir yere sakla.</p></div>`]};
function kaydetKayit(){const r=hesapla(D.sec,D.y,D.kos),s=$("#ksebep").value,not=$("#knot").value.trim(),hata=t=>{$("#khata").textContent=t;$("#khata").hidden=false};
 if(!s)return hata("Asıl sebebi seç.");if(s==="-"&&!not)return hata("Sebep listede yoksa not alanına yaz.");
 const d=defterOku();d.push({t:Date.now(),tur:turBul(D.tur).ad,b:D.sec[0],bl:r.obs.map(o=>o.id),bad:r.obs.map(o=>o.ad).join(", "),sebep:s==="-"?"Listede yoktu":kayitAd([...r.acik,...r.elenen].find(h=>h.k===s)),arac:$("#karac").value.trim(),not});
 if(!defterYaz(d))return hata("Telefon kaydı kabul etmedi. Depolama dolu veya gizli sekme açık olabilir.");
 navigator.storage?.persist?.().catch(()=>{});D.ekran="defter";D.dOnce="teshis";ciz(true)}
async function paylas(){const t=defterMetin(),y=m=>{const e=$("#pay");if(e)e.textContent=m};
 if(navigator.share){try{await navigator.share({title:"Arıza defteri",text:t});return}catch(e){if(e.name==="AbortError")return}}
 try{await navigator.clipboard.writeText(t);y("Kopyalandı. Bir mesaja veya nota yapıştır.")}catch{y("Kopyalanamadı. Tarayıcı izin vermedi.")}}

// --- ölçüm dersleri: ölçü aleti devrenin üstünde, uçları ölçüm yerlerinde
const alet=(x,y,deger,[kx,ky],[sx,sy])=>`<path class="kbl kr" d="M${x-14} ${y+24}C${x-14} ${y+50} ${kx} ${(y+ky)/2} ${kx} ${ky}"/><path class="kbl" d="M${x+14} ${y+24}C${x+14} ${y+50} ${sx} ${(y+sy)/2} ${sx} ${sy}"/><circle class="uc kr" cx="${kx}" cy="${ky}" r="5"/><circle class="uc" cx="${sx}" cy="${sy}" r="5"/><rect class="alt" x="${x-42}" y="${y-24}" width="84" height="48" rx="7"/><rect class="ekr" x="${x-34}" y="${y-16}" width="68" height="32" rx="3"/><text class="dgr" x="${x}" y="${y+6}">${deger}</text>`;
const halkaDevre=`<path d="M30 160V84H290V160M30 172V250H290V160"/><path d="M15 160H45"/><path class="kal" d="M22 172H38"/><circle class="dl" cx="290" cy="166" r="15"/><path d="M279.5 155.500L300.5 176.5M300.500 155.500L279.500 176.500"/><text x="50" y="171">Akü</text><text x="268" y="171" class="sag">Lamba</text><text x="12" y="150" class="or">+</text><text x="12" y="190" class="or">−</text>`;
const pas=(x,y,ad,yy)=>`<path class="pas" d="M${x-18} ${y}l6-9 6 18 6-18 6 18 6-18 6 9"/><text x="${x}" y="${yy}" class="or">${ad}</text>`;
const SEKIL={
 dusum:[262,halkaDevre+pas(160,84,"paslı uç",112)+alet(160,28,"1,8 V",[60,84],[260,84])],
 sase:[330,halkaDevre+pas(160,250,"paslı şase",230)+`<path class="kbl kr" d="M174 294C200 280 290 280 290 200"/><path class="kbl" d="M146 294C120 280 30 280 30 200"/><circle class="uc kr" cx="290" cy="200" r="5"/><circle class="uc" cx="30" cy="200" r="5"/><rect class="alt" x="118" y="278" width="84" height="48" rx="7"/><rect class="ekr" x="126" y="286" width="68" height="32" rx="3"/><text class="dgr" x="160" y="308">1,5 V</text>`],
 role:[240,`<rect class="dl" x="60" y="100" width="200" height="110" rx="8"/><path d="M100 88V140M100 170V222M220 88V134M220 176V222M220 176L205 138"/><circle class="no" cx="220" cy="134" r="3"/><circle class="no" cx="220" cy="176" r="3"/><rect class="dl" x="82" y="140" width="36" height="30"/><path d="M82 170L118 140"/><path class="ks" d="M118 155H212"/><text x="90" y="118" class="sag">86</text><text x="90" y="202" class="sag">85</text><text x="230" y="118">30</text><text x="230" y="202">87</text><text x="126" y="148">bobin</text>`+alet(160,28,"85 Ω",[100,88],[22,130])+`<path class="kbl" d="M22 130V214C22 232 60 232 95 224"/><circle class="uc" cx="100" cy="222" r="5"/>`],
 can:[240,`<path d="M50 100H270M50 190H270M50 100V190M270 100V190"/><rect class="dl" x="41" y="121" width="18" height="48"/><rect class="dl" x="261" y="121" width="18" height="48"/><text x="66" y="150">120 Ω</text><text x="254" y="150" class="sag">120 Ω</text><text x="160" y="92" class="or"></text><text x="70" y="92">CAN-H</text><text x="70" y="208">CAN-L</text>`+alet(160,28,"60 Ω",[130,100],[190,190])]};
SEKIL.role[1]=SEKIL.role[1].replace('<circle class="uc" cx="22" cy="130" r="5"/>',"");
const sekil=s=>`<svg viewBox="0 0 320 ${SEKIL[s.sek][0]}" role="img" aria-label="${E(s.alt)}">${SEKIL[s.sek][1]}</svg>`;
EKRAN.dersler=()=>[bas("Ölçüm dersleri",""),`<div class="ic">${Object.entries(DERS).map(([k,d])=>`<button class="sec" data-ders="${k}">${E(d.ad)}<small>${E(d.oz)}</small></button>`).join("")}<p class="soluk" style="margin-top:20px">Sınır değerleri geneldir. Servis kitabındaki değer farklıysa o geçerlidir. 230/400 V devrede ve akülü makinenin sürücü kapağı içinde bu ölçümleri yapma.</p></div>`];
EKRAN.ders=()=>{const d=DERS[D.ders]||DERS.dusum,l=(a,t="ul")=>`<${t}>${a.map(x=>`<li>${E(x)}</li>`).join("")}</${t}>`;
 return[bas(d.ad,"Ölçüm dersi"),`<div class="ic metin ders"><figure class="sema">${sekil(d)}<figcaption>${E(d.alt)}</figcaption></figure><h2>Mantığı</h2>${d.neden.map(x=>`<p>${E(x)}</p>`).join("")}<h2>Hazırlık</h2><p>${E(d.hazir)}</p><h2>Adımlar</h2>${l(d.adim,"ol")}<h2>Okuduğun değer ne demek?</h2><dl>${d.sonuc.map(([a,b])=>`<dt>${E(a)}</dt><dd>${E(b)}</dd>`).join("")}</dl><h2>Sık yapılan hatalar</h2>${l(d.hata)}</div>`]};
const dersBag=q=>{const k=Object.keys(DERS).find(k=>DERS[k].soru.includes(q));return k?`<button class="duz" data-ders="${k}">Nasıl ölçülür? ${E(DERS[k].ad)} dersi</button>`:""};
