const {test}=require('node:test');
const assert=require('node:assert/strict');
const {createMock}=require('./mock');
const photo='data:image/png;base64,'+Buffer.from([137,80,78,71,13,10,26,10,0,0,0,0]).toString('base64');
function setup(){
 const m=createMock(),token=m.login();
 const today=m.ctx.today_(),period=today.slice(0,7);
 function ok(action,p={},t=token){const r=m.call(action,p,t);assert.equal(r.ok,true,action+': '+r.error);return r.data;}
 function bad(action,p={},t=token){const r=m.call(action,p,t);assert.equal(r.ok,false,action+' should fail');return r;}
 function day(offset){const d=new Date(today+'T00:00:00Z');d.setUTCDate(d.getUTCDate()+offset);return d.toISOString().slice(0,10);}
 return {m,token,today,period,ok,bad,day};
}
const project={No_Pekerjaan:'PK-001',Nama_Project:'Project A',Lokasi_Project:'Yogyakarta'};
function expense(o={}){return {Pos_Utama:'Kantor & Mess',Lokasi_Atau_Unit:'Office Head Nologaten',Sub_Pos:'Listrik',Uraian:'Listrik bulanan',Nominal:100000,...o};}

test('autentikasi, sesi 30 hari, lockout, dan hak akses',()=>{
 const {m,token,ok,bad}=setup();
 const login=m.call('login',{email:'ops@example.test',pin:'111222'});
 assert.equal(login.data.exp-JSON.parse(Buffer.from(login.data.token.split('.')[0],'base64url')).exp,0);
 assert.ok(Math.abs(login.data.exp-Date.now()-30*86400000)<5000);
 bad('bootstrap',{},'invalid');
 bad('login',{email:'unknown@example.test',pin:'111222'},'');
 const manager=m.login(1);
 ok('bootstrap',{},manager);
 bad('savePengeluaran',expense(),manager);
 for(let i=0;i<5;i++)bad('login',{email:'ops@example.test',pin:'000000'},'');
 assert.match(bad('login',{email:'ops@example.test',pin:'111222'},'').error,/15 menit/);
 m.props.AUTH_ATTEMPTS_SPV_OPS=JSON.stringify({count:5,start:Date.now()-1000000,until:Date.now()-1});
 ok('bootstrap',{},m.login());
 m.setActive('');
 assert.throws(()=>m.ctx.setAkunFinance('finance@example.test','555666'));
 m.setActive('owner@example.test');
 m.ctx.setAkunFinance('finance@example.test','555666');
 const f=m.call('login',{email:'finance@example.test',pin:'555666'});
 assert.equal(f.ok,true);assert.equal(f.data.user.role,'FINANCE');
 m.ctx.setAkunFinance('','');
 bad('bootstrap',{},f.data.token);
});

test('saldo kas, reimburse, setor balik, dan bukti mutasi',()=>{
 const {m,ok,bad}=setup();
 ok('saveMutasiKas',{Jenis:'Dana Masuk',Peruntukan:'Umum',Nominal:1000000,Keterangan:'Dana awal',foto:photo});
 ok('saveMutasiKas',{Jenis:'Reimburse',Peruntukan:'Umum',Nominal:50000,Keterangan:'Reimburse'});
 ok('savePengeluaran',expense());
 ok('saveMutasiKas',{Jenis:'Setor Balik Sisa',Peruntukan:'Umum',Nominal:200000,Keterangan:'Setor'});
 bad('saveMutasiKas',{Jenis:'Setor Balik Sisa',Peruntukan:'Umum',Nominal:900000,Keterangan:'Terlalu besar'});
 const b=ok('bootstrap');
 assert.deepEqual(b.summary.kas,{totalMasuk:1050000,totalKeluar:100000,totalSetorBalik:200000,saldoDiTangan:750000});
 assert.equal(m.folders[0].name,'Bukti Nota Kas Operasional 295');
 assert.deepEqual(m.files[0].sharing,['link','view']);
});

test('duplikat, nota H+2, upload susulan, dan validasi file',()=>{
 const {m,ok,bad,day}=setup();
 const a=ok('savePengeluaran',expense({Tanggal:day(-3)}));
 const b=ok('savePengeluaran',expense({Tanggal:day(-3)}));
 assert.equal(a.duplicate,false);assert.equal(b.duplicate,true);
 assert.equal(b.record.Flag_Duplikat,'CEK DUPLIKAT');
 const c=ok('savePengeluaran',expense({Tanggal:day(-2)}));
 assert.equal(c.duplicate,false);
 ok('savePengeluaran',expense({Lokasi_Atau_Unit:'Office Maguwo',Tanggal:day(-3),foto:photo}));
 let s=ok('bootstrap').summary;
 assert.equal(s.alarm.tanpaNota.length,2);assert.equal(s.alarm.duplikat.length,1);
 const u=ok('uploadNotaSusulan',{ID_Transaksi:a.id,foto:photo});
 assert.equal(u.record.Status_Nota,'Ada');assert.ok(u.record.Link_Foto_Nota);
 bad('uploadNotaSusulan',{ID_Transaksi:a.id,foto:photo});
 const big='data:image/png;base64,'+Buffer.alloc(4*1024*1024+1).toString('base64');
 bad('savePengeluaran',expense({foto:big}));
 bad('savePengeluaran',expense({foto:'data:text/html;base64,PGgxPg=='}));
 bad('savePengeluaran',expense({Nominal:-1}));
 bad('savePengeluaran',expense({Tanggal:'2026-02-30'}));
 assert.equal(ok('bootstrap').summary.alarm.tanpaNota.length,1);
 const r=ok('savePengeluaran',expense({requestId:'same-request',Nominal:1234}));
 assert.ok(r.id);bad('savePengeluaran',expense({requestId:'same-request',Nominal:1234}));
});

test('filter periode, plafon, dan rata-rata kebutuhan historis',()=>{
 const {m,ok,period,today}=setup();
 const d=new Date(today.slice(0,7)+'-01T00:00:00Z');d.setUTCMonth(d.getUTCMonth()-2);
 const prev=d.toISOString().slice(0,10);
 m.sheets.Master_Referensi.rows[1][1]=500000;
 ok('savePengeluaran',expense({Tanggal:prev,Nominal:200000}));
 ok('savePengeluaran',expense({Nominal:100000}));
 ok('savePengeluaran',expense({Lokasi_Atau_Unit:'Office Maguwo',Sub_Pos:'Gas',Nominal:60000,Qty:2,Satuan:'tabung'}));
 const s=ok('bootstrap',{period}).summary;
 assert.equal(s.totalBulan,160000);
 assert.equal(s.histori.jumlahBulan,3);
 assert.equal(s.kantor['Office Head Nologaten'].rows[0].rataRata,100000);
 assert.equal(s.kantor['Office Head Nologaten'].rows[0].selisih,400000);
 assert.equal(s.kantor['Office Maguwo'].total,60000);
 assert.equal(ok('bootstrap',{period:prev.slice(0,7)}).summary.totalBulan,200000);
 assert.equal(s.kas.totalKeluar,360000);
});

test('pembelian unit dan pembayaran vendor masuk rekap project tanpa ganda',()=>{
 const {m,ok,bad,today}=setup();
 const base={Pos_Utama:'Project',...project,Sub_Pos:'Pembelian Unit / Item Proyek',Uraian:'Kamera CCTV',Qty:2,Satuan:'unit',Nominal:800000,foto:photo};
 bad('savePengeluaran',{...base,Qty:''});
 bad('savePengeluaran',{...base,Satuan:''});
 const purchase=ok('savePengeluaran',base);
 assert.equal(purchase.record.Qty,2);assert.equal(purchase.record.Status_Nota,'Ada');
 ok('savePengeluaran',{...base,Sub_Pos:'Makan/Konsumsi',Uraian:'Makan tim',Nominal:50000,foto:null});
 bad('saveVendor',{Nama_Vendor:'Vendor A'});
 const v=ok('saveVendor',{Nama_Vendor:'Vendor A',Bidang_Keahlian:'Elektrikal',Kota_Area:'Yogyakarta',Nama_CP:'Kontak A',Jabatan_CP:'Koordinator',No_WA_CP:'0812-3456-7890',Rating:'Rekomendasi'});
 assert.equal(v.record.No_WA_CP,'6281234567890');
 ok('updateVendor',{ID_Vendor:v.id,Jabatan_CP:'Direktur'});
 const t=ok('savePenugasanVendor',{...project,ID_Vendor:v.id,Lingkup_Kerja:'Instalasi',Nilai_Deal:1000000,Pembayaran_Baru:300000});
 assert.equal(t.record.Status_Bayar,'DP');
 let b=ok('bootstrap');
 assert.equal(b.summary.projects[0].total,1150000);
 assert.equal(b.summary.projects[0].totalKumulatif,1150000);
 assert.equal(b.summary.projects[0].pembelianUnit,800000);
 const linked=b.pengeluaran.find(x=>x.Sub_Pos==='Pembayaran Vendor');
 ok('uploadNotaSusulan',{ID_Transaksi:linked.ID_Transaksi,foto:photo});
 const u=ok('updatePenugasanVendor',{ID_Tugas:t.id,Pembayaran_Baru:700000,foto:photo,Status_Kerja:'Selesai'});
 assert.equal(u.record.Status_Bayar,'Lunas');
 bad('updatePenugasanVendor',{ID_Tugas:t.id,Pembayaran_Baru:1});
 b=ok('bootstrap');
 assert.equal(b.summary.projects[0].total,1850000);
 assert.equal(b.summary.projects[0].totalKumulatif,1850000);
 assert.equal(b.summary.projects[0].sisaBayarVendor,0);
 assert.equal(b.summary.kas.totalKeluar,1850000);
 assert.equal(b.penugasan[0].Link_Bukti_Bayar.split('\n').length,2);
 bad('savePengeluaran',{...base,Nama_Project:'Project berbeda'});
});

test('inventaris alat, kendaraan, biaya servis, dan alarm jatuh tempo',()=>{
 const {m,ok,bad,day}=setup();
 const a=ok('saveAlatKerja',{Kode_Alat:'ALT-01',Nama_Alat:'Bor',Kategori:'Alat Listrik',Lokasi_Pemegang:'Gudang'});
 ok('updateAlatKerja',{Kode_Alat:a.id,Kondisi:'Perlu Servis',Checklist_Kembali:'Servis',Lokasi_Pemegang:'Bengkel'});
 const v=ok('saveKendaraan',{Nama_Kendaraan:'Mobil 1',Plat_Nomor:'AB 1234 CD',Jenis:'Mobil',Pemegang_Lokasi:'Nologaten',Jatuh_Tempo_Pajak_Tahunan:day(14),Jatuh_Tempo_STNK_5Th:day(15),Jadwal_Servis_Berikutnya:day(-1),KM_Terakhir:1000});
 ok('updateKendaraan',{ID_Unit:v.id,KM_Terakhir:1200});
 ok('savePengeluaran',{Pos_Utama:'Kendaraan & Alat',Sub_Pos:'Maintenance Alat Kerja',Lokasi_Atau_Unit:a.id,Uraian:'Servis bor',Nominal:75000});
 ok('savePengeluaran',{Pos_Utama:'Kendaraan & Alat',Sub_Pos:'Oli / Ban',Lokasi_Atau_Unit:'AB 1234 CD',Uraian:'Ganti oli',Nominal:150000});
 bad('saveKendaraan',{Nama_Kendaraan:'Duplikat',Plat_Nomor:'AB 1234 CD',Jenis:'Mobil',Pemegang_Lokasi:'Nologaten'});
 m.sheets.Master_Referensi.rows[2][3]=Number(m.ctx.today_().slice(8,10));
 const b=ok('bootstrap');
 assert.equal(b.alat[0].Total_Biaya_Servis,75000);
 assert.equal(b.kendaraan[0].Total_Biaya_Unit,150000);
 assert.equal(b.kendaraan[0].KM_Terakhir,1200);
 assert.equal(b.summary.statusAlat['Perlu Servis'],1);
 assert.equal(b.summary.pos[1].total,225000);
 const alarms=b.summary.alarm.jatuhTempo;
 assert.ok(alarms.some(x=>x.judul.startsWith('Pajak Tahunan')));
 assert.ok(alarms.some(x=>x.judul.startsWith('Servis Berkala')&&x.sisaHari===-1));
 assert.ok(!alarms.some(x=>x.judul.startsWith('STNK')));
 assert.ok(alarms.some(x=>x.judul.startsWith('Gas')));
 ok('savePengeluaran',expense({Sub_Pos:'Gas',Nominal:20000}));
 assert.ok(!ok('bootstrap').summary.alarm.jatuhTempo.some(x=>x.judul.startsWith('Gas')&&x.tanggal===m.ctx.today_()));
});

test('satuan tersedia minimal 40 pilihan unik dan menerima satuan manual',()=>{
 const {ok}=setup();
 const b=ok('bootstrap');
 assert.ok(b.options.satuan.length>=40);
 assert.equal(new Set(b.options.satuan).size,b.options.satuan.length);
 for(const u of ['unit','pcs','buah','rim','m2','m3','jerigen','karung','trip','rit','titik','ls / borongan'])assert.ok(b.options.satuan.includes(u),u);
 const custom=ok('savePengeluaran',expense({Satuan:'kontainer khusus'}));
 assert.equal(custom.record.Satuan,'kontainer khusus');
});

test('saveLogHarian: tambah, edit, validasi, catatan manajer, dan bootstrap',()=>{
 const {m,ok,bad,today,period,day}=setup();
 const manager=m.login(1);
 const log=(o={})=>({Tanggal:today,Fokus_Aktivitas:['Operasional Kantor Nologaten & Maguwo','Briefing / K3 & Absensi Tim'],Status_Kantor_Nologaten:'Aman',Status_Kantor_Maguwo:'Perlu Tindak Lanjut',Briefing_K3:'Sudah',Tim_Hadir:'5',Ringkasan_Pekerjaan:'Pemeriksaan kedua kantor',Kendala_Eskalasi:'AC Maguwo perlu servis',Rencana_Besok:'Panggil teknisi AC',...o});
 assert.deepEqual(ok('bootstrap').logHarian,[]);
 bad('saveLogHarian',log(),'invalid');
 bad('saveLogHarian',log({Fokus_Aktivitas:[]}));
 bad('saveLogHarian',log({Fokus_Aktivitas:['Tidak dikenal']}));
 bad('saveLogHarian',log({Status_Kantor_Nologaten:'Tutup'}));
 bad('saveLogHarian',log({Briefing_K3:'Mungkin'}));
 bad('saveLogHarian',log({Ringkasan_Pekerjaan:''}));
 bad('saveLogHarian',log({Tanggal:day(1)}));
 bad('saveLogHarian',log({Tanggal:'2026-02-30'}));
 bad('saveLogHarian',log(),manager);

 const a=ok('saveLogHarian',log({PIC_SPV:'Palsu',Periode:'2000-01',Jam_Kirim:'00:00',Catatan_Manajer:'Tidak boleh'}));
 assert.equal(a.id,'LHO_'+today.replace(/-/g,'')+'_001');
 assert.equal(a.record.Periode,period);
 assert.match(a.record.Jam_Kirim,/^\d{2}:\d{2} WIB$/);
 assert.equal(a.record.PIC_SPV,'SPV_OPS');
 assert.equal(a.record.Tim_Hadir,'5');
 assert.equal(a.record.Catatan_Manajer,'');
 assert.equal(a.record.Fokus_Aktivitas,'Operasional Kantor Nologaten & Maguwo, Briefing / K3 & Absensi Tim');

 const b=ok('saveLogHarian',log({Kendala_Eskalasi:'=1+1'}));
 assert.equal(b.id,'LHO_'+today.replace(/-/g,'')+'_002');
 assert.equal(b.record.Kendala_Eskalasi,'=1+1');
 const old=ok('saveLogHarian',log({Tanggal:'2026-01-15'}));
 assert.equal(old.record.Periode,'2026-01');

 const mgrEdit=ok('saveLogHarian',{ID_Log:a.id,Catatan_Manajer:'Coba ubah',Ringkasan_Pekerjaan:'Diubah'},manager);
 assert.equal(mgrEdit.record.Ringkasan_Pekerjaan,'Diubah');
 assert.equal(mgrEdit.record.PIC_SPV,'SPV_OPS');
 const note=ok('saveLogHarian',{ID_Log:a.id,Catatan_Manajer:'Segera tindak lanjuti.'},manager);
 assert.equal(note.record.Catatan_Manajer,'Segera tindak lanjuti.');
 assert.equal(note.record.Ringkasan_Pekerjaan,'Diubah');
 bad('savePengeluaran',expense(),manager);

 const edited=ok('saveLogHarian',{ID_Log:a.id,Ringkasan_Pekerjaan:'Pemeriksaan selesai',Catatan_Manajer:'Timpa'});
 assert.equal(edited.id,a.id);
 assert.equal(edited.record.Ringkasan_Pekerjaan,'Pemeriksaan selesai');
 assert.equal(edited.record.Catatan_Manajer,'Segera tindak lanjuti.');
 assert.equal(edited.record.Periode,period);

 const moved=ok('saveLogHarian',{ID_Log:b.id,Tanggal:'2026-01-16'});
 assert.equal(moved.record.Periode,'2026-01');

 const users=JSON.parse(m.props.ALLOWED_USERS_JSON);
 users.push({...users[0],email:'other@example.test',name:'SPV Lain'});
 m.props.ALLOWED_USERS_JSON=JSON.stringify(users);
 const other=m.call('login',{email:'other@example.test',pin:'111222'});
 assert.equal(other.ok,true,other.error);
 bad('saveLogHarian',{ID_Log:a.id,Ringkasan_Pekerjaan:'Bukan milik saya'},other.data.token);

 m.ctx.setAkunFinance('finance@example.test','555666');
 const f=m.call('login',{email:'finance@example.test',pin:'555666'});
 bad('saveLogHarian',log(),f.data.token);

 const boot=ok('bootstrap',{period},manager);
 assert.equal(boot.logHarian.length,3);
 assert.equal(boot.logHarian[0].ID_Log,a.id);
 assert.deepEqual(boot.logHarian.map(x=>x.Tanggal),boot.logHarian.map(x=>x.Tanggal).slice().sort().reverse());
 assert.deepEqual(boot.logHarianPeriode.map(x=>x.ID_Log),boot.logHarian.filter(x=>x.Tanggal.slice(0,7)===period).map(x=>x.ID_Log));
 const jan=ok('bootstrap',{period:'2026-01'});
 assert.deepEqual(jan.logHarianPeriode.map(x=>x.ID_Log),[b.id,old.id]);
 assert.equal(m.sheets.Log_Harian_Ops.rows.length,4);
});

require('./timeline.test');
require('./v13.test');
