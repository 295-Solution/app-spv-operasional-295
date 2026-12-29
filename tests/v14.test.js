const test=require('node:test');
const assert=require('node:assert/strict');
const {createMock}=require('./mock');

function setup(isoNow='2026-12-29T16:30:00+07:00'){
 const m=createMock();
 let current=new Date(isoNow);
 m.ctx.nowDate_=()=>new Date(current.getTime());
 const setNow=iso=>{current=new Date(iso);};
 const spv=m.login(0), manager=m.login(1);
 const ok=(a,p={},t=spv)=>{const r=m.call(a,p,t);assert.equal(r.ok,true,a+': '+r.error);return r.data;};
 const bad=(a,p={},t=spv)=>{const r=m.call(a,p,t);assert.equal(r.ok,false,a+' should fail');return r;};
 const log=(o={})=>({
  Tanggal:'2026-12-29',
  Fokus_Aktivitas:['Operasional Kantor Nologaten & Maguwo'],
  Status_Kantor_Nologaten:'Aman',
  Status_Kantor_Maguwo:'Aman',
  Briefing_K3:'Sudah',
  Tim_Hadir:'4 orang',
  Ringkasan_Pekerjaan:'Ringkasan awal',
  Rencana_Besok:'Lanjut besok',
  Tidak_Ada_Proyek_Aktif:true,
  ...o
 });
 return {m,spv,manager,ok,bad,log,setNow};
}

test('v1.4 batas pengisian 00:01 WIB untuk kemarin diterima, 00:02 WIB ditolak, masa depan & duplikat ditolak',()=>{
 const {ok,bad,log,setNow}=setup('2026-12-30T00:01:59+07:00');
 // Default log date saat 00:01 WIB adalah kemarin
 const boot0=ok('bootstrap');
 assert.equal(boot0.serverTimeWib.defaultLogDate,'2026-12-29');
 assert.equal(boot0.build,'v1.4-batas-log-riwayat-ops');

 // 00:01:59 WIB masih boleh buat log untuk kemarin (2026-12-29)
 const created=ok('saveLogHarian',log({Tanggal:'2026-12-29'}));
 assert.equal(created.record.Tanggal,'2026-12-29');
 assert.equal(created.record.Jam_Kirim,'00:01 WIB');

 // Duplikat tanggal & PIC yang sama ditolak dan diarahkan ke Edit
 const dup=bad('saveLogHarian',log({Tanggal:'2026-12-29'}));
 assert.match(dup.error,/sudah ada|Edit/i);

 // Tanggal masa depan ditolak
 const fut=bad('saveLogHarian',log({Tanggal:'2026-12-31'}));
 assert.match(fut.error,/melebihi hari ini/i);

 // 00:02:00 WIB: tidak boleh buat log baru untuk kemarin (2026-12-29)
 const {ok:ok2,bad:bad2,log:log2,setNow:setNow2}=setup('2026-12-30T00:02:00+07:00');
 const boot2=ok2('bootstrap');
 assert.equal(boot2.serverTimeWib.defaultLogDate,'2026-12-30');
 const late=bad2('saveLogHarian',log2({Tanggal:'2026-12-29'}));
 assert.match(late.error,/00\.01 WIB/i);
 // Tapi untuk hari ini (2026-12-30) tetap boleh
 const todayLog=ok2('saveLogHarian',log2({Tanggal:'2026-12-30'}));
 assert.equal(todayLog.record.Tanggal,'2026-12-30');
});

test('v1.4 edit D+1 oleh SPV diterima & tercatat, Jam_Kirim & Tanggal tetap, Alasan wajib setelah 00:01, D+2 ditolak SPV tapi Manajer bisa',()=>{
 const {m,ok,bad,log,manager,setNow}=setup('2026-12-29T17:10:00+07:00');
 const created=ok('saveLogHarian',log({Tanggal:'2026-12-29'}));
 assert.equal(created.record.Jam_Kirim,'17:10 WIB');

 // Edit hari yang sama sebelum batas: Alasan opsional, Jam_Kirim tetap 17:10 WIB, tercatat dengan Setelah_Batas=Tidak
 setNow('2026-12-29T19:00:00+07:00');
 const e0=ok('saveLogHarian',{ID_Log:created.id,Ringkasan_Pekerjaan:'Update sore'});
 assert.equal(e0.record.Jam_Kirim,'17:10 WIB');
 assert.equal(e0.record.Tanggal,'2026-12-29');
 assert.equal(e0.record.Jumlah_Edit,1);
 assert.equal(e0.record.Revisi_Log[0].Setelah_Batas,'Tidak');

 // Mengubah tanggal saat edit ditolak
 bad('saveLogHarian',{ID_Log:created.id,Tanggal:'2026-12-28',Ringkasan_Pekerjaan:'Ubah tgl'});

 // Edit D+1 jam 10:15 WIB oleh SPV: wajib Alasan_Edit
 setNow('2026-12-30T10:15:00+07:00');
 const noReason=bad('saveLogHarian',{ID_Log:created.id,Ringkasan_Pekerjaan:'Tambah info installer'});
 assert.match(noReason.error,/Alasan edit wajib/i);

 const e1=ok('saveLogHarian',{ID_Log:created.id,Ringkasan_Pekerjaan:'Tambah info installer',Alasan_Edit:'Info tambahan dari installer'});
 assert.equal(e1.record.Jam_Kirim,'17:10 WIB');
 assert.equal(e1.record.Tanggal,'2026-12-29');
 assert.equal(e1.record.Jumlah_Edit,2);
 assert.equal(e1.record.Diedit_Setelah_Batas,true);
 assert.equal(e1.record.Revisi_Log[0].Setelah_Batas,'Ya');
 assert.equal(e1.record.Revisi_Log[0].Alasan_Edit,'Info tambahan dari installer');
 assert.match(e1.record.Revisi_Log[0].Waktu_Edit,/2026-12-30 10:15 WIB/);
 assert.match(e1.record.Revisi_Log[0].Perubahan,/Ringkasan Pekerjaan: Update sore -> Tambah info installer/);

 // Catatan Manajer saja tidak menambah baris Riwayat_Edit_Log
 const revBeforeNote=m.sheets.Riwayat_Edit_Log.rows.length;
 const noteRes=ok('saveLogHarian',{ID_Log:created.id,Catatan_Manajer:'Oke dicatat'},manager);
 assert.equal(noteRes.record.Catatan_Manajer,'Oke dicatat');
 assert.equal(m.sheets.Riwayat_Edit_Log.rows.length,revBeforeNote);

 // Edit D+2 oleh SPV ditolak
 setNow('2026-12-31T08:00:00+07:00');
 const d2Spv=bad('saveLogHarian',{ID_Log:created.id,Ringkasan_Pekerjaan:'Edit telat',Alasan_Edit:'Telat'});
 assert.match(d2Spv.error,/23\.59 WIB/i);

 // Manajer tetap bisa edit pada D+2 dan Jam_Kirim tetap
 const d2Mgr=ok('saveLogHarian',{ID_Log:created.id,Rencana_Besok:'Koreksi manajer',Alasan_Edit:'Koreksi audit'},manager);
 assert.equal(d2Mgr.record.Jam_Kirim,'17:10 WIB');
 assert.equal(d2Mgr.record.Rencana_Besok,'Koreksi manajer');
 assert.equal(d2Mgr.record.Jumlah_Edit,3);
 assert.equal(d2Mgr.record.Revisi_Log[0].Setelah_Batas,'Ya');

 // Hapus hanya boleh Manajer
 const delSpv=bad('deleteRecord',{tab:'Log_Harian_Ops',id:created.id});
 assert.match(delSpv.error,/Hanya Manajer/i);
 const delMgr=ok('deleteRecord',{tab:'Log_Harian_Ops',id:created.id},manager);
 assert.equal(delMgr.archived,true);
});
