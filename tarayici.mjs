import {createRequire} from "module"; const rq=createRequire(import.meta.url); import {execSync} from "child_process"; import http from "http"; import fs from "fs";
const {chromium}=rq(execSync("npm root -g").toString().trim()+"/playwright");
const b=await chromium.launch(); const h=[];
if(process.argv[2]==="ikon"){for(const s of[180,192,512]){const p=await b.newPage({viewport:{width:s,height:s}});await p.goto(new URL("ikon.html",import.meta.url).href);await p.screenshot({path:`src/ikon-${s}.png`})}await b.close();process.exit()}
const srv=http.createServer((q,r)=>{const f="docs/"+(q.url.split("?")[0].slice(1)||"index.html");if(!fs.existsSync(f)){r.writeHead(404);return r.end()}r.writeHead(200,{"content-type":f.endsWith("html")?"text/html":f.endsWith("js")?"text/javascript":f.endsWith("png")?"image/png":"application/manifest+json"});r.end(fs.readFileSync(f))}).listen(8123);
const c=await b.newContext({viewport:{width:390,height:780},deviceScaleFactor:1,locale:"tr-TR"}),p=await c.newPage();
p.on("pageerror",e=>h.push(e.message));p.on("console",m=>m.type()==="error"&&h.push(m.text()));
await p.goto("http://localhost:8123/");await p.evaluate(()=>navigator.serviceWorker.ready);
const T=(t)=>p.getByRole("button",{name:t}).first().click(), S=n=>p.screenshot({path:`/tmp/${n}.png`});
await S("1");await T("Kamyon ve çekici");await T("Damperli kamyon");await p.fill("#ara","sol uzun");await S("2");
await T("Sol uzun far yanmıyor");await S("3");
const tas=()=>p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
await T("Yanıyor");await T("Yanıyor");await T("Telli ampul");await T("Sağlam görünüyor");await T("Sağlam");await T("Temiz ve sıkı");await S("4");console.log("taşma",await tas());
await T("Yok veya çok düşük");await T("Akü voltajına yakın");console.log(await p.locator("main h2").first().innerText(),"|",await p.locator("main .sb:not(.semad)").count());
// internetsiz
srv.close();srv.closeAllConnections();await c.setOffline(true);await p.reload();console.log("çevrimdışı başlık:",await p.locator("h1").innerText());
await p.goBack();console.log("geri:",await p.locator("h1").innerText());
await c.setOffline(false);await new Promise(r=>srv.listen(8123,r));
// güncelleme
const sw=fs.readFileSync("docs/sw.js","utf8"),ix=fs.readFileSync("docs/index.html","utf8");
fs.writeFileSync("docs/sw.js",sw.replace(/ariza-\w{12}/,"ariza-yeni"));fs.writeFileSync("docs/index.html",ix.replace(/SURUM="[\d.]+/,'SURUM="9.9'));
await p.reload();await p.locator(".haber button").click({timeout:8000});await p.waitForTimeout(1200);await T("Nasıl çalışır");console.log("güncelleme sonrası:",(await p.locator("main").innerText()).match(/Sürüm.*/)[0]);
fs.writeFileSync("docs/sw.js",sw);fs.writeFileSync("docs/index.html",ix);
// tek dosya: dorse, kule vinç, git geçişi, 360px, koyu tema
const c2=await b.newContext({viewport:{width:360,height:640},colorScheme:"dark"}),q=await c2.newPage();q.setDefaultTimeout(6000);q.on("pageerror",e=>h.push(e.message));
await q.goto(new URL("dist/tek/ariza-teshis.html",import.meta.url).href);const U=t=>q.getByRole("button",{name:t}).first().click();
await U("Dorse");await U("Lowbed");console.log("dorse belirtileri:",await q.locator("#liste .sec").allInnerTexts());await U("Dorsede hiçbir");await q.screenshot({path:"/tmp/5.png"});
console.log("taşma360",await q.evaluate(()=>document.documentElement.scrollWidth-innerWidth));
for(let i=0;i<3;i++)await U("Geri");await U("İş makinesi");await U("Kule vinç");console.log("kule marş var mı:",await q.getByText("Marşa basınca").count());
await U("Geri");await U("Paletli ekskavatör");await q.fill("#ara","MARŞ basmıyor");console.log("arama:",await q.locator("#liste .sec").allInnerTexts());await U("Marşa basınca hiç");await U("Normal");await q.screenshot({path:"/tmp/6.png"});
await q.goBack();await q.fill("#ara","sol kısa");await U("Sol kısa far");await U("O da yanmıyor");console.log("geçiş:",await q.locator("h1").innerText());
await U("Geri");await q.fill("#ara","");await q.screenshot({path:"/tmp/7.png"});await q.locator("summary",{hasText:"Gösterge ve sensörler"}).click();await U("Yağ basıncı ikazı yanıyor");await q.screenshot({path:"/tmp/8.png"});await U("Seviye veya basınç düşük");await q.screenshot({path:"/tmp/9.png"});
console.log("boşluk kalan:",(await q.locator("body").innerText()).match(/\{\w+\}|undefined/g),"taşma",await q.evaluate(()=>document.documentElement.scrollWidth-innerWidth));
await q.goBack();await q.fill("#ara","acil");await U("Acil stopa basınca");await q.screenshot({path:"/tmp/10.png"});
// 3. paket: soğutucu, akülü, yük, takograf ekranları
const ac=async(g,tur,bel,yan,n)=>{await q.evaluate(()=>localStorage.clear());await q.goto("about:blank");await q.goto(new URL("dist/tek/ariza-teshis.html",import.meta.url).href);await U(g);await U(tur);await q.fill("#ara",bel);await q.locator("#liste .sec").first().click();for(const y of yan)await U(y);await q.screenshot({path:`/tmp/${n}.png`});
 console.log(n,await q.locator("h1").innerText(),"| sebep",await q.locator("main .sb:not(.semad)").count(),"| taşma",await q.evaluate(()=>document.documentElement.scrollWidth-innerWidth),"| boşluk",(await q.locator("body").innerText()).match(/\{\w+\}|undefined/g))};
await ac("Dorse","Frigorifik","elektrikle",[],"11");await ac("İş makinesi","Forklift","akülü makine hiç",["Hiçbir şey yok"],"12");await ac("İş makinesi","Kule vinç","yük gösterge",[],"13");await ac("Kamyon ve çekici","Çekici","takograf açılmıyor",[],"14");await ac("Kamyon ve çekici","Çöp","PTO devreye",["Evet, girmiyor"],"15");
console.log("hatalar",h);await b.close();srv.close();srv.closeAllConnections();
