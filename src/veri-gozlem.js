// Gözlemler: kullanıcının gördüğü, duyduğu, fark ettiği şeyler. Sistem adı istemez.
// Her gözlem bir ya da birkaç teknik belirtiye (BELIRTI) ağırlıkla bağlanır, böylece sebepler tek havuzda toplanır.
const GRUP={m:"Motor nasıl davranıyor?",h:"Araç veya makine nasıl hareket ediyor?",e:"Panelde veya ekranda ne görüyorsun?",i:"Işıklarda ne görüyorsun?",d:"Neyi çalıştırınca sonuç yok veya yanlış?",s:"Ne duyuyor veya kokluyorsun?",b:"Elektrikte ne fark ettin?",r:"Dorsede ne görüyorsun?",f:"Soğutucu kasada ne oluyor?",a:"Akülü makinede ne oluyor?",k:"Ekranda bir parçanın adı mı yazıyor?"};
const GOZ_GRUP={
 m:"mars-ses-yok mars-tik mars-tikirti mars-yavas mars-doner mars-bosa mars-birakmiyor mars-bazen mars-sicak isi-zor fan-donmuyor fan-surekli hararet-yuksek hiz-kesiyor",
 h:"vites emn-park emn-hidrolik emn-duruyor emn-acil-calismiyor emn-acil-durdurmuyor emn-kilit-acik hid-tek hid-yavas hid-durmuyor hid-kesik ecas-hareketsiz ecas-egik dif-kilidi pto limit damper ust-yok ust-tek motor-freni retarder",
 e:"gos-acilmiyor gos-hepsi hararet-dusuk yag-basinc yag-ikaz-yok yag-seviye su-seviye yakit-gosterge hiz-gosterge devir-gosterge hava-basinc balata hava-filtre hid-sicak hid-seviye sarj-lamba sarj-lamba-yok sarj-dusuk sarj-yuksek sarj-oynak ariza-lamba can-cok can-tek can-kesik can-cihaz emn-kapi abs-ikaz asr-ikaz adblue dpf egzoz-isi yuk-yanlis egim takograf isi-lamba-yok isi-lamba-sonmuyor el-freni-ikaz",
 d:"silecek-yok silecek-hiz silecek-yavas silecek-durmuyor camsuyu korna-yok korna-ciliz fan-yok klima-devrede-degil klima-sogutmuyor kalorifer-isitmiyor cam ayna koltuk kilit radyo priz geri-ikaz kamera park-sensoru hid-atasman uzaktan hava-valf genel",
 s:"korna-surekli sarj-ses",
 b:"aku-bosaliyor aku-dengesiz guc-yok guc-kontak guc-gidip guc-grup guc-isinma guc-anasigorta guc-salter guc-kesilmiyor sigorta-atiyor isi-surekli hava-kurutucu",
 r:"dorse-hic dorse-islev dorse-tek dorse-karisik dorse-sigorta dorse-ebs",
 f:"fr-calismiyor fr-sogutmuyor fr-kapaniyor fr-elektrik",a:"ak-yok ak-yurumuyor ak-kaldirmiyor ak-sarj ak-cabuk ak-kacak",
 k:"krank kam ray turbo turbo-akt egr emme-isi hid-basinc joystick-kod gaz-pedali tekleme"};
const GOZ_AD={"hararet-yuksek":"Motor ısınıyor veya hararet ikazı yanıyor","fan-donmuyor":"Motor sıcakken soğutma fanı dönmüyor","sarj-dusuk":"Voltaj göstergesi düşük gösteriyor","sarj-yuksek":"Voltaj göstergesi yüksek veya akü kaynıyor","sarj-oynak":"Farlar motor çalışırken bir parlak bir soluk","sarj-ses":"Kayış veya alternatör tarafından cırlama, uğultu geliyor","can-cok":"Birbirinden ayrı birçok uyarı aynı anda yanıyor","can-tek":"Teşhis cihazı bir üniteye ulaşamıyor","can-kesik":"Uyarılar ara sıra gelip gidiyor, ekranda “haberleşme” yazıyor","guc-grup":"Birbiriyle ilgisiz birkaç şey birden çalışmıyor","sigorta-atiyor":"Lamba sigortası sürekli atıyor",genel:"Listede olmayan bir elektrikli parça çalışmıyor","isi-zor":"Soğukta zor çalışıyor",krank:"Krank sensörü",kam:"Kam (eksantrik) sensörü",ray:"Yakıt ray basıncı",turbo:"Turbo basıncı","turbo-akt":"Turbo aktüatörü",egr:"EGR valfi","emme-isi":"Emme havası sıcaklığı","hid-basinc":"Hidrolik basınç sensörü","joystick-kod":"Joystick sensörü","gaz-pedali":"Gaz pedalı sensörü",tekleme:"Enjektör veya silindir"};
// Teknik karşılığı birden çok olan gözlemler: [id, ad, grup, {belirti: ağırlık}, arama sözcükleri]
const GOZ_EK=[
["stop","Motor çalışırken kendiliğinden duruyor","m",{krank:1,"guc-gidip":.6,"mars-doner":.6},"stop ediyor istop bayılıyor"],
["gec","Marş dönüyor ama motor geç çalışıyor","m",{kam:1,"isi-zor":.8,krank:.6,"mars-doner":.5},"uzun marş zor"],
["cekmiyor","Motor çekmiyor, güçten düşüyor","m",{ray:.9,turbo:.9,"turbo-akt":.6,egr:.5,adblue:.6,dpf:.6,"gaz-pedali":.4,"egzoz-isi":.2},"güç yok kuvvetsiz yokuş performans"],
["gazyok","Gaza basınca devir artmıyor","m",{"gaz-pedali":1,"can-tek":.3},"pedal rölantide kalıyor"],
["titriyor","Motor tekliyor veya sarsıntılı çalışıyor","m",{tekleme:1,ray:.4,egr:.3},"titreme rölanti düzensiz silindir"],
["siyahduman","Egzozdan siyah duman çıkıyor","m",{egr:.9,turbo:.8,tekleme:.3,dpf:.2},"kurum"],
["beyazduman","Egzozdan beyaz duman çıkıyor","m",{"isi-zor":1,tekleme:.4},"çiğ yakıt"],
["frenli","Tekerlekler frenli kalıyor, araç zor yürüyor","h",{"el-freni-ikaz":.9,"emn-park":.6},"park freni bırakmıyor balata"],
["tislama","Hava kaçağı, tıslama sesi geliyor","s",{},"fren havası kompresör",["kam","yol"]],
["yanik","Yanık kokusu veya duman var","s",{"guc-isinma":.8,"guc-anasigorta":.6,"sarj-ses":.5,"sigorta-atiyor":.4},"erime ısınma kablo"],
["curuk","Akü tarafında çürük yumurta kokusu var","s",{"sarj-yuksek":1,"aku-dengesiz":.5},"kükürt kaynama"],
["tikirti","Sigorta kutusundan sürekli tıkırtı geliyor","s",{},"röle titriyor çıtırtı",["yol","saha"]],
["marsta-kararma","Marşa basınca bütün ışıklar kararıyor veya sönüyor","b",{"mars-tikirti":.6},"farlar sönüyor",["yol","saha"]],
["n-yok","Vites boşta ama ekranda N veya boş vites işareti görünmüyor","e",{},"nötr boş konum vites göstergesi",["yol","saha"]],
["park-yok","El freni çekili ama park freni ikazı yanmıyor","e",{},"el freni lambası",["yol","saha"]],
["saat","Saat veya radyo ayarı kendiliğinden sıfırlanıyor","b",{},"hafıza",["yol","saha"]]];
// Aynı fiziksel parçanın farklı bölümlerdeki adları tek kimlikte birleşir. Değer dizi ise o sebep, sayılan sebeplerin sonucudur.
const AYNI={...IZIN_IST,akubos:["aku"],akuzayif:["aku"],akubozuk:["aku"],anabes:["anasig"],sarjsase:["motorsase"],kontak:["kontakt"],ecubes:["ubes"],sarjdusuk:["kayis","regulator","alternator","bplus"],sarjyuksek:["regulator","sens"],krank:["sensor|krank sensörü","ssoket|krank sensörü"],onisit:["buji","irole","isig","ikum"],elbasinc:["havadusuk"],havaeksik:["havadusuk"]};
const AYNI_B={"gercek@hava-basinc":"havadusuk","gercek@hid-seviye":"hfiltre","gercek@su-seviye":"sueksik","anahtar@uzun-iki":"anahtar|far","anahtar@kisa-iki":"anahtar|far","anahtar@far-hic":"anahtar|far"};
// Yalnız birden çok gözlemi bağlamak için var olan ortak sebepler
Object.assign(SEBEP,{
 aku:{a:"Akü boş, zayıf veya ömrünü doldurmuş",h:"Akü",n:"Bütün elektrikli parçalar aynı aküden beslenir. Voltaj düşünce önce çok akım çeken marş, sonra ışıklar ve üniteler etkilenir. Üniteler düşük voltajda yanlış uyarı da verir.",k:"Araç birkaç saat durmuşken ölç: 12 V sistemde 12,4 V, 24 V sistemde 24,8 V altı düşüktür. Sonra yük testi yaptır.",o:"Şarj et ve yük testi yaptır. Testi geçmezse değiştir. 24 V sistemde iki aküyü birlikte değiştir."},
 havadusuk:{a:"Hava basıncı gerçekten düşük: kaçak, kompresör veya kurutucu",h:"Gerçek durum",n:"Fren, el freni, vites, koltuk ve süspansiyon aynı havayı kullanır. Basınç düşünce hepsi birlikte etkilenir.",k:"Göstergede basıncın dolma süresine bak. Motor durmuşken basıncın düşüp düşmediğini izle, kaçağı sesle ve sabunlu suyla ara.",o:"Kaçağı onar, kompresör ve kurutucuyu kontrol ettir. Basınç normale gelmeden aracı hareket ettirme."},
 sueksik:{a:"Soğutma suyu gerçekten eksik",h:"Gerçek durum",n:"Su eksilince motor ısınır, kalorifere sıcak su gitmez ve seviye ikazı yanar.",k:"Motor tamamen soğukken seviyeye bak. Sıcakken kapağı açma, buhar yakar.",o:"Doğru sıvıyla tamamla ve kaçağı bul."},
 solon:{a:"Sol ön lamba grubunun ortak soketi veya şasesi kötü",h:"Soket",n:"Aynı köşedeki lambalar çoğunlukla tek soketten ve tek şaseden beslenir. O nokta bozulunca hepsi birden etkilenir.",k:"Grubun soketini aç, pas ve erime ara. Lambalar açıkken soketin şase ucu ile akü eksisi arasını ölç.",o:"Soketi ve şase ucunu temizle veya değiştir."},
 sagon:{a:"Sağ ön lamba grubunun ortak soketi veya şasesi kötü",h:"Soket",n:"Aynı köşedeki lambalar çoğunlukla tek soketten ve tek şaseden beslenir. O nokta bozulunca hepsi birden etkilenir.",k:"Grubun soketini aç, pas ve erime ara. Lambalar açıkken soketin şase ucu ile akü eksisi arasını ölç.",o:"Soketi ve şase ucunu temizle veya değiştir."},
 solarka:{a:"Sol arka lamba grubunun ortak soketi veya şasesi kötü",h:"Soket",n:"Arka stop, park, sinyal ve geri lambası aynı grubun içindedir ve şaseyi paylaşır.",k:"Grubun soketini aç, pas ara. Lambalar açıkken şase ucu ile akü eksisi arasını ölç.",o:"Soketi ve şase ucunu temizle veya değiştir."},
 sagarka:{a:"Sağ arka lamba grubunun ortak soketi veya şasesi kötü",h:"Soket",n:"Arka stop, park, sinyal ve geri lambası aynı grubun içindedir ve şaseyi paylaşır.",k:"Grubun soketini aç, pas ara. Lambalar açıkken şase ucu ile akü eksisi arasını ölç.",o:"Soketi ve şase ucunu temizle veya değiştir."}});
const YEREL=new Set("izinunite ampul ampul2 modul sigorta kisa soket sase kablo kabloort ortak kontrol anahtar role roleyap artikisa titresim yanlisampul parcakisa asiriyuk sartyok parca".split(" "));
// Ortak sebep hangi gözlemi ne kuvvette açıklar (0-1). t: devre içindeki yeri, ölçüm yanıtları buna göre uygulanır (bes: besleme, sas: şase, veri: haberleşme)
const KONTAKLI={"silecek-yok":.45,camsuyu:.4,"fan-yok":.45,"gos-acilmiyor":.6,"sinyal-hepsi":.45,"geri-iki":.35,"klima-devrede-degil":.35,cam:.35,"gunduz-iki":.35,"geri-ikaz":.3,kamera:.3,"emn-hidrolik":.3,"abs-ikaz":.25,"sarj-lamba-yok":.3,koltuk:.2,ayna:.3,"hid-atasman":.2,priz:.2,radyo:.3,"stop":.3,"can-tek":.2};
const KUTULU={...KONTAKLI,"korna-yok":.35,"kabin":.3,"tepe":.3,"calisma-hepsi":.35,"far-hic":.35,"kisa-iki":.25,"uzun-iki":.25,"park-iki":.3,"stop-iki":.3,priz:.35,radyo:.35,kilit:.3,"ust-yok":.2,pto:.15};
const VERI={"gos-hepsi":.5,"can-cok":.9,"abs-ikaz":.45,vites:.45,cekmiyor:.35,gazyok:.25,"hiz-gosterge":.45,"devir-gosterge":.45,"yakit-gosterge":.3,"hararet-dusuk":.3,"motor-freni":.3,retarder:.35,"ariza-lamba":.4,adblue:.2,"klima-devrede-degil":.15,"stop":.1,"mars-ses-yok":.12,"asr-ikaz":.35,"can-cihaz":.4};
const ZAYIF={"hepsi-soluk":.85,"marsta-kararma":.9,"gos-hepsi":.35,"can-cok":.4,"ariza-lamba":.2,"korna-ciliz":.4,"silecek-yavas":.4,vites:.15,"abs-ikaz":.25,saat:.5,tikirti:.6,"isi-zor":.6,"gec":.4,cam:.15,"fan-surekli":.05,"klima-devrede-degil":.1};
const SARJ={"hepsi-soluk":.7,"aku-bosaliyor":.8,"mars-yavas":.6,"mars-tikirti":.5,"marsta-kararma":.5,"gos-hepsi":.3,"can-cok":.35,"abs-ikaz":.3,"sarj-lamba":.9,"sarj-dusuk":.95,"silecek-yavas":.3,"korna-ciliz":.25,vites:.15,"ariza-lamba":.2,"mars-ses-yok":.3,"mars-tik":.4};
Object.assign(ZAYIF,{"dorse-karisik":.15});Object.assign(SARJ,{"dorse-karisik":.15});
const ACIKLA={
 vkol:{o:{"n-yok":.5}},vsensor:{o:{"n-yok":.5}},panel:{o:{"n-yok":.4,"park-yok":.5}},
 aku:{t:"bes",o:ZAYIF},kutup:{t:"bes",o:{...ZAYIF,saat:.8,"stop":.4,"sarj-oynak":.6,"guc-gidip":.9,yanik:.2}},
 anasase:{t:"sas",o:{"dorse-karisik":.3,"hepsi-soluk":.7,"gos-hepsi":.5,karisik:.5,"can-cok":.45,"silecek-yavas":.4,"korna-ciliz":.4,titrek:.4,"mars-yavas":.45,"mars-tik":.4,"marsta-kararma":.6,"far-soluk-tek":.2,"fan-yok":.15,"abs-ikaz":.25,tikirti:.3,saat:.2}},
 motorsase:{t:"sas",o:{"gos-hepsi":.35,"hararet-yuksek":.35,"yag-basinc":.25,"isi-zor":.35,gec:.3,"marsta-kararma":.2,"can-cok":.3,"sarj-lamba":.4,"hararet-dusuk":.3}},
 ortaksase:{t:"sas",o:{"gos-hepsi":.3,karisik:.6,"silecek-yavas":.3,"korna-ciliz":.25,titrek:.4,"kabin":.15,"fan-yok":.15,"far-soluk-tek":.3}},
 salter:{t:"bes",o:{saat:.5,"stop":.3,"far-hic":.1}},anasig:{t:"bes",o:{saat:.3,"stop":.2,"far-hic":.35}},
 kontakt:{t:"bes",o:{...KONTAKLI,"mars-ses-yok":.35,"stop":.5,"mars-doner":.2}},kontakrole:{t:"bes",o:{...KONTAKLI,"stop":.5,tikirti:.5,"mars-doner":.25}},kontaksig:{t:"bes",o:{...KONTAKLI,"mars-ses-yok":.25,"mars-doner":.25}},
 grupsig:{t:"bes",o:KUTULU},kutubes:{t:"bes",o:{...KUTULU,titrek:.4,yanik:.4,"stop":.3,tikirti:.3}},kutuoksit:{t:"bes",o:{...KUTULU,titrek:.35,yanik:.4,"stop":.25,"can-cok":.2,"guc-gidip":.5,"sigorta-atiyor":.15}},
 kayis:{o:{...SARJ,"hararet-yuksek":.55,"sarj-ses":1,"klima-sogutmuyor":.35,"klima-devrede-degil":.1,yanik:.3}},
 alternator:{o:{...SARJ,"sarj-ses":.4,yanik:.4,"sarj-oynak":.4}},regulator:{o:{...SARJ,"ampul-sik":.7,"sarj-yuksek":1,curuk:.8,"sarj-oynak":.8}},bplus:{o:{...SARJ,yanik:.4,"sarj-oynak":.5,"aku-bosaliyor":.6}},sens:{o:{"ampul-sik":.6,curuk:.6}},
 cansok:{t:"veri",o:VERI},cansase:{t:"veri",o:VERI},cankisa:{t:"veri",o:VERI},cankopuk:{t:"veri",o:VERI},canunite:{t:"veri",o:VERI},canterm:{t:"veri",o:VERI},ekdonanim:{t:"veri",o:{...VERI,"aku-bosaliyor":.3}},
 ubes:{t:"veri",o:{"mars-doner":.6,"stop":.5,gazyok:.3,"ariza-lamba":.2,cekmiyor:.15,"can-cok":.4,"mars-ses-yok":.15,"gec":.2,vites:.25,"abs-ikaz":.2}},usase:{t:"veri",o:{"can-cok":.4,"stop":.3,"ariza-lamba":.25,vites:.2,"gos-hepsi":.15}},
 bes5v:{o:{gazyok:.65,cekmiyor:.55,"ariza-lamba":.6,"yag-basinc":.35,"can-cok":.35,"hid-yavas":.2,"hid-tek":.25,turbo:.5,ray:.5,"joystick-kod":.6,"hid-basinc":.5,"yuk-yanlis":.3}},
 "sensor|krank sensörü":{o:{"stop":1,"mars-doner":.7,"devir-gosterge":.6,gec:.6,"ariza-lamba":.3,"mars-sicak":.05}},"ssoket|krank sensörü":{o:{"stop":1,"mars-doner":.6,"devir-gosterge":.6,gec:.6,"ariza-lamba":.3}},
 yakit:{o:{cekmiyor:.8,"stop":.8,titriyor:.6,gec:.7,"mars-doner":1,beyazduman:.2}},
 havadusuk:{o:{"hava-basinc":1,"el-freni-ikaz":.85,frenli:.9,tislama:.9,"korna-yok":.25,"korna-ciliz":.35,vites:.5,pto:.3,"dif-kilidi":.45,"motor-freni":.35,koltuk:.6,"ecas-hareketsiz":.6,"ecas-egik":.35,"hava-valf":.5,"emn-park":.4}},
 sueksik:{o:{"su-seviye":1,"hararet-yuksek":.8,"kalorifer-isitmiyor":.65,"fan-surekli":.4}},
 termostat:{o:{"hararet-dusuk":.7,"kalorifer-isitmiyor":.7}},
 hfiltre:{o:{"hid-seviye":1,"hid-yavas":.8,"hid-sicak":.5,"hid-kesik":.4}},hbas:{o:{"hid-sicak":.4,"hid-basinc":.5}},
 hsig:{t:"bes",o:{"emn-hidrolik":.5,"hid-atasman":.5,"joystick-kod":.3}},esigorta:{t:"bes",o:{"hid-atasman":.2,"emn-kapi":.2}},
 eanahtar:{o:{}},evalf:{o:{}},
 "sensor|hız sensörü":{o:{"hiz-gosterge":1,vites:.35,"hiz-kesiyor":.3,"ariza-lamba":.25}},tsensor:{o:{"abs-ikaz":1,"asr-ikaz":.8,"hiz-kesiyor":.15,retarder:.2}},absbes:{t:"bes",o:{"asr-ikaz":.6,retarder:.2}},
 fis:{o:{"dorse-hic":1,"dorse-islev":.8,"dorse-karisik":.6,"dorse-tek":.25}},dsase:{t:"sas",o:{"dorse-hic":.8,"dorse-karisik":1}},
 anakisa:{o:{yanik:.7}},buyukparca:{o:{yanik:.6}},sinir:{o:{cekmiyor:.5}},kacak:{o:{"mars-tikirti":.35,"mars-yavas":.3,"mars-ses-yok":.3,saat:.05}},
 termotik:{o:{}},buji:{o:{beyazduman:1,gec:.7}},irole:{o:{beyazduman:.8,gec:.6}},isig:{o:{beyazduman:.7,gec:.6}},
 dpfdolu:{o:{cekmiyor:.7,"fan-surekli":.1,"egzoz-isi":.3}},
 solon:{o:{"uzun-sol":.5,"kisa-sol":.5,"park-sol":.4,"gunduz-sol":.45,"onsis-sol":.15,"far-soluk-tek":.4}},sagon:{o:{"uzun-sag":.5,"kisa-sag":.5,"park-sag":.4,"gunduz-sag":.45,"onsis-sag":.15,"far-soluk-tek":.4}},
 solarka:{o:{"stop-sol":.55,"geri-sol":.5,"sinyal-tek":.3,karisik:.7,"sinyal-hizli":.3}},sagarka:{o:{"stop-sag":.55,"geri-sag":.5,"sinyal-tek":.3,karisik:.7,"sinyal-hizli":.3}}};
for(const k in IZIN_ACIKLA)ACIKLA[k]={...ACIKLA[k],o:{...ACIKLA[k]?.o,...IZIN_ACIKLA[k].o}}; // emniyet haritasından türeyen bağlar
delete ACIKLA.termotik;delete ACIKLA.eanahtar;delete ACIKLA.evalf;
// Ortak sebepleri doğrudan sınayan sorular: [soru, sorunun asıl belirtisi]
const KOK_SORU=[["akuolc","mars-yavas"],["kutupgev","guc-gidip"],["sarjolc","sarj-dusuk"],["kayisbak","sarj-dusuk"],["devirle","sarj-yuksek"],["anasasekayip","guc-gidip"],["eksikayip","mars-yavas"],["uc15","guc-kontak"],["kroledegis","guc-kontak"],["grupsigbak","guc-grup"],["kutugoz","guc-grup"],["canohm","can-cok"],["canvolt","can-cok"],["canek","can-cok"],["cansokbak","can-cok"],["canayir","can-cok"],["pompa","mars-doner"],["hyag","hid-yavas"],["acolc","sarj-dusuk"],["bolc","sarj-dusuk"]];
yeniSoru("gsupur","Motor çalışınca farlar belirgin parlıyor mu?","Motor çalışırken araç alternatörden beslenir. Parlıyorsa alternatör üretiyor, zayıf olan aküdür.",[["Evet, parlıyor",{cok:["akubos"],azal:["kayis","regulator","alternator","bplus"]},"Alternatör üretiyor, zayıflık akü tarafında."],["Hayır, aynı veya daha soluk",{art:["kayis","regulator","alternator","bplus"],azal:["akubos"]},"Motor çalışınca da düzelmiyor, şarj veya şase öne çıktı."]]);
yeniSoru("ghava","Hava göstergesi normal basınca kadar doluyor ve motor durunca basıncı koruyor mu?","Fren, vites, koltuk ve süspansiyon aynı havayı kullanır.",[["Dolmuyor veya düşüyor",{kalan:["elbasinc"]},"Ortak hava basıncı düşük."],["Doluyor ve koruyor",{ele:["elbasinc"]},"Hava basıncı normal."],["Bakamıyorum",{},""]]);
yeniSoru("gsu","Motor tamamen soğukken soğutma suyu seviyesi normal mi?","Su eksikse hararet, kalorifer ve seviye ikazı birlikte etkilenir.",[["Eksik",{kalan:["sueksik"]},"Su gerçekten eksik."],["Normal",{ele:["sueksik"]},"Su seviyesi yeterli."]],{n:"Sıcak motorda kapağı açma, basınçlı buhar yakar."});
yeniSoru("gkose","Yanmayan lambaların bulunduğu grubun ortak soketi ve şase ucu nasıl görünüyor?","Aynı köşedeki lambalar soketi ve şaseyi paylaşır.",[["Paslı, erimiş veya gevşek",{cok:["solon","sagon","solarka","sagarka"]},"Köşenin ortak bağlantısı kötü."],["Temiz ve sıkı",{azal:["solon","sagon","solarka","sagarka"]},"Ortak bağlantı gözle sağlam."]]);
KOK_SORU.push(["ih_notr","pto"],["io_notr","pto"],["io_park","pto"]);
KOK_SORU.push(["gsupur","mars-yavas"],["ghava","el-freni-ikaz"],["gsu","su-seviye"],["gkose","uzun-sol"]);
SEBEP.havadusuk.yalniz=["ghava","sgercek","elbas"];
// Ne zaman oluyor? Koşul, devredeki yere (halka) veya tek tek sebeplere çarpan verir. Tahmindir, hiçbir sebebi elemez.
const KOSUL={
 surekli:["Sürekli, her zaman",{Soket:.6,"Veri hattı":.8},{kutup:.5,kutubes:.5,kutuoksit:.5,titresim:.3,ktemas:.3,eskikod:.3,cansok:.6,kalin:.4}], // tek başına seçilir, gelip giden sebepleri geriletir
 ara:["Ara sıra gelip gidiyor",{Soket:2.5,Kablo:2,Şase:2},{kutup:2.5,kutubes:2.5,kutuoksit:2,sigorta:.2,ampul:.3,psigorta:.2,kontakt:1.5,anasig:.3,cansok:1.5}],
 sarsinti:["Bozuk yolda veya sarsıntıda",{Soket:3,Kablo:2.5,Şase:2.5,"Veri hattı":2},{kutup:3,kutubes:3,salter:2,titresim:3,kutuoksit:2,tsensor:1.5}],
 islak:["Yağmurda veya yıkama sonrası",{Soket:3,Kablo:1.5},{kutuoksit:4,ddagitim:4,dkisa:2,ekablo:1.5}],
 soguk:["Soğukta",{},{aku:3,kalin:4,buji:3,irole:3,isig:3,ikum:2,yakit:1.5,kutup:1.5,adisitici:4,motorsase:1.3}],
 sicak:["Motor ısınınca",{Sensör:1.6},{marsmot:2.5,solenoid:2.5,"sensor|krank sensörü":2.5,bobin:1.8,alternator:1.3,stopsel:1.5}],
 yuk:["Yük altında veya yokuşta",{},{yakit:2,kayis:2,bplus:1.8,hfiltre:1.8,hbas:1.8,dpfdolu:1.5,sueksik:1.4}],
 bekleme:["Araç bir süre bekleyince",{},{aku:2,kacak:4,ekdonanim:1.5,alternator:1.3}],
 tamir:["Yeni tamir, akü değişimi veya ek donanımdan sonra",{Soket:1.5},{tersaku:4,ekdonanim:3,yanlisampul:3,anasase:1.6,sigorta:1.4,yanlissig:2,kutup:1.6,canfazla:2}]};
// Sistem adı yalnız sonuçta gösterilir
const SISTEM={lamba:"Aydınlatma",dorse:"Dorse elektriği",mars:"Marş",sarj:"Şarj",guc:"Güç dağıtımı",gosterge:"Gösterge ve sensör",motorlu:"Kumandalı parça",emniyet:"Emniyet devresi",isitma:"Ön ısıtma",hidrolik:"Hidrolik kumanda",can:"CAN haberleşme",motorsen:"Motor sensörleri",dorsebs:"Dorse ABS/EBS",frigo:"Soğutucu ünite",akulu:"Akülü makine"};
const SISTEM_K={aku:"Akü",kutup:"Akü",anasase:"Güç dağıtımı",motorsase:"Güç dağıtımı",kontakt:"Kontak beslemesi",havadusuk:"Hava sistemi",sueksik:"Motor soğutma",solon:"Aydınlatma",sagon:"Aydınlatma",solarka:"Aydınlatma",sagarka:"Aydınlatma",ubes:"Kontrol ünitesi beslemesi",usase:"Kontrol ünitesi beslemesi",bes5v:"Sensör beslemesi",yakit:"Yakıt sistemi",ortaksase:"Ortak şase",termostat:"Motor soğutma"};
const KAY_Z={aku:"sarj",solon:"lamba",sagon:"lamba",solarka:"lamba",sagarka:"lamba",havadusuk:"gosterge",sueksik:"gosterge"};
// Bir arada görülemeyecek gözlemler
const CELISIR=["mars-ses-yok mars-tik mars-tikirti mars-yavas mars-doner mars-bosa mars-birakmiyor isi-zor gec","guc-yok hepsi-soluk mars-yavas mars-doner mars-tikirti sarj-lamba stop gos-hepsi guc-kontak guc-grup","hararet-yuksek hararet-dusuk","sarj-lamba sarj-lamba-yok","sarj-dusuk sarj-yuksek","hid-tek hid-yavas emn-hidrolik","uzun-sol uzun-sag uzun-iki far-hic","kisa-sol kisa-sag kisa-iki far-hic","park-sol park-sag park-iki","gos-acilmiyor gos-hepsi","yag-basinc yag-ikaz-yok","dorse-hic dorse-islev dorse-tek","fan-surekli fan-donmuyor","fr-calismiyor fr-sogutmuyor fr-kapaniyor","ak-yok ak-yurumuyor ak-kaldirmiyor","klima-devrede-degil klima-sogutmuyor","mars-birakmiyor mars-ses-yok"].map(x=>x.split(" "));
