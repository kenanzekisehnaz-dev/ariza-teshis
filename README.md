# Arıza teşhis

İş makinesi, kamyon ve dorse için belirtiden yola çıkan elektrik arıza teşhis uygulaması. Aydınlatma, marş ve şarj devrelerini kapsar. Telefona kurulur ve internetsiz çalışır.

## Yapı

- `src/veri-*.js`: araç türleri, sebepler, sorular ve belirtiler. İçerik ekleyip çıkarmak için yalnız bunlar değişir.
- `src/motor.js`: yanıtlara göre sebepleri puanlayan ve eleyen teşhis motoru.
- `src/arayuz.js`, `src/stil.css`: ekranlar.
- `docs/`: GitHub Pages'in yayınladığı, üretilmiş sürüm. Elle değiştirilmez.

## Güncelleme

1. `src` içindeki veriyi değiştir, `src/surum.txt` içindeki sürümü artır.
2. `node test.mjs` ile veriyi denetle.
3. `node build.mjs` ile `docs/` klasörünü üret ve gönder.

`tarayici.mjs`, Playwright ile telefon boyutunda tarayıcı testidir.

Volt değerleri geneldir. Aracın servis kitabındaki değer farklıysa o geçerlidir.
