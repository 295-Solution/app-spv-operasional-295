const {test}=require('node:test');
const assert=require('node:assert/strict');
const {createMock}=require('./mock');

function setup(){
 const m=createMock(),token=m.login(),today=m.ctx.today_();
 const ok=(a,p={},t=token)=>{const r=m.call(a,p,t);assert.equal(r.ok,true,a+': '+r.error);return r.data;};
 const bad=(a,p={},t=token)=>{const r=m.call(a,p,t);assert.equal(r.ok,false,a+' should fail');return r;};
 const log=(o={})=>({Tanggal:today,Fokus_Aktivitas:['Operasional Kantor Nologaten & Maguwo'],Status_Kantor_Nologaten:'Aman',Status_Kantor_Maguwo:'Aman',Briefing_K3:'Sudah',Tim_Hadir:'5 orang',Ringkasan_Pekerjaan:'Pekerjaan pengujian',Rencana_Besok:'Lanjutkan pekerjaan',...o});
 return {m,token,today,ok,bad,log};
}
const project=(o={})=>({namaProyek:'Proyek A',targetSelesai:'2027-01-05',progresPct:70,status:'Sesuai Timeline',catatan:'',...o});

test('timeline: simpan multi-proyek, status terberat, dan muat ulang untuk edit',()=>{
 const {m,ok,log,today}=setup();
 const a=project();
 const b=project({namaProyek:'Proyek B',targetSelesai:'2026-12-27',progresPct:80,status:'Terlambat',catatan:'Material kabel tertahan; ganti supplier besok pagi'});
 const c=project({namaProyek:'Proyek C',progresPct:'',status:'Berisiko Molor',catatan:'Menunggu izin; koordinasi besok'});
 const saved=ok('saveLogHarian',log({Detail_Timeline_Proyek:[a,b,c]}));
 const expected=[a,b,{...c,progresPct:0}];
 assert.equal(m.sheets.Log_Harian_Ops.rows[0].length,17);
 assert.deepEqual(m.sheets.Log_Harian_Ops.rows[0].slice(14),['Status_Timeline_Proyek','Ringkasan_Timeline_Proyek','Detail_Timeline_JSON']);
 assert.equal(saved.record.Status_Timeline_Proyek,'Terlambat');
 assert.equal(saved.record.Ringkasan_Timeline_Proyek,[
  '• [Sesuai Timeline] Proyek A (Target: 2027-01-05 | Progres: 70%)',
  '• [Terlambat] Proyek B (Target: 2026-12-27 | Progres: 80%) — Material kabel tertahan; ganti supplier besok pagi',
  '• [Berisiko Molor] Proyek C (Target: 2027-01-05 | Progres: 0%) — Menunggu izin; koordinasi besok'
 ].join('\n'));
 assert.deepEqual(JSON.parse(saved.record.Detail_Timeline_JSON),expected);
 let boot=ok('bootstrap',{period:today.slice(0,7)});
 assert.deepEqual(boot.options.statusTimelineProyek,['Tidak Ada Proyek Aktif','Sesuai Timeline','Berisiko Molor','Terlambat']);
 assert.deepEqual(boot.logHarian[0].Detail_Timeline_Proyek,expected);
 assert.deepEqual(boot.logHarianPeriode[0].Detail_Timeline_Proyek,expected);

 const loaded=boot.logHarian[0];
 const edited=ok('saveLogHarian',log({ID_Log:loaded.ID_Log,Detail_Timeline_Proyek:[loaded.Detail_Timeline_Proyek[2],{...loaded.Detail_Timeline_Proyek[0],progresPct:100}]}));
 assert.equal(edited.record.Status_Timeline_Proyek,'Berisiko Molor');
 assert.equal(edited.record.Detail_Timeline_Proyek.length,2);
 assert.equal(edited.record.Detail_Timeline_Proyek[1].progresPct,100);
 assert.equal(ok('saveLogHarian',{ID_Log:saved.id,Rencana_Besok:'Edit parsial'}).record.Status_Timeline_Proyek,'Berisiko Molor');
 const manager=m.login(1);
 const noted=ok('saveLogHarian',{ID_Log:saved.id,Catatan_Manajer:'Pantau proyek'},manager);
 assert.equal(noted.record.Detail_Timeline_Proyek.length,2);
 badManager(m,manager,saved.id);

 assert.equal(ok('saveLogHarian',log({ID_Log:saved.id,Detail_Timeline_Proyek:[a]})).record.Status_Timeline_Proyek,'Sesuai Timeline');
 assert.equal(ok('saveLogHarian',log({ID_Log:saved.id,Detail_Timeline_Proyek:[b,a]})).record.Status_Timeline_Proyek,'Terlambat');
 assert.equal(ok('saveLogHarian',log({ID_Log:saved.id,Detail_Timeline_Proyek:[c,a]})).record.Status_Timeline_Proyek,'Berisiko Molor');
 const defaults=ok('saveLogHarian',log({ID_Log:saved.id,Detail_Timeline_Proyek:[{namaProyek:'Tanpa progres',status:'Sesuai Timeline'},project({progresPct:null}),project({progresPct:'0'})]}));
 assert.deepEqual(defaults.record.Detail_Timeline_Proyek.map(p=>p.progresPct),[0,0,0]);
});
function badManager(m,manager,id){
 const r=m.call('saveLogHarian',{ID_Log:id,Catatan_Manajer:'x',Detail_Timeline_Proyek:[]},manager);
 assert.equal(r.ok,true,r.error);
 assert.equal(r.data.record.PIC_SPV,'SPV_OPS');
}

test('timeline: validasi nama, status, progres, tanggal, dan catatan wajib',()=>{
 const {m,ok,bad,log}=setup();
 for(const status of ['Berisiko Molor','Terlambat']){
  for(const catatan of ['', '   ',undefined,null]){
   const r=bad('saveLogHarian',log({Detail_Timeline_Proyek:[project(),project({status,catatan})]}));
   assert.match(r.error,/Penyebab & Tindak Lanjut wajib diisi/);
  }
 }
 const invalid=[
  project({namaProyek:''}),project({namaProyek:'  '}),project({namaProyek:['A']}),
  project({status:'Selesai'}),project({status:'Tidak Ada Proyek Aktif'}),project({status:''}),
  ...[-1,101,'abc',true,false,[],{},'NaN','Infinity'].map(progresPct=>project({progresPct})),
  project({targetSelesai:'2027-02-30'}),project({targetSelesai:'besok'}),null,'teks',[]
 ];
 for(const p of invalid)bad('saveLogHarian',log({Detail_Timeline_Proyek:[p]}));
 bad('saveLogHarian',log({Detail_Timeline_Proyek:'bukan array'}));
 bad('saveLogHarian',log({Detail_Timeline_Proyek:{}}));
 assert.equal(m.sheets.Log_Harian_Ops.rows.length,1);

 const saved=ok('saveLogHarian',log({Detail_Timeline_Proyek:[project()]}));
 const before=JSON.stringify(m.sheets.Log_Harian_Ops.rows);
 bad('saveLogHarian',{ID_Log:saved.id,Detail_Timeline_Proyek:[project({status:'Terlambat'})]});
 assert.equal(JSON.stringify(m.sheets.Log_Harian_Ops.rows),before);
});

test('timeline: mode Tidak Ada Proyek Aktif dan JSON kosong atau invalid',()=>{
 const {m,ok,log,today}=setup();
 const cases=[
  {},
  {Detail_Timeline_Proyek:[]},
  {Tidak_Ada_Proyek_Aktif:true},
  {Tidak_Ada_Proyek_Aktif:true,Detail_Timeline_Proyek:[project()]},
  {Status_Timeline_Proyek:'Tidak Ada Proyek Aktif',Detail_Timeline_Proyek:[project()]}
 ];
 let firstId=null;
 for(const c of cases){
  const res=ok('saveLogHarian',log(firstId?{ID_Log:firstId,...c}:c));
  firstId=res.id;
  const r=res.record;
  assert.equal(r.Status_Timeline_Proyek,'Tidak Ada Proyek Aktif');
  assert.equal(r.Ringkasan_Timeline_Proyek,'Tidak ada proyek aktif');
  assert.equal(r.Detail_Timeline_JSON,'[]');
  assert.deepEqual(r.Detail_Timeline_Proyek,[]);
 }
 const saved=ok('saveLogHarian',log({ID_Log:firstId,Detail_Timeline_Proyek:[project()]}));
 const cleared=ok('saveLogHarian',{ID_Log:saved.id,Tidak_Ada_Proyek_Aktif:true});
 assert.equal(cleared.record.Status_Timeline_Proyek,'Tidak Ada Proyek Aktif');
 assert.deepEqual(cleared.record.Detail_Timeline_Proyek,[]);
 for(const value of ['', '{invalid','null','{}','"teks"','[null,1,[]]']){
  m.sheets.Log_Harian_Ops.rows[1][16]=value;
  const b=ok('bootstrap',{period:today.slice(0,7)});
  assert.deepEqual(b.logHarian[0].Detail_Timeline_Proyek,[]);
  assert.deepEqual(b.logHarianPeriode[0].Detail_Timeline_Proyek,[]);
 }
});

test('timeline: saran proyek unik dari pengeluaran, vendor, dan log harian',()=>{
 const {m,ok,log}=setup();
 assert.deepEqual(ok('bootstrap').options.proyekSuggestions,[]);
 const add=(sheet,o)=>m.sheets[sheet].rows.push(m.sheets[sheet].rows[0].map(h=>o[h]??''));
 add('Pengeluaran_Ops',{ID_Transaksi:'T1',Pos_Utama:'Project',Lokasi_Atau_Unit:'SO-001',Nama_Project:'Proyek Pengeluaran'});
 add('Pengeluaran_Ops',{ID_Transaksi:'T2',Pos_Utama:'Kantor & Mess',Lokasi_Atau_Unit:'Office Maguwo',Nama_Project:''});
 add('Penugasan_Vendor',{ID_Tugas:'V1',No_Pekerjaan:'SO-002',Nama_Project:'Proyek Vendor'});
 add('Penugasan_Vendor',{ID_Tugas:'V2',No_Pekerjaan:'so-001',Nama_Project:' proyek pengeluaran '});
 ok('saveLogHarian',log({Detail_Timeline_Proyek:[project({namaProyek:'Proyek Log'})]}));
 const b=ok('bootstrap');
 assert.deepEqual(b.options.proyekSuggestions,[
  'Proyek Log','Proyek Pengeluaran','Proyek Pengeluaran (SO-001)',
  'Proyek Vendor','Proyek Vendor (SO-002)','SO-001','SO-002'
 ].sort((a,b)=>a.localeCompare(b,'id')));
 assert.equal(m.ctx.OPTIONS_.proyekSuggestions,undefined);
});
