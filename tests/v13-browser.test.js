const fs=require('fs'),path=require('path'),http=require('http'),assert=require('node:assert/strict');
const {createMock}=require('./mock');
const {chromium}=require('/usr/local/lib/pnpm/5/.pnpm/playwright-core@1.59.1/node_modules/playwright-core');
const base=path.join(__dirname,'..');
const m=createMock();
const ops=m.login();
const call=(a,p={},t=ops)=>{const r=m.call(a,p,t);if(!r.ok)throw Error(a+': '+r.error);return r.data;};
const today=m.ctx.today_();
call('saveMutasiKas',{Jenis:'Dana Masuk',Peruntukan:'Umum',Nominal:5000000,Keterangan:'Dana uji'});
const exp=call('savePengeluaran',{Pos_Utama:'Kantor & Mess',Lokasi_Atau_Unit:'Office Head Nologaten',Sub_Pos:'Listrik',Uraian:'Listrik uji',Nominal:100000});
const alat=call('saveAlatKerja',{Kode_Alat:'ALT-UI',Nama_Alat:'Bor UI',Kategori:'Alat Listrik',Lokasi_Pemegang:'Gudang'});
const kend=call('saveKendaraan',{Nama_Kendaraan:'Mobil UI',Plat_Nomor:'AB 7 UI',Jenis:'Mobil',Pemegang_Lokasi:'Gudang'});
const vendor=call('saveVendor',{Nama_Vendor:'Vendor UI',Bidang_Keahlian:'Elektrikal',Kota_Area:'Yogyakarta',Nama_CP:'CP UI',Jabatan_CP:'PIC',No_WA_CP:'081234567890'});
const tugas=call('savePenugasanVendor',{ID_Vendor:vendor.id,No_Pekerjaan:'SO-UI',Nama_Project:'Proyek UI',Lokasi_Project:'Yogyakarta',Lingkup_Kerja:'Instalasi',Nilai_Deal:800000});
const lg=call('saveLogHarian',{Tanggal:today,Fokus_Aktivitas:['Operasional Kantor Nologaten & Maguwo'],Status_Kantor_Nologaten:'Aman',Status_Kantor_Maguwo:'Aman',Briefing_K3:'Sudah',Tim_Hadir:'3',Ringkasan_Pekerjaan:'Log UI',Rencana_Besok:'Lanjut',Tidak_Ada_Proyek_Aktif:true});

let mode='ok';
const server=http.createServer((req,res)=>{
 const u=new URL(req.url,'http://localhost');
 if(u.pathname==='/api'){
  if(mode==='offline'){req.destroy();return;}
  let chunks='';req.on('data',c=>chunks+=c);req.on('end',()=>{
   const b=JSON.parse(chunks);
   if(mode==='unauthorized'&&b.action==='bootstrap'){res.writeHead(200,{'Content-Type':'application/json'});res.end(JSON.stringify({ok:false,unauthorized:true,error:'Silakan masuk terlebih dahulu.'}));return;}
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
  for(const [label,vp] of [['mobile',{width:390,height:844}],['desktop',{width:1280,height:800}]]){
   const ctx=await browser.newContext({viewport:vp});
   await ctx.addInitScript(()=>{
    window.__loginFlash=false;
    const check=()=>{
     const l=document.getElementById('loginScreen');
     if(l&&document.documentElement.classList.contains('session-restore')&&getComputedStyle(l).display!=='none'&&!l.hidden)window.__loginFlash=true;
    };
    document.addEventListener('DOMContentLoaded',check);
    const start=()=>{if(document.documentElement)new MutationObserver(check).observe(document.documentElement,{subtree:true,attributes:true,childList:true});else setTimeout(start,0);};start();
   });
   const page=await ctx.newPage();
   page.on('pageerror',e=>errors.push(label+' '+e.message));
   page.on('console',msg=>{if(msg.type()==='error'&&!msg.text().includes('Failed to load resource'))errors.push(label+' console '+msg.text());});
   await page.goto(url);
   await page.fill('#loginEmail','ops@example.test');
   await page.fill('#loginPin','111222');
   await page.locator('#loginForm').evaluate(f=>f.requestSubmit());
   await page.locator('#app').waitFor({state:'visible'});
   await page.locator('#nav [data-id="log"]').click();
   await page.reload({waitUntil:'domcontentloaded'});
   await page.locator('#app').waitFor({state:'visible',timeout:20000});
   assert.equal(await page.evaluate(()=>window.__loginFlash),false,label+' login flash');
   assert.equal(await page.locator('#loginScreen').isVisible(),false,label+' login hidden');
   assert.equal(await page.locator('#pageTitle').innerText(),'Log Harian',label+' page restored');

   await page.evaluate(()=>localStorage.removeItem('spv295.operasional.session.v1'));
   assert.match(await page.evaluate(()=>document.cookie),/spv295_ops_session=/);
   await page.reload({waitUntil:'domcontentloaded'});
   await page.locator('#app').waitFor({state:'visible',timeout:20000});
   assert.equal(await page.locator('#loginScreen').isVisible(),false,label+' cookie restore');

   mode='offline';
   await page.reload({waitUntil:'domcontentloaded'});
   await page.locator('#bootRetry').waitFor({state:'visible',timeout:25000});
   assert.equal(await page.locator('#loginScreen').isVisible(),false,label+' offline keeps session');
   mode='ok';
   await page.locator('#bootRetry').click();
   await page.locator('#app').waitFor({state:'visible',timeout:20000});

   mode='unauthorized';
   await page.reload({waitUntil:'domcontentloaded'});
   await page.locator('#loginScreen').waitFor({state:'visible',timeout:20000});
   assert.equal(await page.evaluate(()=>localStorage.getItem('spv295.operasional.session.v1')),null);
   mode='ok';

   await page.fill('#loginEmail','ops@example.test');
   await page.fill('#loginPin','111222');
   await page.locator('#loginForm').evaluate(f=>f.requestSubmit());
   await page.locator('#app').waitFor({state:'visible'});
   await page.evaluate(()=>{const b=[...document.querySelectorAll("[data-action=logout]")].find(x=>x.getClientRects().length)||document.querySelector("[data-action=logout]");b.click();});
   await page.locator('#loginScreen').waitFor({state:'visible'});
   const cleared=await page.evaluate(()=>({ls:localStorage.getItem('spv295.operasional.session.v1'),cookie:document.cookie,view:localStorage.getItem('spv295.operasional.view.v1'),cache:localStorage.getItem('spv295.operasional.cache.v1')}));
   assert.equal(cleared.ls,null);
   assert.equal(cleared.view,null);
   assert.equal(cleared.cache,null);
   assert.equal(/spv295_ops_session=[^;]+/.test(cleared.cookie),false,label+' cookie cleared');
   await ctx.close();
   console.log('session',label,'ok');
  }

  const ctx=await browser.newContext({viewport:{width:1280,height:900}});
  const page=await ctx.newPage();
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',msg=>{if(msg.type()==='error')errors.push('console '+msg.text());});
  await page.goto(url);
  await page.fill('#loginEmail','manager@example.test');
  await page.fill('#loginPin','333444');
  await page.locator('#loginForm').evaluate(f=>f.requestSubmit());
  await page.locator('#app').waitFor({state:'visible'});
  assert.equal((await page.locator('#userRole').innerText()).trim(),'Manajer');

  async function editVisible(nav, action, id, field, value){
   await page.locator('#nav [data-id="'+nav+'"]').click();
   const btn=page.locator('[data-action="'+action+'"][data-id="'+id+'"]').locator('visible=true').first();
   await btn.click();
   await page.locator('#f-'+field).fill(value);
   await page.locator('#entityForm').evaluate(f=>f.requestSubmit());
   await page.locator('#modal').waitFor({state:'hidden'});
  }
  const mut=call('bootstrap').mutasi[0];
  await editVisible('kas','edit-expense',exp.id,'Uraian','Listrik diedit manajer');
  assert.equal(call('bootstrap').pengeluaran.find(x=>x.ID_Transaksi===exp.id).Uraian,'Listrik diedit manajer');
  await page.evaluate(()=>{filters.cashTab='mutasi';render();});
  await editVisible('kas','edit-mutasi',mut.ID_Mutasi,'Keterangan','Dana diedit manajer');
  assert.equal(call('bootstrap').mutasi.find(x=>x.ID_Mutasi===mut.ID_Mutasi).Keterangan,'Dana diedit manajer');
  await editVisible('alat','edit-alat',alat.id,'Nama_Alat','Bor diedit');
  assert.equal(call('bootstrap').alat.find(x=>x.Kode_Alat===alat.id).Nama_Alat,'Bor diedit');
  await page.evaluate(()=>{filters.assetTab='kendaraan';render();});
  await editVisible('alat','edit-kendaraan',kend.id,'Nama_Kendaraan','Mobil diedit');
  assert.equal(call('bootstrap').kendaraan.find(x=>x.ID_Unit===kend.id).Nama_Kendaraan,'Mobil diedit');
  await editVisible('vendor','edit-vendor',vendor.id,'Nama_CP','CP diedit');
  assert.equal(call('bootstrap').vendor.find(x=>x.ID_Vendor===vendor.id).Nama_CP,'CP diedit');
  await page.evaluate(()=>{filters.vendorTab='penugasan';render();});
  await editVisible('vendor','edit-tugas',tugas.id,'Lingkup_Kerja','Instalasi diedit');
  assert.equal(call('bootstrap').penugasan.find(x=>x.ID_Tugas===tugas.id).Lingkup_Kerja,'Instalasi diedit');
  await page.locator('#nav [data-id="log"]').click();
  await page.locator('.log-desktop [data-action="edit-log"][data-id="'+lg.id+'"]').click();
  await page.locator('#f-Ringkasan_Pekerjaan').fill('Log diedit manajer');
  await page.locator('#entityForm').evaluate(f=>f.requestSubmit());
  await page.locator('#modal').waitFor({state:'hidden'});
  const logAfter=call('bootstrap').logHarian.find(x=>x.ID_Log===lg.id);
  assert.equal(logAfter.Ringkasan_Pekerjaan,'Log diedit manajer');
  assert.equal(logAfter.PIC_SPV,'SPV_OPS');

  async function del(nav, tab, id){
   await page.locator('#nav [data-id="'+nav+'"]').click();
   const btn=page.locator('[data-action="delete-record"][data-tab="'+tab+'"][data-id="'+id+'"]').locator('visible=true').first();
   await btn.click();
   const text=await page.locator('#modalBody').innerText();
   assert.ok(text.includes(id),text);
   await page.locator('[data-action="confirm-delete"]').click();
   await page.locator('#modal').waitFor({state:'hidden'});
  }
  await del('log','Log_Harian_Ops',lg.id);
  await page.evaluate(()=>{filters.cashTab='pengeluaran';render();});
  await del('kas','Pengeluaran_Ops',exp.id);
  await page.evaluate(()=>{filters.cashTab='mutasi';render();});
  await del('kas','Dana_Masuk_Setor',mut.ID_Mutasi);
  await page.evaluate(()=>{filters.assetTab='alat';render();});
  await del('alat','Alat_Kerja',alat.id);
  await page.evaluate(()=>{filters.assetTab='kendaraan';render();});
  await del('alat','Kendaraan_Ops',kend.id);
  await page.evaluate(()=>{filters.vendorTab='penugasan';render();});
  await del('vendor','Penugasan_Vendor',tugas.id);
  await page.evaluate(()=>{filters.vendorTab='database';render();});
  await del('vendor','Vendor_Instalasi',vendor.id);
  const boot=call('bootstrap');
  assert.equal(boot.logHarian.length,0);
  assert.equal(boot.pengeluaran.length,0);
  assert.equal(boot.mutasi.length,0);
  assert.equal(boot.alat.length,0);
  assert.equal(boot.kendaraan.length,0);
  assert.equal(boot.penugasan.length,0);
  assert.equal(boot.vendor.length,0);
  assert.ok(m.sheets.Arsip_Hapus.rows.length>=8);

  await page.evaluate(()=>{const b=[...document.querySelectorAll("[data-action=logout]")].find(x=>x.getClientRects().length)||document.querySelector("[data-action=logout]");b.click();});
  await page.fill('#loginEmail','ops@example.test');
  await page.fill('#loginPin','111222');
  await page.locator('#loginForm').evaluate(f=>f.requestSubmit());
  await page.locator('#app').waitFor({state:'visible'});
  assert.equal(await page.locator('[data-action="delete-record"]').count(),0);
  assert.equal(m.call('deleteRecord',{tab:'Alat_Kerja',id:'ALT-UI'},ops).ok,false);

  for(const w of [320,390,768,1280]){
   await page.setViewportSize({width:w,height:w<800?844:900});
   for(const p of ['dashboard','log','kas','alat','vendor']){
    await page.locator('#nav [data-id="'+p+'"]').click();
    const size=await page.evaluate(()=>({w:innerWidth,s:Math.max(document.documentElement.scrollWidth,document.body.scrollWidth)}));
    assert.ok(size.s<=size.w+1,p+' overflow '+w+' '+JSON.stringify(size));
   }
  }
  assert.deepEqual(errors,[]);
  console.log('manager edit/delete and roles ok');
 }finally{
  await browser.close();
  server.close();
 }
})().catch(e=>{console.error(e);process.exit(1);});
