// Ara sürümleri atlama denemesi: eski yayını aç, bir teşhisi yarım bırak, yeni docs'a geç, seçimlerin ve internetsiz açılışın sağlam kaldığına bak.
import {createRequire} from "module"; const rq=createRequire(import.meta.url); import {execSync} from "child_process"; import http from "http"; import fs from "fs"; import os from "os";
const {chromium}=rq(execSync("npm root -g").toString().trim()+"/playwright"), tip={html:"text/html",js:"text/javascript",png:"image/png",webmanifest:"application/manifest+json"};
const b=await chromium.launch();let kotu=0;
for(const surum of process.argv.slice(2)){
 const eski=fs.mkdtempSync(os.tmpdir()+"/eski-");execSync(`git archive ${surum} docs | tar x -C ${eski}`);let kok=eski+"/docs/";
 const srv=http.createServer((q,r)=>{const f=kok+(q.url.split("?")[0].slice(1)||"index.html");if(!fs.existsSync(f)){r.writeHead(404);return r.end()}r.writeHead(200,{"content-type":tip[f.split(".").pop()]});r.end(fs.readFileSync(f))});
 await new Promise(r=>srv.listen(0,r));const url=`http://localhost:${srv.address().port}/`,c=await b.newContext({viewport:{width:390,height:780}}),p=await c.newPage(),h=[];p.on("pageerror",e=>h.push(e.message));
 const T=t=>p.getByRole("button",{name:t}).first().click(), V=()=>p.evaluate(()=>SURUM);
 await p.goto(url);await p.evaluate(()=>navigator.serviceWorker.ready);const once=await V();
 await T("Kamyon ve çekici");await T("Damperli kamyon");await p.fill("#ara","sol uzun");await T("Sol uzun far yanmıyor");if(await p.locator("[data-is=zaman]").count()){await p.locator("[data-is=zaman]").click();await p.locator("[data-is=teshis]").click()}await p.locator(".cev button").first().click();
 const say=()=>p.locator("h1").innerText(),d1=await say();
 kok="docs/";await p.reload();await p.locator(".haber button").click({timeout:8000});await p.waitForFunction(v=>typeof SURUM!=="undefined"&&SURUM!==v,once,{timeout:8000});
 const d2=await say(),yan=await p.locator("text=Bu yanıtı sil").count(),yeni=await V();srv.close();srv.closeAllConnections();await c.setOffline(true);await p.reload();const son=await V(),kutu=await p.evaluate(()=>caches.keys());
 const ok=d1===d2&&yan===1&&son===yeni&&kutu.length===1&&!h.length;if(!ok)kotu=1;console.log(ok?"TAMAM":"HATA",once,"→",yeni,"|",d1,"|",d2,"| internetsiz:",son,kutu,h);await c.close();
}
await b.close();process.exit(kotu);
