// Arıza kodu, defter ve şema ekranlarının tarayıcı testi. docs/ kopyası üzerinde çalışır.
import {createRequire} from "module"; const rq=createRequire(import.meta.url); import {execSync} from "child_process"; import http from "http"; import fs from "fs"; import os from "os";
const {chromium}=rq(execSync("npm root -g").toString().trim()+"/playwright"), tip={html:"text/html",js:"text/javascript",png:"image/png",webmanifest:"application/manifest+json"};
const kok=fs.mkdtempSync(os.tmpdir()+"/ek-")+"/";fs.cpSync("docs",kok,{recursive:true});
const srv=http.createServer((q,r)=>{const f=kok+(q.url.split("?")[0].slice(1)||"index.html");if(!fs.existsSync(f)){r.writeHead(404);return r.end()}r.writeHead(200,{"content-type":tip[f.split(".").pop()]});r.end(fs.readFileSync(f))});await new Promise(r=>srv.listen(0,r));
const b=await chromium.launch(),p=await(await b.newContext({viewport:{width:360,height:740},locale:"tr-TR"})).newPage(),h=[];p.setDefaultTimeout(6000);p.on("pageerror",e=>h.push(e.message));
const T=t=>p.getByRole("button",{name:t}).first().click(),S=(n,f)=>p.screenshot({path:`/tmp/e${n}.png`,fullPage:!!f}),M=()=>p.locator("main").innerText(),H=()=>p.locator("h1").innerText(),bek=(ad,k)=>{console.log(k?"✓":"HATA",ad);if(!k)h.push(ad)};
const say=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('ariza-defter-1')||'[]').length),ekr=async e=>{await p.evaluate(e=>localStorage.setItem('ariza-teshis-1',JSON.stringify({ekran:e,y:[]})),e);await p.reload()};
const tas=async ad=>bek("taşma yok: "+ad,await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
await p.goto(`http://localhost:${srv.address().port}/`);await p.evaluate(()=>navigator.serviceWorker.ready);await S(0);
// kod
await T("Arıza kodu ara");await p.fill("#spn","100");await p.fill("#fmi","1");let m=await M();bek("SPN 100 FMI 1",m.includes("Motor yağı basıncı")&&m.includes("çok altında"));await S(1);await tas("kod");
await p.locator("#kods [data-b]").click();bek("koddan belirtiye",(await H()).includes("Yağ basıncı"));await p.goBack();bek("geri: kod",await H()==="Arıza kodu"&&await p.inputValue("#spn")==="100");
await p.fill("#spn","862");bek("bilinmeyen kod",(await M()).includes("doğrulanmış listemde yok"));await p.fill("#spn","520210");bek("üretici kodu",(await M()).includes("üreticiye ayrılmış"));await p.goBack();
// şema ve defter
await T("Kamyon ve çekici");await T("Çöp");await p.fill("#ara","sol uzun");await T("Sol uzun far");await p.locator("[data-is=zaman]").click();await p.locator("[data-is=teshis]").click();await p.locator("main .cev button").first().click();await p.getByText("devre şeması ve ölçüm").click();await p.locator(".semad").scrollIntoViewIfNeeded();await p.locator(".semad").screenshot({path:"/tmp/e2.png"});await tas("şema");
await T("Deftere kaydet");await T("Kaydet");bek("boş kayıt reddi",await p.locator("#khata").isVisible());await p.selectOption("#ksebep",{index:2});await p.fill("#karac","<b>34 test</b>");await p.fill("#knot","deneme");await S(3);await p.locator("#kform button").click();
bek("defterde",await H()==="Arıza defteri"&&(await M()).includes("<b>34 test</b>"));await S(4);await tas("defter");await p.goBack();bek("geri teşhise + geçmiş",(await M()).includes("Defterinde bu belirti var"));
// güncelleme defteri siliyor mu
fs.writeFileSync(kok+"sw.js",fs.readFileSync(kok+"sw.js","utf8").replace(/ariza-\w{12}/,"ariza-yeni"));fs.writeFileSync(kok+"index.html",fs.readFileSync(kok+"index.html","utf8").replace(/SURUM="[\d.]+/,'SURUM="9.9'));
await p.reload();await p.locator(".haber button").click();await p.waitForFunction(()=>typeof SURUM!=="undefined"&&SURUM.startsWith("9.9"));bek("güncellemede defter duruyor",await say()===1);
await ekr('defter');await T("Kaydı sil");bek("tek dokunuş silmiyor",await say()===1);await T("Silmek için");bek("silindi",await say()===0);
// dersler
await ekr('ana');await T("Ölçüm dersleri");await S(6);
for(const [i,ad] of ["Gerilim düşümü","Şase testi","Röle ölçümü","CAN hattı"].entries()){await T(ad);bek("ders "+ad,(await H()).startsWith(ad)&&!/undefined|\{\w+\}/.test(await M()));await tas(ad);await S("d"+i,true);await p.goBack();bek("geri: dersler",await H()==="Ölçüm dersleri")}
await p.evaluate(()=>localStorage.setItem('ariza-teshis-1',JSON.stringify({ekran:"teshis",tur:"cop",b:"can-cok",y:[]})));await p.reload();if(await p.locator('[data-is=turGec]').count())await p.locator('[data-is=turGec]').click();for(let i=0;i<8&&!await p.getByText("Nasıl ölçülür?").count();i++)await T("Atla");const once=await p.locator(".soru h3").innerText();await T("Nasıl ölçülür?");bek("sorudan derse",(await H()).startsWith("CAN hattı"));await T("Geri");bek("dersten aynı soruya",await p.locator(".soru h3").innerText()===once);await S(7);
// bütün şemalar
await ekr('semalar');await p.evaluate(()=>{document.querySelectorAll("details").forEach(d=>d.open=true)});await tas("bütün şemalar");
const tasan=await p.evaluate(()=>[...document.querySelectorAll(".sema svg")].flatMap(s=>{const k=s.getBoundingClientRect();return[...s.querySelectorAll("text")].filter(t=>{const r=t.getBoundingClientRect();return r.right>k.right+1||r.left<k.left-1}).map(t=>s.getAttribute("aria-label").slice(0,20)+": "+t.textContent)}));bek("şema yazıları sığıyor "+tasan,!tasan.length);
const cak=await p.evaluate(()=>[...document.querySelectorAll(".sema svg")].flatMap(s=>{const l=[...s.querySelectorAll("text:not(.har)")].map(t=>[t,t.getBoundingClientRect()]),o=[];l.forEach(([a,x],i)=>l.slice(i+1).forEach(([c,y])=>{if(x.left<y.right-1&&y.left<x.right-1&&x.top<y.bottom-3&&y.top<x.bottom-3)o.push(a.textContent+"/"+c.textContent)}));return o}));bek("şema yazıları çakışmıyor "+cak,!cak.length);
await p.setViewportSize({width:1500,height:900});await p.evaluate(()=>{const f=[...document.querySelectorAll(".sema svg")];document.body.innerHTML='<div class="sema" style="display:grid;grid-template-columns:repeat(5,1fr);gap:10px;padding:10px"></div>';f.forEach(x=>document.querySelector(".sema").append(x))});await S(5,true);
console.log("hatalar",h);await b.close();srv.close();srv.closeAllConnections();process.exit(h.length?1:0);
