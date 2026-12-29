const fs=require('fs'),path=require('path'),http=require('http'),{spawn}=require('child_process'),assert=require('assert');
const {createMock}=require('./mock');
const base=path.join(__dirname,'..');
const m=createMock(),token=m.login();
const call=(a,p)=>{const r=m.call(a,p,token);if(!r.ok)throw Error(a+': '+r.error);return r.data;};
const today=m.ctx.today_();
call('saveMutasiKas',{Jenis:'Dana Masuk',Peruntukan:'Umum',Nominal:5000000,Keterangan:'Dana pengujian lokal'});
call('savePengeluaran',{Pos_Utama:'Kantor & Mess',Lokasi_Atau_Unit:'Office Head Nologaten',Sub_Pos:'Listrik',Uraian:'Listrik pengujian',Nominal:250000});
call('saveAlatKerja',{Kode_Alat:'ALT-01',Nama_Alat:'Bor listrik pengujian',Kategori:'Alat Listrik',Lokasi_Pemegang:'Gudang'});
call('saveKendaraan',{Nama_Kendaraan:'Mobil pengujian',Plat_Nomor:'AB 1234 CD',Jenis:'Mobil',Pemegang_Lokasi:'Gudang',Jatuh_Tempo_Pajak_Tahunan:today});
const v=call('saveVendor',{Nama_Vendor:'Vendor pengujian',Bidang_Keahlian:'Elektrikal',Kota_Area:'Yogyakarta',Nama_CP:'Kontak pengujian',Jabatan_CP:'Koordinator',No_WA_CP:'081234567890'});
call('savePenugasanVendor',{ID_Vendor:v.id,No_Pekerjaan:'PK-001',Nama_Project:'Project pengujian',Lokasi_Project:'Yogyakarta',Lingkup_Kerja:'Instalasi',Nilai_Deal:1000000,Pembayaran_Baru:200000});

const server=http.createServer((req,res)=>{
 const u=new URL(req.url,'http://localhost');
 if(u.pathname==='/api'){
  let chunks='';req.on('data',c=>chunks+=c);req.on('end',()=>{
   const b=JSON.parse(chunks);res.writeHead(200,{'Content-Type':'application/json'});res.end(JSON.stringify(m.call(b.action,b.payload,b.token)));
  });return;
 }
 const file=path.join(base,'docs',u.pathname==='/'?'index.html':u.pathname);
 if(!file.startsWith(path.join(base,'docs'))||!fs.existsSync(file)){res.writeHead(404);res.end();return;}
 let body=fs.readFileSync(file);const ext=path.extname(file);
 if(ext==='.html')body=Buffer.from(body.toString().replace("const API_URL = 'https://script.google.com/macros/s/AKfycbwidJYrnFZY_b9JTxh6gvvW_6xXuMnbLjniHxISRUR6nbywCHOxpGfZSSbkO4yJzWyMHg/exec';","const API_URL = '/api';"));
 res.writeHead(200,{'Content-Type':({'.html':'text/html','.jpg':'image/jpeg','.png':'image/png'})[ext]||'application/octet-stream'});res.end(body);
});
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const url='http://127.0.0.1:'+server.address().port+'/';
 const chrome=spawn('google-chrome',['--headless=new','--no-sandbox','--disable-gpu','--remote-debugging-port=0','--user-data-dir=/tmp/ops-chrome-'+process.pid,'about:blank'],{stdio:['ignore','ignore','pipe']});
 try{
 const wsUrl=await new Promise((resolve,reject)=>{let buf='';chrome.stderr.on('data',d=>{buf+=d;const x=buf.match(/DevTools listening on (ws:\S+)/);if(x)resolve(x[1]);});setTimeout(()=>reject(Error('chrome timeout')),10000);});
 const port=new URL(wsUrl).port;
 const targets=await (await fetch('http://127.0.0.1:'+port+'/json')).json();
 const ws=new WebSocket(targets.find(t=>t.type==='page').webSocketDebuggerUrl);
 await new Promise(r=>ws.onopen=r);
 let seq=0;const pending=new Map(),errors=[];
 ws.onmessage=e=>{const x=JSON.parse(e.data);if(x.id&&pending.has(x.id)){pending.get(x.id)(x);return;}if(x.method==='Runtime.exceptionThrown')errors.push(x.params.exceptionDetails.exception?.description||x.params.exceptionDetails.text);};
 const send=(method,params={})=>new Promise(r=>{const id=++seq;pending.set(id,r);ws.send(JSON.stringify({id,method,params}));});
 const ev=async expression=>{const r=await send('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true});if(r.result?.exceptionDetails)throw Error(JSON.stringify(r.result.exceptionDetails));return r.result?.result?.value;};
 const wait=(ms=150)=>new Promise(r=>setTimeout(r,ms));
 const click=async(action,id='')=>ev('(()=>{const b=document.createElement("button");b.dataset.action='+JSON.stringify(action)+';b.dataset.id='+JSON.stringify(id)+';document.body.appendChild(b);b.click();b.remove();})()');
 const tab=async(key,id)=>ev('(()=>{filters['+JSON.stringify(key)+']='+JSON.stringify(id)+';render();})()');
 await send('Runtime.enable');await send('Page.enable');
 const viewport=(w,h)=>send('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:1,mobile:w<800});
 await viewport(1280,800);
 await send('Page.navigate',{url});await wait(800);
 const shot=async name=>{const r=await send('Page.captureScreenshot',{format:'png',captureBeyondViewport:false});fs.writeFileSync(path.join(base,name),Buffer.from(r.result.data,'base64'));};
 await shot('preview-login-desktop.png');
 await viewport(390,844);await wait();await shot('preview-login-mobile.png');
 const overflow=async label=>{
  const r=await ev("({w:innerWidth,s:Math.max(document.documentElement.scrollWidth,document.body.scrollWidth)})");
  assert(r.s<=r.w+1,label+' overflow '+JSON.stringify(r));
 };
 for(const w of [320,390,768,1280]){await viewport(w,w<800?844:800);await wait();await overflow('login '+w);}
 await ev("document.getElementById('loginEmail').value='ops@example.test';document.getElementById('loginPin').value='111222';document.getElementById('loginForm').requestSubmit();");
 await wait(400);
 assert.equal(await ev("!document.getElementById('app').hidden"),true,'login');
 for(const w of [320,390,768,1280]){
  await viewport(w,w<800?844:800);
  for(const p of ['dashboard','kas','alat','vendor']){
   await click('nav',p);await wait(60);await overflow(p+' '+w);
   if(p==='alat'){await tab('assetTab','kendaraan');await overflow('kendaraan '+w);await tab('assetTab','alat');}
   if(p==='vendor'){await tab('vendorTab','penugasan');await overflow('penugasan '+w);await tab('vendorTab','database');}
  }
 }
 await viewport(1280,800);await click('nav','dashboard');
 let r=await send('Page.captureScreenshot',{format:'png',captureBeyondViewport:true});fs.writeFileSync('/tmp/ops-dashboard.png',Buffer.from(r.result.data,'base64'));

 await click('new-expense');
 await ev("(()=>{const set=(n,v)=>{const e=document.getElementById('f-'+n);e.value=v;e.dispatchEvent(new Event('change',{bubbles:true}));};set('Pos_Utama','Project');set('Sub_Pos','Pembelian Unit / Item Proyek');set('No_Pekerjaan','PK-001');set('Uraian','Unit pengujian UI');set('Qty','3');set('Nominal','450000');})()");
 assert.equal(await ev("document.querySelector('label[for=f-Uraian]').textContent"),'Nama Unit / Item *');
 await ev("(async()=>{const c=document.createElement('canvas');c.width=2400;c.height=1600;c.getContext('2d').fillRect(0,0,100,100);const blob=await new Promise(r=>c.toBlob(r,'image/png'));const dt=new DataTransfer();dt.items.add(new File([blob],'nota.png',{type:'image/png'}));const input=document.getElementById('f-foto-camera');input.files=dt.files;input.dispatchEvent(new Event('change',{bubbles:true}));})()");
 await wait(400);
 assert.equal(await ev("!!modalState.files.foto"),true,'compressed photo');
 await ev("document.getElementById('entityForm').requestSubmit()");await wait(400);
 assert.equal(await ev("document.getElementById('modal').open"),false,'form saved');
assert.equal(call('bootstrap',{}).summary.projects[0].pembelianUnit,450000);

 for(const action of ['new-mutasi','new-alat','new-kendaraan','new-vendor','new-tugas']){
  await click(action);
  assert.equal(await ev("document.getElementById('modal').open"),true,action);
  await click('close');
 }

 await click('nav','log');
 assert.match(await ev("document.getElementById('content').textContent"),/Belum Diisi/);
 await click('new-log');
 await ev("(()=>{const set=(n,v)=>{document.getElementById('f-'+n).value=v;};set('Briefing_K3','Sudah');set('Status_Kantor_Maguwo','Perlu Tindak Lanjut');set('Tim_Hadir','5 orang');set('Ringkasan_Pekerjaan','Pekerjaan pengujian '+ 'X'.repeat(180));set('Kendala_Eskalasi','AC perlu diperbaiki');set('Rencana_Besok','Servis AC besok');document.getElementById('entityForm').requestSubmit();})()");
 await wait();
 assert.equal(await ev("document.getElementById('formError').hidden"),false,'focus required');
 await ev("document.getElementById('timelineNone').click()");
await ev("(()=>{const c=document.querySelectorAll('[data-multi-name=Fokus_Aktivitas]');c[0].click();c[2].click();document.getElementById('entityForm').requestSubmit();})()");
 await wait(400);
 assert.equal(await ev("document.getElementById('modal').open"),false,'daily log saved');
 let savedLogs=call('bootstrap',{}).logHarian;
 assert.equal(savedLogs.length,1);
 assert.equal(savedLogs[0].Fokus_Aktivitas.split(', ').length,2);
 assert.match(await ev("document.getElementById('content').textContent"),/Sudah Diisi/);
 assert.match(await ev("document.getElementById('content').textContent"),/AC perlu diperbaiki/);
 const summary=await ev("dailyActivity()");
 assert.equal(summary.expenses.length,3);
 assert.equal(summary.total,900000);
 assert.equal(summary.pending.length,2);
 assert.equal(summary.alat,1);
 assert.equal(summary.kendaraan,1);
 assert.equal(summary.vendor,1);
 assert.equal(summary.tugas,1);

 await ev("document.querySelector('[data-action=edit-log]').click()");
 assert.equal(await ev("document.querySelectorAll('[data-multi-name=Fokus_Aktivitas]:checked').length"),2);
 await ev("document.getElementById('f-Rencana_Besok').value='Rencana diperbarui';document.getElementById('entityForm').requestSubmit()");
 await wait(400);
 assert.equal(call('bootstrap',{}).logHarian.length,1);
 assert.equal(call('bootstrap',{}).logHarian[0].Rencana_Besok,'Rencana diperbarui');

 const expectedUnits=require('../schema.json').options.satuan;
 for(const legacy of [false,true]){
  if(legacy)await ev("data.options.satuan=['unit','pcs'];delete data.options.fokusAktivitasOps;");
  await click('new-expense');
  const unitLists=await ev("({list:[...document.querySelectorAll('#f-Satuan-list option')].map(o=>o.value),select:[...document.querySelectorAll('#f-Satuan-select option')].map(o=>o.value).filter(Boolean)})");
  assert.deepEqual(unitLists.list,expectedUnits);
  assert.deepEqual(unitLists.select,expectedUnits);
  assert.ok(unitLists.list.length>=40);
  await ev("(()=>{const s=document.getElementById('f-Satuan-select');s.value='rim';s.dispatchEvent(new Event('change',{bubbles:true}));})()");
  assert.equal(await ev("document.getElementById('f-Satuan').value"),'rim');
  await ev("(()=>{const s=document.getElementById('f-Satuan');s.value='kontainer';s.dispatchEvent(new Event('input',{bubbles:true}));collect();})()");
  assert.equal(await ev("modalState.values.Satuan"),'kontainer');
  await click('close');
 }
 await ev("(async()=>{await load();})()");

 const csv=await ev("(()=>{let content='';const Original=Blob;window.Blob=function(parts,o){content=parts.join('');return new Original(parts,o);};const original=HTMLAnchorElement.prototype.click;HTMLAnchorElement.prototype.click=function(){};try{exportCSV();}finally{window.Blob=Original;HTMLAnchorElement.prototype.click=original;}return content;})()");
 assert.ok(csv.includes('"Log Harian"'));
 assert.ok(csv.includes('"Rencana diperbarui"'));

 for(const w of [320,390,768,1280]){
  await viewport(w,w<800?844:800);
  for(const p of ['dashboard','log','kas','alat','vendor']){
   await click('nav',p);await wait(60);
   const size=await ev("({w:innerWidth,s:Math.max(document.documentElement.scrollWidth,document.body.scrollWidth)})");
   assert.ok(size.s<=size.w,p+' strict overflow '+JSON.stringify(size));
  }
  await click('nav','log');
  const nav=await ev("(()=>{const bs=[...document.querySelectorAll('#nav button')];return bs.map(b=>{const r=b.getBoundingClientRect();return {text:b.textContent,left:r.left,right:r.right,top:r.top,bottom:r.bottom,sw:b.scrollWidth,cw:b.clientWidth};});})()");
  assert.equal(nav.length,5);
  nav.forEach((b,i)=>{
   assert.ok(b.left>=0&&b.right<=w, 'nav bounds '+w+' '+JSON.stringify(b));
   assert.ok(b.sw<=b.cw+1,'nav text overflow '+w+' '+JSON.stringify(b));
   if(i&&w<=800){assert.ok(nav[i-1].right<=b.left+0.5,'nav overlap '+w);assert.ok(Math.abs(nav[i-1].top-b.top)<1,'nav row '+w);}
  });
  await ev("window.scrollTo(0,0)");
  let shotLog=await send('Page.captureScreenshot',{format:'png',captureBeyondViewport:false});
  fs.writeFileSync('/tmp/ops-log-'+w+'.png',Buffer.from(shotLog.result.data,'base64'));
  for(const action of ['new-log','new-expense']){
   await click(action);await wait(60);
   const modal=await ev("(()=>{const d=document.getElementById('modal');const b=document.getElementById('modalBody');return {w:d.clientWidth,s:d.scrollWidth,bw:b.clientWidth,bs:b.scrollWidth,doc:Math.max(document.documentElement.scrollWidth,document.body.scrollWidth)};})()");
   assert.ok(modal.s<=modal.w&&modal.bs<=modal.bw&&modal.doc<=w,action+' overflow '+w+' '+JSON.stringify(modal));
   if(action==='new-log'&&w===390){const sh=await send('Page.captureScreenshot',{format:'png'});fs.writeFileSync('/tmp/ops-log-form-390.png',Buffer.from(sh.result.data,'base64'));}
   await click('close');
  }
 }
 await ev("(async()=>{period='2026-01';await load();})()");
 assert.match(await ev("document.getElementById('content').textContent"),/Belum ada log harian pada periode 2026-01/);
 await ev("(async()=>{period=currentMonth();await load();})()");
 await viewport(1280,800);
 await ev("(async()=>{showLogin();const r=await api('login',{email:'manager@example.test',pin:'333444'});store(r.token);await load();})()");
 assert.equal(await ev("document.querySelectorAll('[data-action=new-expense]:not([hidden])').length"),0);

 await click('nav','log');
 assert.equal(await ev("document.querySelectorAll('[data-action=new-log]').length"),0);
 assert.ok(await ev("document.querySelectorAll('[data-action=edit-log]').length")>=1);
 await ev("document.querySelector('[data-action=note-log]').click()");
 await ev("document.getElementById('f-Catatan_Manajer').value='Catatan manajer pengujian';document.getElementById('entityForm').requestSubmit()");
 await wait(400);
 assert.equal(call('bootstrap',{}).logHarian[0].Catatan_Manajer,'Catatan manajer pengujian');
 assert.match(await ev("document.getElementById('content').textContent"),/Catatan manajer pengujian/);
 await ev("delete data.logHarian;render();");
 assert.match(await ev("document.getElementById('content').textContent"),/belum tersedia di server/);
 assert.deepEqual(errors,[]);
 console.log('Browser tests passed: login, 5 menus, daily logs, units, 320/390/768/1280px, forms, camera compression, project purchase, manager read-only.');
 ws.close();
 }finally{chrome.kill();server.close();}
})().catch(e=>{console.error(e);process.exit(1);});
