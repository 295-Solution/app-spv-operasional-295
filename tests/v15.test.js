const {test}=require('node:test');
const assert=require('node:assert/strict');
const {createMock}=require('./mock');

function setup(){
 const m=createMock(),token=m.login(),manager=m.login(1),today=m.ctx.today_();
 const ok=(a,p={},t=token)=>{const r=m.call(a,p,t);assert.equal(r.ok,true,a+': '+r.error);return r.data;};
 const bad=(a,p={},t=token)=>{const r=m.call(a,p,t);assert.equal(r.ok,false,a+' should fail');return r;};
 const day=d=>m.ctx.addDaysStr_(today,d);
 return {m,token,manager,today,day,ok,bad};
}
const proj=(no='PK-L1',name='Project Lembur',loc='Sleman')=>({Pos_Utama:'Project',No_Pekerjaan:no,Nama_Project:name,Lokasi_Project:loc});
const lembur=(day,o={})=>({...proj(),Sub_Pos:'Lembur Tim',Lembur_Mulai:day(-6),Lembur_Selesai:day(0),Nominal:350000,...o});
const detail=r=>JSON.parse(r.Detail_Lembur_JSON);

test('v1.5 build dan opsi Sub_Pos Lembur Tim',()=>{
 const {ok}=setup();
 const b=ok('bootstrap');
 assert.equal(b.build,'v1.5-lembur-mingguan-ops');
 assert.ok(b.options.subProject.includes('Lembur Tim'));
});

test('v1.5 kolom Detail_Lembur_JSON ditambahkan di ujung saat penulisan lembur pertama, kolom lama tidak bergeser',()=>{
 const {m,ok,day}=setup();
 const sh=m.sheets.Pengeluaran_Ops;
 const before=sh.rows[0].slice();
 assert.equal(before.length,19);
 ok('savePengeluaran',{...proj(),Sub_Pos:'Material Tambahan',Uraian:'Kabel',Nominal:100000});
 assert.deepEqual(sh.rows[0].slice(0,19),before);
 assert.ok(!sh.rows[0][19],'kolom T belum dibuat sebelum ada lembur');
 const rowBefore=sh.rows[1].slice(0,19);
 const r=ok('savePengeluaran',lembur(day,{Jumlah_Orang:3,Total_Jam:'9,5',Alasan_Lembur:'Kejar target'}));
 assert.deepEqual(sh.rows[0].slice(0,19),before);
 assert.equal(sh.rows[0][19],'Detail_Lembur_JSON');
 assert.equal(sh.rows[0].length,20);
 assert.deepEqual(sh.rows[1].slice(0,19),rowBefore);
 assert.equal(sh.rows[1][19]??'','');
 const saved=sh.rows.find(x=>x[0]===r.id);
 assert.deepEqual(JSON.parse(saved[19]),{mulai:day(-6),selesai:day(0),jumlahOrang:3,totalJam:9.5,alasan:'Kejar target'});
 assert.equal(r.record.Tanggal,day(0),'Tanggal transaksi default = tanggal selesai');
 assert.equal(r.record.Nominal,350000);
 assert.equal(r.record.Satuan,'minggu');
 assert.match(r.record.Uraian,/^Lembur tim mingguan/);
 // bootstrap tetap jalan dan membaca detail
 const b=ok('bootstrap');
 assert.equal(detail(b.pengeluaran.find(x=>x.ID_Transaksi===r.id)).totalJam,9.5);
});

test('v1.5 header kolom T yang tidak dikenal ditolak (pemeriksaan integritas tetap aktif)',()=>{
 const {m,bad,ok}=setup();
 m.sheets.Pengeluaran_Ops.rows[0][19]='Kolom Asing';
 const r=bad('bootstrap');
 assert.match(r.error,/kolom 20/);
 m.sheets.Pengeluaran_Ops.rows[0][19]='';
 m.sheets.Pengeluaran_Ops.rows[0][3]='Lokasi';
 assert.match(bad('bootstrap').error,/kolom 4/);
});

test('v1.5 validasi lembur mingguan',()=>{
 const {bad,ok,day}=setup();
 assert.match(bad('savePengeluaran',lembur(day,{Lembur_Mulai:''})).error,/mulai/);
 assert.match(bad('savePengeluaran',lembur(day,{Lembur_Selesai:''})).error,/selesai/);
 assert.match(bad('savePengeluaran',lembur(day,{Lembur_Mulai:day(-8),Lembur_Selesai:day(0)})).error,/maksimal 7 hari/);
 ok('savePengeluaran',lembur(day,{Lembur_Mulai:day(-6),Lembur_Selesai:day(0)}));
 assert.match(bad('savePengeluaran',lembur(day,{Lembur_Mulai:day(0),Lembur_Selesai:day(-1)})).error,/sebelum tanggal mulai/);
 assert.match(bad('savePengeluaran',lembur(day,{Lembur_Mulai:day(0),Lembur_Selesai:day(1)})).error,/melebihi hari ini/);
 assert.match(bad('savePengeluaran',lembur(day,{Nominal:0})).error,/Total nominal lembur/);
 assert.match(bad('savePengeluaran',lembur(day,{Nominal:''})).error,/Total nominal lembur/);
 assert.match(bad('savePengeluaran',lembur(day,{Nominal:12.5})).error,/bilangan bulat/);
 assert.match(bad('savePengeluaran',lembur(day,{Jumlah_Orang:2.5})).error,/Jumlah orang/);
 assert.match(bad('savePengeluaran',lembur(day,{Jumlah_Orang:-1})).error,/Jumlah orang/);
 assert.match(bad('savePengeluaran',lembur(day,{Total_Jam:'abc'})).error,/Total jam/);
 assert.match(bad('savePengeluaran',lembur(day,{No_Pekerjaan:''})).error,/No. Pekerjaan/);
 assert.match(bad('savePengeluaran',{...lembur(day),Pos_Utama:'Kantor & Mess',Lokasi_Atau_Unit:'Office Head Nologaten'}).error,/Sub-pos tidak valid/);
 const one=ok('savePengeluaran',lembur(day,{Lembur_Mulai:day(-2),Lembur_Selesai:day(-2),Nominal:50000,Uraian:'Catatan lembur'}));
 assert.equal(one.record.Uraian,'Catatan lembur');
 assert.equal(detail(one.record).jumlahOrang,'');
 assert.equal(detail(one.record).totalJam,'');
});

test('v1.5 peringatan periode bertumpang tindih untuk project yang sama (tidak memblokir)',()=>{
 const {ok,day}=setup();
 ok('savePengeluaran',lembur(day,{Lembur_Mulai:day(-13),Lembur_Selesai:day(-7)}));
 const overlap=ok('savePengeluaran',lembur(day,{Lembur_Mulai:day(-8),Lembur_Selesai:day(-3),Nominal:200000}));
 assert.ok(overlap.warnings.some(w=>/PERIKSA LEMBUR/.test(w)),JSON.stringify(overlap.warnings));
 const next=ok('savePengeluaran',lembur(day,{Lembur_Mulai:day(-2),Lembur_Selesai:day(0),Nominal:210000}));
 assert.ok(!next.warnings.some(w=>/PERIKSA LEMBUR/.test(w)));
 const other=ok('savePengeluaran',{...lembur(day,{Lembur_Mulai:day(-8),Lembur_Selesai:day(-3)}),...proj('PK-L2','Project Lain','Bantul')} );
 assert.ok(!other.warnings.some(w=>/PERIKSA LEMBUR/.test(w)),JSON.stringify(other.warnings));
});

test('v1.5 dashboard: kolom Lembur terpisah dari Operasional, tanpa hitung ganda, rekap per project sesuai bulan',()=>{
 const {ok,day,today}=setup();
 const period=today.slice(0,7);
 ok('savePengeluaran',{...proj(),Sub_Pos:'Material Tambahan',Uraian:'Kabel',Nominal:100000});
 ok('savePengeluaran',{...proj(),Sub_Pos:'Pembelian Unit / Item Proyek',Uraian:'Kamera',Qty:1,Satuan:'unit',Nominal:500000});
 const l1=ok('savePengeluaran',lembur(day,{Nominal:300000,Total_Jam:10,Jumlah_Orang:3}));
 ok('savePengeluaran',lembur(day,{Lembur_Mulai:day(-1),Lembur_Selesai:day(0),Nominal:150000}));
 ok('savePengeluaran',{...lembur(day,{Nominal:70000,Total_Jam:4}),...proj('PK-L2','Project Dua','Bantul')});
 // lembur bulan sebelumnya (tanggal transaksi = tanggal selesai bulan lalu)
 const prevEnd=period+'-01';
 const prev=ok('savePengeluaran',lembur(day,{Tanggal:undefined,Lembur_Mulai:prevEnd,Lembur_Selesai:prevEnd,Nominal:999000}));
 // pindahkan ke bulan sebelumnya bila hari ini tanggal 1: gunakan entri dengan tanggal eksplisit
 const s=ok('bootstrap',{period}).summary;
 const p=s.projects.find(x=>x.No_Pekerjaan==='PK-L1');
 const inMonth=x=>String(x).slice(0,7)===period;
 const l1In=inMonth(l1.record.Tanggal);
 assert.ok(l1In);
 if(inMonth(prev.record.Tanggal)){
  // hari ini tanggal 1: prevEnd masih bulan ini
  assert.equal(p.lembur,300000+150000+999000);
 }else{
  assert.equal(p.lembur,450000);
 }
 assert.equal(p.operasional,100000);
 assert.equal(p.pembelianUnit,500000);
 assert.equal(p.total,p.operasional+p.lembur+p.pembelianUnit+p.pembayaranVendor);
 assert.equal(p.totalKumulatif,100000+500000+300000+150000+999000);
 const r=s.rekapLembur;
 assert.equal(r.period,period);
 const g=r.projects.find(x=>x.No_Pekerjaan==='PK-L1');
 const g2=r.projects.find(x=>x.No_Pekerjaan==='PK-L2');
 assert.equal(g2.totalNominal,70000);
 assert.equal(g2.totalJam,4);
 assert.equal(g2.jumlahEntri,1);
 assert.equal(g.jumlahEntri,inMonth(prev.record.Tanggal)?3:2);
 assert.equal(g.totalJam,10);
 assert.equal(g.adaJam,true);
 assert.equal(r.totalNominal,s.projects.reduce((a,x)=>a+x.lembur,0));
 assert.equal(s.pos.find(x=>x.pos==='Project').subPos.find(x=>x.subPos==='Lembur Tim').total,r.totalNominal);
 if(!inMonth(prev.record.Tanggal)){
  const sp=ok('bootstrap',{period:prev.record.Tanggal.slice(0,7)}).summary;
  assert.equal(sp.rekapLembur.projects.find(x=>x.No_Pekerjaan==='PK-L1').totalNominal,999000);
  assert.equal(sp.projects.find(x=>x.No_Pekerjaan==='PK-L1').lembur,999000);
 }
});

test('v1.5 edit lembur oleh Manajer dan SPV, pindah sub-pos membersihkan detail, hapus hanya Manajer',()=>{
 const {m,ok,bad,manager,day,token}=setup();
 const l=ok('savePengeluaran',lembur(day,{Jumlah_Orang:2,Total_Jam:8}));
 const e=ok('updatePengeluaran',{ID_Transaksi:l.id,Nominal:400000,Total_Jam:9},manager);
 assert.equal(e.record.Nominal,400000);
 assert.equal(detail(e.record).totalJam,9);
 assert.equal(detail(e.record).jumlahOrang,2,'field yang tidak dikirim tetap');
 assert.equal(detail(e.record).mulai,day(-6));
 const e2=ok('updatePengeluaran',{ID_Transaksi:l.id,Lembur_Mulai:day(-4),Lembur_Selesai:day(-1),Jumlah_Orang:''});
 assert.equal(detail(e2.record).mulai,day(-4));
 assert.equal(detail(e2.record).jumlahOrang,'');
 assert.equal(e2.record.Tanggal,day(0),'tanggal lama dipertahankan bila tidak dikirim');
 assert.match(bad('updatePengeluaran',{ID_Transaksi:l.id,Lembur_Mulai:day(-12)},manager).error,/maksimal 7 hari/);
 assert.match(bad('updatePengeluaran',{ID_Transaksi:l.id,Nominal:0},manager).error,/Total nominal lembur/);
 const rows=m.sheets.Pengeluaran_Ops.rows.filter(r=>r[0]).length;
 assert.match(bad('deleteRecord',{tab:'Pengeluaran_Ops',id:l.id},token).error,/Hanya Manajer/);
 assert.equal(m.sheets.Pengeluaran_Ops.rows.filter(r=>r[0]).length,rows);
 // ubah menjadi sub-pos lain: detail dikosongkan
 const c=ok('updatePengeluaran',{ID_Transaksi:l.id,Sub_Pos:'Material Tambahan',Uraian:'Material',Qty:1,Satuan:'paket'},manager);
 assert.equal(c.record.Detail_Lembur_JSON,'');
 assert.equal(ok('bootstrap').summary.rekapLembur.jumlahEntri,0);
 // ubah sub-pos lain menjadi lembur
 const n=ok('savePengeluaran',{...proj(),Sub_Pos:'Makan/Konsumsi',Uraian:'Makan',Nominal:50000});
 assert.match(bad('updatePengeluaran',{ID_Transaksi:n.id,Sub_Pos:'Lembur Tim'},manager).error,/periode lembur/);
 const nl=ok('updatePengeluaran',{ID_Transaksi:n.id,Sub_Pos:'Lembur Tim',Lembur_Mulai:day(-3),Lembur_Selesai:day(0),Nominal:120000},manager);
 assert.equal(detail(nl.record).selesai,day(0));
 const del=ok('deleteRecord',{tab:'Pengeluaran_Ops',id:n.id},manager);
 assert.equal(del.archived,true);
 const arch=m.sheets.Arsip_Hapus.rows.find(r=>r[3]===n.id);
 assert.ok(arch&&String(arch[4]).includes('Detail_Lembur_JSON'));
});
