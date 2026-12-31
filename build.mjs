// src içindeki dosyaları tek HTML'de birleştirir. tek/: tek dosya, docs/: telefona kurulabilir sürüm
import fs from "fs"; import crypto from "crypto";
const k=new URL("./",import.meta.url).pathname, oku=f=>fs.readFileSync(k+"src/"+f,"utf8"), SURUM=oku("surum.txt").trim();
const kod=["veri-turler.js","veri-sebepler.js","veri-sorular.js","veri-belirtiler.js","veri-paket1.js","veri-paket2.js","veri-paket3.js","veri-kodlar.js","veri-sema.js","veri-ders.js","veri-izin.js","veri-gozlem.js","veri-tur.js","veri-nasil.js","motor.js","arayuz.js"].map(oku).join("\n").replace("/*EKLER*/",()=>oku("ekler.js"));
const yap=pwa=>oku("sablon.html").replace("<!--PWA-->",()=>pwa?'<link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="ikon-192.png"><link rel="apple-touch-icon" href="ikon-180.png"><meta name="apple-mobile-web-app-title" content="Arıza teşhis">\n':"").replace("/*STIL*/",()=>oku("stil.css")).replace("/*KOD*/",()=>`const SURUM=${JSON.stringify(SURUM)};${pwa?"self.PWA=true;":""}\n${kod}`);
for(const d of["dist/tek","docs"])fs.mkdirSync(k+d,{recursive:true});
fs.writeFileSync(k+"dist/tek/ariza-teshis.html",yap(false));
const h=yap(true);fs.writeFileSync(k+"docs/index.html",h);
// sw.js içindeki özet her değişiklikte farklı olur; tarayıcı yeni sürümü bundan anlar
fs.writeFileSync(k+"docs/sw.js",oku("sw.js").replace("OZET",crypto.createHash("sha256").update(h).digest("hex").slice(0,12)));
fs.copyFileSync(k+"src/manifest.webmanifest",k+"docs/manifest.webmanifest");
for(const f of fs.readdirSync(k+"src").filter(f=>f.endsWith(".png")))fs.copyFileSync(k+"src/"+f,k+"docs/"+f);
