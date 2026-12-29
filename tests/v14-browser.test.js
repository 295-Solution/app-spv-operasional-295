const fs=require('fs'),path=require('path'),http=require('http'),assert=require('node:assert/strict');
const {createMock}=require('./mock');
const {chromium}=require('/usr/local/lib/pnpm/5/.pnpm/playwright-core@1.59.1/node_modules/playwright-core');
const base=path.join(__dirname,'..');
const m=createMock();
const nowIso=new Date().toISOString();
const spv=m.login(0);
const call=(a,p={},t=spv)=>{const r=m.call(a,p,t);if(!r.ok)throw Error(a+': '+r.error);return r.data;};
const today=m.ctx.today_();
const lg=call('saveLogHarian',{Tanggal:today,Fokus_Aktivitas:['Operasional Kantor Nologaten & Maguwo'],Status_Kantor_Nologaten:'Aman',Status_Kantor_Maguwo:'Aman',Briefing_K3:'Sudah',Tim_Hadir:'4 orang',Ringkasan_Pekerjaan:'Ringkasan awal',Rencana_Besok:'Besok lanjut',Tidak_Ada_Proyek_Aktif:true});
call('saveLogHarian',{ID_Log:lg.id,Ringkasan_Pekerjaan:'Ringkasan diperbarui',Alasan_Edit:'Info tambahan dari installer'});

const server=http.createServer((req,res)=>{
 const u=new URL(req.url,'http://localhost');
 if(u.pathname==='/api'){
  let chunks='';req.on('data',c=>chunks+=c);req.on('end',()=>{
   const b=JSON.parse(chunks);
   res.writeHead(200,{'Content-Type':'application/json'});res.end(JSON.stringify(m.call(b.action,b.payload,b.token)));
  });return;
 }
 if(u.pathname==='/favicon.ico'){res.writeHead(204);res.end();return;}
 const file=path.join(base,'docs',u.pathname==='/'?'index.html':u.pathname);
 if(!file.startsWith(path.join(base,'docs'))||!fs.existsSync(file)){res.writeHead(404);res.end();return;}
 let body=fs.readFileSync(file);
 if(path.extname(file)==='.html')body=Buffer.from(body.toString().replace(/const API_URL = '[^']+';/,"const API_URL = '/api';"));
 res.writeHead(200,{'Content-Type':({'.html':'text/html','.jpg':'image/jpeg','.png':'image/png'})[path.extname(file)]||'application/octet-stream'});res.end(body);
});

(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const url='http://127.0.0.1:'+server.address().port+'/';
 const browser=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
 const errors=[];
 try{
  for(const [label,vp] of [['mobile-390',{width:390,height:844}],['desktop-1280',{width:1280,height:800}]]){
   const ctx=await browser.newContext({viewport:vp,locale:'id-ID',timezoneId:'Asia/Jakarta'});
   const page=await ctx.newPage();
   page.on('pageerror',e=>errors.push(label+' '+e.message));
   page.on('console',msg=>{if(msg.type()==='error')errors.push(label+' console '+msg.text());});
   await page.goto(url);
   assert.equal(await page.evaluate(()=>APP_BUILD),'v1.4-batas-log-riwayat-ops');
   await page.fill('#loginEmail','ops@example.test');
   await page.fill('#loginPin','111222');
   await page.locator('#loginForm').evaluate(f=>f.requestSubmit());
   await page.locator('#app').waitFor({state:'visible'});

   // Check month picker width >= 175px so text doesn't clip
   const periodBox=await page.locator('#period').boundingBox();
   assert.ok(periodBox&&periodBox.width>=175,label+' period width '+JSON.stringify(periodBox));

   // Navigate to Log Harian
   await page.locator('#nav [data-id="log"]').click();
   // Check revision badge and expandable details
   const container=label.startsWith('mobile')?'.log-mobile':'.log-desktop';
   const txt=await page.locator(container).innerText();
   assert.match(txt,/Diedit \d{2}\/\d{2} \d{2}\.\d{2} WIB/,label+' edit badge');
   const summary=page.locator(container+' .rev-details summary').first();
   await summary.click();
   const detailTxt=await page.locator(container+' .rev-list').first().innerText();
   assert.match(detailTxt,/Info tambahan dari installer/,label+' reason visible');
   assert.match(detailTxt,/Ringkasan awal -> Ringkasan diperbarui/,label+' diff visible');

   // Check new log form caption
   await page.locator('[data-action="new-log"]').click();
   await page.locator('#modal').waitFor({state:'visible'});
   const modalTxt=await page.locator('#modalBody').innerText();
   assert.match(modalTxt,/Batas pengisian log harian pukul 00\.01 WIB hari berikutnya\./,label+' cutoff notice');
   await page.locator('#modal [data-action="close"]').first().click();
   await page.locator('#modal').waitFor({state:'hidden'});

   // Check no horizontal overflow
   const size=await page.evaluate(()=>({w:innerWidth,s:Math.max(document.documentElement.scrollWidth,document.body.scrollWidth)}));
   assert.ok(size.s<=size.w+1,label+' overflow '+JSON.stringify(size));

   await ctx.close();
   console.log('ops v1.4 browser',label,'ok');
  }
  assert.deepEqual(errors,[]);
 }finally{
  await browser.close();
  server.close();
 }
})().catch(e=>{console.error(e);process.exit(1);});
