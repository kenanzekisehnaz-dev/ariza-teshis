// Daraltma soruları. Seçenek: [metin, etki, bunun anlamı]
// etki: ele = temize çıkar, kalan = yalnız bunlar kalsın, art/cok = güçlendir, azal = zayıflat, git = başka belirtiye geç
// ister: bu sebeplerden biri hâlâ şüpheliyse sor. olc: ölçüm adımı. Süslü parantezler belirtiden dolar.
const SORU = {
 // --- tek lamba
 karsi:{s:"{es} yanıyor mu?",w:"İki lamba ortak kumandayı ve röleyi kullanır. Biri yanıyorsa ortak parçalar çalışıyordur.",o:[
  ["Yanıyor",{ele:["ortak","cekici"],azal:["dsase"]},"Eş lamba yandığına göre ortak besleme çalışıyor."],
  ["O da yanmıyor",{git:"{iki}"},"İki lamba birden yanmadığı için arıza büyük olasılıkla ortak parçada."]]},
 komsu:{s:"Aynı yerdeki {komsu} yanıyor mu?",w:"Yan yana duran lambalar çoğu zaman aynı soketi ve şaseyi paylaşır.",o:[
  ["Yanıyor",{azal:["sase","dkablo"]},"Aynı yerdeki lamba çalıştığı için ortak şase olasılığı düştü."],
  ["O da yanmıyor",{cok:["sase","soket"],art:["dkablo"],azal:["ampul","sigorta","modul"]},"İki farklı işlev aynı yerde birlikte kesilmiş, ortak soket ve şase öne çıktı."],
  ["Böyle bir lamba yok",{},""]]},
 tip:{s:"Lamba hangi tipte?",w:"Telli ampul gözle kontrol edilir. LED ve ksenonda arada bir elektronik sürücü vardır.",o:[
  ["Telli ampul (halojen)",{ele:["modul"]},"Telli ampulde elektronik sürücü yoktur."],
  ["LED",{ele:["ampul"],art:["modul"]},"LED lambada değişen telli ampul yoktur."],
  ["Ksenon",{art:["modul"]},"Ksenonda ampulün yanında ateşleme ünitesi de bozulabilir."]]},
 tel:{s:"Ampulü söküp teline bak. Nasıl görünüyor?",w:"En sık arıza ve en ucuz kontrol budur.",ister:["ampul"],n:"Lambayı kapat ve soğumasını bekle.",o:[
  ["Tel kopuk veya cam kararmış",{kalan:["ampul"]},"Kopuk tel arızayı doğrudan gösterir."],
  ["Sağlam görünüyor",{azal:["ampul"]},"Tel sağlam görünüyor ama gözle görülmeyen kopukluk olabilir, bu yüzden elenmedi."]]},
 soketgoz:{s:"Soketin durumu nasıl?",w:"Oksit ve erime gözle görülür, ölçü aleti istemez.",ister:["soket"],o:[
  ["Oksitli, erimiş veya gevşek",{cok:["soket"]},"Sokette görünür hasar var."],
  ["Temiz ve sıkı",{azal:["soket"]},"Soket gözle sağlam görünüyor."]]},
 sigorta:{s:"{lamba} sigortası sağlam mı?",w:"Sigorta devrenin başındadır. Durumu, arızanın kısa devre mi kopukluk mu olduğunu söyler.",ister:["sigorta"],o:[
  ["Atmış",{kalan:["sigorta","kisa"]},"Atmış sigorta, devreden fazla akım geçtiğini gösterir."],
  ["Sağlam",{ele:["sigorta","kisa"]},"Sigorta sağlam, kısa devre de olsaydı atardı."]]},
 yenisig:{s:"Aynı amperde yeni sigorta takınca ne oluyor?",w:"Yeni sigorta dayanıyorsa arıza geçiciydi. Hemen atıyorsa devrede kısa devre sürüyor.",ister:["kisa"],sonra:["sigorta",0],o:[
  ["Hemen atıyor",{kalan:["kisa"]},"Yeni sigortanın atması kısa devrenin sürdüğünü gösterir."],
  ["Dayanıyor",{kalan:["sigorta"]},"Yeni sigorta dayandı, devre şu an normal."]]},
 uc:{s:"Lamba açıkken sokette artı uç ile şase ucu arasında kaç volt var?",w:"Bu tek ölçüm devreyi ikiye böler. Gerilim varsa sorun lambada, yoksa lambadan önce veya şasededir.",olc:1,n:"Soket takılıyken, kablonun arkasından ölç. Lamba sökülüyken ölçersen kötü bir bağlantı bile tam voltaj gösterebilir, çünkü akım geçmeyince direnç gerilim düşürmez.",o:[
  ["Akü voltajına yakın",{kalan:["ampul","modul","soket","parca","ampul2"]},"Gerilim ve şase sokete kadar geliyor. Arıza lambada veya soketin temasında."],
  ["Yok veya çok düşük",{ele:["ampul","modul","parca"]},"Lambaya çalışacak gerilim gelmiyor, lamba şüpheli değil."]]},
 deneme:{s:"Sağlam olduğunu bildiğin bir ampulle dene. Yandı mı?",w:"Gerilim sokete kadar geldiği için geriye ampul ile temas kaldı.",ister:["ampul"],o:[
  ["Yandı",{kalan:["ampul"]},"Yeni ampul yandı, eskisi arızalıymış."],
  ["Yine yanmadı",{ele:["ampul"]},"Sağlam ampul de yanmadı, arıza ampulde değil."]]},
 sasetest:{s:"Aynı artı uç ile sağlam bir şase (akü eksisi) arasında kaç volt var?",w:"Ölçü aletinin eksi ucunu değiştirerek şase hattını devreden çıkarırsın. Şimdi gerilim görünüyorsa eksik olan şaseydi.",olc:1,ister:["sase","ortaksase"],o:[
  ["Akü voltajına yakın",{kalan:["sase","soket","ortaksase"]},"Artı geliyor ama lambanın dönüş yolu kopuk."],
  ["Yine yok",{ele:["sase","ortaksase"]},"Artı besleme gelmiyor. Arıza şasede değil, beslemede."]]},
 siguc:{s:"Sigorta takılıyken iki ucunda da gerilim var mı?",w:"Arızanın sigortadan önce mi sonra mı olduğunu ayırır.",olc:1,ister:["kablo","ortak","kontrol","sigorta"],n:"Lamba açık olsun. Ölçü aletinin eksi ucunu sağlam bir şaseye tut.",o:[
  ["İki uçta da var",{ele:["sigorta","kisa"],azal:["ortak","kontrol","anahtar","role","anabes"],art:["kablo","soket"]},"Sigortaya kadar besleme geliyor, arıza sigortadan sonra."],
  ["Yalnız bir uçta var",{kalan:["sigorta","kisa"]},"Gerilim sigortanın içinden geçemiyor, sigorta kopuk."],
  ["Hiçbirinde yok",{ele:["sigorta","kablo","soket","kisa"],art:["ortak","kontrol","anahtar","role"]},"Besleme sigortaya hiç ulaşmıyor, arıza daha önce."],
  ["Bu lambanın ayrı sigortası yok",{ele:["sigorta"],art:["kontrol"]},"Ayrı sigorta yoksa lambayı büyük olasılıkla kontrol ünitesi besliyor."]]},
 surek:{s:"Sigorta çıkışı ile soket arasında süreklilik var mı?",w:"Kablonun içten kopuk olup olmadığını gösterir.",olc:1,ister:["kablo","kabloort"],n:"Akü şalterini kapat, soketi ve sigortayı sök. Direnç kademesi yalnız gerilimsiz devrede kullanılır.",o:[
  ["Var (0 Ω'a yakın)",{ele:["kablo","kabloort"]},"Kablo baştan sona iletken."],
  ["Yok (sonsuz)",{kalan:["kablo","kabloort"]},"Akımın geçeceği iletken yol kopuk."]]},
 // --- iki lamba birden
 oburfar:{s:"{komsu} yanıyor mu?",w:"Başka bir lamba çalışıyorsa akü, ana besleme ve çoğu zaman ortak şase de çalışıyordur.",o:[
  ["Yanıyor",{azal:["ortaksase","anabes"]},"Diğer lamba yandığı için ana besleme ve şase olasılığı düştü."],
  ["O da yanmıyor",{cok:["ortaksase","anabes"],art:["kabloort"],azal:["ampul2","anahtar"]},"Farklı işlevler birlikte kesilmiş, ortak besleme ve şase öne çıktı."],
  ["Böyle bir lamba yok",{},""]]},
 selektor:{s:"Selektör yapınca uzun farlar yanıyor mu?",w:"Selektör çoğu araçta kolun başka bir kontağından geçer ama aynı ampulleri kullanır.",o:[
  ["Yanıyor",{ele:["ampul2","ortaksase"],cok:["anahtar"],azal:["kabloort","sigorta","role","kisa"]},"Selektörde yandığına göre ampuller ve şase sağlam."],
  ["Yanmıyor",{azal:["anahtar"]},"İki ayrı kontak birden çalışmıyor, kolun kendisi daha az olası."]]},
 ikaz:{s:"Göstergede uzun far ikazı yanıyor mu?",w:"İkaz, komutun koldan çıktığını gösterir.",o:[
  ["Yanıyor",{azal:["anahtar","kontrol"],art:["ampul2","role","sigorta"]},"Komut çıkıyor, arıza komuttan sonra."],
  ["Yanmıyor",{art:["anahtar","kontrol","role"],azal:["ampul2","ortaksase"]},"Komut çıkmıyor olabilir."]]},
 roleses:{s:"{ac} röleden tık sesi geliyor mu?",w:"Tık sesi rölenin bobinine komut geldiğini gösterir. Kontağın akım geçirdiğini göstermez.",ister:["role"],n:"Yanında biri varken dinle veya parmağını röleye koy. Bazı araçlarda röle yerine kontrol ünitesi vardır.",o:[
  ["Geliyor",{azal:["anahtar","kontrol","musur","gerimus"]},"Kumanda röleye ulaşıyor. Röle kontağı ve sonrası şüpheli."],
  ["Gelmiyor",{art:["anahtar","kontrol","role","musur","gerimus"],azal:["ampul2","ortaksase","kabloort"]},"Röle çekmiyor. Komut gelmiyor ya da bobin yanık."],
  ["Bu devrede röle yok",{ele:["role"],art:["kontrol"]},"Devrede röle bulunmuyor."]]},
 roledegis:{s:"Röleyi aynı numaralı sağlam bir röleyle değiştir. Düzeldi mi?",w:"Ölçü aleti gerektirmeyen kesin bir testtir.",ister:["role"],n:"Üzerindeki numara ve uç dizilişi aynı olmalı.",o:[
  ["Düzeldi",{kalan:["role"]},"Yeni röleyle çalıştı, eski röle arızalı."],
  ["Değişmedi",{ele:["role"]},"Sağlam röle de sonucu değiştirmedi."]]},
 kumanda:{s:"{komut} rölenin bobin uçlarında (85-86) gerilim var mı?",w:"Bobinde gerilim varsa kumanda işini yapmıştır.",olc:1,ister:["anahtar","kontrol","musur","gerimus"],n:"Röle yuvasından, iki bobin ucu arasında ölç. Röle yoksa kumandanın çıkış ucunu ölç.",o:[
  ["Var",{ele:["anahtar","kontrol","musur","gerimus"]},"Komut geliyor, kumanda tarafı çalışıyor."],
  ["Yok",{ele:["role","kabloort","ortaksase","ampul2"]},"Komut gelmiyor. Arıza röleden önce."]]},
 ortakuc:{s:"Lamba soketinde artı uç ile sağlam şase arasında gerilim var mı?",w:"Beslemenin lambaya ulaşıp ulaşmadığını gösterir.",olc:1,ister:["ampul2","ortaksase","kabloort"],n:"Lamba açık konumda olsun. Ölçü aletinin eksi ucunu akü eksisine tut.",o:[
  ["Var",{kalan:["ampul2","ortaksase","modul"]},"Besleme lambaya kadar geliyor. Geriye ampuller ve şase kaldı."],
  ["Yok",{ele:["ampul2","ortaksase"]},"Besleme gelmiyor. Arıza lambadan önce."]]},
 sasekayip:{s:"Lamba açıkken soketin şase ucu ile akü eksisi arasında kaç volt var?",w:"Sağlam şasede gerilim neredeyse sıfırdır. Görülen gerilim, yolda kaybolan gerilimdir.",olc:1,ister:["ortaksase","dsase"],o:[
  ["0,5 V'tan belirgin yüksek",{kalan:["ortaksase","dsase"]},"Şase yolunda gerilim kayboluyor."],
  ["Sıfıra yakın",{ele:["ortaksase","dsase"]},"Şase yolu temiz."]]},
 pedal:{s:"{musurtest}",w:"Müşür basit bir anahtardır. Girişindeki gerilim, çalışınca çıkışında da görünmelidir.",olc:1,ister:["musur","gerimus"],n:"Araç takozlu, motor durmuş, kontak açık olsun. Elektronik pedal sensöründe bu ölçüm geçmez, arıza kodu okunur.",o:[
  ["Girişte var, çıkışta yok",{kalan:["musur","gerimus"]},"Gerilim müşürün içinden geçemiyor."],
  ["İkisinde de var",{ele:["musur","gerimus","sigorta","kisa"]},"Müşür çalışıyor."],
  ["Girişte de yok",{ele:["musur","gerimus"],art:["sigorta","kontrol","anabes"]},"Müşüre besleme gelmiyor."]]},
 sartkontrol:{s:"Kontak ve kısa far açıkken tekrar dene. Yandı mı?",w:"Bu lamba çoğu araçta tek başına yanmaz.",ister:["sartyok"],o:[
  ["Yandı",{kalan:["sartyok"]},"Lamba şartı sağlanınca yandı, arıza yok."],["Yine yanmadı",{ele:["sartyok"]},"Şart sağlandığı halde yanmadı."]]},
 // --- sinyal
 dortlu:{s:"Dörtlüleri yakınca {sinyer} yanıp sönüyor mu?",w:"Dörtlü ile sinyal aynı ampulleri kullanır ama farklı anahtardan geçer.",o:[
  ["Evet",{ele:["ampul2","ortaksase","kabloort","ampul"],azal:["flasor"],cok:["sinkol"],art:["dortlu","sigorta"]},"Lambalar, kablolar ve şase dörtlüde çalışıyor. Arıza seçim tarafında."],
  ["Hayır",{azal:["sinkol","dortlu"],art:["kabloort","ortaksase","flasor","kontrol"]},"İki farklı anahtarla da çalışmıyor, anahtarlar daha az olası."]]},
 sinses:{s:"Sinyal verince tık tık sesi geliyor mu?",w:"Ses, flaşörün çalıştığını gösterir. Yeni araçlarda ses hoparlörden gelebilir.",o:[
  ["Normal hızda",{azal:["flasor","sigorta","sinkol"],art:["kabloort","ortaksase"]},"Flaşör çalışıyor."],
  ["Hızlı",{art:["ampul2"],azal:["flasor","sigorta","sinkol"]},"Hızlı tık, flaşörün eksik akım gördüğünü gösterir."],
  ["Hiç yok",{art:["flasor","sinkol","sigorta","dortlu"]},"Flaşöre besleme gelmiyor veya flaşör çalışmıyor."]]},
 flasuc:{s:"Sinyal açıkken flaşörün girişinde (49) ve çıkışında (49a) gerilim var mı?",w:"Flaşörün sağlam olup olmadığını doğrudan gösterir.",olc:1,ister:["flasor"],o:[
  ["Girişte var, çıkışta yok",{kalan:["flasor"]},"Besleme geliyor ama flaşör çıkış vermiyor."],
  ["Girişte yok",{ele:["flasor","sinkol"],art:["sigorta","dortlu","kontrol"]},"Flaşöre besleme gelmiyor."],
  ["Çıkışta gelip gidiyor",{ele:["flasor","sigorta"]},"Flaşör çalışıyor, arıza ondan sonra."]]},
 hepsihizli:{s:"O tarafta yanmayan bir sinyal lambası var mı? Dorse takılıysa ona da bak.",w:"Flaşör, eksik ampulü akımın azalmasından anlar ve hızlanır.",o:[
  ["Var",{cok:["ampul"],art:["sase","soket"],ele:["flasor","yanlisampul"]},"Yanmayan lamba akımı azaltıyor, hızlanmanın sebebi bu."],
  ["Hepsi yanıyor",{ele:["ampul"],cok:["yanlisampul"],art:["flasor"],azal:["soket","sase"]},"Bütün lambalar yanıyor, akım başka sebeple düşük."]]},
 ledtak:{s:"Yakın zamanda LED veya farklı güçte ampul takıldı mı?",w:"LED çok az akım çeker, flaşör bunu yanık ampul sanır.",ister:["yanlisampul"],o:[
  ["Evet",{cok:["yanlisampul"]},"Değişen ampulle belirtinin başlaması güçlü bir ipucudur."],["Hayır",{azal:["yanlisampul"]},"Ampul değişmemiş."]]},
 // --- sönmüyor / karışık / soluk
 rolesok:{s:"Röleyi sökünce lamba sönüyor mu?",w:"Röle sökülünce normal besleme yolu kesilir. Lamba yine yanıyorsa akım başka yoldan geliyordur.",o:[
  ["Sönüyor",{ele:["artikisa"]},"Akım röleden geçiyor."],
  ["Yanmaya devam ediyor",{ele:["roleyap","anahtar","musur","gerimus","kontrol"]},"Röle yokken de yandığına göre başka bir artıdan besleniyor."],
  ["Röle bulamadım",{},""]]},
 musurcek:{s:"{musuradi} soketini çekince lamba sönüyor mu?",w:"Soket çekilince müşürden komut gelemez.",ister:["musur","anahtar"],o:[
  ["Sönüyor",{kalan:["musur","anahtar"]},"Lamba, komut kesilince söndü. Komut takılı kalmış."],["Sönmüyor",{ele:["musur","anahtar"]},"Komut kesildiği halde yanıyor."]]},
 motorla:{s:"Motor çalışırken lambalar normale dönüyor mu?",w:"Motor çalışınca araç alternatörden beslenir. Bu, aküyü alternatörden ayırır.",o:[
  ["Evet, parlaklaşıyor",{art:["akuzayif"],azal:["ortaksase","sarjdusuk","soket"]},"Alternatör gelince düzeliyor, akü zayıf olabilir."],
  ["Hayır, soluk kalıyor",{art:["sarjdusuk","ortaksase"],azal:["akuzayif"]},"Motor çalışınca da düzelmiyor."]]},
 aku_motor:{s:"Motor çalışırken akü uçlarında kaç volt var?",w:"Bu değer hem aküyü hem alternatörü bir arada gösterir.",olc:1,n:"Motoru rölantinin biraz üstünde tut. Dönen parçalara dikkat et.",o:[
  ["Normal: 13,5-14,8 V (24 V'ta 27-29,5 V)",{ele:["sarjdusuk","sarjyuksek"],art:["ortaksase","soket","titresim"]},"Şarj voltajı normal."],
  ["Düşük: 13 V altı (24 V'ta 26 V altı)",{cok:["sarjdusuk"],azal:["ortaksase"],ele:["sarjyuksek"]},"Alternatör yeterli gerilim vermiyor."],
  ["Yüksek: 15 V üstü (24 V'ta 30 V üstü)",{cok:["sarjyuksek"],ele:["sarjdusuk"]},"Voltaj yüksek, lambalar zorlanıyor."]]},
 sallama:{s:"Lamba açıkken lambayı, soketi ve kabloyu tek tek oynat. Işık değişiyor mu?",w:"Gevşek temas hareketle belli olur.",o:[
  ["Soketi oynatınca değişiyor",{cok:["soket"]},"Temas soket çevresinde kesiliyor."],
  ["Kabloyu oynatınca değişiyor",{cok:["kablo","kabloort"]},"Kablo içten kopmak üzere."],
  ["Lamba gövdesini oynatınca değişiyor",{cok:["sase","titresim","ortaksase"]},"Lambanın bağlantısı ve şasesi gevşek."],
  ["Değişmiyor",{azal:["soket","kablo","titresim"]},"Bu noktalarda gevşeklik görünmedi."]]},
 // --- sigorta sürekli atıyor
 neanda:{s:"Sigorta ne zaman atıyor?",w:"Atma anı, kısa devrenin hangi bölümde olduğunu gösterir.",o:[
  ["Takar takmaz",{cok:["kisa"],azal:["parcakisa","asiriyuk"]},"Lamba açılmadan atıyor, sürekli artılı kabloda kısa devre var."],
  ["Lambayı açınca",{art:["kisa","parcakisa"],azal:["asiriyuk"]},"Kısa devre anahtardan sonraki bölümde."],
  ["Bir süre çalıştıktan sonra",{cok:["asiriyuk"],azal:["kisa"]},"Yavaş ısınarak atıyor, akım sınırın biraz üstünde."],
  ["Yolda, sarsıntıda",{cok:["kisa"],azal:["asiriyuk","parcakisa"]},"Hareketle şaseye değen bir kablo var."]]},
 parcasok:{s:"O devredeki lambaların soketlerini çıkar, yeni sigorta tak. Yine atıyor mu?",w:"Yükleri ayırınca geriye yalnız kablo kalır.",o:[
  ["Yine atıyor",{ele:["parcakisa","asiriyuk"]},"Lambalar yokken de atıyor, arıza kabloda."],
  ["Atmıyor",{ele:["kisa"]},"Kablo sağlam, arıza ayırdığın lambalardan birinde."]]},
 ekyuk:{s:"Bu devreye sonradan lamba veya cihaz eklendi mi?",w:"Her ek lamba akımı artırır, sigorta ise eski yüke göre seçilmiştir.",ister:["asiriyuk"],o:[
  ["Evet",{cok:["asiriyuk"]},"Ek yük, akımı sigortanın sınırına getirmiş olabilir."],["Hayır",{azal:["asiriyuk"]},"Devrede ek yük yok."]]},
 // --- dorse
 digerdorse:{s:"Aynı çekici başka bir dorseyle, ya da bu dorse başka bir çekiciyle normal mi?",w:"Arızanın çekicide mi dorsede mi olduğunu ayırmanın en hızlı yolu budur.",o:[
  ["Çekici başka dorseyle normal",{ele:["cekici"],azal:["fis"]},"Çekici besleme veriyor, arıza dorsede veya fişte."],
  ["Dorse başka çekiciyle normal",{kalan:["cekici","fis"]},"Dorse sağlam, arıza çekicide veya spiral kabloda."],
  ["Deneyemiyorum",{},""]]},
 fisuc:{s:"Çekicideki prizde ilgili uçta gerilim var mı?",w:"Fiş, iki araç arasındaki sınırdır. Orada ölçüm yapmak devreyi ikiye böler.",olc:1,ister:["cekici"],n:"İlgili lambayı aç, ölçü aletinin eksi ucunu çekici şasisine tut.\n15'li fiş: 1 sol sinyal, 2 sağ sinyal, 3 arka sis, 4 şase, 5 sol park, 6 sağ park, 7 stop, 8 geri vites, 9 sürekli artı.\n7'li N fişi: 1 şase, 2 sol park, 3 sol sinyal, 4 stop, 5 sağ sinyal, 6 sağ park.\n7'li S fişi: 1 şase, 3 geri vites, 4 sürekli artı, 6 kontak artısı, 7 arka sis.\nBazı yeni çekiciler dorse takılı değilken çıkışı kapatır, o zaman fiş takılıyken ölç.",o:[
  ["Var",{ele:["cekici"]},"Çekici görevini yapıyor."],
  ["Yok",{kalan:["cekici"]},"Gerilim çekiciden çıkmıyor."]]},
 spiral:{s:"Lambalar açıkken spiral kabloyu ve fişi oynat. Değişiyor mu?",w:"Fiş ve spiral en çok hareket eden, en çok ıslanan yerdir.",ister:["fis"],o:[
  ["Değişiyor veya pinler paslı",{cok:["fis"]},"Temas fişte veya spiralde kesiliyor."],["Değişmiyor, pinler temiz",{azal:["fis"]},"Fiş ve spiral gözle sağlam."]]},
 dsaseolc:{s:"Lambalar açıkken dorse şasisi ile çekici şasisi arasında kaç volt var?",w:"Sağlam bağlantıda iki şasi aynı gerilimdedir. Fark varsa akım zorla dönüyordur.",olc:1,ister:["dsase"],o:[
  ["0,5 V'tan belirgin yüksek",{kalan:["dsase","fis"],art:["dsase"]},"Ortak dönüş yolunda gerilim kayboluyor."],["Sıfıra yakın",{ele:["dsase"]},"Dorse şasesi sağlam."]]},
 kutu:{s:"Dorse dağıtım kutusunu aç. Su, pas veya gevşek kablo var mı?",w:"Bütün dorse kabloları bu kutudan geçer.",ister:["dkablo","ddagitim"],o:[
  ["Var",{cok:["dkablo","ddagitim"]},"Kutuda görünür sorun var."],["Kuru ve düzgün",{azal:["ddagitim","dkablo"]},"Kutu gözle sağlam."]]},
 dcek:{s:"Dorse fişi çekiliyken yeni sigorta dayanıyor mu?",w:"Fiş çekilince dorse tesisatı devreden çıkar.",o:[
  ["Dayanıyor",{ele:["kisa"]},"Çekici tek başına normal, kısa devre dorsede veya spiralde."],["Yine atıyor",{kalan:["kisa"]},"Dorse yokken de atıyor, kısa devre çekicide."]]},
 spiraltek:{s:"Dorseden ayrılmış spirali yalnız çekiciye tak. Sigorta atıyor mu?",w:"Spirali dorseden ayrı denemek ikisini birbirinden ayırır.",ister:["fis"],o:[
  ["Atıyor",{kalan:["fis"]},"Dorse bağlı değilken de atıyor, kısa devre spiralde."],["Atmıyor",{ele:["fis"]},"Spiral sağlam."]]},
 // --- marş
 gosterge:{s:"Kontağı açınca gösterge ışıkları nasıl?",w:"Gösterge yanıyorsa akü ve şalter en azından küçük akımı veriyordur.",o:[
  ["Hiç yanmıyor",{cok:["salter","akubos","kutup"],azal:["emniyet","kablo50","solenoid","mrole","ecu","msigorta"]},"Araçta hiç elektrik yok gibi, akü çevresi öne çıktı."],
  ["Soluk",{cok:["akubos","kutup"],azal:["salter","emniyet","mrole","kontak","kablo50","ecu","msigorta"]},"Gerilim düşük, akü veya kutup başı öne çıktı."],
  ["Normal",{azal:["salter"]},"Küçük akım geçiyor. Akü yine de marş için zayıf olabilir."]]},
 kararma:{s:"Farları yak ve marşa bas. Farlar ne yapıyor?",w:"Farlar, marşın akım çekip çekmediğini gösteren basit bir ölçü aletidir.",o:[
  ["Belirgin kararıyor veya sönüyor",{cok:["akubos","kutup"],art:["sikisik"],azal:["emniyet","kontak","mrole","kablo50","ecu","msigorta","solenoid","anakablo"]},"Büyük akım çekiliyor ya da besleme çöküyor."],
  ["Parlaklığı değişmiyor",{azal:["akubos","kutup","sikisik","salter"],art:["solenoid","mrole","emniyet","kontak","kablo50","marsmot","anakablo","motorsase"]},"Marş akım çekmiyor, devre bir yerde açık."]]},
 emniyetdene:{s:"Boş vites, tam basılı debriyaj, çekili park freni ve kilitli hidrolik koluyla dene. Bastı mı?",w:"Araç bu şartlardan biri eksikse marşı bilerek engeller. Kontrolü bedavadır.",ister:["emniyet"],n:"Vitesi birkaç kez boşa alıp oynat. Acil stop düğmelerini çevirip bırak.",o:[
  ["Bastı",{kalan:["emniyet"]},"Şart sağlanınca çalıştı."],["Basmadı",{azal:["emniyet"]},"Şartlar tamam görünüyor ama sensörü yine de bozuk olabilir."]]},
 kilit:{s:"Göstergede anahtar veya kilit simgesi yanıyor ya da yanıp sönüyor mu?",w:"Bu simge, aracın anahtarı tanımadığını gösterir.",ister:["ecu"],o:[
  ["Evet",{cok:["ecu"]},"Araç marş izni vermiyor olabilir."],["Hayır",{azal:["ecu"]},"Anahtar tanıma sorunu görünmüyor."]]},
 akuolc:{s:"Araç dinlenmişken akü uçlarında kaç volt var?",w:"Yüksüz voltaj akünün doluluğunu gösterir, gücünü göstermez.",olc:1,ister:["akubos","kalin","sarjdusuk"],n:"En doğrusu birkaç saat durmuş araçta ölçmektir. Yeni durduysa farları bir dakika yakıp söndür, iki dakika bekle, sonra ölç. AGM aküde dolu değer yaklaşık 0,2 V daha yüksektir.",o:[
  ["12,4 V ve üstü (24 V'ta 24,8 V)",{azal:["akubos"]},"Akü dolu görünüyor ama yük altında çökebilir, elenmedi."],
  ["12,2 V altı (24 V'ta 24,4 V)",{cok:["akubos"],art:["sarjdusuk"]},"Akü yarıdan az dolu."],
  ["Arada",{art:["akubos"]},"Akü tam dolu değil."]]},
 takviye:{s:"Sağlam bir aküyle takviye yapınca marş normal basıyor mu?",w:"Takviye akünün zayıf olup olmadığını ayırır.",ister:["akubos"],n:"Aynı voltajda akü kullan. Son eksi ucu aküye değil motor bloğuna veya temiz şaseye bağla.",o:[
  ["Basıyor",{kalan:["akubos","kutup","sarjdusuk","salter"]},"Dışarıdan güç gelince çalıştı, marş motoru sağlam."],
  ["Değişmedi",{ele:["akubos","sarjdusuk"]},"Sağlam akü de çözmedi."]]},
 uc50:{s:"Marşa basılırken marş motorunun 50 ucunda gerilim var mı?",w:"50 ucu kumanda devresinin sonudur. Arızayı kumanda ve marş motoru olarak ikiye böler.",olc:1,n:"Vites boşta, park freni çekili, araç takozlu olsun. Biri marşa bassın, sen dönen parçalardan uzak dur.",o:[
  ["Akü voltajına yakın",{kalan:["solenoid","marsmot","motorsase","akubos","kutup","sikisik","anakablo"]},"Komut marş motoruna ulaşıyor. Kumanda devresi çalışıyor."],
  ["Yok veya düşük",{ele:["solenoid","marsmot","motorsase","sikisik","anakablo"]},"Komut marş motoruna ulaşmıyor."]]},
 rolebob:{s:"Marşa basılırken marş rölesinin bobinine gerilim geliyor mu?",w:"Rölenin öncesini ve sonrasını ayırır.",olc:1,ister:["mrole","kablo50"],o:[
  ["Geliyor",{ele:["kontak","emniyet","ecu"]},"Anahtar, emniyet ve ünite izin veriyor. Arıza röle veya sonrasında."],
  ["Gelmiyor",{ele:["mrole","kablo50"]},"Röleye komut gelmiyor."]]},
 mroledegis:{s:"Marş rölesini aynı numaralı sağlam röleyle değiştir. Düzeldi mi?",w:"Röleyi ölçüm yapmadan dener.",ister:["mrole"],o:[
  ["Düzeldi",{kalan:["mrole"]},"Eski röle arızalı."],["Değişmedi",{ele:["mrole"]},"Röle değişince sonuç değişmedi."]]},
 msigortabak:{s:"Marş veya kontak sigortası atmış mı?",w:"Küçük bir sigorta bütün marş kumandasını durdurabilir.",ister:["msigorta"],o:[
  ["Atmış",{kalan:["msigorta"]},"Kumanda beslemesi kesik."],["Sağlam",{ele:["msigorta"]},"Kumanda beslemesinin sigortası sağlam."]]},
 cikis50:{s:"Marş konumunda kontak anahtarının 50 çıkışında gerilim var mı?",w:"Komutun anahtardan çıkıp çıkmadığını gösterir.",olc:1,ister:["kontak"],o:[
  ["Yok",{kalan:["kontak","msigorta"]},"Komut anahtardan çıkmıyor."],["Var",{ele:["kontak","msigorta"]},"Anahtar komutu veriyor, arıza ondan sonra."]]},
 kutupolc:{s:"Marşa basılırken akü kutbu ile üzerindeki başlık arasında gerilim var mı?",w:"Aynı noktadaki iki parça arasında gerilim olmamalıdır. Varsa temas direnci vardır.",olc:1,ister:["kutup"],n:"Bir ucu kutbun ortasına, diğerini başlığa değdir. İki kutup için de yap.",o:[
  ["0,2 V'tan belirgin yüksek",{kalan:["kutup"]},"Gerilim kutup başında kayboluyor."],["Sıfıra yakın",{ele:["kutup"]},"Kutup teması sağlam."]]},
 artikayip:{s:"Marşa basılırken akü artısı ile marş motorunun ana ucu arasında kaç volt var?",w:"Kablonun iki ucu arasındaki gerilim, kabloda kaybolan gerilimdir.",olc:1,ister:["anakablo"],o:[
  ["0,5 V üstü (24 V'ta 1 V)",{kalan:["anakablo","kutup","salter"]},"Artı hatta fazla kayıp var."],["Altında",{ele:["anakablo"]},"Artı kablo akımı taşıyor."]]},
 eksikayip:{s:"Marşa basılırken motor bloğu ile akü eksisi arasında kaç volt var?",w:"Dönüş yolundaki kaybı gösterir. Marş yavaşsa sık atlanan sebep budur.",olc:1,ister:["motorsase"],o:[
  ["0,5 V üstü (24 V'ta 1 V)",{kalan:["motorsase"]},"Şase hattında fazla kayıp var."],["Altında",{ele:["motorsase"]},"Motor şasesi sağlam."]]},
 solcikis:{s:"Marşa basılırken solenoidin motora giden kalın ucunda gerilim var mı?",w:"Solenoidin içindeki büyük kontağı sınar.",olc:1,ister:["solenoid"],o:[
  ["Aküden gelen uçta var, motor ucunda yok",{kalan:["solenoid"]},"Gerilim solenoidin içinden geçemiyor."],
  ["İkisinde de var",{ele:["solenoid"],art:["marsmot"]},"Solenoid akımı geçiriyor."],
  ["Aküden gelen uçta da yok",{ele:["solenoid","marsmot","sikisik"],art:["anakablo","kutup"]},"Ana gerilim marş motoruna ulaşmıyor."]]},
 elle:{s:"Akü şalteri kapalıyken krank uygun kolla elle dönüyor mu?",w:"Elektrik arızasını mekanik sıkışmadan ayırır.",ister:["sikisik"],n:"Şalteri kapat, anahtarı üzerine al. Güvenli erişim yoksa bu adımı atla.",o:[
  ["Dönüyor",{ele:["sikisik"]},"Motor serbest, sıkışma yok."],["Dönmüyor",{kalan:["sikisik"]},"Motor mekanik olarak kilitli. Marşa basmaya devam etme."]]},
 soguk:{s:"Sorun yalnız soğuk havada mı oluyor?",w:"Soğuk hem yağı kalınlaştırır hem akünün gücünü düşürür.",ister:["kalin","onisit"],o:[
  ["Evet",{art:["kalin","akubos"],cok:["onisit"],azal:["marsmot","motorsase","anakablo","krank","ecubes","stopsel"]},"Soğukla bağlantılı sebepler öne çıktı."],["Hayır, her zaman",{ele:["kalin","onisit"]},"Soğukla ilgisi yok."]]},
 acilbak:{s:"Bütün acil stop düğmelerini çevirip bırak, tekrar dene. Çalıştı mı?",w:"Unutulan bir acil stop en ucuz sebeptir.",ister:["acil"],o:[
  ["Çalıştı",{kalan:["acil"]},"Acil stop basılı kalmış."],["Çalışmadı veya düğme yok",{azal:["acil"]},"Acil stop daha az olası."]]},
 duman:{s:"Marş dönerken egzozdan duman geliyor mu?",w:"Duman, silindire yakıt girdiğini gösterir.",o:[
  ["Geliyor",{ele:["stopsel","acil","ecubes"],azal:["krank","ecu"],art:["onisit"]},"Yakıt püskürüyor ama tutuşmuyor."],
  ["Hiç gelmiyor",{art:["stopsel","krank","ecubes","yakit","ecu"],azal:["onisit"]},"Silindire yakıt girmiyor."]]},
 pompa:{s:"Yakıt el pompası sertleşiyor mu, depoda yakıt var mı?",w:"Elektriği aramadan önce yakıtın geldiğinden emin olursun.",ister:["yakit"],o:[
  ["Yakıt var, pompa sertleşiyor",{azal:["yakit"]},"Yakıt besleme tarafı normal görünüyor."],["Sertleşmiyor veya yakıt yok",{cok:["yakit"]},"Yakıt hattı boş ya da hava alıyor."],["El pompası yok",{},""]]},
 arizalamba:{s:"Kontağı açınca motor arıza ışığı kısa süre yanıyor mu?",w:"Ünite açılırken bu ışığı sınar. Yanması, ünitenin beslendiğini gösterir.",ister:["ecubes"],o:[
  ["Yanıyor",{ele:["ecubes"]},"Motor ünitesi besleniyor."],["Hiç yanmıyor",{cok:["ecubes"]},"Ünite beslenmiyor olabilir."],["Böyle bir ışık yok",{azal:["ecubes","krank"],art:["stopsel"]},"Araç büyük olasılıkla mekanik enjeksiyonlu."]]},
 devir:{s:"Marş dönerken devir göstergesi kıpırdıyor mu?",w:"Devir bilgisi çoğu araçta krank sensöründen gelir.",ister:["krank"],o:[
  ["Kıpırdıyor",{azal:["krank"]},"Ünite devri görüyor."],["Sıfırda kalıyor",{art:["krank","ecubes"]},"Devir bilgisi gelmiyor olabilir."]]},
 stopuc:{s:"Kontak açıkken stop solenoidinin ucunda gerilim var mı, tık sesi geliyor mu?",w:"Solenoid ile beslemesini ayırır.",olc:1,ister:["stopsel"],o:[
  ["Gerilim var, tık yok",{kalan:["stopsel"]},"Besleme geliyor ama solenoid çekmiyor."],["Gerilim var, tık var",{ele:["stopsel"]},"Solenoid çalışıyor."],["Gerilim yok",{ele:["krank","onisit"],art:["acil","ecubes"]},"Solenoide besleme gelmiyor."],["Bu motorda yok",{ele:["stopsel"]},"Motorda stop solenoidi yok."]]},
 kavrama:{s:"Krankı biraz elle çevirip tekrar dene. Bazen kavrıyor mu?",w:"Volanın yalnız bir bölgesi aşınmışsa konum değişince kavrar.",n:"Çevirmeden önce akü şalterini kapat.",o:[
  ["Bazen kavrıyor",{cok:["volan"],azal:["disli"]},"Arıza konuma bağlı, volan dişlisi öne çıktı."],["Hiç kavramıyor",{art:["disli"],azal:["volan"]},"Her konumda boşa dönüyor."]]},
 sokbak:{s:"Marş motoru sökülüyken dişli bir yöne dönüp diğer yöne kilitleniyor mu?",w:"Tek yönlü kavramanın çalışma şekli budur.",ister:["disli"],o:[
  ["İki yöne de boşta",{kalan:["disli"]},"Kavrama aşınmış."],["Bir yöne kilitliyor",{ele:["disli"]},"Bendiks sağlam."]]},
 rolecek:{s:"Marş rölesini sökünce marş duruyor mu?",w:"Akım yolunu röleden keserek arızayı ikiye bölersin.",n:"Marş durmuyorsa hemen akü şalterini kapat. Uzun süre dönen marş yanar.",o:[
  ["Duruyor",{ele:["solyap","disli"]},"Komut röleden geliyor. Röle veya öncesi takılı."],["Durmuyor",{kalan:["solyap","disli","komutkisa"]},"Komut yokken de dönüyor."]]},
 anahtarcek:{s:"Röle takılıyken bobininde, anahtar bırakıldığı halde gerilim var mı?",w:"Takılı kalan parçanın röle mi anahtar mı olduğunu gösterir.",olc:1,ister:["mroleyap"],n:"Akü şalteri açılınca marş dönebilir. Vites boşta olsun, marş motorunun 50 kablosunu ayır.",o:[
  ["Var",{kalan:["kontak"]},"Anahtar bırakıldığı halde komut sürüyor."],["Yok",{ele:["kontak"]},"Komut kesilmiş, röle kontağı açılmıyor."]]},
 kablo50cek:{s:"50 kablosu ayrılmışken şalteri açınca marş yine dönüyor mu?",w:"Komut kablosu yokken dönüyorsa kontak marş motorunun içinde yapışmıştır.",ister:["solyap"],n:"Şalter kapalıyken kabloyu ayır ve ucunu yalıt. Vites boşta olsun, şalteri kısa süre aç.",o:[
  ["Dönüyor",{kalan:["solyap","disli"]},"Komut kablosu yok ama akım geçiyor."],["Dönmüyor",{kalan:["komutkisa","mroleyap","kontak"]},"Komut kablodan geliyormuş."]]},
 tikvarmi:{s:"Basmadığı anda marş motorundan tık sesi geliyor mu?",w:"Tık varsa komut solenoide ulaşmıştır.",o:[
  ["Geliyor",{azal:["emniyet","kontak","mrole","kablo50"],art:["solenoid","marsmot","kutup","akubos","motorsase"]},"Kumanda çalışıyor, güç tarafı şüpheli."],["Hiç ses yok",{art:["emniyet","kontak","mrole","kablo50"],azal:["marsmot","motorsase","akubos"]},"Komut marşa ulaşmıyor."]]},
 vurma:{s:"Basmadığı anda marş gövdesine plastik tokmakla hafifçe vurunca basıyor mu?",w:"Titreşim, aşınmış kömürü kısa süre temas ettirir.",ister:["marsmot","solenoid"],n:"Vururken marşa başka biri bassın. Dönen parçalardan uzak dur.",o:[
  ["Basıyor",{kalan:["marsmot","solenoid"],art:["marsmot"]},"Temas marş motorunun içinde kesiliyor."],["Fark etmiyor",{azal:["marsmot"]},"Kömür arızası daha az olası."]]},
 // --- şarj
 kayisbak:{s:"Motor durmuşken alternatör kayışına bak. Durumu nasıl?",w:"Kayış yoksa alternatör hiç üretmez. Kontrolü ücretsizdir.",ister:["kayis","rulman"],o:[
  ["Kopuk, gevşek veya parlamış",{kalan:["kayis","rulman"],cok:["kayis"]},"Alternatör yeterince dönmüyor."],["Sağlam ve gergin",{ele:["kayis"]},"Kayış alternatörü çeviriyor."]]},
 lambakontak:{s:"Kontak açık, motor durmuşken şarj lambası yanıyor mu?",w:"Lamba hem uyarıdır hem de birçok alternatörün ilk uyartım yoludur.",o:[
  ["Yanıyor",{azal:["ikazdev"]},"İkaz yolu çalışıyor."],["Yanmıyor",{cok:["ikazdev"],art:["regulator"]},"İkaz yolu kesik, uyartım başlamıyor olabilir."],["Şarj lambası yok",{},""]]},
 sarjolc:{s:"Motor çalışırken akü uçlarında kaç volt var?",w:"Şarj sisteminin temel ölçümüdür. Voltaj, dinlenmiş akününkinden yüksek olmalıdır.",olc:1,n:"Motoru orta devirde tut. Motor çalışırken akü kablosunu asla sökme, gerilim fırlar ve üniteler yanabilir.",o:[
  ["Normal: 13,5-14,8 V (24 V'ta 27-29,5 V)",{ele:["kayis","alternator","regulator","bplus","sarjsig","sarjsase","sens"],art:["akubozuk","kacak","kisatur","dkisad","gosterge","dengesiz","tekaku"]},"Alternatör şu an yeterli gerilim veriyor."],
  ["Düşük: 13 V altı (24 V'ta 26 V altı)",{ele:["kacak","dkisad","gosterge","sens","tekaku"],azal:["akubozuk","kisatur"],art:["regulator","alternator","kayis","bplus"]},"Aküye yeterli şarj gelmiyor."],
  ["Yüksek: 15 V üstü (24 V'ta 30 V üstü)",{kalan:["regulator","sens","sarjsase"]},"Voltaj ayarlanmıyor."],
  ["Oynak",{art:["regulator","bplus","kayis","sarjsase"],azal:["kacak","akubozuk","kisatur"]},"Şarj kesilip geliyor."]]},
 bolc:{s:"Aynı anda alternatörün B+ ucunda kaç volt var?",w:"Alternatör çıkışı yüksek, akü düşükse gerilim yolda kayboluyordur.",olc:1,ister:["bplus","sarjsig","alternator","regulator"],n:"Eksi ucu akü eksisine tut. Kayış ve pervaneden uzak dur.",o:[
  ["Aküdekinden belirgin yüksek",{kalan:["bplus","sarjsig","kutup"]},"Alternatör üretiyor, akım aküye ulaşamıyor."],["Aküdekiyle aynı",{ele:["bplus","sarjsig"]},"Aradaki kabloda kayıp yok."]]},
 sarjsaseolc:{s:"Motor çalışırken alternatör gövdesi ile akü eksisi arasında kaç volt var?",w:"Şarj akımının dönüş yolunu sınar.",olc:1,ister:["sarjsase"],n:"Farları ve kaloriferi aç, yük altında ölç.",o:[
  ["0,5 V ve üstü",{kalan:["sarjsase"]},"Dönüş yolunda fazla kayıp var."],["Sıfıra yakın",{ele:["sarjsase"]},"Alternatör şasesi sağlam."]]},
 acolc:{s:"Motor çalışırken akü uçlarını AC kademesinde ölç. Sonuç?",w:"Alternatör içeride AC üretir, diyotlar bunu DC yapar. Diyot bozulursa AC dışarı sızar.",olc:1,ister:["alternator"],o:[
  ["0,5 V'tan yüksek",{kalan:["alternator"]},"Diyotlar AC gerilimi geçiriyor."],["Düşük",{azal:["alternator"]},"Diyot arızası görünmüyor."]]},
 dplus:{s:"Motor durmuşken D+ soketini alternatörden ayır, kontağı aç. Şarj lambası yanıyor mu?",w:"Kablo alternatörden ayrılınca lambanın sönmesi gerekir.",ister:["dkisad"],o:[
  ["Yanıyor",{kalan:["dkisad"]},"Kablo bir yerde şaseye değiyor."],["Sönüyor",{ele:["dkisad"]},"Kabloda kısa devre yok."]]},
 bekleme:{s:"Akü ne zaman boşalıyor?",w:"Dururken boşalıyorsa kaçak, çalışırken boşalıyorsa şarj sorunu akla gelir.",o:[
  ["Gece veya birkaç gün dururken",{art:["kacak","akubozuk","alternator"],azal:["kayis","bplus","sarjsig","ikazdev"]},"Araç çalışmazken enerji gidiyor."],["Çalışırken de boşalıyor",{ele:["kacak"],art:["kayis","alternator","regulator","bplus","sarjsig"]},"Harcanan yerine konmuyor."]]},
 kacakolc:{s:"Her şey kapalıyken aküden kaç miliamper çekiliyor?",w:"Kaçağı doğrudan ölçer.",olc:1,ister:["kacak"],n:"Eksi kablo ile akü eksisi arasına ampermetreyi seri bağla. Kapıları kapat, ünitelerin uykuya geçmesini bekle. Ölçüm sırasında marşa basma ve kontak açma, ölçü aleti yanar.",o:[
  ["Sürekli 80 mA üstü",{kalan:["kacak","alternator"],cok:["kacak"]},"Araç dururken akım çekiliyor. Kaynağı sigortaları tek tek çekerek bulunur."],["50 mA altı",{ele:["kacak"]},"Kaçak yok."],["Arada",{},"Değer sınırda, üretici değerine bakmak gerekir."]]},
 akutest:{s:"Tam şarj edip bir gece bekletince akü voltajını koruyor ve yük testini geçiyor mu?",w:"Akünün enerjiyi tutup tutmadığını gösterir.",ister:["akubozuk"],n:"Yük testini akücüler ücretsiz yapabilir. Akünün araçtan ayrı olması kaçağı devreden çıkarır.",o:[
  ["Geçiyor",{ele:["akubozuk"]},"Akü sağlam."],["Geçmiyor",{kalan:["akubozuk","dengesiz"],cok:["akubozuk"]},"Akü enerjiyi tutamıyor."]]},
 devirle:{s:"Devir arttıkça voltaj sürekli yükseliyor mu?",w:"Sağlam regülatör devir artsa da voltajı sabit tutar.",olc:1,ister:["regulator"],o:[
  ["Yükseliyor, durmuyor",{cok:["regulator"],azal:["sarjsase","kisatur","kutup","gosterge"]},"Voltaj sınırlanmıyor."],["Bir değerde sabitleniyor",{azal:["regulator"]},"Regülatör ayarlıyor."]]},
 ikiaku:{s:"Araç birkaç saat durmuşken iki aküyü ayrı ayrı ölç. Fark ne kadar?",w:"Seri akülerde toplam voltaj normal görünürken biri boş olabilir.",olc:1,ister:["dengesiz","tekaku","akubozuk"],o:[
  ["0,2 V'tan fazla",{cok:["dengesiz","tekaku"],art:["akubozuk"]},"Yük iki aküye eşit dağılmıyor."],["Neredeyse eşit",{ele:["dengesiz","tekaku"]},"Aküler dengeli."],["12 V sistem, tek akü",{ele:["dengesiz","tekaku"]},"Bu araçta seri akü yok."]]},
 ortauc:{s:"İki akünün arasındaki köprüye bağlı ek bir kablo var mı?",w:"Bu kablo 12 V'u tek aküden çeker.",ister:["tekaku"],o:[
  ["Var",{kalan:["tekaku"]},"Yük yalnız bir aküye biniyor."],["Yok",{ele:["tekaku"]},"Tek aküden çekim yok."]]},
 sesne:{s:"Ses ne zaman çıkıyor?",w:"Kayış yük altında, rulman ise sürekli ses yapar.",o:[
  ["İlk çalışmada veya yük binince, cırlama",{cok:["kayis"],azal:["rulman"]},"Kayış kaçırıyor."],["Sürekli uğultu veya hırıltı",{cok:["rulman"],azal:["kayis"]},"Dönen parçada rulman sesi var."]]},
 kasnak:{s:"Motor durmuş, kayış çıkarılmışken kasnaklar elle pürüzsüz dönüyor mu?",w:"Rulmanı doğrudan sınar.",ister:["rulman"],o:[
  ["Pürüzlü veya boşluklu",{kalan:["rulman"]},"Rulman bozuk."],["Pürüzsüz",{ele:["rulman"]},"Rulmanlar sağlam."]]},
 gostergekars:{s:"Multimetre ile göstergedeki voltaj aynı mı?",w:"Önce ölçü aletine değil, göstergeye güvenilip güvenilmeyeceğini anlarsın.",olc:1,ister:["gosterge"],o:[
  ["Aynı",{ele:["gosterge"]},"Gösterge doğru."],["Gösterge farklı, akü normal",{kalan:["gosterge"]},"Akü normal, gösterge yanlış okuyor."]]},
 konum:{s:"Lambayı sürekli açık konumuna alınca yanıyor mu?",w:"Sürekli açık konum kapı müşürünü devreden çıkarır.",ister:["kapimus"],o:[
  ["Yanıyor",{kalan:["kapimus"]},"Lamba ve besleme sağlam, müşür komut vermiyor."],["Yanmıyor",{ele:["kapimus"]},"Müşürle ilgisi yok."]]},
 dimmerdene:{s:"Işık ayarını en yükseğe getir. Yandı mı?",w:"Kısılmış ayar arıza gibi görünür.",ister:["dimmer"],o:[
  ["Yandı",{kalan:["dimmer"]},"Ayar kısıkmış."],["Yanmadı veya ayar yok",{azal:["dimmer"]},"Ayarla düzelmedi."]]}
};
SEBEP.parcakisa={a:"Lambanın veya duyun içinde kısa devre",h:"Lamba",n:"Su alan lamba veya bozuk duy, artıyı doğrudan şaseye bağlar.",k:"Lambaları tek tek takarak hangisinde sigortanın attığını bul.",o:"Lambayı veya duyu değiştir, su girişini kapat."};
SEBEP.asiriyuk={a:"Devreye fazla yük bağlanmış",h:"Lamba",n:"Ek lambalar toplam akımı artırır. Watt'ı volta bölersen amper çıkar, bu sigortadan küçük olmalıdır.",k:"Devredeki lambaların watt'larını topla, sistem voltajına böl.",o:"Ek lambalara ayrı sigorta ve röle ile yeni hat çek. Sigortayı büyütme."};
SEBEP.komutkisa={a:"50 kablosu başka bir artı hatta değiyor",h:"Kumanda",n:"Yalıtımı eriyen kumanda kablosu sürekli artıya değerse marş komutsuz döner.",k:"Röle sökülüyken 50 ucunda hâlâ gerilim varsa kablo başka yerden besleniyordur.",o:"Kabloyu ayır, onar ve yalıt."};
SEBEP.mroleyap={a:"Marş rölesi yapışık",h:"Röle",n:"Röle kontağı kaynarsa anahtar bırakılsa da solenoid beslenmeye devam eder.",k:"Röleyi sök, marş duruyorsa röle veya öncesi takılıdır.",o:"Röleyi değiştir."};
