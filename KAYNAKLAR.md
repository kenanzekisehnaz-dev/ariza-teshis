# Ölçüm değerlerinin kaynakları

Kontrol tarihi: 31.12.2026. Üreticinin kendi değeri her zaman bunlardan önce gelir.

| Değer | Kaynak | Sonuç |
|---|---|---|
| Dinlenmiş akü 12,4 V (%75), 12,2 V (%50) | Komatsu akü posteri, Delco Remy teşhis kitabı | Uyuyor |
| Yüzey şarjı: 1 dakika far, 2 dakika bekleme | Delco Remy teknik not | Bekleme süresi eklendi |
| Marş ve şarj kablosunda kayıp en çok 0,5 V / 1 V | Delco Remy teşhis kitabı | Uyuyor |
| Şarj 24 V: 28 V civarı, 27,5-28,5 V dışı arıza | TM 9-2320-386 | Uygulamadaki 27-29,5 V aralığı daha geniş, uyuyor |
| Şarj üst sınırı 15 V / 30 V | Delco Remy 15,5 / 31 V, TM 9-2320-386 30 V | Uygulama dikkatli tarafta, soğuk notu eklendi |
| Diyot testi 0,5 V AC | ASE T8 çalışma notu (üretici kaynağı değil) | Uyuyor |
| Kontak kapalı akım 50-80 mA | Fleet Maintenance, International IK0800025 (50 mA) | Uyuyor. Fazla donanımlı araçta normali daha yüksek olabilir |
| Seri iki akü farkı | Rotronics: 0,2 V | 0,3 V yanlıştı, 0,2 V yapıldı |
| CAN 60 / 120 / 40 Ω, şaseye 1000 Ω üstü | NHTSA MC-10130808, MC-10129150 | Uyuyor |
| CAN 2,5 V civarı | Enovation Controls, NHTSA MC-10129150 | Uyuyor |
| 9 uçlu soket A şase, B artı, C CAN-H, D CAN-L | AutoPi, NHTSA MC-10130808 (C, D) | Uyuyor |
| Röle ve uç numaraları 15, 30, 31, 50, 85, 86, 87 | DIN 72552 (Vikipedi) | Uyuyor |
| Üç uçlu sensör 5 V, 0,5-4,5 V | VMAC, TE ve SSI sensör sayfaları | Uyuyor |
| ABS sensörü 0,25 V AC, 1200-2700 Ω | NHTSA SB-10058384, MC-10163232 | Uyuyor |
| EBS fişi 1-7 | Hella, Erich Jaeger (ISO 7638) | Uyuyor |
| Enjektör gerilimi | Perkins 1106D: 70 V | "80 V" yerine "yaklaşık 70 V, bazılarında daha yüksek" |
| AdBlue %31,8-33,2 | BASF (ISO 22241) | Aralık eklendi |
| AdBlue donma -11 °C | Cummins (saklama alt sınırı -11 °C) | Uyuyor |
| Akülü makine gövde yalıtımı 50.000 Ω | Hyster kitabı | Uyuyor |
| 60 V DC, nemli ortamda 30 V | SELV/PELV sınırları özeti | Nemli ortam uyarısı eklendi |
| Gerilim düşümü: bağlantı 0 V, kablo 0,2 V, anahtar 0,3 V, şase 0,1 V | Fluke | Derslere eklendi |
| Akü kutbu ile başlığı arasında kayıp olmamalı, marşa en çok 15 saniye | AA1Car | Uyuyor |
| 12 V röle bobini 50-120 Ω | O'Reilly Auto Parts | Derse eklendi |
| Multimetre yuvaları: siyah COM, volt ve ohm VΩ, akım ayrı A yuvası (10 A) | Fluke | Temel derse eklendi |
| Röle tezgah testi: boşta 30-87 açık, 85-86'ya 12 V verilince tık ve 30-87 kapalı | NAPA | Röle dersine eklendi |
| PTO izni: vites boşta değilse, park freni bırakılırsa veya debriyaja basılırsa PTO kapanır | Peterbilt gövde modülü kılavuzu | Emniyet haritasına işlendi (src/veri-izin.js). Kilitler araca göre açılıp kapatılabilir |
| PTO izni: motor ve çıkış devri sınır içinde olmalı | Allison MD 3060 | Hız sensörü PTO ile bağlandı |
| Marşta nötr ve debriyaj anahtarı | NHTSA MC-10115596 | "Şart eksik" ile "sensör yanlış" ayrıldı |
| Kilit kolu anahtarı kopuksa bütün hareketler durur | Komatsu PC300-8 | Uyuyor |
| Motor freni debriyaj anahtarına bağlıdır | NHTSA SB-10082840 | Debriyaj anahtarı eklendi |
| Diferansiyel kilidi ikaz müşürü | TM 5-2420-224-20-1 | Eklendi |
| Diyotlu rölede yön önemli | Hella röle kataloğu | Derse eklendi |
| PTO: park freni, boş vites, takoz | Muncie PTO kitabı | Soğukta dönme uyarısı eklendi |
| Soğutucu ünite kendiliğinden çalışır | Thermo King kitabı | Uyuyor |

## Kaynakla doğrulanamayanlar

- Nötr sensörü bozukken damperin kalkmaması: Kenan'ın saha bilgisi. Kaynak, nötr izninin PTO'yu kestiğini doğruluyor. Kilit her araçta yoktur.
- Haritada `*` ile işaretli bağlantılar (uygulamada "Kaynakla doğrulanmadı" yazar): kasa indi müşürü, kapak/ayak sınır anahtarı, koltuk anahtarının yürüyüşü kesmesi park freni müşürünün marşı kesmesi, vites için fren pedalı ve nötr sensörü, retarderde gaz ve sıcaklık bilgisi: genel çalışma mantığıdır, tek bir üretici kitabıyla doğrulanmadı.
- Retarder sıcaklık sensörünün yanlış bilgi vermesi: kaynak bulunamadı, haritada yalnız şart olarak gösterilir, sebep olarak eklenmedi.

- Acemi derslerindeki el işi sırası (gözle tur, soket açma, hava yolu, EGR ve turbo kolu): genel atölye uygulamasıdır, üretici kitabı değildir.

- Lamba şasesinde kesin arıza saydığımız 0,5 V: Fluke'un genel sınırı şase için 0,1 V'tur. Derste ara bölge (0,1-0,5 V) ayrıca anlatılır.
- 24 V röle bobininin direnci: kaynak bulunamadı, sayı verilmedi.
- Sebeplerin puanları ve sırası: tahmindir, gerçek arıza kayıtlarıyla düzeltilecek.
- Retarderin yağ ısınınca ve gaza basılınca devreden çıkması. Yalnız ABS sırasında çıkması Prevost kitabıyla doğrulandı.
- Havalı süspansiyon, yük sınırlayıcı, diferansiyel kilidi ve üst yapı adımları için üretici kitabı okunamadı.

## Arıza kodları

SPN adları şu listelerin en az ikisinde aynı anlama geliyorsa alındı: NHTSA MC-10141869 (SPN tablosu), Cummins listeleri (rvtechlibrary, diesellaptops ISX15, Kato Works), Detroit DD15 (diesellaptops), Bendix BW2786 (ABS), CARB HDOBD tabloları. Listelerin çeliştiği kodlar (örnek: 862, 3490, 3556, 4094) alınmadı. FMI anlamları: CODESYS J1939 kitaplığı, Cummins ve Polaris kod sayfaları.
