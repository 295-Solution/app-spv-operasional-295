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
 await ev("(async()=>{showLogin();const r=await api('login',{email:'manager@example.test',pin:'333444'});store(r.token);await load();})()");
 assert.equal(await ev("document.querySelectorAll('[data-action=new-expense]:not([hidden])').length"),0);
 assert.deepEqual(errors,[]);
 console.log('Browser tests passed: login, 4 menus, 320/390/768/1280px, forms, camera compression, project purchase, manager read-only.');
 ws.close();
 }finally{chrome.kill();server.close();}
})().catch(e=>{console.error(e);process.exit(1);});
