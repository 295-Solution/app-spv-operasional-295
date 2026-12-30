const fs=require('fs'),path=require('path'),http=require('http'),assert=require('node:assert/strict');
const {createMock}=require('./mock');
const {chromium}=require('/usr/local/lib/pnpm/5/.pnpm/playwright-core@1.59.1/node_modules/playwright-core');
const base=path.join(__dirname,'..');
const previewDir=process.env.PREVIEW_DIR||'';
const m=createMock();
const spv=m.login(0),manager=m.login(1);
const call=(a,p={},t=spv)=>{const r=m.call(a,p,t);if(!r.ok)throw Error(a+': '+r.error);return r.data;};
const today=m.ctx.today_();
const day=d=>m.ctx.addDaysStr_(today,d);
call('saveMutasiKas',{Jenis:'Dana Masuk',Peruntukan:'Umum',Nominal:5000000,Keterangan:'Dana operasional'});
call('savePengeluaran',{Pos_Utama:'Project',No_Pekerjaan:'SO-201',Nama_Project:'Videotron Alun-alun',Lokasi_Project:'Yogyakarta',Sub_Pos:'Material Tambahan',Uraian:'Kabel power',Nominal:450000});
call('savePengeluaran',{Pos_Utama:'Project',No_Pekerjaan:'SO-201',Nama_Project:'Videotron Alun-alun',Lokasi_Project:'Yogyakarta',Sub_Pos:'Pembelian Unit / Item Proyek',Uraian:'Modul LED',Qty:4,Satuan:'unit',Nominal:2400000});
call('savePengeluaran',{Pos_Utama:'Project',No_Pekerjaan:'SO-202',Nama_Project:'Palang Parkir Kampus',Lokasi_Project:'Sleman',Sub_Pos:'Transportasi/BBM/Tol',Uraian:'BBM tim',Nominal:180000});
const seed=call('savePengeluaran',{Pos_Utama:'Project',No_Pekerjaan:'SO-201',Nama_Project:'Videotron Alun-alun',Lokasi_Project:'Yogyakarta',Sub_Pos:'Lembur Tim',Lembur_Mulai:day(-6),Lembur_Selesai:day(0),Nominal:525000,Jumlah_Orang:3,Total_Jam:9.5,Alasan_Lembur:'Kejar target pemasangan'});
call('savePengeluaran',{Pos_Utama:'Project',No_Pekerjaan:'SO-202',Nama_Project:'Palang Parkir Kampus',Lokasi_Project:'Sleman',Sub_Pos:'Lembur Tim',Lembur_Mulai:day(-5),Lembur_Selesai:day(-1),Nominal:200000});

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

async function noOverflow(page,label){
 const size=await page.evaluate(()=>{
  const modal=document.getElementById('modal');
  return {w:innerWidth,s:Math.max(document.documentElement.scrollWidth,document.body.scrollWidth),mw:modal&&modal.open?modal.clientWidth:0,ms:modal&&modal.open?modal.scrollWidth:0};
 });
 assert.ok(size.s<=size.w+1,label+' page overflow '+JSON.stringify(size));
 assert.ok(size.ms<=size.mw+1,label+' modal overflow '+JSON.stringify(size));
 const wide=await page.evaluate(()=>[...document.querySelectorAll('#modal input, #modal select, #modal textarea, #modal .field')].filter(e=>e.getBoundingClientRect().right>innerWidth+1).length);
 assert.equal(wide,0,label+' form control wider than viewport');
}
async function shot(page,name){
 if(!previewDir)return;
 fs.mkdirSync(previewDir,{recursive:true});
 await page.screenshot({path:path.join(previewDir,name),fullPage:true});
}

(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const url='http://127.0.0.1:'+server.address().port+'/';
 const browser=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
 const errors=[];
 try{
  for(const [label,vp] of [['hp-320',{width:320,height:720}],['hp-390',{width:390,height:844}],['desktop-1280',{width:1280,height:900}]]){
   const ctx=await browser.newContext({viewport:vp,locale:'id-ID',timezoneId:'Asia/Jakarta',acceptDownloads:true});
   const page=await ctx.newPage();
   page.on('pageerror',e=>errors.push(label+' '+e.message));
   page.on('console',msg=>{if(msg.type()==='error')errors.push(label+' console '+msg.text());});
   await page.goto(url);
   assert.equal(await page.evaluate(()=>APP_BUILD),'v1.5-lembur-mingguan-ops');
   await page.fill('#loginEmail','ops@example.test');
   await page.fill('#loginPin','111222');
   await page.locator('#loginForm').evaluate(f=>f.requestSubmit());
   await page.locator('#app').waitFor({state:'visible'});

   // Dashboard
   const dash=await page.locator('#app').innerText();
   assert.match(dash,/Rekap Biaya per Project/);
   assert.match(dash,/Rekap Lembur Bulan Ini/);
   const headers=await page.locator('table thead th').allInnerTexts();
   assert.ok(headers.some(h=>/^Lembur$/i.test(h.trim())),label+' kolom Lembur: '+headers.join('|'));
   assert.match(dash,/\d+(,\d+)? jam/);
   await noOverflow(page,label+' dashboard');
   if(label!=='hp-320')await shot(page,label+'-dashboard-lembur.png');

   // Transaction card
   await page.locator('#nav [data-id="kas"]').click();
   const card=page.locator('article.item',{hasText:'Lembur Tim'}).filter({hasText:'SO-201'}).first();
   await card.waitFor();
   const cardTxt=await card.innerText();
   assert.match(cardTxt,/Periode .* s\.d\. /);
   assert.match(cardTxt,/3 orang/);
   assert.match(cardTxt,/\d+(,\d+)? jam/);
   assert.match(cardTxt,/Alasan: Kejar target pemasangan/);
   assert.equal(await card.locator('[data-action="delete-record"]').count(),0,'SPV tidak melihat tombol hapus');
   await noOverflow(page,label+' kartu');
   if(label!=='hp-320'){await card.scrollIntoViewIfNeeded();await shot(page,label+'-kartu-lembur.png');}

   // Form
   await page.locator('#content [data-action="new-expense"]').click();
   await page.locator('#modal').waitFor({state:'visible'});
   await page.selectOption('#f-Pos_Utama','Project');
   await page.selectOption('#f-Sub_Pos','Lembur Tim');
   for(const id of ['#f-Lembur_Mulai','#f-Lembur_Selesai','#f-No_Pekerjaan','#f-Nama_Project','#f-Lokasi_Project','#f-Nominal','#f-Jumlah_Orang','#f-Total_Jam','#f-Alasan_Lembur','#f-Uraian'])
    assert.equal(await page.locator(id).count(),1,label+' field '+id);
   assert.equal(await page.locator('#f-Qty').count(),0,label+' Qty disembunyikan untuk lembur');
   assert.equal(await page.locator('#f-Lembur_Selesai').inputValue(),today);
   assert.equal(await page.locator('#f-Tanggal').inputValue(),today,'tanggal transaksi default = tanggal selesai');
   const formTxt=await page.locator('#modalBody').innerText();
   assert.match(formTxt,/Total Nominal Lembur/i);
   assert.match(formTxt,/Tanggal Transaksi/i);
   await page.fill('#f-Lembur_Selesai',day(-1));
   await page.locator('#f-Lembur_Selesai').dispatchEvent('change');
   assert.equal(await page.locator('#f-Tanggal').inputValue(),day(-1),'tanggal transaksi mengikuti tanggal selesai');
   await page.fill('#f-Lembur_Mulai',day(-6));
   await page.locator('#f-Lembur_Mulai').dispatchEvent('change');
   await page.fill('#f-No_Pekerjaan','SO-201');
   await page.locator('#f-No_Pekerjaan').dispatchEvent('change');
   assert.equal(await page.locator('#f-Nama_Project').inputValue(),'Videotron Alun-alun');
   await page.locator('.lembur-overlap').waitFor({state:'visible'});
   assert.match(await page.locator('.lembur-overlap').innerText(),/bertumpang tindih/);
   await page.fill('#f-Nominal','150000');
   await page.fill('#f-Total_Jam','6');
   await noOverflow(page,label+' form');
   if(label!=='hp-320')await shot(page,label+'-form-lembur.png');

   // client validation: > 7 days
   await page.fill('#f-Lembur_Mulai',day(-9));
   await page.locator('#saveBtn').click();
   await page.locator('#formError').waitFor({state:'visible'});
   assert.match(await page.locator('#formError').innerText(),/maksimal 7 hari/);
   await page.fill('#f-Lembur_Mulai',day(-20));
   await page.fill('#f-Lembur_Selesai',day(-15));
   await page.locator('#f-Lembur_Selesai').dispatchEvent('change');
   await page.locator('#saveBtn').click();
   await page.locator('#modal').waitFor({state:'hidden'});
   const saved=call('bootstrap').pengeluaran.find(x=>x.Sub_Pos==='Lembur Tim'&&x.Nominal===150000);
   assert.ok(saved,label+' lembur tersimpan');
   assert.equal(saved.Tanggal,day(-15));
   assert.equal(JSON.parse(saved.Detail_Lembur_JSON).totalJam,6);

   // CSV contains lembur
   await page.locator('#nav [data-id="dashboard"]').click();
   const [dl]=await Promise.all([page.waitForEvent('download'),page.locator('[data-action="csv"]').first().click()]);
   const csv=fs.readFileSync(await dl.path(),'utf8');
   assert.match(csv,/"operasional","lembur"/);
   assert.match(csv,/Rekap Lembur Bulan Ini/);
   assert.match(csv,/Rincian Lembur Mingguan/);
   await ctx.close();
   console.log('ops v1.5 browser',label,'ok');
  }

  // Manajer edits lembur, SPV cannot delete (server)
  const ctx=await browser.newContext({viewport:{width:390,height:844},locale:'id-ID',timezoneId:'Asia/Jakarta'});
  const page=await ctx.newPage();
  page.on('pageerror',e=>errors.push('manager '+e.message));
  await page.goto(url);
  await page.fill('#loginEmail','manager@example.test');
  await page.fill('#loginPin','333444');
  await page.locator('#loginForm').evaluate(f=>f.requestSubmit());
  await page.locator('#app').waitFor({state:'visible'});
  await page.locator('#nav [data-id="kas"]').click();
  await page.locator('[data-action="edit-expense"][data-id="'+seed.id+'"]').click();
  await page.locator('#modal').waitFor({state:'visible'});
  assert.equal(await page.locator('#f-Lembur_Mulai').inputValue(),day(-6));
  assert.equal(await page.locator('#f-Total_Jam').inputValue(),'9.5');
  await page.fill('#f-Nominal','550000');
  await page.fill('#f-Total_Jam','10');
  await noOverflow(page,'manager edit');
  await page.locator('#saveBtn').click();
  await page.locator('#modal').waitFor({state:'hidden'});
  const edited=call('bootstrap').pengeluaran.find(x=>x.ID_Transaksi===seed.id);
  assert.equal(edited.Nominal,550000);
  assert.equal(JSON.parse(edited.Detail_Lembur_JSON).totalJam,10);
  assert.equal(JSON.parse(edited.Detail_Lembur_JSON).jumlahOrang,3);
  assert.equal(m.call('deleteRecord',{tab:'Pengeluaran_Ops',id:seed.id},spv).ok,false);
  await ctx.close();
  console.log('ops v1.5 browser manager edit ok');
  assert.deepEqual(errors,[]);
 }finally{
  await browser.close();
  server.close();
 }
})().catch(e=>{console.error(e);process.exit(1);});
