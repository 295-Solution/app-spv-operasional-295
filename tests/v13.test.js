const {test}=require('node:test');
const assert=require('node:assert/strict');
const {createMock}=require('./mock');

function setup(){
 const m=createMock(),token=m.login(),manager=m.login(1),today=m.ctx.today_();
 const ok=(a,p={},t=token)=>{const r=m.call(a,p,t);assert.equal(r.ok,true,a+': '+r.error);return r.data;};
 const bad=(a,p={},t=token)=>{const r=m.call(a,p,t);assert.equal(r.ok,false,a+' should fail');return r;};
 return {m,token,manager,today,ok,bad};
}
const log=(today,o={})=>({Tanggal:today,Fokus_Aktivitas:['Operasional Kantor Nologaten & Maguwo'],Status_Kantor_Nologaten:'Aman',Status_Kantor_Maguwo:'Aman',Briefing_K3:'Sudah',Tim_Hadir:'4 orang',Ringkasan_Pekerjaan:'Ringkasan awal',Rencana_Besok:'Lanjut',Tidak_Ada_Proyek_Aktif:true,...o});

test('v1.3 edit mutasi dan pengeluaran memperbarui baris yang sama',()=>{
 const {m,ok,bad,manager,today}=setup();
 const masuk=ok('saveMutasiKas',{Jenis:'Dana Masuk',Peruntukan:'Umum',Nominal:1000000,Keterangan:'Dana awal'});
 const setor=ok('saveMutasiKas',{Jenis:'Setor Balik Sisa',Peruntukan:'Umum',Nominal:100000,Keterangan:'Setor'});
 const edited=ok('updateMutasiKas',{ID_Mutasi:setor.id,Nominal:150000,Keterangan:'Setor dikoreksi'},manager);
 assert.equal(edited.id,setor.id);
 assert.equal(edited.record.Nominal,150000);
 assert.equal(edited.record.Keterangan,'Setor dikoreksi');
 assert.equal(m.sheets.Dana_Masuk_Setor.rows.filter(r=>r[0]).length-1,2);
 assert.equal(ok('bootstrap').summary.kas.saldoDiTangan,850000);
 bad('updateMutasiKas',{ID_Mutasi:setor.id,Jenis:'Setor Balik Sisa',Nominal:2000000,Keterangan:'Terlalu besar'});
 const again=ok('updateMutasiKas',{ID_Mutasi:masuk.id,Keterangan:'Dana awal dikoreksi'});
 assert.equal(again.id,masuk.id);
 assert.equal(again.record.Keterangan,'Dana awal dikoreksi');

 const a=ok('savePengeluaran',{Pos_Utama:'Kantor & Mess',Lokasi_Atau_Unit:'Office Head Nologaten',Sub_Pos:'Listrik',Uraian:'Listrik',Nominal:100000});
 const b=ok('savePengeluaran',{Pos_Utama:'Kantor & Mess',Lokasi_Atau_Unit:'Office Head Nologaten',Sub_Pos:'Listrik',Uraian:'Listrik',Nominal:100000});
 assert.equal(b.record.Flag_Duplikat,'CEK DUPLIKAT');
 const same=ok('updatePengeluaran',{ID_Transaksi:a.id,Uraian:'Listrik dikoreksi'},manager);
 assert.equal(same.id,a.id);
 assert.equal(same.record.Uraian,'Listrik dikoreksi');
 assert.equal(same.record.Flag_Duplikat,'CEK DUPLIKAT');
 const changed=ok('updatePengeluaran',{ID_Transaksi:a.id,Nominal:120000});
 assert.equal(changed.id,a.id);
 assert.equal(changed.record.Nominal,120000);
 assert.equal(changed.record.Flag_Duplikat,'');
 const other=ok('bootstrap').pengeluaran.find(x=>x.ID_Transaksi===b.id);
 assert.equal(other.Flag_Duplikat,'');
 assert.equal(m.sheets.Pengeluaran_Ops.rows.filter(r=>r[0]).length-1,2);
 assert.equal(ok('bootstrap').summary.kas.totalKeluar,220000);
 bad('updatePengeluaran',{ID_Transaksi:'TRX_TIDAK_ADA',Uraian:'x'});
 bad('saveMutasiKas',{Jenis:'Dana Masuk',Peruntukan:'Umum',Nominal:1,Keterangan:'baru'},manager);
 bad('savePengeluaran',{Pos_Utama:'Kantor & Mess',Lokasi_Atau_Unit:'Office Head Nologaten',Sub_Pos:'Listrik',Uraian:'baru',Nominal:1},manager);
});

test('v1.3 manajer edit log mempertahankan PIC dan catatan',()=>{
 const {ok,bad,manager,today}=setup();
 const saved=ok('saveLogHarian',log(today));
 const pic=saved.record.PIC_SPV;
 const jam=saved.record.Jam_Kirim;
 ok('saveLogHarian',{ID_Log:saved.id,Catatan_Manajer:'Catatan awal'},manager);
 const edited=ok('saveLogHarian',{...log(today),ID_Log:saved.id,Ringkasan_Pekerjaan:'Diubah manajer',Catatan_Manajer:'Catatan tetap'},manager);
 assert.equal(edited.record.PIC_SPV,pic);
 assert.equal(edited.record.Jam_Kirim,jam);
 assert.equal(edited.record.Ringkasan_Pekerjaan,'Diubah manajer');
 assert.equal(edited.record.Catatan_Manajer,'Catatan tetap');
 bad('saveLogHarian',log(today),manager);
});

test('v1.3 hapus hanya manajer, arsip, dan keterkaitan',()=>{
 const {m,ok,bad,manager,token}=setup();
 const alat=ok('saveAlatKerja',{Kode_Alat:'ALT-DEL',Nama_Alat:'Bor',Kategori:'Alat Listrik',Lokasi_Pemegang:'Gudang'});
 const biaya=ok('savePengeluaran',{Pos_Utama:'Kendaraan & Alat',Sub_Pos:'Maintenance Alat Kerja',Lokasi_Atau_Unit:'ALT-DEL',Uraian:'Servis bor',Nominal:50000});
 const blocked=bad('deleteRecord',{tab:'Alat_Kerja',id:alat.id},manager);
 assert.match(blocked.error,/riwayat biaya/);
 ok('deleteRecord',{tab:'Pengeluaran_Ops',id:biaya.id},manager);
 ok('deleteRecord',{tab:'Alat_Kerja',id:alat.id},manager);

 const kend=ok('saveKendaraan',{Nama_Kendaraan:'Mobil',Plat_Nomor:'AB 1 CD',Jenis:'Mobil',Pemegang_Lokasi:'Gudang'});
 const vendor=ok('saveVendor',{Nama_Vendor:'Vendor Hapus',Bidang_Keahlian:'Elektrikal',Kota_Area:'Yogyakarta',Nama_CP:'CP',Jabatan_CP:'PIC',No_WA_CP:'081234567890'});
 const tugas=ok('savePenugasanVendor',{ID_Vendor:vendor.id,No_Pekerjaan:'SO-DEL',Nama_Project:'Proyek Hapus',Lokasi_Project:'Yogya',Lingkup_Kerja:'Pasang',Nilai_Deal:500000,Pembayaran_Baru:100000});
 const pay=ok('bootstrap').pengeluaran.find(x=>String(x.ID_Transaksi).startsWith('VBY_'+tugas.id));
 assert.ok(pay);
 const vendorBlocked=bad('deleteRecord',{tab:'Vendor_Instalasi',id:vendor.id},manager);
 assert.match(vendorBlocked.error,/penugasan/);
 const tugasBlocked=bad('deleteRecord',{tab:'Penugasan_Vendor',id:tugas.id},manager);
 assert.match(tugasBlocked.error,/pembayaran/);

 const editedPay=ok('updatePengeluaran',{ID_Transaksi:pay.ID_Transaksi,Nominal:150000},manager);
 assert.equal(editedPay.id,pay.ID_Transaksi);
 assert.equal(ok('bootstrap').penugasan.find(x=>x.ID_Tugas===tugas.id).Sudah_Dibayar,150000);
 bad('updatePengeluaran',{ID_Transaksi:pay.ID_Transaksi,Nominal:600000},manager);

 bad('deleteRecord',{tab:'Pengeluaran_Ops',id:pay.ID_Transaksi},token);
 ok('deleteRecord',{tab:'Pengeluaran_Ops',id:pay.ID_Transaksi},manager);
 const after=ok('bootstrap').penugasan.find(x=>x.ID_Tugas===tugas.id);
 assert.equal(after.Sudah_Dibayar,0);
 assert.equal(after.Status_Bayar,'Belum');
 ok('deleteRecord',{tab:'Penugasan_Vendor',id:tugas.id},manager);
 ok('deleteRecord',{tab:'Vendor_Instalasi',id:vendor.id},manager);
 ok('deleteRecord',{tab:'Kendaraan_Ops',id:kend.id},manager);

 const mut=ok('saveMutasiKas',{Jenis:'Dana Masuk',Peruntukan:'Umum',Nominal:300000,Keterangan:'Masuk'});
 ok('deleteRecord',{tab:'Dana_Masuk_Setor',id:mut.id},manager);
 const lg=ok('saveLogHarian',log(m.ctx.today_()));
 ok('deleteRecord',{tab:'Log_Harian_Ops',id:lg.id},manager);

 const archive=m.sheets.Arsip_Hapus;
 assert.deepEqual(archive.rows[0],['Waktu','Email_Penghapus','Tab_Asal','ID','Data_JSON']);
 assert.ok(archive.rows.length>5);
 assert.equal(archive.rows[1][1],'manager@example.test');
 const boot=ok('bootstrap');
 assert.equal(boot.summary.kas.saldoDiTangan,0);
 assert.equal(boot.alat.some(x=>x.Kode_Alat==='ALT-DEL'),false);
});

test('v1.3 manajer dapat mengubah alat, kendaraan, vendor, dan penugasan',()=>{
 const {ok,manager}=setup();
 const alat=ok('saveAlatKerja',{Kode_Alat:'ALT-ED',Nama_Alat:'Tang',Kategori:'Alat Tangan',Lokasi_Pemegang:'Gudang'});
 assert.equal(ok('updateAlatKerja',{Kode_Alat:alat.id,Nama_Alat:'Tang kombinasi'},manager).record.Nama_Alat,'Tang kombinasi');
 const kend=ok('saveKendaraan',{Nama_Kendaraan:'Motor',Plat_Nomor:'AB 9 ZZ',Jenis:'Motor',Pemegang_Lokasi:'Gudang'});
 assert.equal(ok('updateKendaraan',{ID_Unit:kend.id,Nama_Kendaraan:'Motor dinas'},manager).record.Nama_Kendaraan,'Motor dinas');
 const vendor=ok('saveVendor',{Nama_Vendor:'Vendor Edit',Bidang_Keahlian:'Sipil / Pondasi',Kota_Area:'Sleman',Nama_CP:'CP',Jabatan_CP:'PIC',No_WA_CP:'081234567891'});
 assert.equal(ok('updateVendor',{ID_Vendor:vendor.id,Nama_CP:'CP Baru'},manager).record.Nama_CP,'CP Baru');
 const tugas=ok('savePenugasanVendor',{ID_Vendor:vendor.id,No_Pekerjaan:'SO-ED',Nama_Project:'Proyek Edit',Lokasi_Project:'Sleman',Lingkup_Kerja:'Cor',Nilai_Deal:200000});
 assert.equal(ok('updatePenugasanVendor',{ID_Tugas:tugas.id,Lingkup_Kerja:'Cor lantai'},manager).record.Lingkup_Kerja,'Cor lantai');
});
