# Arıza teşhis

İş makinesi, kamyon ve dorse için belirtiden yola çıkan elektrik arıza teşhis uygulaması. Aydınlatma, marş, şarj, güç dağıtımı, gösterge ve sensörler, silecek, korna, emniyet devreleri, ön ısıtma, klima, hidrolik kumanda, CAN hattı ve motor sensörlerini kapsar. Telefona kurulur ve internetsiz çalışır.

## Yapı

- `src/veri-*.js`: araç türleri, sebepler, sorular ve belirtiler. İçerik ekleyip çıkarmak için yalnız bunlar değişir.
- `src/veri-paket1.js`: güç dağıtımı, gösterge, silecek, korna ve emniyet içeriği.
- `src/veri-paket2.js`: ön ısıtma, klima, hidrolik kumanda, CAN ve motor sensörleri.
- `src/veri-paket3.js`: kabin, şanzıman, hava, süspansiyon, takograf, ABS/EBS, egzoz arıtma, yük/limit, üst yapı, soğutucu ünite, akülü makine.
- `src/veri-kodlar.js`: J1939 arıza kodları (SPN ve FMI). `src/veri-sema.js`: devre şemaları. `src/veri-ders.js`: ölçüm dersleri.
- `src/ekler.js`: arıza kodu, arıza defteri ve şema ekranları.
- `KAYNAKLAR.md`: ölçüm değerlerinin ve kodların kaynakları.
- `src/motor.js`: yanıtlara göre sebepleri puanlayan ve eleyen teşhis motoru.
- `src/arayuz.js`, `src/stil.css`: ekranlar.
- `docs/`: GitHub Pages'in yayınladığı, üretilmiş sürüm. Elle değiştirilmez.

## Güncelleme

1. `src` içindeki veriyi değiştir, `src/surum.txt` içindeki sürümü artır.
2. `node test.mjs` ile veriyi denetle.
3. `node build.mjs` ile `docs/` klasörünü üret ve gönder.

`tarayici.mjs` ve `ekler-test.mjs`, Playwright ile telefon boyutunda tarayıcı testleridir.

Volt değerleri geneldir. Aracın servis kitabındaki değer farklıysa o geçerlidir.

`node atla.mjs <eski-commit>`: eski yayından bu sürüme doğrudan geçişi dener.
