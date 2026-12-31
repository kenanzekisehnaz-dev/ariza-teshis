import {createRequire} from "module"; const rq=createRequire(import.meta.url); import {execSync} from "child_process"; import http from "http"; import fs from "fs";
const {chromium}=rq(execSync("npm root -g").toString().trim()+"/playwright");
const b=await chromium.launch(); const h=[];
if(process.argv[2]==="ikon"){for(const s of[180,192,512]){const p=await b.newPage({viewport:{width:s,height:s}});await p.goto(new URL("ikon.html",import.meta.url).href);await p.screenshot({path:`src/ikon-${s}.png`})}await b.close();process.exit()}
const srv=http.createServer((q,r)=>{const f="docs/"+(q.url.split("?")[0].slice(1)||"index.html");if(!fs.existsSync(f)){r.writeHead(404);return r.end()}r.writeHead(200,{"content-type":f.endsWith("html")?"text/html":f.endsWith("js")?"text/javascript":f.endsWith("png")?"image/png":"application/manifest+json"});r.end(fs.readFileSync(f))}).listen(8123);
const c=await b.newContext({viewport:{width:390,height:780},deviceScaleFactor:1,locale:"tr-TR"}),p=await c.newPage();
p.on("pageerror",e=>h.push(e.message));p.on("console",m=>m.type()==="error"&&h.push(m.text()));
await p.goto("http://localhost:8123/");await p.evaluate(()=>navigator.serviceWorker.ready);
const E=(q,f)=>({T:t=>q.getByRole("button",{name:t}).first().click(),S:n=>q.screenshot({path:`/tmp/${n}.png`,fullPage:!!f}),H:()=>q.locator("h1").innerText(),tas:()=>q.evaluate(()=>document.documentElement.scrollWidth-innerWidth),bos:async()=>(await q.locator("body").innerText()).match(/\{\w+\}|undefined|NaN/g),
 sec:async(...l)=>{for(const a of l){await q.fill("#ara",a);await q.locator("#liste .isr").first().click()}await q.locator('[data-is="zaman"]').click();await q.locator('[data-is="teshis"]').click()},yan:t=>q.locator(".cev button",{hasText:t}).first().click()});
const bek=(ad,k)=>{console.log(k?"✓":"HATA",ad);if(!k)h.push(ad)};
const {T,H,S,sec,yan,tas,bos}=E(p);
await T("Kamyon ve çekici");await T("Damperli kamyon");await sec("sol uzun");await S("t1");bek("tek belirti",await H()==="Sol uzun far yanmıyor");
await yan("Sağlam");await yan("Yandı");await S("t2");bek("ampul sonucu",(await p.locator(".sonuc h2").innerText())==="Ampul yanmış");bek("taşma",await tas()<=0);
// internetsiz ve geri
srv.close();srv.closeAllConnections();await c.setOffline(true);await p.reload();bek("çevrimdışı",await H()==="Sol uzun far yanmıyor");
await p.goBack();bek("geri: zaman",await H()==="Ne zaman oluyor?");await p.goBack();bek("geri: seçim korunuyor",await p.locator('.isr[aria-pressed="true"]').count()===1);await c.setOffline(false);await new Promise(r=>srv.listen(8123,r));
await p.locator('[data-is="zaman"]').click();const sc=()=>p.locator('.cip [aria-pressed="true"]').allInnerTexts();bek("ilk seçenek sürekli",(await p.locator(".cip button").first().innerText()).startsWith("Sürekli"));await T("Soğukta");await T("Yük altında");bek("koşullar birlikte",(await sc()).length===2);await T("Sürekli");bek("sürekli tek başına",(await sc()).join()==="Sürekli, her zaman");await S("t8");await T("Soğukta");bek("koşul sürekliyi kaldırır",(await sc()).join()==="Soğukta");
// çok belirti
let n0;const c2=await b.newContext({viewport:{width:360,height:740},colorScheme:"dark"}),q=await c2.newPage();q.setDefaultTimeout(6000);q.on("pageerror",e=>h.push(e.message));const U=E(q),ac=async(g,tur)=>{await q.goto("about:blank");await q.goto(new URL("dist/tek/ariza-teshis.html",import.meta.url).href);await q.evaluate(()=>localStorage.clear());await q.reload();await U.T(g);await U.T(tur)};
await ac("Kamyon ve çekici","Damperli");await U.sec("bütün lambalar soluk","marş yavaş","göstergelerin hepsi");await U.S("t3");bek("ortak sebep başta",/kutup başı|Akü boş/.test(await q.locator(".sb .ad").first().innerText()));
for(let n=0;n<10&&!await q.locator(".sonuc").count();n++){const s=await q.locator(".soru h3").innerText();await U.yan(/sarsıntıda kesilip/.test(s)?"Evet":/Nerede kesiliyor/.test(s)?"Kutup başında":/başlıklarını/.test(s)?"Gevşek":/kutbu ile/.test(s)?"0,2":/Atla|Bilmiyorum/)}await U.S("t4");bek("kutup sonucu",/kutup başı/.test(await q.locator(".sonuc h2").innerText()));bek("eklenen belirti listede",await q.locator(".secl li").count()>=3);bek("taşma 360",await U.tas()<=0);
await q.locator("summary",{hasText:"Seçtiğin"}).click();n0=await q.locator(".secl li").count();await q.locator("[data-cikar]").first().click();bek("belirti çıkarıldı",await q.locator(".secl li").count()===n0-1);await q.locator("summary",{hasText:"Yanıtların"}).click();n0=await q.locator("[data-sil]").count();await q.locator("[data-sil]").first().click();bek("yanıt silindi",await q.locator("[data-sil]").count()===n0-1);
await U.T("Başka belirti ekle");await U.S("t5");bek("ekleme ekranı",await U.H()==="Ne fark ettin?");
// iki ayrı arıza
await ac("Kamyon ve çekici","Çekici");await U.sec("şarj lambası","silecek hiç");for(let n=0;n<12&&!await q.locator(".sonuc").count();n++){const s=await q.locator(".soru h3").innerText();await U.yan(/kayış/i.test(s)?"Kopuk":/sigortası sağlam/.test(s)?"Atmış":/yeni sigorta/.test(s)?"Dayanıyor":/Voltaj göstergesi|Şarj|Farlar/i.test(s)?"Evet":/gerilim/.test(s)?"Yok":/ses geliyor/.test(s)?"Hiç":/Atla|Bilmiyorum/)}
await U.S("t6");bek("iki ayrı arıza",(await q.locator("main").innerText()).includes("2 ayrı arıza"));
// tür süzgeci, arama ve her gözlemde boşluk/taşma
await ac("İş makinesi","Kule vinç");bek("kule vinçte marş yok",await q.getByText("Marşa basınca").count()===0);await ac("Dorse","Lowbed");await U.S("t7");bek("dorse grubu açık",await q.getByText("Dorsede hiçbir lamba").isVisible());
await ac("İş makinesi","Paletli ekskavatör");await q.fill("#ara","MOTOR çekmiyor");bek("arama",await q.locator("#liste .isr").count()>0);
const kot=await q.evaluate(async()=>{const o=[];for(const id in GOZLEM){localStorage.setItem("ariza-teshis-1",JSON.stringify({ekran:"teshis",tur:"yok",sec:[id,"hepsi-soluk"].filter((x,i,a)=>a.indexOf(x)===i),kos:["ara"],y:[]}));o.push(id)}return o});
for(const id of kot.filter((_,i)=>i%8===0)){await q.evaluate(i=>localStorage.setItem("ariza-teshis-1",JSON.stringify({ekran:"teshis",tur:"yok",sec:[i],kos:[],y:[]})),id);await q.reload();await q.evaluate(()=>document.querySelectorAll("details").forEach(d=>d.open=true));const x=await U.bos(),t=await U.tas();if(x||t>0)bek(`${id} ${x} ${t}`,false)}
console.log("hatalar",h);await b.close();srv.close();srv.closeAllConnections();process.exit(h.length?1:0);
