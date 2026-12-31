// Belirtiler. s: {sebep: başlangıç ağırlığı}, q: soruların sırası, kim: hangi tür profilinde öne çıkar, par: soru metnindeki boşluklar
const BELIRTI = [];
const YOL=["yol"], HER=["yol","saha"], ARKA=YOL;
const ekle=(id,ad,grup,z,kim,s,q,par={},ara="")=>BELIRTI.push({id,ad,grup,z,kim,s,q,par,ara});
const S_TEK={ampul:10,sigorta:7,soket:6,sase:5,kablo:3,modul:3,kontrol:2,ortak:1.5,kisa:1};
const Q_TEK=["karsi","komsu","tip","tel","sigorta","yenisig","soketgoz","uc","deneme","sasetest","siguc","surek"];
const S_IKI={sigorta:8,role:6,anahtar:5,kontrol:4,ampul2:3,ortaksase:3,kabloort:3,kisa:1.5};
const Q_IKI=["oburfar","sigorta","yenisig","roleses","roledegis","kumanda","ortakuc","sasekayip"];
const buyuk=t=>t[0].toLocaleUpperCase("tr")+t.slice(1);
// Tek lamba belirtilerini üretir: aynı devre kuralı bütün lambalara uygulanır
function yanli(id,ad,cogul,grup,kim,komsu,iki,ek={}){
 for(const [y,o] of [["sol","sağ"],["sağ","sol"]])
  ekle(`${id}-${y==="sol"?"sol":"sag"}`,`${buyuk(y)} ${ad} yanmıyor`,grup,"lamba",kim,{...S_TEK},Q_TEK,{es:`${buyuk(o)} ${ad}`,komsu,iki:`${id}-iki`,lamba:buyuk(`${y} ${ad}`)},ek.ara);
 const s={...S_IKI,...ek.s}; for(const k of ek.sil||[]) delete s[k];
 ekle(`${id}-iki`,`${cogul} ikisi de yanmıyor`,grup,"lamba",kim,s,ek.q||Q_IKI,{komsu:buyuk(ek.obur||komsu),lamba:cogul,ac:ek.ac||"Lambayı açınca",komut:ek.komut||"Anahtar açıkken",...ek.par},ek.ara);
}
yanli("uzun","uzun far","Uzun farların","Farlar",YOL,"kısa far","",{ara:"uzunlar selektör far",q:["oburfar","selektor","ikaz",...Q_IKI.slice(1)]});
yanli("kisa","kısa far","Kısa farların","Farlar",YOL,"uzun far","",{ara:"kısalar far"});
yanli("onsis","ön sis farı","Ön sis farlarının","Farlar",YOL,"park lambası","",{ara:"sis",s:{sartyok:4},q:["sartkontrol",...Q_IKI]});
yanli("gunduz","gündüz farı","Gündüz farlarının","Farlar",YOL,"park lambası","",{ara:"drl gündüz"});
ekle("far-hic","Farların hiçbiri yanmıyor","Farlar","lamba",YOL,{anahtar:7,sigorta:6,role:6,anabes:4,kontrol:4,ortaksase:4,kabloort:3,kisa:1.5},Q_IKI,{komsu:"Park lambaları",lamba:"Farların",ac:"Farı açınca",komut:"Far anahtarı açıkken"},"uzun kısa far");
ekle("far-soluk-tek","Tek far soluk yanıyor","Farlar","lamba",YOL,{sase:9,soket:8,kablo:3,modul:2},["soketgoz","komsu","sallama","sasetest2"],{komsu:"diğer lambalar"},"zayıf loş kısık");
SORU.sasetest2={s:"Far açıkken farın şase ucu ile akü eksisi arasında kaç volt var?",w:"Sağlam şasede gerilim neredeyse sıfırdır. Görülen gerilim, fara ulaşamayan gerilimdir.",olc:1,ister:["sase"],n:"Soket takılı ve far yanıyor olmalı.",o:[["0,5 V'tan belirgin yüksek",{kalan:["sase"]},"Gerilim şase yolunda kayboluyor."],["Sıfıra yakın",{ele:["sase"]},"Şase sağlam, kayıp artı tarafında."]]};
yanli("park","park lambası","Park lambalarının","Park ve plaka",ARKA,"stop lambası","",{ara:"pozisyon kuyruk lambası",obur:"kısa far"});
ekle("plaka","Plaka lambası yanmıyor","Park ve plaka","lamba",ARKA,{ampul:10,soket:7,sase:5,kablo:3,modul:2,sigorta:2},["arkapark","tip","tel","soketgoz","uc","deneme","sasetest","siguc","surek"],{lamba:"Plaka lambası"});
SORU.arkapark={s:"Arka park lambaları yanıyor mu?",w:"Plaka lambası çoğu araçta park lambasıyla aynı beslemeyi kullanır.",o:[["Yanıyor",{ele:["sigorta"]},"Ortak besleme çalışıyor, arıza plaka lambasının kendi kolunda."],["Onlar da yanmıyor",{git:"park-iki"},"Park devresi birlikte kesilmiş."]]};
ekle("yan-isaret","Yan işaret lambası yanmıyor","Park ve plaka","lamba",ARKA,{ampul:7,soket:7,sase:6,kablo:4,modul:5},["komsu","tip","tel","soketgoz","uc","deneme","sasetest","surek"],{komsu:"diğer yan işaret lambaları",lamba:"Yan işaret lambası"},"yan ikaz marker tepe parmak");
ekle("sinyal-sol-hic","Sol sinyallerin hiçbiri yanmıyor","Sinyal","lamba",YOL,{sinkol:7,kabloort:4,ampul2:3,ortaksase:3,kontrol:4,sigorta:2},["dortlu","sinses","sigorta","ortakuc","sasekayip"],{sinyer:"sol sinyaller",lamba:"Sinyal"},"sol taraf");
ekle("sinyal-sag-hic","Sağ sinyallerin hiçbiri yanmıyor","Sinyal","lamba",YOL,{sinkol:7,kabloort:4,ampul2:3,ortaksase:3,kontrol:4,sigorta:2},["dortlu","sinses","sigorta","ortakuc","sasekayip"],{sinyer:"sağ sinyaller",lamba:"Sinyal"},"sağ taraf");
ekle("sinyal-hepsi","Sinyallerin hiçbiri çalışmıyor","Sinyal","lamba",YOL,{sigorta:8,flasor:8,sinkol:4,dortlu:4,kontrol:3,kisa:1.5},["dortlu","sinses","sigorta","yenisig","flasuc"],{sinyer:"lambalar",lamba:"Sinyal"},"flaşör");
ekle("sinyal-tek","Tek bir sinyal lambası yanmıyor","Sinyal","lamba",ARKA,{ampul:10,soket:7,sase:6,kablo:3,modul:3},["komsu","tip","tel","soketgoz","uc","deneme","sasetest","surek"],{komsu:"park veya stop lambası",lamba:"Sinyal lambası"},"sol sağ arka ön sinyal");
ekle("sinyal-hizli","Sinyal çok hızlı yanıp sönüyor","Sinyal","lamba",ARKA,{ampul:10,yanlisampul:5,soket:4,sase:4,flasor:3},["hepsihizli","ledtak","tel","soketgoz"],{});
ekle("sinyal-sabit","Sinyal yanıyor ama yanıp sönmüyor","Sinyal","lamba",YOL,{flasor:10,yanlisampul:4,kontrol:3},["ledtak","flasdegis"],{},"sabit sürekli");
SORU.flasdegis={s:"Aynı tip sağlam bir flaşörle dene. Düzeldi mi?",w:"Yanıp sönmeyi flaşör sağlar.",o:[["Düzeldi",{kalan:["flasor"]},"Eski flaşör arızalı."],["Değişmedi",{ele:["flasor"]},"Flaşör sağlam."],["Ayrı flaşör yok",{ele:["flasor"],art:["kontrol"]},"Flaşör işini kontrol ünitesi yapıyor."]]};
yanli("stop","stop lambası","Stop lambalarının","Stop ve geri vites",ARKA,"park lambası","",{ara:"fren lambası",sil:["anahtar"],s:{musur:9},ac:"Frene basınca",komut:"Frene basılıyken",q:["oburfar","sigorta","yenisig","pedal","roleses","roledegis","kumanda","ortakuc","sasekayip"],par:{musurtest:"Pedala basılıyken fren müşürünün girişinde ve çıkışında gerilim var mı?"}});
ekle("stop-surekli","Stop lambaları sürekli yanıyor","Stop ve geri vites","lamba",YOL,{musur:10,roleyap:4,artikisa:3,kontrol:2},["musurcek","rolesok"],{musuradi:"Fren müşürünün"},"fren lambası sönmüyor");
yanli("geri","geri vites lambası","Geri vites lambalarının","Stop ve geri vites",ARKA,"park lambası","",{ara:"geri lamba",sil:["anahtar"],s:{gerimus:10},ac:"Geriye takınca",komut:"Geri viteste",q:["oburfar","sigorta","yenisig","pedal","roleses","roledegis","kumanda","ortakuc","sasekayip"],par:{musurtest:"Geri viteste müşürün girişinde ve çıkışında gerilim var mı?"}});
ekle("arka-sis","Arka sis lambası yanmıyor","Stop ve geri vites","lamba",ARKA,{sartyok:6,ampul:6,soket:5,sigorta:4,sase:4,anahtar:4,role:3,kablo:3,modul:3,kontrol:2,kisa:1},["sartkontrol","komsu","tip","tel","sigorta","yenisig","soketgoz","uc","deneme","sasetest","roledegis","siguc","surek"],{komsu:"park lambası",lamba:"Arka sis"},"sis");
ekle("calisma-tek","Tek çalışma lambası yanmıyor","Çalışma ve tepe lambası","lamba",HER,{ampul:9,soket:7,sase:7,modul:5,kablo:4,sigorta:4,titresim:3,kisa:1},["komsu","tip","tel","sigorta","yenisig","soketgoz","uc","deneme","sasetest","siguc","surek"],{komsu:"diğer çalışma lambası",lamba:"Çalışma lambası"},"iş lambası projektör bom far");
ekle("calisma-hepsi","Çalışma lambalarının hiçbiri yanmıyor","Çalışma ve tepe lambası","lamba",HER,{...S_IKI,sigorta:9,role:8},Q_IKI,{komsu:"Kabin lambası veya gösterge ışığı",lamba:"Çalışma lambalarının",ac:"Lambayı açınca",komut:"Anahtar açıkken"},"iş lambası projektör far");
ekle("tepe","Tepe lambası yanmıyor","Çalışma ve tepe lambası","lamba",[...HER],{sigorta:7,ampul:6,modul:6,soket:7,sase:6,anahtar:4,kablo:4,kisa:1.5},["tip","tel","sigorta","yenisig","soketgoz","uc","deneme","sasetest","siguc","surek"],{lamba:"Tepe lambası"},"döner lamba çakar ikaz lambası");
ekle("kabin","Kabin iç lambası yanmıyor","Kabin","lamba",HER,{ampul:9,kapimus:7,sigorta:6,soket:3,sase:3,kablo:2,modul:2,kisa:1},["konum","tip","tel","sigorta","yenisig","uc","deneme","sasetest","surek"],{lamba:"Kabin lambası"},"tavan lambası iç aydınlatma");
ekle("gosterge-isik","Gösterge aydınlatması yanmıyor","Kabin","lamba",HER,{dimmer:8,sigorta:7,ampul:4,kontrol:4,anahtar:3,kisa:1},["dimmerdene","sigorta","yenisig"],{lamba:"Gösterge aydınlatması"},"panel ışığı kadran");
ekle("hepsi-soluk","Bütün lambalar soluk yanıyor","Genel lamba sorunları","lamba",HER,{akuzayif:8,sarjdusuk:7,ortaksase:6},["motorla","aku_motor","sasekayip"],{},"zayıf loş kısık");
ekle("titrek","Lamba titriyor veya gidip geliyor","Genel lamba sorunları","lamba",[...HER,"dorse"],{soket:9,sase:8,kablo:5,titresim:4,modul:2},["sallama","soketgoz","sasekayiptek"],{},"yanıp sönüyor temassızlık kesik");
SORU.sasekayiptek={...SORU.sasetest2,s:"Lamba yanarken şase ucu ile akü eksisi arasında kaç volt var?",n:"Titreme sürerken ölç, değer oynuyorsa yüksek say."};
ekle("karisik","Yanlış lamba yanıyor (örneğin frende sinyal yanıyor)","Genel lamba sorunları","lamba",YOL,{sase:10,artikisa:4,yanlisampul:4,soket:3},["sasekarisik","ledtak","soketgoz"],{},"karışık şase kaçağı ters");
SORU.sasekarisik={s:"Lambanın gövdesini kısa bir kabloyla sağlam şaseye bağla. Düzeldi mi?",w:"Şasesi kopan lambada akım, dönüş yolu bulmak için başka lambaların içinden geçer. Ek kablo bu dönüş yolunu tamamlar.",n:"Yalnız şase tarafını bağla, kabloyu artı uca değdirme.",o:[["Düzeldi",{kalan:["sase"]},"Ek şase sorunu giderdi."],["Değişmedi",{ele:["sase"]},"Şase sağlam."]]};
ekle("sigorta-atiyor","Lamba sigortası sürekli atıyor","Genel lamba sorunları","lamba",HER,{kisa:10,parcakisa:6,asiriyuk:4},["neanda","ekyuk","parcasok"],{},"sigorta yakıyor");
ekle("ampul-sik","Ampuller sık yanıyor","Genel lamba sorunları","lamba",HER,{sarjyuksek:8,titresim:7,yanlisampul:4,soket:3},["aku_motor","ledtak","soketgoz","sallama"],{},"ampul dayanmıyor patlıyor");
ekle("sonmuyor","Lamba kapatınca sönmüyor","Genel lamba sorunları","lamba",HER,{roleyap:8,anahtar:6,artikisa:4,kontrol:3},["rolesok","musurcek"],{musuradi:"Lamba anahtarının"},"kontak kapalı sürekli yanıyor");
ekle("genel","Başka bir elektrikli parça çalışmıyor","Listede yoksa","lamba",[...HER,"dorse"],{sigorta:9,soket:6,parca:6,sase:5,role:5,anahtar:4,kablo:4,kontrol:2,kisa:1.5},["sigorta","yenisig","roleses","roledegis","soketgoz","uc","sasetest","siguc","surek"],{lamba:"Parçanın",ac:"Parçayı çalıştırınca"},"korna silecek kalorifer fan pompa motor listede yok diğer genel");
// --- dorse
const S_DHIC={fis:9,cekici:8,dsase:7,dkablo:4}, S_DISLEV={fis:8,cekici:7,dkablo:5,ampul2:3};
ekle("dorse-hic","Dorsede hiçbir lamba yanmıyor","Dorse geneli","dorse",["kam","dorse"],S_DHIC,["digerdorse","spiral","fisuc","dsaseolc","kutu"],{},"römork treyler");
ekle("dorse-islev","Dorsede tek işlev iki tarafta da yok","Dorse geneli","dorse",["kam","dorse"],S_DISLEV,["cekiciislev","digerdorse","spiral","fisuc","kutu"],{},"römork stop park sinyal geri treyler");
SORU.cekiciislev={s:"Aynı işlev çekicinin kendi lambalarında çalışıyor mu?",w:"Çekici ve dorse aynı komutu kullanır, sigortaları ayrı olabilir.",o:[["Çalışıyor",{azal:["cekici"]},"Komut var. Çekicinin yalnız dorse çıkışı şüpheli kalır."],["Orada da yok",{kalan:["cekici"]},"Arıza dorsede değil. Çekicinin o lamba belirtisinden devam et."]]};
ekle("dorse-tek","Dorsede tek lamba yanmıyor","Dorse geneli","dorse",["kam","dorse"],{ampul:9,soket:7,sase:6,dkablo:5,modul:5,fis:2},["dkarsi","komsu","tip","tel","soketgoz","uc","deneme","sasetest","spiral","kutu"],{komsu:"diğer lamba",lamba:"Dorse lambası"},"römork treyler sol sağ stop park sinyal geri sis plaka yan işaret");
ekle("dorse-karisik","Dorse lambaları soluk veya karışık yanıyor","Dorse geneli","dorse",["kam","dorse"],{dsase:10,fis:6,ddagitim:4,sase:3},["dsaseolc","spiral","digerdorse","kutu"],{},"römork treyler şase");
ekle("dorse-sigorta","Dorseyi takınca çekicinin sigortası atıyor","Dorse geneli","dorse",["kam","dorse"],{dkisa:9,fis:6,kisa:2},["dcek","spiraltek"],{},"römork treyler kısa devre");
SORU.dkarsi={s:"Dorsenin diğer tarafındaki aynı lamba yanıyor mu?",w:"Diğer taraf çalışıyorsa çekici ve ortak şase çalışıyordur.",o:[["Yanıyor",{azal:["fis"]},"Diğer taraf çalıştığı için fiş daha az olası. Park ve sinyalde iki tarafın pini ayrıdır, bu yüzden elenmedi."],["O da yanmıyor",{git:"dorse-islev"},"İşlev iki tarafta da yok."],["Bu lambadan bir tane var",{},""]]};
// --- marş
const MARS="Marş", G=(id,ad,s,q,ara)=>ekle(id,ad,MARS,"mars",HER,s,q,{},ara);
G("mars-ses-yok","Marşa basınca hiç ses yok",{akubos:8,kutup:7,emniyet:7,salter:6,kontak:4,mrole:4,msigorta:3,kablo50:3,ecu:3,solenoid:3,motorsase:2},["gosterge","kararma","emniyetdene","kilit","akuolc","msigortabak","mroledegis","uc50","kutupolc","eksikayip","solcikis","cikis50","rolebob"],"marş basmıyor çalışmıyor tepki yok");
G("mars-tik","Tek tık sesi geliyor, marş dönmüyor",{akubos:8,kutup:7,solenoid:6,marsmot:5,anakablo:4,motorsase:4,sikisik:2},["kararma","akuolc","takviye","kutupolc","artikayip","eksikayip","solcikis","elle"],"marş basmıyor tak sesi");
G("mars-tikirti","Hızlı tıkırtı geliyor, marş dönmüyor",{akubos:10,kutup:7,motorsase:3,salter:2,solenoid:2},["akuolc","takviye","kutupolc","eksikayip"],"tık tık tık marş basmıyor");
G("mars-yavas","Marş yavaş dönüyor",{akubos:9,kutup:7,motorsase:5,marsmot:5,anakablo:4,sarjdusuk:3,kalin:3},["soguk","akuolc","takviye","kutupolc","artikayip","eksikayip"],"ağır zor çeviriyor");
G("mars-doner","Marş dönüyor ama motor çalışmıyor",{yakit:8,stopsel:6,acil:4,krank:4,ecu:4,ecubes:4,onisit:3},["acilbak","kilit","soguk","duman","pompa","arizalamba","devir","stopuc"],"motor almıyor çalışmıyor");
G("mars-bosa","Marş motoru boşa dönüyor, motoru çevirmiyor",{disli:10,volan:5},["kavrama","sokbak"],"vınlıyor sıyırıyor bendiks");
G("mars-birakmiyor","Anahtarı bırakınca marş durmuyor",{solyap:7,mroleyap:6,kontak:5,disli:3,komutkisa:2},["rolecek","kablo50cek","anahtarcek"],"marş takılı kaldı");
G("mars-bazen","Marş bazen basıyor, bazen basmıyor",{kutup:8,emniyet:6,solenoid:6,marsmot:6,kontak:4,mrole:4,kablo50:4,motorsase:4,akubos:3},["tikvarmi","emniyetdene","vurma","mroledegis","kutupolc","eksikayip","uc50"],"kararsız ara sıra");
G("mars-sicak","Motor sıcakken marş basmıyor",{marsmot:8,solenoid:7,kutup:4,motorsase:4,anakablo:4,kablo50:4},["tikvarmi","uc50","artikayip","eksikayip","solcikis"],"ısınınca");
// --- şarj
const SG=(id,ad,s,q,ara)=>ekle(id,ad,"Şarj","sarj",HER,s,q,{},ara);
SG("sarj-lamba","Motor çalışırken şarj lambası yanıyor",{kayis:8,regulator:7,alternator:7,bplus:3,sarjsig:3,dkisad:3,sarjsase:2},["kayisbak","sarjolc","bolc","sarjsaseolc","acolc","dplus"],"akü lambası ikaz");
SG("aku-bosaliyor","Akü sürekli boşalıyor",{akubozuk:8,kacak:7,alternator:5,kayis:4,regulator:4,kisatur:4,bplus:3,ikazdev:2,sarjsig:2,dengesiz:3},["bekleme","kayisbak","lambakontak","sarjolc","bolc","ikiaku","kacakolc","acolc","akutest"],"sabah basmıyor akü bitiyor");
SG("sarj-dusuk","Şarj voltajı düşük",{kayis:7,regulator:7,alternator:7,bplus:5,sarjsase:4,ikazdev:3,sarjsig:3,kisatur:3,gosterge:2,akubozuk:2},["gostergekars","kayisbak","lambakontak","bolc","sarjsaseolc","acolc","devirle"],"az şarj ediyor voltmetre");
SG("sarj-yuksek","Şarj voltajı yüksek veya akü kaynıyor",{regulator:10,sens:4,akubozuk:4,sarjsase:3,dengesiz:3,gosterge:1.5},["gostergekars","sarjolc","devirle","sarjsaseolc","ikiaku","akutest"],"fazla şarj su kaybediyor koku");
SG("sarj-lamba-yok","Kontak açıkken şarj lambası hiç yanmıyor",{ikazdev:10,regulator:4,alternator:2},["ikazsase"],"akü lambası sönük");
SORU.ikazsase={s:"Motor durmuş, kontak açıkken D+ kablosunu alternatörden ayırıp ucunu şaseye değdir. Lamba yandı mı?",w:"Eski tip lambalı devrede şase, lambanın dönüş yoludur. Lamba yanarsa kablo ve lamba sağlamdır.",n:"Yalnız ince D+ kablosu için geçerlidir. Kalın B+ kablosunu asla şaseye değdirme. Alternatörü kontrol ünitesi veya veri hattı yönetiyorsa bu testi yapma, “Atla” seç.",o:[["Yandı",{ele:["ikazdev"]},"Lamba ve kablo sağlam, arıza alternatörün içinde."],["Yanmadı",{kalan:["ikazdev"]},"Lamba, sigorta veya kablo kopuk."]]};
SG("sarj-oynak","Voltaj oynuyor, farlar bir parlak bir soluk",{regulator:8,kutup:6,bplus:5,kayis:5,sarjsase:5,alternator:4,gosterge:2},["gostergekars","kayisbak","kutupgev","bolc","sarjsaseolc","devirle","acolc"],"dalgalanıyor titriyor");
SORU.kutupgev={s:"Motor durmuşken akü başlıklarını elle oynat. Gevşek veya oksitli mi?",w:"Gevşek kutup, şarjı kesip yeniden bağlar.",ister:["kutup"],n:"Motor çalışırken kutup başını oynatma.",o:[["Gevşek veya oksitli",{cok:["kutup"]},"Temas kesilip geliyor olabilir."],["Sıkı ve temiz",{ele:["kutup"]},"Kutup başları sağlam."]]};
SG("sarj-ses","Alternatör tarafından ses veya yanık kokusu geliyor",{kayis:9,rulman:7,alternator:3},["sesne","kayisbak","kasnak"],"cırlıyor ötüyor uğultu");
SG("aku-dengesiz","24 V sistemde akülerden biri boşalıyor veya kaynıyor",{dengesiz:9,tekaku:6,akubozuk:6},["ikiaku","ortauc","akutest"],"seri iki akü");
