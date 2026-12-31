{
const $=s=>document.querySelector(s), E=t=>String(t).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const KAYIT="ariza-teshis-1";
const EKRAN_AD=new Set("ana tur belirti zaman teshis mantik kod defter kayit semalar dersler ders".split(" "));
let D={ekran:"ana",y:[],sec:[],kos:[]};
try{const k=JSON.parse(localStorage.getItem(KAYIT));if(k&&typeof k==="object"&&EKRAN_AD.has(k.ekran)){
  // 3.0 öncesi kayıt: tek belirti (b) ve ona ait yanıtlar
  if(!Array.isArray(k.sec)){k.sec=k.b?[k.b]:[];k.y=(k.y||[]).map(y=>({...y,b:k.b}))}
  k.kos=(k.kos||[]).filter(c=>KOSUL[c]);k.sec=k.sec.filter(x=>GOZLEM[x]);k.y=(k.y||[]).filter(y=>y.t?TUR[y.t]&&(y.k||y.kod||TUR[y.t].s[y.o]):y.g?GOZLEM[y.g]:belirtiBul(y.b)&&SORU[y.q]&&(y.o==null||SORU[y.q].o[y.o]));
  if(!k.sec.length&&["teshis","kayit","zaman"].includes(k.ekran))k.ekran="belirti";D=k}}catch{}
const kaydet=()=>{try{localStorage.setItem(KAYIT,JSON.stringify(D))}catch{}};
// Türün etiketleri: hangi belirtilerin gösterileceğini bunlar belirler
const etiket=(g,a,[id,,p,ek={}])=>{const e=[p],n=ek.not;if(g.id==="kamyon")e.push("kam");if(g.id==="is")e.push("is");if(n===N_UST)e.push("ust","ustyapi");if(id==="damperli")e.push("ustyapi");if(n===N_FRIGO)e.push("frigo");if(n===N_AKULU)e.push("akulu");if(a.ad==="Kaldırma"||id==="vincli")e.push("kal");return e};
const turBul=id=>{for(const g of TURLER)for(const a of g.alt)for(const t of a.tur)if(t[0]===id)return{id,ad:t[1],p:t[2],ek:t[3]||{},g,et:etiket(g,a,t)}; return{id:"yok",ad:"Tür seçilmedi",p:"",ek:{},g:null}};
const sade=t=>t.toLocaleLowerCase("tr").replace(/[ışğüöçâ]/g,c=>({ı:"i",ş:"s",ğ:"g",ü:"u",ö:"o",ç:"c",â:"a"}[c]));
const GUVEN={lamba:"Lambayı ve soketi sökmeden önce kapat, halojen ampulün soğumasını bekle.",dorse:"Dorsenin altına girmeden önce aracı sabitle ve takoz koy.",mars:"Vites boşta, park freni çekili, araç takozlu olsun. Ataşmanı yere indir. Kablo sökmeden önce akünün eksisini ayır.",guc:"Ana kabloda çalışırken yüzük, saat ve kolyeyi çıkar. Akünün eksisini önce sök, en son bağla. Metal takımı artı uç ile şasi arasına değdirme.",gosterge:"Yağ basıncı, hararet ve hava basıncı ikazlarını yanlış kabul etmeden önce gerçek değeri ölç.",motorlu:"Kontağı kapatmadan silecek mekanizmasına elini sokma.",isitma:"Isıtma devresinde çok yüksek akım vardır. Kabloyu sökmeden önce akü şalterini kapat. Eterli sprey kullanma.",hidrolik:"Ataşmanı yere indir, motoru durdur. Hortum ve rakoru basınçlıyken sökme, kaçağı elle arama. Kontak açıkken kola dokunmadan önce çevreyi boşalt.",can:"Üniteleri yalnız kontak kapalıyken sök ve tak. Direnç ölçmeden önce akünün eksisini ayır. CAN teline test lambası bağlama.",motorsen:"Sensör ucuna akü voltajı verme, ünite yanabilir. Yüksek basınçlı yakıt borusunu gevşetme.",dorsebs:"Aracı takozla, aksı sehpaya almadan altına girme. Fren körüğünü açma.",frigo:"Ünite kendiliğinden çalışabilir. Bakımdan önce anahtarını kapat ve aküsünü ayır. 400 V tarafına yalnız elektrikçi dokunmalı.",akulu:"Yalıtımlı takım kullan, metal takı takma. Tekerleği yerden kesmeden yürüyüş denemesi yapma. Sürücü ve şarj cihazının içini eğitimli kişi açmalı.",emniyet:"Emniyet anahtarını, acil stopu veya röleyi hiçbir adımda köprüleme. Makine beklenmedik biçimde hareket edebilir. Ataşmanı yere indir, motoru durdur, makineyi takozla. Onarımdan sonra emniyet işlevini, çevre boşken sına.",sarj:"Motor çalışırken akü kablosunu sökme. Kayış ve pervaneden uzak dur. Akü yanında kıvılcım çıkarma."};

// --- gezinme: telefonun geri tuşu bir önceki ekrana döner
let derin=0;
function ustEkran(){const e=D.ekran;
 if(e==="teshis"){D.ekran=D.geldi==="kod"?"kod":"zaman"}else if(e==="zaman"){D.ekran="belirti"}else if(e==="kayit"){D.ekran="teshis"}else if(e==="defter"){D.ekran=D.dOnce||"ana"}else if(e==="kod"){D.ekran=D.kOnce||"ana"}else if(e==="ders"){D.ekran=D.dersOnce||"dersler"}else if(e==="semalar"){D.ekran="mantik"}else if(e==="belirti"){D.ekran=D.tur==="yok"?"ana":"tur"}else if(e==="mantik"){D.ekran=D.onceki||"ana"}else D.ekran="ana"}
function git(y){Object.assign(D,y);try{history.pushState({n:++derin},"")}catch{derin=0}ciz(true)}
function geri(){if(derin>0)history.back();else{ustEkran();ciz(true)}}
addEventListener("popstate",()=>{if(derin>0)derin--;if(D.ekran!=="ana"){ustEkran();ciz(true)}});

// --- ekranlar
const bas=(baslik,alt,ek="")=>`<div class="ic"><div class="bar">${D.ekran==="ana"?"<b>Arıza teşhis</b>":`<button data-is="geri">‹ Geri</button>`}${D.ekran==="mantik"?"":`<button data-is="mantik">Nasıl çalışır?</button>`}</div>${alt?`<p class="alt">${E(alt)}</p>`:""}<h1 tabindex="-1">${E(baslik)}</h1>${ek}</div>`;
const EKRAN={
 ana(){const son=D.sonTur&&turBul(D.sonTur);
  return[bas("Hangi araçta arıza var?"),`<div class="ic">${son?`<button class="sec son" data-tur="${son.id}">${E(son.ad)} ile devam et<small>Son seçtiğin tür</small></button>`:""}${TURLER.map((g,i)=>`<button class="sec buyuk" data-grup="${i}">${E(g.ad)}<small>${E(g.alt.length>1?g.alt.map(a=>a.ad).join(", "):g.alt[0].tur.map(t=>t[1]).join(", "))}</small></button>`).join("")}<button class="sec" data-tur="yok">Aracım listede yok<small>Tür seçmeden belirtiye geç</small></button><button class="sec" data-is="kod">Arıza kodu ara<small>Ekrandaki SPN ve FMI numarasıyla</small></button><button class="sec" data-is="dersler">Ölçüm dersleri<small>Gerilim düşümü, şase, röle, CAN</small></button><button class="sec" data-is="defter">Arıza defteri<small>Çözdüğün arızalar</small></button><p class="soluk" style="margin-top:20px">Sürüm ${E(SURUM)}. ${Object.keys(GOZLEM).length} belirti var.</p></div>`]},
 tur(){const g=TURLER[D.grup??0];
  return[bas("Türü seç",g.ad),`<div class="ic">${g.alt.map(a=>`<h2>${E(a.ad)}</h2>${a.tur.map(t=>`<button class="sec" data-tur="${t[0]}">${E(t[1])}</button>`).join("")}`).join("")}<button class="sec" data-tur="yok" style="margin-top:14px">Listede yok</button></div>`]},
 belirti(){const t=turBul(D.tur);
  return[bas("Ne fark ettin?",t.ad),`<div class="ic">${t.ek.not?`<p class="not"><b>Önce oku.</b> ${E(t.ek.not)}</p>`:""}<p class="soluk ust">Gördüğün, duyduğun her şeyi seç. Ne kadar çok belirti seçersen ortak sebep o kadar çabuk bulunur.</p><input type="search" id="ara" placeholder="Örnek: farlar soluk, stop ediyor" aria-label="Belirti ara" autocomplete="off" value="${E(D.ara||"")}"><div id="liste"></div></div><div class="alt-bar" id="secili"></div>`]},
 zaman(){return[bas("Ne zaman oluyor?",secAd()),`<div class="ic"><p class="soluk ust">Belli bir şarta bağlı değilse “Sürekli” seç. Bilmiyorsan boş bırak.</p><div class="cip">${Object.entries(KOSUL).map(([k,[ad]])=>`<button data-kos="${k}" aria-pressed="${D.kos.includes(k)}">${E(ad)}</button>`).join("")}</div></div><div class="alt-bar"><button class="ana" data-is="teshis">${D.kos.length?"Sebepleri göster":"Bilmiyorum, sebepleri göster"}</button></div>`]},
 teshis(){const r=siradaki(D.sec,D.y,D.kos,gorunur),t=turBul(D.tur),ad=id=>GOZLEM[id].ad,cok=r.obs.length>1,ust=r.acik[0],bit=r.bit,yanMetin=y=>y.t?turMetin(y):SORU[y.q].o[y.o][2],yb=y=>B_ID[y.b].par,tl=bit||D.turGec||(r.soru?.v===9)?[]:turlar(D.sec,D.y,D.kos,r),isr=(D.tt||[]).filter(y=>tl.some(x=>x.t===y.t));
  // başlıktaki şüphe dağılımı: tek sistemse devre zinciri, birden çoksa sistemler
  const sis={};for(const h of r.acik)sis[sistemAd(h)]=(sis[sistemAd(h)]||0)+h.p;const sl=Object.entries(sis).sort((a,b)=>b[1]-a[1]).filter(x=>x[1]>.02).slice(0,3);
  const zinDurum=z=>Object.fromEntries(ZINCIR[z].map(h=>{const a=r.acik.filter(c=>c.z===z&&c.h===h),e=r.elenen.some(c=>c.z===z&&c.h===h);return[h,a.length?(a.some(c=>c.derece===2)?["s2","güçlü şüpheli"]:["s1","şüpheli"]):e?["t","temize çıktı"]:["y","aranmıyor"]]}));
  let zin="";if(ust&&sl.length<2){const d=zinDurum(ust.z);zin=`<ul class="zincir k${ZINCIR[ust.z].length}" aria-label="Devre halkaları">${ZINCIR[ust.z].map(h=>`<li class="${d[h][0]}"><i></i>${E(h)}<span class="gizli">, ${d[h][1]}</span></li>`).join("")}</ul>`}
  else if(sl.length)zin=`<div class="sis"><p>Şüphe nerede toplanıyor?</p>${sl.map(([a,p])=>`<div><span>${E(a)}</span><i style="width:${Math.max(4,Math.round(p*100))}%"></i></div>`).join("")}</div>`;
  const dl=h=>{const s=sebMetin(h),des=h.des.map(i=>D.y[i]).filter(y=>y&&(y.t||y.q&&y.o!=null)),kar=h.kar.map(i=>D.y[i]).filter(Boolean);
   return`<dl>${cok?`<dt>Açıkladığı belirtiler</dt><dd>${h.ac.map(ad).map(E).join("<br>")}</dd>${h.yok.length?`<dt>Açıklamadığı</dt><dd>${h.yok.map(ad).map(E).join("<br>")}</dd>`:""}`:""}${des.length?`<dt>Destekleyen yanıtların</dt><dd>${des.map(y=>E(yanMetin(y))).join("<br>")}</dd>`:""}${kar.length?`<dt>Zayıflatan yanıtların</dt><dd>${kar.map(y=>y.g?`${E(ad(y.g))}: yok`:E(yanMetin(y))).join("<br>")}</dd>`:""}<dt>Neden olur?</dt><dd>${E(s.n)}</dd><dt>Nasıl kontrol edilir?</dt><dd>${E(s.k)}</dd><dt>Ne yapılır?</dt><dd>${E(s.o)}</dd></dl>`};
  const alt=h=>[sistemAd(h),!cok&&yerAd(h)===r.obs[0].ad?"":yerAd(h),cok?`${r.obs.length} belirtinin ${h.ac.length===r.obs.length?"hepsini":h.ac.length+" tanesini"} açıklar`:""].filter(Boolean).join(". ");
  const kart=(h,i)=>`<details class="sb d${h.derece}" data-c="${E(h.k)}"><summary><span class="no">${i+1}</span><span class="ad">${E(sebMetin(h).a)}<small>${E(alt(h))}</small></span><span class="et">${["Zayıf","Olası","Önce buna bak"][h.derece]}</span></summary>${dl(h)}</details>`;
  const uy=[...new Set(r.obs.filter(o=>o.ana).map(o=>B_ID[o.ana].par.uyari).filter(Boolean))];
  let h=`<div class="ic">${gecmis(D.sec)}${uy.map(u=>`<p class="not"><b>Dikkat.</b> ${E(u)}</p>`).join("")}${cok?`<details class="gr" data-c="secl"><summary>Seçtiğin belirtiler<small>${r.obs.length}</small></summary><ul class="secl">${r.obs.map(o=>`<li>${E(o.ad)}${D.sec.includes(o.id)?`<button data-cikar="${o.id}" aria-label="${E(o.ad)} belirtisini çıkar">Çıkar</button>`:""}</li>`).join("")}</ul><button class="duz" data-is="ekle">Başka belirti ekle</button></details>`:`<button class="duz" data-is="ekle">Başka belirti ekle</button>`}`;
  if(r.aciksiz.length)h+=`<div class="sonuc"><h2>Yanıtlar çelişiyor</h2><p>${E(r.aciksiz.map(ad).join(", "))} için bütün sebepler elendi. Bir ölçüm yanıltmış olabilir. Emin olmadığın yanıtı aşağıdan sil, liste kendini yeniler.</p></div>`;
  const son=bit&&!r.aciksiz.length&&(!D.devam||!r.soru);
  if(son){if(bit.length>1)h+=`<p class="not"><b>${bit.length} ayrı arıza görünüyor.</b> Bu belirtileri tek sebep açıklamıyor. Her birini ayrı onar.</p>`;
   h+=bit.map(x=>`<div class="sonuc"><p>${E(alt(x))}</p><h2>${E(sebMetin(x).a)}</h2>${dl(x)}</div>`).join("")+`<p class="soluk">Onardıktan sonra bütün belirtileri yeniden dene. Biri sürüyorsa yalnız onu seçip yeniden başla.</p>`;
   if(r.soru)h+=`<button class="duz" data-is="devam">Emin değilim, soru sormaya devam et</button>`}
  if(r.acik.length&&!(son&&r.acik.length===bit.length)){const guc=r.acik.filter(x=>!(son&&bit.includes(x))),on=guc.filter((x,i)=>i<(tl.length?3:5)),kal=guc.filter(x=>!on.includes(x));
   h+=turKart(tl,isr,r)+(son?`<h2>Diğer olasılıklar</h2>`:`<h2>${r.acik.length>1?`En olası ${on.length} sebep`:"Olası sebep"}</h2><p class="soluk">${cok?"En çok belirtiyi açıklayan üstte.":"Kontrol sırasına göre."} Ayrıntı için dokun.</p>`);
   h+=on.map(kart).join("")+(kal.length?`<details class="gr" data-c="zayif"><summary>${son?"Kalanlar":"Geri planda kalan adaylar"}<small>${kal.length}</small></summary>${kal.map((x,i)=>kart(x,i+on.length)).join("")}</details>`:"")}
  if(!r.soru&&!son&&r.acik.length)h+=`<p class="not notr">Sorular bitti. Kalan sebepleri yukarıdaki sırayla kontrol et.</p>`;
  if(tl.length){const n=isr.length?hesapla(D.sec,[...D.y,...isr],D.kos).acik.length:0;h+=`</div><div class="alt-bar">${isr.length?`<p class="say">${isr.length} kontrol işaretli. <b>${r.acik.length} aday → ${n} aday</b></p><button class="ana" data-is="turUygula">İşaretlediklerimi uygula</button>`:`<button class="duz tam" data-is="turGec">Bunları yapamıyorum, tek tek sor</button>`}</div><div class="ic">`}
  else if(r.soru&&!son){const u=r.soru,q=u.q&&SORU[u.q],konu=q&&cok&&r.aktif.includes(u.b)?B_ID[u.b].ad:"";
   h+=`</div><section class="soru" aria-label="Sebepleri ayıran soru"><p class="tur">${q?(q.olc?"Ölçüm":"Kontrol")+(konu?`: ${E(konu)}`:""):"Bu da oluyor mu?"}</p><h3>${E(q?doldur(q.s,yb(u)):ad(u.g))}</h3>${q?.n?`<p class="olc">${E(doldur(q.n,yb(u)))}</p>`:""}<div class="cev">${q?q.o.map((o,i)=>`<button data-o="${i}">${E(doldur(o[0],yb(u)))}</button>`).join(""):`<button data-o="0">Evet, oluyor</button><button data-o="1">Hayır</button>`}<button class="at" data-o="">${q?"Atla":"Bilmiyorum"}</button></div>${q?dersBag(u.q):""}<details><summary>Bunu neden soruyor?</summary><p>${q?E(doldur(q.w,yb(u))):"Kalan sebeplerin bir bölümü bu belirtiyi de yapar, bir bölümü yapmaz. Yanıtın listeyi en hızlı ikiye ayırıyor."}</p></details></section><div class="ic">`}
  if(D.turGec&&!son&&turlar(D.sec,D.y,D.kos,r).length)h+=`<button class="duz" data-is="turlar">Toplu kontrollere dön</button>`;
  const sz=ust&&SEMA[ust.z]&&!SEMA_YOK.includes(ust.b)?ust.z:null;
  if(sz){const renk={};for(const [x,[c]] of Object.entries(zinDurum(sz)))renk[x]={s2:"r2",s1:"r1",t:"r0"}[c]||"";h+=`<details class="sb semad" data-c="sema"><summary><span class="ad">${E(SEMA[sz].ad)}: devre şeması ve ölçüm noktaları</span><span class="et">Aç</span></summary><p class="soluk">Kırmızı: şüpheli. Soluk: temize çıktı.</p>${semaCiz(sz,renk)}</details>`}
  if(r.elenen.length)h+=`<details class="gr" data-c="elenen"><summary>Elenenler ve nedenleri<small>${r.elenen.length}</small></summary>${r.elenen.map(x=>{const y=D.y[x.el];return`<div class="el"><b>${E(sebMetin(x).a)}</b>${yerAd(x)?`<small>${E(yerAd(x))}</small>`:""}<p>${E(y&&!y.g?yanMetin(y):"")}</p></div>`}).join("")}</details>`;
  if(D.y.length)h+=`<details class="gr" data-c="yanit"><summary>Yanıtların<small>${D.y.length}</small></summary><ul class="yan">${D.y.map((y,i)=>`<li><b>${E(y.t?TUR[y.t].ad:y.g?ad(y.g):doldur(SORU[y.q].s,yb(y)))}</b>${y.t?E(turMetin(y)):y.o==null?"Atlandı":y.g?["Oluyor","Olmuyor"][y.o]:E(doldur(SORU[y.q].o[y.o][0],yb(y)))}<br><button class="duz" data-sil="${i}">Bu yanıtı sil</button></li>`).join("")}</ul><button class="duz" data-is="temizle">Bütün yanıtları temizle</button></details>`;
  h+=`<h2>Arızayı buldun mu?</h2><button class="ana" data-is="kayit">Deftere kaydet</button>`;
  const gz=[...new Set([...r.obs.filter(o=>o.ana).map(o=>B_ID[o.ana].z),...r.acik.slice(0,2).map(x=>x.z)])].filter(z=>GUVEN[z]).slice(0,4);
  h+=`<h2>Güvenlik</h2>${gz.map(z=>`<p class="soluk" style="margin-bottom:8px">${E(GUVEN[z])}</p>`).join("")}${t.ek.not?`<p class="soluk">${E(t.ek.not)}</p>`:""}</div>`;
  return[bas(r.obs.length===1?r.obs[0].ad:`${r.obs.length} belirti birlikte`,[t.ad,...D.kos.map(k=>KOSUL[k][0])].join(", "),zin),h]},
 mantik(){return[bas("Nasıl çalışır?"),`<div class="ic metin">
  <button class="ana" data-is="semalar">Devre şemalarını aç</button><h2>Belirtiden sebebe gider</h2><p>Sana hangi sistemin bozuk olduğunu sormaz, çünkü aradığın yanıt odur. Fark ettiğin her belirti, onu yapabilecek bütün sebepleri hangi sistemde olursa olsun aynı listeye koyar.</p>
  <h2>Ortak sebep neden öne çıkar?</h2><p>Farlar soluk, marş yavaş ve göstergeler oynuyorsa üç parçanın aynı gün bozulması zayıf olasılıktır. Üçünü birden açıklayan tek bir akü başlığı veya şase daha olasıdır. Bu yüzden bir sebebin puanı, belirtileri ne kadar iyi açıkladığının çarpımıdır. Açıklayamadığı her belirti puanını düşürür.</p>
  <h2>Ne eler, ne düşürür?</h2><p>Bir sebep, belirtilerden birini açıklamıyor diye elenmez. İki arıza bir arada olabilir. Yalnız ölçüm veya açık bir gözlem sebebi eler. Diğer yanıtlar puanı artırır veya azaltır.</p>
  <h2>Neden önce toplu kontrol?</h2><p>Usta sigortaları tek tek düşünmez, kutuyu baştan sona tarar. Uygulama da önce böyle işleri önerir. Her kontrolün kaç adayı elediğine ve ne kadar kolay olduğuna bakıp sıralar. Ölçülen şey elenir, yalnız gözle bakılan geriletilir. Arıza gelip gidiyorsa o an sağlam çıkan bağlantı da kesin elenmez.</p><h2>Sıradaki soru nasıl seçilir?</h2><p>Toplu kontrollerden sonra kalanlar için uygulama her soru için “yanıt ne olursa olsun geriye ne kadar belirsizlik kalır?” diye hesaplar ve belirsizliği en çok azaltan soruyu sorar. Buna bilgi kazancı denir. Gözle bakmak ölçmekten, ölçmek parça sökmekten kolaydır. Yakın durumda kolay olanı seçer.</p>
  <h2>Puanlar tahmindir</h2><p>Başlangıç puanları ölçülmüş istatistik değildir, sık görülen ve kolay kontrol edilen sebebe yüksek verilmiştir. Son sözü ölçüm söyler.</p>
  <h2>Devre bir zincirdir</h2><p>Akım aküden çıkar; sigorta, kumanda, röle, kablo ve soketten geçip lambaya ulaşır, şase üzerinden aküye döner. Tek halka koparsa akım durur. Uygulama her sebebi bu zincirin bir halkasına bağlar.</p>
  <h2>Çalışan parça ortak halkaları aklar</h2><p>Sol uzun far yanmıyor ama sağ yanıyorsa, ikisini birden besleyen röle ve kumanda çalışıyordur. Uygulama onları listeden çıkarır.</p>
  <h2>Sensörde dört tip vardır</h2><p>Anahtar yalnız açık veya kapalıdır. Direnç tipi, ölçtüğü değere göre direncini değiştirir. Üç uçlu sensör beslenir ve ölçtüğünü voltaj olarak verir. Darbe sensörü ise önünden geçen dişleri sayar. Tipini bilirsen neyi ölçeceğini de bilirsin.</p>
  <h2>Emniyet devresi neden durdurur?</h2><p>Emniyet devresi, kablosu koptuğunda makineyi durduracak şekilde kurulur. Bu yüzden basit bir temassızlık bütün makineyi durdurabilir. Uygulama hiçbir adımda köprüleme istemez, anahtarı giriş ve çıkış gerilimiyle sınar.</p>
  <h2>CAN hattı nasıl ölçülür?</h2><p>Üniteler iki tel üzerinden konuşur. Hattın iki ucunda birer 120 Ω direnç bulunur, paralel oldukları için ölçü aleti 60 Ω gösterir. 120 Ω bir direncin eksik olduğunu, çok düşük değer tellerin birbirine değdiğini anlatır. Tek ölçüm bu yüzden çok şey söyler.</p>
  <h2>Ölçüm devreyi ikiye böler</h2><p>Zincirin ortasında gerilim varsa arıza ondan sonradır, yoksa öncedir. Her doğru ölçüm şüphelilerin yaklaşık yarısını eler. Bu yüzden parça değiştirerek denemekten hızlıdır.</p>
  <h2>Gerilim kaybı neden ölçülür?</h2><p>Paslı bir bağlantı dirençtir. Akım geçerken gerilimin bir kısmı orada kaybolur (V = I × R). Akım yoksa kayıp da görünmez. Bu yüzden ölçümler lamba yanarken veya marşa basılırken yapılır.</p>
  <h2>Sınırı</h2><p>Belirtiler tek sebeple açıklanamıyorsa uygulama ayrı arızalar gösterir. Aynı anda ikiden çok arıza varsa sonuç güvenilir olmayabilir. Verilen volt değerleri genel değerlerdir. Aracının servis kitabındaki değer farklıysa onu kullan.</p>
  <h2>İnternetsiz çalışma ve güncelleme</h2><p>Bütün belirti ve sebepler uygulamanın içindedir, sunucuya bir şey gönderilmez. Seçimlerin ve arıza defterin yalnız bu telefonda saklanır.</p><p class="soluk">Sürüm ${E(SURUM)}</p></div>`]}
};
// --- toplu kontroller
const turMetin=y=>y.k?`Kusur burada bulundu: ${kayitAd({...KIMLIK[y.k],k:y.k})}.`:y.kod?`Arıza kodu gösteriyor: ${parcaAd(y.kod)}.`:TUR[y.t].s[y.o][2];
const parcaAd=b=>{const p=B_ID[b].par;return p.Sensor||p.Parca||p.parca||B_ID[b].ad};
const turKart=(tl,isr,r)=>!tl.length?"":`<h2>Önce toplu kontroller</h2><p class="soluk">${r.acik.length} aday var. Bunlar tek seferde çok adayı eler. Yaptıklarını işaretle, yapmadığını boş bırak.</p>${tl.map(x=>{const T=TUR[x.t],m=isr.find(y=>y.t===x.t),bl=turBulAday(x.t,r.acik).slice(0,12),kd=T.kod?kodAday(r.acik):[];
 return`<div class="turk"><h3>${E(T.ad)}</h3><p class="soluk">${x.el?`${T.parca?"En çok ":""}${x.el} adayı eler`:""}${x.el&&x.az?", ":""}${x.az?`${x.az} adayı geriletir`:""}. ${E(T.alet)}.</p>${x.pb?`<p class="soluk">Bakılacak: ${E(x.pb.map(b=>B_ID[b].ad).join(", "))}</p>`:""}<details data-c="tn-${x.t}"><summary>Nasıl yapılır?</summary><ol>${T.nasil.map(n=>`<li>${E(n)}</li>`).join("")}</ol></details><div class="cev">${T.s.map((o,i)=>`<button data-tur-t="${x.t}" data-to="${i}" aria-pressed="${m?.o===i}">${E(o[0])}</button>`).join("")}${bl.length||kd.length?`<button data-bul="${x.t}" aria-expanded="${D.tb===x.t}">${T.kod?"Kod var":"Kusur buldum"}</button>`:""}</div>${D.tb===x.t?`<div class="bul"><p>${T.kod?"Kod hangisini gösteriyor?":"Ne buldun?"}</p>${kd.map(b=>`<button class="sec" data-kod="${b}">${E(parcaAd(b))}</button>`).join("")}${bl.map(h=>`<button class="sec" data-kusur="${E(h.k)}">${E(kayitAd(h))}</button>`).join("")}<p class="soluk">Bulduğun şey burada yoksa önce onu onar ve belirtiyi yeniden dene.</p></div>`:""}</div>`}).join("")}`;
const gorunur=o=>{const t=turBul(D.tur);if(t.ek.marsYok&&(!o.ana||(B_ID[o.ana].z!=="lamba"&&o.ana!=="yuk-yanlis")))return false;return!t.p||o.kim.some(k=>t.et.includes(k))};
const secAd=()=>D.sec.length===1?GOZLEM[D.sec[0]].ad:`${D.sec.length} belirti seçili`;
const gsira=t=>t.p==="dorse"?"rfbimhedsak":t.et?.includes("akulu")?"amhbeidsfrk":"mhbeidsrfak";
function listele(){const t=turBul(D.tur),kel=sade(D.ara||"").split(/\s+/).filter(Boolean),tum=Object.values(GOZLEM);
 const uygun=o=>gorunur(o)||(D.hepsi&&t.p!=="dorse"&&!t.ek.marsYok),bul=o=>{const m=sade(o.ad+" "+(o.ara||"")+" "+(o.g==="i"?"lamba ışık":""));return kel.every(k=>m.includes(k))};
 const l=tum.filter(o=>uygun(o)&&(o.id==="genel"||bul(o))),bos=kel.length&&!l.some(o=>o.id!=="genel"),baska=bos?tum.filter(o=>o.id!=="genel"&&!uygun(o)&&bul(o)):[];
 const dug=o=>`<button class="sec isr" data-goz="${o.id}" aria-pressed="${D.sec.includes(o.id)}">${E(o.g==="k"&&!kel.length?GOZ_AD[o.id]:o.ad)}</button>`;
 const altli=x=>{let g="";return x.map(o=>{const b=o.ana&&B_ID[o.ana],y=o.g==="i"&&b&&b.grup!==g?`<h3 class="ara">${E(g=b.grup)}</h3>`:"";return y+dug(o)}).join("")};
 $("#liste").innerHTML=(bos?`<p class="soluk" style="margin-top:14px">${baska.length?"Bu tür için listede yok. Diğer türlerde şunlar var:":"Bu sözcüklerle belirti bulunamadı. Daha kısa yaz veya başka bir belirtiyle başla."}</p>${baska.map(dug).join("")}`:"")
  +[...gsira(t)].map(g=>{const x=l.filter(o=>o.g===g),n=x.filter(o=>D.sec.includes(o.id)).length;if(!x.length)return"";return kel.length?`<h2>${E(GRUP[g])}</h2>${x.map(dug).join("")}`:`<details class="gr" data-g="${g}"${D.acik===g||l.length<15?" open":""}><summary>${E(GRUP[g])}<small>${n?`${n} seçili`:x.length}</small></summary>${altli(x)}</details>`}).join("")
  +(t.p&&!D.hepsi&&t.p!=="dorse"&&!t.ek.marsYok?`<button class="duz" data-is="hepsi" style="margin-top:14px">Bütün belirtileri göster</button>`:"");
 $("#secili").innerHTML=D.sec.length?`<div class="sc">${D.sec.map(s=>`<button data-goz="${s}" aria-label="${E(GOZLEM[s].ad)} seçimini kaldır">${E(GOZLEM[s].ad)} ✕</button>`).join("")}</div><button class="ana" data-is="zaman">${D.sec.length} belirtiyle devam et</button>`:""}
function ciz(yeni){const acik=[...document.querySelectorAll("details[open][data-c]")].map(e=>e.dataset.c),[b,g]=EKRAN[D.ekran]();
 $("header").innerHTML=b;$("main").innerHTML=g;if(D.ekran==="belirti")listele();
 if(yeni){scrollTo(0,0);$("h1").focus({preventScroll:true})}else for(const c of acik)[...document.querySelectorAll("details[data-c]")].find(e=>e.dataset.c===c)?.setAttribute("open","");
 kaydet()}
/*EKLER*/
const IS={geri,dersler:()=>git({ekran:"dersler"}),kod:()=>git({kOnce:D.ekran,ekran:"kod"}),defter:()=>git({dOnce:D.ekran,ekran:"defter"}),semalar:()=>git({ekran:"semalar"}),kayit:()=>git({ekran:"kayit"}),paylas,mantik:()=>git({onceki:D.ekran,ekran:"mantik"}),hepsi:()=>{D.hepsi=true;listele();kaydet()},zaman:()=>git({ekran:"zaman"}),teshis:()=>git({ekran:"teshis",geldi:"zaman",devam:false,turGec:false,tt:[],tb:null}),ekle:()=>git({ekran:"belirti",ara:""}),turGec:()=>{D.turGec=true;D.tt=[];ciz(true)},turlar:()=>{D.turGec=false;ciz(true)},turUygula:()=>{D.y.push(...D.tt);D.tt=[];D.tb=null;ciz(true)},devam:()=>{D.devam=true;ciz(true)},temizle:()=>{D.y=[];D.devam=false;ciz(true)}};
document.addEventListener("click",ev=>{const n=ev.target.closest("button");if(!n)return;const d=n.dataset;
 const ayni=s=>{const y=scrollY;ciz();scrollTo(0,y);document.querySelector(s)?.focus({preventScroll:true})},aktif=()=>hesapla(D.sec,D.y,D.kos).aktif;
 if(d.is)IS[d.is]?.();
 else if(d.turT){const v=(D.tt||[]).find(y=>y.t===d.turT);D.tt=(D.tt||[]).filter(y=>y.t!==d.turT);if(v?.o!==+d.to)D.tt.push({t:d.turT,o:+d.to,b:aktif()});ayni(`[data-tur-t="${d.turT}"][data-to="${d.to}"]`)}
 else if(d.bul){D.tb=D.tb===d.bul?null:d.bul;ayni(`[data-bul="${d.bul}"]`)}
 else if(d.kusur||d.kod){D.y.push(...(D.tt||[]).filter(y=>y.t!==D.tb),d.kusur?{t:D.tb,k:d.kusur}:{t:D.tb,kod:d.kod});D.tt=[];D.tb=null;ciz(true)}
 else if(d.grup)git({ekran:"tur",grup:+d.grup});
 else if(d.tur){const t=turBul(d.tur);git({ekran:"belirti",tur:d.tur,sonTur:t.g?d.tur:D.sonTur,grup:t.g?TURLER.indexOf(t.g):D.grup,ara:"",hepsi:false,sec:[],kos:[],y:[],acik:null,devam:false})}
 else if(d.b)git({ekran:"teshis",sec:[d.b],kos:[],y:[],devam:false,turGec:false,tt:[],tb:null,geldi:D.ekran});
 else if(d.goz){const v=D.sec.includes(d.goz);D.sec=v?D.sec.filter(x=>x!==d.goz):[...D.sec,d.goz];D.devam=false;const x=scrollY;listele();scrollTo(0,x);(document.querySelector(`#liste [data-goz="${d.goz}"]`)||$("#ara")).focus({preventScroll:true});kaydet()}
 else if(d.kos){D.kos=D.kos.includes(d.kos)?D.kos.filter(x=>x!==d.kos):d.kos==="surekli"?["surekli"]:[...D.kos.filter(x=>x!=="surekli"),d.kos];ciz();$(`[data-kos="${d.kos}"]`).focus({preventScroll:true})}
 else if(d.cikar){if(D.sec.length<2)return git({ekran:"belirti",ara:""});D.sec=D.sec.filter(x=>x!==d.cikar);D.devam=false;ciz()}
 else if(d.ders)git({dersOnce:D.ekran,ekran:"ders",ders:d.ders});
 else if(d.ksil){if(!n.dataset.emin){n.dataset.emin=1;n.textContent="Silmek için bir daha dokun";return}const l=defterOku();l.splice(+d.ksil,1);defterYaz(l);ciz()}
 else if(d.sil){D.y.splice(+d.sil,1);ciz()}
 else if("o" in d){D.y.push({...soruAl(),o:d.o===""?null:+d.o});ciz();scrollTo(0,0)}});
const soruAl=()=>{const {v,...q}=siradaki(D.sec,D.y,D.kos,gorunur).soru;return q};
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
