// 55 araç türü. p: hangi belirtilerin öne çıkacağı ("yol" = trafik lambaları var, "saha" = yalnız çalışma/tepe lambası, "dorse").
// marsYok: bu türde marş ve şarj devresi yok ya da bu sürümün dışında. not: teşhisten önce bilinmesi gereken.
const N_AKULU = "Akülü modelde marş motoru ve alternatör yoktur, akü grubu yüksek akım verir. Marş ve şarj belirtileri yalnız dizel, benzinli veya LPG'li model içindir. Çekiş aküsü ve sürücü için “Akülü makine” başlığını kullan, güç dağıtımı adımlarını onlara uygulama. Akülü modelde gövde çoğunlukla şase değildir, ölçü aletinin eksi ucunu kumanda aküsünün eksisine tut.";
const N_ADR = "Dolum, boşaltım alanında veya tankta gaz varken elektrik ölçümü yapma, fiş ve sigorta sökme. Kıvılcım patlamaya yol açabilir. Aracı önce güvenli alana al.";
const N_UST = "Üst yapının çoğu zaman şasiden ayrı sigorta ve röle kutusu olur. Çalışmayan parça üst yapıdaysa önce o kutuya bak.";
const N_FRIGO = "Soğutucu ünitenin kendi motoru, aküsü ve şarj sistemi olabilir. Kasa soğumuyorsa “Soğutucu ünite” başlığını kullan, diğer başlıklar araç devresi içindir.";
const TURLER = [
 {id:"is", ad:"İş makinesi", alt:[
  {ad:"Kazı", tur:[["paletli-ekskavator","Paletli ekskavatör","saha"],["lastikli-ekskavator","Lastikli ekskavatör","yol"],["mini-ekskavator","Mini ekskavatör","saha"],["beko-loder","Beko loder","yol"],["kanal-kazici","Kanal kazıcı","saha"]]},
  {ad:"Yükleme", tur:[["lastikli-yukleyici","Lastikli yükleyici","yol"],["paletli-yukleyici","Paletli yükleyici","saha"],["mini-yukleyici","Mini yükleyici","saha"]]},
  {ad:"İtme ve tesviye", tur:[["dozer","Dozer","saha"],["greyder","Greyder","yol"],["skreyper","Skreyper","yol"]]},
  {ad:"Sıkıştırma", tur:[["toprak-silindiri","Toprak silindiri","yol"],["asfalt-silindiri","Asfalt silindiri","yol"],["lastik-silindir","Lastik tekerlekli silindir","yol"]]},
  {ad:"Yol", tur:[["finiser","Asfalt finişeri","saha"],["freze","Asfalt kazıma makinesi (freze)","saha"],["stabilizasyon","Stabilizasyon makinesi","saha"]]},
  {ad:"Kaldırma", tur:[["mobil-vinc","Mobil vinç","yol",{not:N_UST}],["paletli-vinc","Paletli vinç","saha"],
    ["kule-vinc","Kule vinç","saha",{marsYok:1,not:"Kule vinç genelde 400 V şebekeyle çalışır, marş ve alternatör devresi yoktur. Pano ve motor devresine yalnız yetkili elektrikçi müdahale etmeli. Buradaki adımlar yalnız 12/24 V lamba devreleri ve yük göstergesi içindir. Lamba 230 V ise uygulama kapsamı dışındadır."}],
    ["forklift","Forklift","yol",{not:N_AKULU}],["telehandler","Telehandler","yol"],["makasli","Makaslı platform","saha",{not:N_AKULU}],["eklemli","Eklemli platform","saha",{not:N_AKULU}]]},
  {ad:"Delme ve temel", tur:[["fore-kazik","Fore kazık makinesi","saha"],["kaya-delici","Kaya delici","saha"],["sondaj","Sondaj makinesi","saha"]]},
  {ad:"Maden taşıma", tur:[["kaya-kamyonu","Kaya kamyonu","yol"],["belden-kirma","Belden kırma kamyon","yol"]]}]},
 {id:"kamyon", ad:"Kamyon ve çekici", alt:[
  {ad:"Yük", tur:[["acik-kasa","Açık kasa","yol"],["kapali-kasa","Kapalı kasa","yol"],["tenteli","Tenteli","yol"],["frigorifik","Frigorifik","yol",{not:N_FRIGO}]]},
  {ad:"Çekici", tur:[["cekici","TIR çekicisi","yol"]]},
  {ad:"İnşaat", tur:[["damperli","Damperli kamyon","yol"],["transmikser","Transmikser","yol",{not:N_UST}],["beton-pompasi","Beton pompası","yol",{not:N_UST}]]},
  {ad:"Tanker", tur:[["t-akaryakit","Akaryakıt tankeri","yol",{not:N_ADR}],["t-su","Su tankeri","yol"],["t-sut","Süt tankeri","yol"],["t-kimyasal","Kimyasal tankeri","yol",{not:N_ADR}]]},
  {ad:"Özel amaçlı", tur:[["vincli","Vinçli kamyon","yol",{not:N_UST}],["cop","Çöp kamyonu","yol",{not:N_UST}],["itfaiye","İtfaiye","yol",{not:N_UST}],["vidanjor","Vidanjör","yol",{not:N_UST}],["kurtarici","Kurtarıcı","yol",{not:N_UST}],["oto-tasiyici","Oto taşıyıcı","yol",{not:N_UST}],["kar-kureme","Kar küreme ve tuzlama","yol",{not:N_UST}]]}]},
 {id:"dorse", ad:"Dorse", alt:[
  {ad:"Dorse türü", tur:[["d-tenteli","Tenteli dorse","dorse"],["d-frigorifik","Frigorifik dorse","dorse",{not:N_FRIGO}],["d-damperli","Damperli dorse","dorse"],["d-tanker","Tanker dorse","dorse",{not:N_ADR}],["d-lowbed","Lowbed dorse","dorse"],["d-konteyner","Konteyner taşıyıcı dorse","dorse"],["d-silobas","Silobas dorse","dorse"]]}]}
];
