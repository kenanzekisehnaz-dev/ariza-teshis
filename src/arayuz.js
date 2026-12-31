{
const $=s=>document.querySelector(s), E=t=>String(t).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const KAYIT="ariza-teshis-1";
let D={ekran:"ana",y:[]};
try{const k=JSON.parse(localStorage.getItem(KAYIT)); if(k&&(k.ekran!=="teshis"||(belirtiBul(k.b)&&k.y.every(y=>SORU[y.q]&&(y.o==null||SORU[y.q].o[y.o]))))) D=k}catch{}
const kaydet=()=>{try{localStorage.setItem(KAYIT,JSON.stringify(D))}catch{}};
// Türün etiketleri: hangi belirtilerin gösterileceğini bunlar belirler
const etiket=(g,a,[id,,p,ek={}])=>{const e=[p],n=ek.not;if(g.id==="kamyon")e.push("kam");if(g.id==="is")e.push("is");if(n===N_UST)e.push("ust","ustyapi");if(id==="damperli")e.push("ustyapi");if(n===N_FRIGO)e.push("frigo");if(n===N_AKULU)e.push("akulu");if(a.ad==="Kaldırma"||id==="vincli")e.push("kal");return e};
const turBul=id=>{for(const g of TURLER)for(const a of g.alt)for(const t of a.tur)if(t[0]===id)return{id,ad:t[1],p:t[2],ek:t[3]||{},g,et:etiket(g,a,t)}; return{id:"yok",ad:"Tür seçilmedi",p:"",ek:{},g:null}};
const sade=t=>t.toLocaleLowerCase("tr").replace(/[ışğüöçâ]/g,c=>({ı:"i",ş:"s",ğ:"g",ü:"u",ö:"o",ç:"c",â:"a"}[c]));
const GUVEN={lamba:"Lambayı ve soketi sökmeden önce kapat, halojen ampulün soğumasını bekle.",dorse:"Dorsenin altına girmeden önce aracı sabitle ve takoz koy.",mars:"Vites boşta, park freni çekili, araç takozlu olsun. Ataşmanı yere indir. Kablo sökmeden önce akünün eksisini ayır.",guc:"Ana kabloda çalışırken yüzük, saat ve kolyeyi çıkar. Akünün eksisini önce sök, en son bağla. Metal takımı artı uç ile şasi arasına değdirme.",gosterge:"Yağ basıncı, hararet ve hava basıncı ikazlarını yanlış kabul etmeden önce gerçek değeri ölç.",motorlu:"Kontağı kapatmadan silecek mekanizmasına elini sokma.",isitma:"Isıtma devresinde çok yüksek akım vardır. Kabloyu sökmeden önce akü şalterini kapat. Eterli sprey kullanma.",hidrolik:"Ataşmanı yere indir, motoru durdur. Hortum ve rakoru basınçlıyken sökme, kaçağı elle arama. Kontak açıkken kola dokunmadan önce çevreyi boşalt.",can:"Üniteleri yalnız kontak kapalıyken sök ve tak. Direnç ölçmeden önce akünün eksisini ayır. CAN teline test lambası bağlama.",motorsen:"Sensör ucuna akü voltajı verme, ünite yanabilir. Yüksek basınçlı yakıt borusunu gevşetme.",dorsebs:"Aracı takozla, aksı sehpaya almadan altına girme. Fren körüğünü açma.",frigo:"Ünite kendiliğinden çalışabilir. Bakımdan önce anahtarını kapat ve aküsünü ayır. 400 V tarafına yalnız elektrikçi dokunmalı.",akulu:"Yalıtımlı takım kullan, metal takı takma. Tekerleği yerden kesmeden yürüyüş denemesi yapma. Sürücü ve şarj cihazının içini eğitimli kişi açmalı.",emniyet:"Emniyet anahtarını, acil stopu veya röleyi hiçbir adımda köprüleme. Makine beklenmedik biçimde hareket edebilir. Ataşmanı yere indir, motoru durdur, makineyi takozla. Onarımdan sonra emniyet işlevini, çevre boşken sına.",sarj:"Motor çalışırken akü kablosunu sökme. Kayış ve pervaneden uzak dur. Akü yanında kıvılcım çıkarma."};

// --- gezinme: telefonun geri tuşu bir önceki ekrana döner
let derin=0;
function ustEkran(){const e=D.ekran;
 if(e==="teshis"){D.ekran=D.geldi==="kod"?"kod":"belirti"}else if(e==="kayit"){D.ekran="teshis"}else if(e==="defter"){D.ekran=D.dOnce||"ana"}else if(e==="kod"){D.ekran=D.kOnce||"ana"}else if(e==="ders"){D.ekran=D.dersOnce||"dersler"}else if(e==="semalar"){D.ekran="mantik"}else if(e==="belirti"){D.ekran=D.tur==="yok"?"ana":"tur"}else if(e==="mantik"){D.ekran=D.onceki||"ana"}else D.ekran="ana"}
function git(y){Object.assign(D,y);try{history.pushState({n:++derin},"")}catch{derin=0}ciz(true)}
function geri(){if(derin>0)history.back();else{ustEkran();ciz(true)}}
addEventListener("popstate",()=>{if(derin>0)derin--;if(D.ekran!=="ana"){ustEkran();ciz(true)}});

// --- ekranlar
const bas=(baslik,alt,ek="")=>`<div class="ic"><div class="bar">${D.ekran==="ana"?"<b>Arıza teşhis</b>":`<button data-is="geri">‹ Geri</button>`}${D.ekran==="mantik"?"":`<button data-is="mantik">Nasıl çalışır?</button>`}</div>${alt?`<p class="alt">${E(alt)}</p>`:""}<h1 tabindex="-1">${E(baslik)}</h1>${ek}</div>`;
const EKRAN={
 ana(){const son=D.sonTur&&turBul(D.sonTur);
  return[bas("Hangi araçta arıza var?"),`<div class="ic">${son?`<button class="sec son" data-tur="${son.id}">${E(son.ad)} ile devam et<small>Son seçtiğin tür</small></button>`:""}${TURLER.map((g,i)=>`<button class="sec buyuk" data-grup="${i}">${E(g.ad)}<small>${E(g.alt.length>1?g.alt.map(a=>a.ad).join(", "):g.alt[0].tur.map(t=>t[1]).join(", "))}</small></button>`).join("")}<button class="sec" data-tur="yok">Aracım listede yok<small>Tür seçmeden belirtiye geç</small></button><button class="sec" data-is="kod">Arıza kodu ara<small>Ekrandaki SPN ve FMI numarasıyla</small></button><button class="sec" data-is="dersler">Ölçüm dersleri<small>Gerilim düşümü, şase, röle, CAN</small></button><button class="sec" data-is="defter">Arıza defteri<small>Çözdüğün arızalar</small></button><p class="soluk" style="margin-top:20px">Sürüm ${E(SURUM)}. ${BELIRTI.length} belirti var.</p></div>`]},
 tur(){const g=TURLER[D.grup??0];
  return[bas("Türü seç",g.ad),`<div class="ic">${g.alt.map(a=>`<h2>${E(a.ad)}</h2>${a.tur.map(t=>`<button class="sec" data-tur="${t[0]}">${E(t[1])}</button>`).join("")}`).join("")}<button class="sec" data-tur="yok" style="margin-top:14px">Listede yok</button></div>`]},
 belirti(){const t=turBul(D.tur);
  return[bas("Belirti ne?",t.ad),`<div class="ic">${t.ek.not?`<p class="not"><b>Önce oku.</b> ${E(t.ek.not)}</p>`:""}<input type="search" id="ara" placeholder="Örnek: sol uzun far" aria-label="Belirti ara" autocomplete="off" value="${E(D.ara||"")}"><div id="liste"></div></div>`]},
 teshis(){const b=belirtiBul(D.b),r=hesapla(b,D.y),t=turBul(D.tur),z=ZINCIR[b.z],par=m=>doldur(m,b.par),seb=id=>{const o={};for(const k of "ankoh")o[k]=par(SEBEP[id][k]);return o};
  const hal=z.map(h=>{const a=r.acik.filter(c=>halka(b.z,c.id)===h),e=r.elenen.some(c=>halka(b.z,c.id)===h);return a.length?(a.some(c=>c.derece===2)?["s2","güçlü şüpheli"]:["s1","şüpheli"]):e?["t","temize çıktı"]:["y","bu belirtide aranmıyor"]});
  const zin=`<ul class="zincir k${z.length}" aria-label="Devre halkaları">${z.map((h,i)=>`<li class="${hal[i][0]}"><i></i>${E(h)}<span class="gizli">, ${hal[i][1]}</span></li>`).join("")}</ul>`;
  const dl=c=>{const s=seb(c.id);return`<dl><dt>Neden olur?</dt><dd>${E(s.n)}</dd><dt>Nasıl kontrol edilir?</dt><dd>${E(s.k)}</dd><dt>Ne yapılır?</dt><dd>${E(s.o)}</dd></dl>`};
  const et=["Zayıf olasılık","Olası","Önce buna bak"], tek=r.acik.length===1, sonY=D.y.filter(y=>y.o!=null).at(-1);
  let h=`<div class="ic">${gecmis(b)}${b.par.uyari?`<p class="not"><b>Dikkat.</b> ${E(b.par.uyari)}</p>`:""}`;
  if(!r.acik.length) h+=`<div class="sonuc"><h2>Yanıtlar tek bir arızayla açıklanamıyor</h2><p>İki arıza bir arada olabilir ya da bir ölçüm yanıltmış olabilir. Emin olmadığın yanıtı aşağıdan sil. Liste kendini yeniler.</p></div>`;
  else if(tek) h+=`<div class="sonuc"><p>Geriye tek sebep kaldı</p><h2>${E(seb(r.acik[0].id).a)}</h2>${dl(r.acik[0])}<dl><dt>Onardıktan sonra</dt><dd>Aynı belirtiyi yeniden dene. Sürüyorsa ikinci bir arıza vardır, yanıtları temizleyip baştan başla.</dd></dl></div>`;
  else h+=`<h2>${r.acik.length} olası sebep</h2>${sonY?`<p class="soluk">${E(SORU[sonY.q].o[sonY.o][2])}</p>`:`<p class="soluk">Kontrol sırasına göre. Ayrıntı için sebebe dokun.</p>`}${r.acik.map((c,i)=>`<details class="sb d${c.derece}" data-c="${c.id}"><summary><span class="no">${i+1}</span><span class="ad">${E(seb(c.id).a)}</span><span class="et">${et[c.derece]}</span></summary>${dl(c)}</details>`).join("")}${r.soru?"":`<p class="not" style="margin-top:14px;background:var(--yuz)">Bu belirti için sorular bitti. Kalan sebepleri yukarıdaki sırayla kontrol et.</p>`}`;
  if(r.soru){const q=SORU[r.soru];
   h+=`</div><section class="soru" aria-label="Listeyi daraltan soru"><p class="tur">${q.olc?"Ölçüm":"Listeyi daralt"}</p><h3>${E(doldur(q.s,b.par))}</h3>${q.n?`<p class="olc">${E(par(q.n))}</p>`:""}<div class="cev">${q.o.map((o,i)=>`<button data-o="${i}">${E(par(o[0]))}</button>`).join("")}<button class="at" data-o="">Atla</button></div>${dersBag(r.soru)}<details><summary>Bunu neden soruyor?</summary><p>${E(q.w)}</p></details></section><div class="ic">`}
  if(SEMA[b.z]&&!SEMA_YOK.includes(b.id)){const renk={};z.forEach((x,i)=>renk[x]={s2:"r2",s1:"r1",t:"r0"}[hal[i][0]]||"");h+=`<details class="sb semad" data-c="sema"><summary><span class="ad">Devre şeması ve ölçüm noktaları</span><span class="et">Aç</span></summary><p class="soluk">Kırmızı: şüpheli. Soluk: temize çıktı.</p>${semaCiz(b.z,renk)}</details>`}
  if(r.elenen.length) h+=`<h2>Temize çıkanlar</h2>${r.elenen.map(c=>`<details class="sb el"><summary><span class="ad">${E(seb(c.id).a)}</span><span class="et">Neden?</span></summary><dl><dd>${E(SORU[D.y[c.elendi].q].o[D.y[c.elendi].o][2])}</dd></dl></details>`).join("")}`;
  if(D.y.length) h+=`<h2>Yanıtların</h2><ul class="yan">${D.y.map((y,i)=>`<li><b>${E(doldur(SORU[y.q].s,b.par))}</b>${y.o==null?"Atlandı":E(par(SORU[y.q].o[y.o][0]))}<br><button class="duz" data-sil="${i}">Bu yanıtı sil</button></li>`).join("")}</ul><button class="duz" data-is="temizle">Bütün yanıtları temizle</button>`;
  h+=`<h2>Arızayı buldun mu?</h2><button class="ana" data-is="kayit">Deftere kaydet</button>`;
  h+=`<h2>Güvenlik</h2><p class="soluk">${E(GUVEN[b.z])}</p>${t.ek.not?`<p class="soluk" style="margin-top:8px">${E(t.ek.not)}</p>`:""}</div>`;
  return[bas(b.ad,t.ad,zin),h]},
 mantik(){return[bas("Nasıl çalışır?"),`<div class="ic metin">
  <button class="ana" data-is="semalar">Devre şemalarını aç</button><h2>Devre bir zincirdir</h2><p>Akım aküden çıkar; sigorta, kumanda, röle, kablo ve soketten geçip lambaya ulaşır, şase üzerinden aküye döner. Tek halka koparsa akım durur. Uygulama her sebebi bu zincirin bir halkasına bağlar.</p>
  <h2>Çalışan parça ortak halkaları aklar</h2><p>Sol uzun far yanmıyor ama sağ yanıyorsa, ikisini birden besleyen röle ve kumanda çalışıyordur. Uygulama onları listeden çıkarır. Birlikte kesilen lambalarda ise ortak halka öne çıkar.</p>
  <h2>Her sebebin bir puanı vardır</h2><p>Başlangıç puanı, sık görülen ve kolay kontrol edilen sebepte yüksektir. Bu puanlar ölçülmüş istatistik değil, kontrol sırası için verilmiş tahminlerdir. Yanıtın bir sebebi destekliyorsa puanı 4 veya 10 ile çarpılır, zayıflatıyorsa 4'e bölünür. Kesin kanıt varsa sebep elenir. Liste puana göre sıralanır.</p>
  <h2>Sensörde dört tip vardır</h2><p>Anahtar yalnız açık veya kapalıdır. Direnç tipi, ölçtüğü değere göre direncini değiştirir. Üç uçlu sensör beslenir ve ölçtüğünü voltaj olarak verir. Darbe sensörü ise önünden geçen dişleri sayar. Tipini bilirsen neyi ölçeceğini de bilirsin.</p>
  <h2>Emniyet devresi neden durdurur?</h2><p>Emniyet devresi, kablosu koptuğunda makineyi durduracak şekilde kurulur. Bu yüzden basit bir temassızlık bütün makineyi durdurabilir. Uygulama hiçbir adımda köprüleme istemez, anahtarı giriş ve çıkış gerilimiyle sınar.</p>
  <h2>CAN hattı nasıl ölçülür?</h2><p>Üniteler iki tel üzerinden konuşur. Hattın iki ucunda birer 120 Ω direnç bulunur, paralel oldukları için ölçü aleti 60 Ω gösterir. 120 Ω bir direncin eksik olduğunu, çok düşük değer tellerin birbirine değdiğini anlatır. Tek ölçüm bu yüzden çok şey söyler.</p>
  <h2>Ölçüm devreyi ikiye böler</h2><p>Zincirin ortasında gerilim varsa arıza ondan sonradır, yoksa öncedir. Her doğru ölçüm şüphelilerin yaklaşık yarısını eler. Bu yüzden parça değiştirerek denemekten hızlıdır.</p>
  <h2>Gerilim kaybı neden ölçülür?</h2><p>Paslı bir bağlantı dirençtir. Akım geçerken gerilimin bir kısmı orada kaybolur (V = I × R). Akım yoksa kayıp da görünmez. Bu yüzden ölçümler lamba yanarken veya marşa basılırken yapılır.</p>
  <h2>Sınırı</h2><p>Uygulama tek arıza olduğunu varsayar. İki arıza bir aradaysa yanıtlar çelişir ve uygulama bunu söyler. Verilen volt değerleri genel değerlerdir. Aracının servis kitabındaki değer farklıysa onu kullan.</p>
  <h2>İnternetsiz çalışma ve güncelleme</h2><p>Bütün belirti ve sebepler uygulamanın içindedir, sunucuya bir şey gönderilmez. Seçimlerin ve arıza defterin yalnız bu telefonda saklanır.</p><p class="soluk">Sürüm ${E(SURUM)}</p></div>`]}
};
function listele(){const t=turBul(D.tur),kel=sade(D.ara||"").split(/\s+/).filter(Boolean);
 const uygun=b=>{if(t.ek.marsYok&&b.z!=="lamba"&&b.id!=="yuk-yanlis")return false;
  const uy=!t.p||b.kim.some(k=>t.et.includes(k));return uy||(D.hepsi&&t.p!=="dorse")};
 const bul=b=>{const m=sade(b.ad+" "+b.grup+" "+b.ara);return kel.every(k=>m.includes(k))};
 let l=BELIRTI.filter(b=>uygun(b)&&(b.id==="genel"||bul(b)));
 const bos=kel.length&&!l.some(b=>b.id!=="genel"); let baska=[];
 if(bos) baska=BELIRTI.filter(b=>b.id!=="genel"&&!uygun(b)&&bul(b));
 const gr=[...new Set(l.map(b=>b.grup))].sort((a,b)=>(a==="Listede yoksa")-(b==="Listede yoksa")), dug=b=>`<button class="sec" data-b="${b.id}">${E(b.ad)}</button>`;
 $("#liste").innerHTML=(bos?`<p class="soluk" style="margin-top:14px">${baska.length?"Bu tür için listede yok. Diğer türlerde şunlar var:":"Bu sözcüklerle belirti bulunamadı. Daha kısa yaz veya aşağıdaki genel kontrolü seç."}</p>${baska.map(dug).join("")}`:"")
  +gr.map(g=>{const x=l.filter(b=>b.grup===g);return kel.length?`<h2>${E(g)}</h2>${x.map(dug).join("")}`:`<details class="gr" data-g="${E(g)}"${D.acik===g||l.length<15?" open":""}><summary>${E(g)}<small>${x.length}</small></summary>${x.map(dug).join("")}</details>`}).join("")
  +(t.p&&!D.hepsi&&t.p!=="dorse"&&!t.ek.marsYok?`<button class="duz" data-is="hepsi" style="margin-top:14px">Bütün belirtileri göster</button>`:"")}
function ciz(yeni){const acik=[...document.querySelectorAll(".sb[open][data-c]")].map(e=>e.dataset.c),[b,g]=EKRAN[D.ekran]();
 $("header").innerHTML=b;$("main").innerHTML=g;if(D.ekran==="belirti")listele();
 if(yeni){scrollTo(0,0);$("h1").focus({preventScroll:true})}else for(const c of acik)$(`.sb[data-c="${c}"]`)?.setAttribute("open","");
 kaydet()}
/*EKLER*/
const IS={geri,dersler:()=>git({ekran:"dersler"}),kod:()=>git({kOnce:D.ekran,ekran:"kod"}),defter:()=>git({dOnce:D.ekran,ekran:"defter"}),semalar:()=>git({ekran:"semalar"}),kayit:()=>git({ekran:"kayit"}),paylas,mantik:()=>git({onceki:D.ekran,ekran:"mantik"}),hepsi:()=>{D.hepsi=true;listele();kaydet()},temizle:()=>{D.y=[];ciz(true)}};
document.addEventListener("click",ev=>{const n=ev.target.closest("button");if(!n)return;const d=n.dataset;
 if(d.is)IS[d.is]?.();
 else if(d.grup)git({ekran:"tur",grup:+d.grup});
 else if(d.tur){const t=turBul(d.tur);git({ekran:"belirti",tur:d.tur,sonTur:t.g?d.tur:D.sonTur,grup:t.g?TURLER.indexOf(t.g):D.grup,ara:"",hepsi:false})}
 else if(d.b)git({ekran:"teshis",b:d.b,y:[],geldi:D.ekran});
 else if(d.ders)git({dersOnce:D.ekran,ekran:"ders",ders:d.ders});
 else if(d.ksil){if(!n.dataset.emin){n.dataset.emin=1;n.textContent="Silmek için bir daha dokun";return}const l=defterOku();l.splice(+d.ksil,1);defterYaz(l);ciz()}
 else if(d.sil){D.y.splice(+d.sil,1);ciz()}
 else if("o" in d){const b=belirtiBul(D.b),q=hesapla(b,D.y).soru,o=d.o===""?null:+d.o,g=o!=null&&SORU[q].o[o][1].git;
  if(g){D.b=doldur(g,b.par);D.y=[]}else D.y.push({q,o});ciz();scrollTo(0,0)}});
document.addEventListener("toggle",ev=>{const g=ev.target.dataset?.g;if(g){if(ev.target.open)D.acik=g;else if(D.acik===g)D.acik=null;kaydet()}},true);
document.addEventListener("input",ev=>{if(ev.target.id==="ara"){D.ara=ev.target.value;listele();kaydet()}if(ev.target.id==="spn"||ev.target.id==="fmi"){ev.target.value=ev.target.value.replace(/\D/g,"");D[ev.target.id]=ev.target.value;$("#kods").innerHTML=kodSonuc();kaydet()}});
document.addEventListener("submit",ev=>{ev.preventDefault();if(ev.target.id==="kform")kaydetKayit()});
ciz(true);

// --- internetsiz çalışma ve güncelleme (yalnız kurulabilir sürümde)
if(self.PWA&&"serviceWorker" in navigator){let yenile=false;
 const sor=w=>{const h=$(".haber");h.hidden=false;h.querySelector("button").onclick=()=>{yenile=true;w.postMessage("gec")}};
 navigator.serviceWorker.addEventListener("controllerchange",()=>{if(yenile)location.reload()});
 navigator.serviceWorker.register("sw.js").then(r=>{if(r.waiting&&navigator.serviceWorker.controller)sor(r.waiting);
  r.addEventListener("updatefound",()=>{const w=r.installing;w.addEventListener("statechange",()=>{if(w.state==="installed"&&navigator.serviceWorker.controller)sor(w)})});
  document.addEventListener("visibilitychange",()=>{if(!document.hidden)r.update().catch(()=>{})})}).catch(()=>{});
}
}
