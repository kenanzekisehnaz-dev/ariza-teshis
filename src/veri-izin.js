// EMNİYET BAĞLANTI HARİTASI
// Bir işlev (damper, PTO, marş...) ancak şartları tamamsa çalışır. Ünite şartı kendisi görmez, sensöre sorar.
// Yeni bağlantı eklemek için ISLEV satırına, yeni şart için SART'a tek kayıt yazmak yeter. Sebepler, sorular, zincir çizimi ve ölçüm tarifi buradan türer.
// SART: ad şartın kendisi, sen bildiren parça, iki sınanacak iki konum, oyn yeniden deneme yolu, gor aletsiz ipucu, kim hangi türlerde aranır (yoksa hepsi)
//       var: sensör başka yerde zaten tanımlı sebeptir. ayni: aynı parça başka bölümde başka adla geçer.
const SART={
 notr:{ad:"Vites boşta",sen:"Boş vites (N) sensörü",iki:"vites boştayken ve vitesteyken",yap:"yardımcın vitesi boşa alıp takıyor",oyn:"Vitesi birkaç kez takıp boşa al",gor:["Vites boştayken ekranda N veya boş vites işareti var mı?","Yok, eskiden vardı"],yok:"Bu araçta böyle bir sensör yok",risk:"araç vitesteyken marş basabilir veya PTO girebilir",goz:{"n-yok":1}},
 park:{ad:"Park freni çekili",sen:"Park freni müşürü",iki:"el freni çekiliyken ve bırakılmışken",yap:"tekerlekler takozlu, yardımcın el frenini çekip bırakıyor",gor:["El freni çekiliyken paneldeki park freni ikazı yanıyor mu?","Yanmıyor"],yok:"Bu araçta böyle bir müşür yok",risk:"fren bırakılmışken makine çalışabilir",goz:{"park-yok":1}},
 debriyaj:{ad:"Debriyaja basılı",sen:"Debriyaj pedalı anahtarı",iki:"pedala basılıyken ve bırakılmışken",yap:"yardımcın pedala basıp bırakıyor",oyn:"Debriyaj pedalına birkaç kez sonuna kadar bas",yok:"Debriyaj pedalı yok",risk:"araç vitesteyken marş basabilir",kim:["kam"]},
 kilit:{ad:"Hidrolik kilit kolu doğru konumda",sen:"Kilit kolu anahtarı",iki:"kol kilitliyken ve açıkken",yap:"kilit kolu bir kapalı, bir açık",oyn:"Hidrolik kilit kolunu birkaç kez tam kilitleyip aç",yok:"Kilit kolu yok",risk:"kola değince makine hareket edebilir",kim:["is","ust"],ayni:"eanahtar|Kilit kolu anahtarı"},
 koltuk:{ad:"Koltukta oturuluyor, kapı kapalı",sen:"Koltuk veya kapı anahtarı",iki:"koltukta oturulurken ve kalkınca",yap:"yardımcın oturup kalkıyor",oyn:"Koltukta öne arkaya kay, kapıyı yeniden kapat",gor:["Oturduğun halde koltuk veya kapı ikazı yanıyor mu?","Yanıyor"],ters:1,yok:"Koltuk veya kapı anahtarı yok",risk:"kabinde kimse yokken makine hareket edebilir",kim:["is","akulu","ust"],ayni:"eanahtar|Koltuk veya kapı anahtarı"},
 yon:{ad:"Yön kolu boşta açılmış",sen:"Yön kolu anahtarı",iki:"",yap:"",gor:["Yön kolu boştayken ekranda ileri veya geri işareti yanıyor mu?","Yanıyor"],ters:1,yok:"Yön kolu yok",risk:"makine kendiliğinden yürüyebilir",kim:["akulu"]},
 kasa:{ad:"Kasa tam inmiş",sen:"Kasa indi müşürü",iki:"",yap:"",gor:["Kasa tam inmişken müşürün önü temiz, boşluğu doğru ve ikazı sönük mü?","Kirli, uzak veya ikaz yanıyor"],yok:"Kasa müşürü yok",risk:"kasa kalkıkken araç hızlanabilir",kim:["ustyapi"]},
 ayak:{ad:"Ayaklar açık, kapaklar kapalı",sen:"Ayak veya kapak anahtarı",iki:"",yap:"",gor:["Ekrandaki ayak ve kapak işaretleri gerçek durumla uyuşuyor mu?","Biri uyuşmuyor"],yok:"Ayak veya kapak anahtarı yok",risk:"makine devrilebilir",kim:["ustyapi","kal"]},
 egim:{ad:"Makine düz duruyor",sen:"Eğim sensörü",var:"sensor|eğim sensörü",kim:["kal"]},
 acil:{ad:"Bütün acil stoplar bırakılmış",sen:"Acil stop düğmesi",var:"acilkontak",q:["eacilolc"],kim:["is","ust","ustyapi","kal","akulu"]},
 fren:{ad:"Fren pedalına basılı",sen:"Fren lambası müşürü",var:"musur",q:["stopyak"]},
 hava:{ad:"Hava basıncı tam",sen:"Hava basıncının kendisi",var:"havadusuk",kim:["kam","ust","ustyapi"]},
 hiz:{ad:"Araç duruyor veya yavaş",sen:"Hız sensörü",var:"sensor|hız sensörü"},
 teker:{ad:"Tekerlek kaymıyor, ABS devrede değil",sen:"Tekerlek hız sensörü",var:"tsensor"},
 gaz:{ad:"Gaz pedalı bırakılmış",sen:"Gaz pedalı sensörü"},
 sicak:{ad:"Sıcaklık sınırın içinde",sen:"Sıcaklık sensörü"}};
// ISLEV: işlev adı, belirtileri, şartları. "notr6?" = nötr şartı, ağırlık 6, "?" bazı araçlarda var, "*" kaynakla doğrulanmadı.
// eksik: "şart gerçekten sağlanmamış" sebebi. unite: izin veren. is: işi yapan parçalar. once: bu işlevden önce çalışması gereken işlev. sonra: üretilen sorular hangi sorudan sonra gelsin.
const ISLEV={
 mars:{ad:"Marş",b:["mars-ses-yok","mars-bazen"],sart:"notr4? debriyaj4? kilit3? park2?* koltuk1?* acil2?",eksik:"emniyet",unite:"Marş rölesi, immobilizer veya motor ünitesi",is:"Marş motoru",sonra:"emniyetdene"},
 pto:{ad:"PTO (güç çıkışı)",b:["pto"],sart:"notr6? park5? debriyaj4? hiz3? hava3?",eksik:"psart",unite:"PTO rölesi, şanzıman veya gövde ünitesi",uk:3,is:"PTO valfi",sonra:"psartbak",metin:1},
 damper:{ad:"Damper",b:["damper"],sart:"notr6? park4? debriyaj2? kasa3?* hava3?",eksik:"psart",unite:"PTO veya damper izin rölesi",uk:3,is:"Damper valfi, pompa ve silindir",once:"pto",sonra:"psartbak",metin:1},
 ustyapi:{ad:"Üst yapı (mikser, pompa, çöp presi, vinç)",b:["ust-yok"],sart:"notr5? park4? debriyaj2? ayak3?* acil5",eksik:"psart",unite:"Üst yapı kumanda kutusu",is:"Üst yapı valfleri ve pompası",once:"pto",sonra:"psartbak",metin:1},
 usthareket:{ad:"Vinç, bom veya kapak hareketi",b:["ust-tek"],sart:"ayak6?* egim3?",eksik:"psart",unite:"Üst yapı emniyet ünitesi",uk:3,is:"O hareketin valfi",sonra:"psartbak",metin:1},
 hidrolik:{ad:"Hidrolik ve platform hareketi",b:["emn-hidrolik"],sart:"kilit8 koltuk4?* acil2 ayak3?* egim3?",eksik:"esart",unite:"Emniyet rölesi veya ünitesi",is:"Pilot kesme valfi ve pilot basıncı",sonra:"kilitdene"},
 yuruyus:{ad:"Yürüyüş ve park freninin çözülmesi",b:["emn-park"],sart:"koltuk4?* kilit3?*",eksik:"esart",unite:"Emniyet rölesi veya ünitesi",is:"Park freni valfi ve basıncı",sonra:"parkbas"},
 vites:{ad:"Vites geçişi",b:["vites"],sart:"fren3?* notr2?* hava5",eksik:"vsart",unite:"Şanzıman ünitesi",is:"Vites valfi veya aktüatörü",sonra:"vsartbak"},
 difkilit:{ad:"Diferansiyel kilidi",b:["dif-kilidi"],sart:"hiz2?* hava5",eksik:"psart",unite:"Kilit düğmesi veya ünitesi",is:"Kilit valfi ve hava silindiri",sonra:"psartbak"},
 motorfreni:{ad:"Motor freni",b:["motor-freni"],sart:"debriyaj4? gaz3 teker2 hava3?",eksik:"psart",unite:"Motor kontrol ünitesi",is:"Motor freni valfi",sonra:"psartbak"},
 retarder:{ad:"Retarder",b:["retarder"],sart:"gaz3* teker2 sicak3*",eksik:"psart",unite:"Retarder ünitesi",is:"Retarder valfi veya bobini",sonra:"psartbak"},
 dpf:{ad:"Parçacık filtresi temizleme",b:["dpf"],sart:"notr3? park3?",eksik:"dpfsart",unite:"Motor kontrol ünitesi",is:"Temizleme işlemi",sonra:"dpfsartbak"},
 akuyuru:{ad:"Akülü makinede yürüyüş",b:["ak-yurumuyor","ak-yok"],sart:"koltuk5 yon4 park2?* acil2",eksik:"cemn",unite:"Sürücü (kontrolör)",is:"Yürüyüş motoru",sonra:"cemnbak",olcme:1}};
const SARTK={}, IZIN_ACIKLA={}, IZIN_IST={}, YUV=x=>Math.max(1,Math.round(x*10)/10), KOPRUSUZ="Köprüleme. Ölçerken motor durmuş, araç takozlu, PTO ve damper kumandası kapalı olsun.";
const sartlar=f=>ISLEV[f].sart.split(" ").map(x=>{const [,k,w,b,d]=x.match(/^([a-z]+)(\d+)(\??)(\*?)$/);return{k,w:+w,bazi:!!b,dog:!d,...SART[k]}});
const etkiler=k=>Object.keys(ISLEV).filter(f=>sartlar(f).some(s=>s.k===k)); // bu şart bozulursa hangi işlevler durur
// --- şarttan sebep ve soru türetme
for(const k in SART){const s=SART[k],S="iz_"+k,K="ik_"+k;if(s.var||!s.yok)continue;
 const ad=s.sen,iki=etkiler(k).map(f=>ISLEV[f].ad.replace(/ \(.*/,"")),neden=`Ünite şartı (${s.ad.toLocaleLowerCase("tr")}) kendisi görmez, bu parçanın söylediğine inanır. Bu parçaya bağlı olabilecek işler: ${iki.join(", ")}. Bağlantı araca göre değişir.`;
 yeniSebep(S,`${ad} yanlış bilgi veriyor (arızalı veya ayarsız)`,"Kumanda",`Şart sağlandığı halde sensör bunu bildirmiyorsa izin gelmez. ${neden}`,s.iki?`Çıkışını ${s.iki} ölç, iki değer farklı olmalı.`:s.gor[0],`Önce yerini, kolunu ve ayarını düzelt. Düzelmezse aynı parçayla değiştir. Köprüleme, ${s.risk}.`);
 yeniSebep(K,`${ad}: soketi, kablosu veya beslemesi kötü`,"Kumanda",`Sensör sağlam olsa da bilgisi üniteye ulaşmıyorsa izin gelmez. ${neden}`,"Soketinde pas, su ve gevşek pin ara. Girişinde elektrik olduğunu ölç.","Soketi temizle, kabloyu onar, sigortasına bak. Köprüleme.");
 SARTK[S]=SARTK[K]=s.kim||null;if(s.ayni)IZIN_IST[S]=[s.ayni];
 for(const g in s.goz||{}){(IZIN_ACIKLA[S]??={o:{}}).o[g]=s.goz[g];(IZIN_ACIKLA[K]??={o:{}}).o[g]=s.goz[g]*.7}
 if(s.oyn)yeniSoru("ih_"+k,`${s.oyn}, sonra yeniden dene. Çalıştı mı?`,"Aşınmış veya ayarı kaymış sensör, konumu yenilenince bazen doğru söylemeye başlar.",[["Bu kez çalıştı",{cok:[S],art:[K]},`Konum yenilenince izin geldi, ${ad.toLocaleLowerCase("tr").replace("(n)","(N)")} öne çıktı.`],["Değişmedi",{},"Sensör yine de bozuk olabilir, elenmedi."]],{ister:[S],n:"Araç takozlu, çevresi boş olsun. Denemeden önce PTO, damper veya hareket kumandasını kapat, makine aniden hareket edebilir."});
 if(s.gor){const kotu=[s.gor[1],{cok:[S],art:[K]},"İşaret gerçek durumla uyuşmuyor, sensörün bilgisi yanlış."],iyi=[s.ters||k==="park"?(s.ters?"Yanmıyor":"Yanıyor"):k==="notr"?"Var":k==="ayak"?"Hepsi uyuşuyor":"Evet",{azal:[S,K]},"Sensörün bilgisi doğru görünüyor."];
  yeniSoru("ig_"+k,s.gor[0],"Araç şartı nasıl gördüğünü çoğu zaman panelde gösterir. Aletsiz en hızlı kontrol budur.",[iyi,kotu,["Bu araçta görünmüyor",{},""]],{ister:[S,K]})}
 if(s.iki)yeniSoru("io_"+k,`${ad}: çıkışı ${s.iki} farklı mı?`,"Sağlam anahtar iki konumda farklı sonuç verir. Bu ölçüm, köprülemeden sensörü sınar.",[["Farklı",{ele:[S],azal:[K]},"Sensör konumu doğru bildiriyor."],["Aynı, girişinde elektrik var",{kalan:[S]},"Konum değişti ama sensör bunu bildirmedi."],["Girişinde de elektrik yok",{kalan:[K]},"Sensöre besleme gelmiyor, soketine, kablosuna ve sigortasına bak."],[s.yok,{ele:[S,K]},"Araçta bu izin sensörü yok."]],{olc:1,ister:[S,K],n:KOPRUSUZ+" Sensör elektronikse sinyal telindeki voltajın değişmesine bak."})}
yeniSebep("izinunite","İzin rölesi veya kontrol ünitesi izin vermiyor","Kumanda","Bütün şartları bu parça toplar ve son izni verir. Şartlar ve sensörler sağlamken izin çıkmıyorsa röle, ünitenin beslemesi veya ayarı şüphelidir.","Önce şartları ve sensörleri ele. Sonra işi yapan parçanın soketine komut geliyor mu ölç.","Rölesini aynı numaralı röleyle dene, ünitenin sigorta ve şasesine bak. Üniteyi en son düşün.");
yeniSoru("stopyak","Frene basınca stop lambaları yanıyor mu?","Vites ünitesi frene bastığını çoğunlukla aynı müşürden öğrenir.",[["Yanmıyor",{cok:["musur"]},"Fren bilgisi gelmiyor, vites bu yüzden geçmiyor olabilir."],["Yanıyor",{azal:["musur"]},"Fren müşürü bildiriyor."]],{ister:["musur"]});
// --- işlevden belirtiye bağlama
const HEPSI=Object.keys(SEBEP).filter(k=>/^i[zk]_/.test(k));
for(const z of ["mars","motorlu","akulu","motorsen"])HALKA_EK[z]={...HALKA_EK[z],acilkontak:"Kumanda",...(z==="motorlu"&&{tsensor:"Kumanda"})};
for(const k of HEPSI)HALKA_EK.motorsen[k]="Sensör";
const BEL=id=>BELIRTI.find(b=>b.id===id);
for(const f in ISLEV){const F=ISLEV[f],l=sartlar(f);
 for(const id of F.b){const b=BEL(id),q=[];
  if(F.once){const o=ISLEV[F.once],qi="once_"+F.once;q.push(qi);if(!SORU[qi])yeniSoru(qi,"PTO düğmesine basınca PTO devreye giriyor mu? İkazı yanar, pompanın sesi duyulur.","Üst yapı gücünü PTO'dan alır. Zinciri buradan ikiye bölmek en çok parçayı eler.",[["Girmiyor",{git:F.once,art:HEPSI},`Arıza bir önceki halkada: ${o.ad}. Zincir oradan sürüyor.`],["Giriyor",{azal:HEPSI,art:["pparca","pmek"]},"PTO izni gelmiş, arıza daha çok üst yapı tarafında."],["Araçta PTO yok",{},""]],{degil:F.once,n:"Park freni çekili, araç takozlu olsun. Aracın altına girme."})}
  for(const s of l){const S="iz_"+s.k,K="ik_"+s.k;
   if(!s.yok||s.var){if(!s.var)continue;if(SEBEP[s.var])if(s.var==="havadusuk")continue;else b.s[s.var]??=s.w;else((IZIN_ACIKLA[s.var]??={o:{}}).o[id]=s.w/10);q.push(...s.q||[]);continue}
   // emniyet zincirinde bu anahtar zaten tanımlıysa ikinci kez eklenmez
   if(b.s.eanahtar&&s.ayni==="eanahtar|"+b.par.Eanahtar)continue;b.s[S]=s.w;if(!b.s.ekablo)b.s[K]=YUV(s.w*.5);
   for(const x of F.olcme?["ig_"]:["ig_","ih_","io_"])if(SORU[x+s.k])q.push(x+s.k)}
  if(F.uk)b.s.izinunite=F.uk;
  b.q.splice(b.q.indexOf(F.sonra)+1,0,...q.filter(x=>!b.q.includes(x)));
  if(F.metin){const kesin=l.filter(s=>!s.bazi).map(s=>s.ad.toLocaleLowerCase("tr")),bazi=l.filter(s=>s.bazi).map(s=>s.ad.toLocaleLowerCase("tr")),hepsi=[...F.once?["PTO açık"]:[],...kesin,...bazi];
   Object.assign(b.par,{sarta:`${F.ad.replace(/ \(.*/,"")} için gereken şart eksik`,sartn:`Aranan şartlar: ${hepsi.join(", ")}. Araca göre bir bölümü aranmaz.`,sartk:"Şartları tek tek yerine getir ve yeniden dene.",sartS:`Şunların hepsi tamamken de çalışmıyor mu: ${hepsi.join(", ")}?`,sartIyi:"Evet, yine çalışmıyor",sartKotu:"Biri eksikti, tamamlayınca çalıştı"})}}}
// Şartlar tamamken çalışmıyorsa "şart eksik" elenir, sensörler ve izin ünitesi öne çıkar
SORU.psartbak.o[0]=["{sartIyi}",{ele:["psart"],art:[...HEPSI,"izinunite"]},"Şartlar tamam, izin yine de gelmiyor. Şartı bildiren sensörler şüpheli."];
Object.assign(SEBEP.emniyet,{a:"Marş için güvenlik şartı eksik",o:"Şart sağlanınca basıyorsa arıza yoktur. Emniyeti köprüleme."});
SORU.emniyetdene.o[1]=["Basmadı",{ele:["emniyet"],art:HEPSI},"Şartlar tamam ama marş basmadı. Şartı bildiren sensörlerden biri yanlış söylüyor olabilir."];
for(const q in SORU)if(!/^(emniyetdene|i[ghok]_)/.test(q))for(const o of SORU[q].o)for(const n of ["ele","azal","art","cok"])if(o[1][n]?.includes("emniyet"))o[1][n]=[...o[1][n],...HEPSI,"acilkontak"];
// puc: işi yapan parçaya komut geliyorsa izin verilmiştir
for(const q of ["puc","evalfuc","parkvalfuc"])for(const o of SORU[q].o)if(/^(Akü|Var)/.test(o[0]))o[1].ele=[...o[1].ele||[],...HEPSI,"izinunite"];
Object.assign(BEL("damper").par,{parca:"damper valfi",Parca:"Damper valfi"});
// Diferansiyel kilidinde ikaz müşürü izin vermez, yalnız sonucu bildirir
yeniSebep("difsens","Diferansiyel kilidi ikaz müşürü yanlış bilgi veriyor","Kumanda","İkaz, kilidin gerçekten geçtiğini bu müşürden öğrenir. Müşür bozuksa kilit doğru çalışsa da lamba sönmez veya hiç yanmaz.","Kilit kapalıyken müşürün soketini çek. Lamba sönüyorsa müşür içeride takılı kalmıştır.","Müşürü değiştir.");
yeniSoru("difcek","Kilit kapalıyken ikaz müşürünün soketini çekince lamba sönüyor mu?","Lambayı müşür yakar. Soket çekilince sönerse yolu kapatan müşürdür.",[["Sönüyor",{cok:["difsens"]},"Müşür kilit kapalıyken de geçti diyor."],["Lamba zaten yanmıyor",{},""],["Sönmüyor",{azal:["difsens"]},"Lambayı müşür yakmıyor, kabloya bak."]],{ister:["difsens"],n:"Araç takozlu, motor durmuş olsun. Kilit gerçekten girili kalmış da olabilir, önce düz yolda birkaç metre gidip gel."});
BEL("dif-kilidi").s.difsens=5;BEL("dif-kilidi").q.push("difcek");
