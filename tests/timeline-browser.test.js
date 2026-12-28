const fs=require('fs'),path=require('path'),http=require('http'),assert=require('node:assert/strict');
const {createMock}=require('./mock');
let chromium;
for(const name of ['playwright','playwright-core','/usr/local/lib/pnpm/5/.pnpm/playwright-core@1.59.1/node_modules/playwright-core']){
 try{({chromium}=require(name));break;}catch(e){}
}
if(!chromium)throw Error('Playwright tidak ditemukan.');
const base=path.join(__dirname,'..');
const m=createMock(),token=m.login();
const call=(a,p={})=>{const r=m.call(a,p,token);if(!r.ok)throw Error(a+': '+r.error);return r.data;};
call('savePengeluaran',{Pos_Utama:'Project',No_Pekerjaan:'SO-100',Nama_Project:'Proyek Saran',Lokasi_Project:'Yogyakarta',Sub_Pos:'Material Tambahan',Uraian:'Kabel',Nominal:100000});
let legacyBackend=false;
const server=http.createServer((req,res)=>{
 const u=new URL(req.url,'http://localhost');
 if(u.pathname==='/api'){
  let chunks='';req.on('data',c=>chunks+=c);req.on('end',()=>{
   const b=JSON.parse(chunks),r=m.call(b.action,b.payload,b.token);
   if(legacyBackend&&b.action==='bootstrap'&&r.ok){delete r.data.options.statusTimelineProyek;delete r.data.options.proyekSuggestions;}
   res.writeHead(200,{'Content-Type':'application/json'});res.end(JSON.stringify(r));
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
 let browser;
 try{
  browser=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--disable-gpu']});
  const context=await browser.newContext({viewport:{width:1280,height:900},acceptDownloads:true});
  const page=await context.newPage();
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',msg=>{if(msg.type()==='error')errors.push(msg.text());});
  await page.goto('http://127.0.0.1:'+server.address().port+'/');
  await page.fill('#loginEmail','ops@example.test');
  await page.fill('#loginPin','111222');
  await page.locator('#loginForm').evaluate(f=>f.requestSubmit());
  await page.locator('#app').waitFor({state:'visible'});
  await page.locator('#nav [data-id="log"]').click();
  await page.locator('[data-action="new-log"]').click();

  const rows=page.locator('[data-timeline-row]');
  const add=page.locator('[data-action="timeline-add"]');
  const field=(i,k)=>page.locator('#tl-'+i+'-'+k);
  const save=()=>page.locator('#saveBtn').click();
  const closed=()=>page.locator('#modal').waitFor({state:'hidden'});
  const error=async text=>{
   await save();
   await page.locator('#formError').waitFor({state:'visible'});
   assert.match(await page.locator('#formError').innerText(),text);
  };
  assert.equal(await rows.count(),1);
  assert.equal(await page.locator('#timelineNone').isChecked(),false);
  assert.equal(await field(0,'namaProyek').getAttribute('list'),'timeline-project-list');
  const suggestions=await page.locator('#timeline-project-list option').evaluateAll(es=>es.map(e=>e.value));
  assert.ok(suggestions.includes('Proyek Saran (SO-100)'));
  assert.equal(await field(0,'progresPct').getAttribute('step'),'5');
  assert.equal(await field(0,'progresPct').getAttribute('min'),'0');
  assert.equal(await field(0,'progresPct').getAttribute('max'),'100');

  await page.fill('#f-Tim_Hadir','4 orang');
  await page.selectOption('#f-Briefing_K3','Sudah');
  await page.fill('#f-Ringkasan_Pekerjaan','Verifikasi proyek harian');
  await page.fill('#f-Rencana_Besok','Lanjutkan instalasi');
  await page.locator('[data-multi-name="Fokus_Aktivitas"]').first().check();

  await error(/Nama Proyek.*wajib/);
  await field(0,'namaProyek').fill('Proyek Saran (SO-100)');
  await field(0,'targetSelesai').fill('2027-01-05');
  await field(0,'progresPct').fill('70');
  await add.click();await add.click();
  assert.equal(await rows.count(),3);
  assert.equal(await field(0,'namaProyek').inputValue(),'Proyek Saran (SO-100)');
  await rows.nth(2).locator('[data-action="timeline-remove"]').click();
  assert.equal(await rows.count(),2);

  await field(1,'namaProyek').fill('Proyek B');
  await field(1,'targetSelesai').fill('2026-12-27');
  await field(1,'progresPct').fill('80');
  for(const status of ['Berisiko Molor','Terlambat']){
   await field(1,'status').selectOption(status);
   assert.equal(await rows.nth(1).locator('[data-tl-required]').isVisible(),true);
   assert.equal(await rows.nth(1).locator('[data-tl-required]').innerText(),'*wajib');
   await error(/Penyebab & Tindak Lanjut wajib/);
  }
  await field(1,'catatan').fill('Material kabel tertahan; ganti supplier besok pagi');
  await field(0,'progresPct').evaluate(e=>{e.value='101';});
  await page.locator('#entityForm').evaluate(f=>f.dispatchEvent(new Event('submit',{bubbles:true,cancelable:true})));
  assert.match(await page.locator('#formError').innerText(),/Progres harus berupa angka/);
  await field(0,'progresPct').fill('70');

  await page.locator('#timelineNone').check();
  assert.equal(await page.locator('#timelineProjects').isVisible(),false);
  assert.equal(await field(0,'namaProyek').isDisabled(),true);
  await page.locator('#timelineNone').uncheck();
  assert.equal(await page.locator('#timelineProjects').isVisible(),true);
  assert.equal(await rows.count(),2);
  assert.equal(await field(1,'catatan').inputValue(),'Material kabel tertahan; ganti supplier besok pagi');
  assert.equal(call('bootstrap').logHarian.length,0);

  await save();await closed();
  let logs=call('bootstrap').logHarian;
  assert.equal(logs.length,1);
  const id=logs[0].ID_Log;
  assert.equal(logs[0].Status_Timeline_Proyek,'Terlambat');
  assert.equal(logs[0].Detail_Timeline_Proyek.length,2);
  await page.locator('.log-desktop [data-action="edit-log"]').click();
  assert.equal(await rows.count(),2);
  assert.equal(await field(0,'namaProyek').inputValue(),'Proyek Saran (SO-100)');
  assert.equal(await field(0,'targetSelesai').inputValue(),'2027-01-05');
  assert.equal(await field(0,'progresPct').inputValue(),'70');
  assert.equal(await field(1,'status').inputValue(),'Terlambat');
  assert.equal(await field(1,'catatan').inputValue(),'Material kabel tertahan; ganti supplier besok pagi');
  await field(1,'status').selectOption('Berisiko Molor');
  await save();await closed();
  assert.equal(call('bootstrap').logHarian[0].Status_Timeline_Proyek,'Berisiko Molor');

  const baseLog={Fokus_Aktivitas:['Operasional Kantor Nologaten & Maguwo'],Status_Kantor_Nologaten:'Aman',Status_Kantor_Maguwo:'Aman',Briefing_K3:'Sudah',Tim_Hadir:'4 orang',Ringkasan_Pekerjaan:'Log tambahan',Rencana_Besok:'Lanjutkan'};
  await page.locator('[data-action="new-log"]').click();
  await page.fill('#f-Tim_Hadir','4 orang');
  await page.selectOption('#f-Briefing_K3','Sudah');
  await page.fill('#f-Ringkasan_Pekerjaan','Tidak ada proyek');
  await page.fill('#f-Rencana_Besok','Lanjutkan');
  await page.locator('[data-multi-name="Fokus_Aktivitas"]').first().check();
  await page.locator('#timelineNone').check();
  await save();await closed();
  logs=call('bootstrap').logHarian;
  const none=logs.find(x=>x.Ringkasan_Pekerjaan==='Tidak ada proyek');
  assert.equal(none.Status_Timeline_Proyek,'Tidak Ada Proyek Aktif');
  assert.equal(none.Detail_Timeline_JSON,'[]');
  await page.locator('.log-desktop [data-action="edit-log"][data-id="'+none.ID_Log+'"]').click();
  assert.equal(await page.locator('#timelineNone').isChecked(),true);
  assert.equal(await page.locator('#timelineProjects').isVisible(),false);
  await page.locator('#timelineNone').uncheck();
  assert.equal(await rows.count(),1);
  await rows.first().locator('[data-action="timeline-remove"]').click();
  assert.equal(await rows.count(),0);
  await add.click();assert.equal(await rows.count(),1);
  await page.locator('#modal [data-action="close"]').first().click();

  call('saveLogHarian',{...baseLog,Detail_Timeline_Proyek:[{namaProyek:'Proyek sesuai',status:'Sesuai Timeline',progresPct:30}]});
  call('saveLogHarian',{...baseLog,Detail_Timeline_Proyek:[{namaProyek:'<img src=x onerror=alert(1)>'+'X'.repeat(180),status:'Terlambat',progresPct:10,catatan:'Y'.repeat(300)}]});
  await page.evaluate(async()=>{await load();});

  const downloadPromise=page.waitForEvent('download');
  await page.locator('[data-action="csv"]').first().click();
  const download=await downloadPromise;
  const csv=fs.readFileSync(await download.path(),'utf8');
  assert.ok(csv.includes('"Status_Timeline_Proyek","Ringkasan_Timeline_Proyek"'));
  for(const s of ['Sesuai Timeline','Berisiko Molor','Terlambat','Tidak Ada Proyek Aktif','Material kabel tertahan'])assert.ok(csv.includes(s),s);

  const colors={ 'Sesuai Timeline':['green','rgb(231, 246, 238)'],'Berisiko Molor':['amber','rgb(255, 243, 214)'],'Terlambat':['red','rgb(253, 236, 234)'],'Tidak Ada Proyek Aktif':['gray','rgb(237, 240, 243)']};
  for(const w of [320,390,768,1280]){
   await page.setViewportSize({width:w,height:w<800?844:900});
   await page.waitForTimeout(100);
   const view=w>=1001?'.log-desktop':'.log-mobile';
   assert.equal(await page.locator(view).isVisible(),true);
   assert.equal(await page.locator(w>=1001?'.log-mobile':'.log-desktop').isVisible(),false);
   for(const [status,[cls,bg]] of Object.entries(colors)){
    const b=page.locator(view+' .timeline-badge').filter({hasText:new RegExp('^'+status+'$')}).first();
    assert.equal(await b.evaluate((e,c)=>e.classList.contains(c),cls),true,status);
    assert.equal(await b.evaluate(e=>getComputedStyle(e).backgroundColor),bg,status);
   }
   assert.equal(await page.locator('#content img[src="x"]').count(),0);
   const check=async label=>{
    const d=await page.evaluate(()=>{
     const modal=document.getElementById('modal'),body=document.getElementById('modalBody');
     const outside=[...document.querySelectorAll('#content *, #modal[open] *')].filter(e=>{
      const r=e.getBoundingClientRect();
      return r.width>0&&r.height>0&&(r.right>innerWidth+0.5||r.left< -0.5);
     }).slice(0,5).map(e=>e.tagName+'#'+e.id+'.'+e.className);
     return {w:innerWidth,doc:Math.max(document.documentElement.scrollWidth,document.body.scrollWidth),
      modal:modal.open?{w:modal.clientWidth,s:modal.scrollWidth,bw:body.clientWidth,bs:body.scrollWidth}:null,outside};
    });
    assert.equal(d.w,w,label);
    assert.ok(d.doc<=w,label+' document overflow '+JSON.stringify(d));
    assert.deepEqual(d.outside,[],label+' elements outside '+JSON.stringify(d));
    if(d.modal)assert.ok(d.modal.s<=d.modal.w&&d.modal.bs<=d.modal.bw,label+' modal overflow '+JSON.stringify(d));
   };
   await check('riwayat '+w);
   await page.locator(view).scrollIntoViewIfNeeded();
   await page.screenshot({path:'/tmp/ops-v12-history-'+w+'.png'});
   await page.locator(view+' [data-action="edit-log"][data-id="'+id+'"]').click();
   await page.locator('#timelineBlock').scrollIntoViewIfNeeded();
   await check('form '+w);
   await page.screenshot({path:'/tmp/ops-v12-form-'+w+'.png'});
   await page.locator('#timelineNone').check();
   await check('tanpa proyek '+w);
   await page.locator('#modal [data-action="close"]').first().click();
   console.log('Playwright '+w+'px: overflow 0');
  }

  legacyBackend=true;
  await page.evaluate(async()=>{await load();});
  await page.locator('.log-desktop [data-action="edit-log"][data-id="'+id+'"]').click();
  await error(/Backend aplikasi belum mendukung/);
  await page.locator('#modal [data-action="close"]').first().click();

  assert.deepEqual(errors,[]);
  console.log('Playwright timeline tests passed: add/remove, toggle, validation, save, edit, history, CSV, 4 viewports; console errors: 0');
 }finally{
  if(browser)await browser.close();
  server.close();
 }
})().catch(e=>{console.error(e);process.exit(1);});
