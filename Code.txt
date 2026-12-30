/**
 * Aplikasi SPV Operasional 295 — Audit Kas, Alat Kerja & Vendor
 * Zona waktu: Asia/Jakarta.
 * Kredensial hanya disimpan dalam Script Properties.
 */
var APP_TITLE_ = 'Aplikasi SPV Operasional — 295 Technology Solution';
var APP_BUILD_ = 'v1.5-lembur-mingguan-ops';
var LOG_REVISION_HEADERS_ = ['ID_Revisi','ID_Log','Tanggal_Log','Waktu_Edit','Editor','Setelah_Batas','Alasan_Edit','Perubahan'];
var APP_TZ_ = 'Asia/Jakarta';
var APP_SPREADSHEET_ID_ = '1gmXg3M4ixnooo44hXmfRx4kptWuRYk60lZPWB_LC1LA';
var AUTH_CONFIG_VERSION_ = '2026-12-28-v1';
var AUTH_USER_ = null;
var DRIVE_FOLDER_NAME_ = 'Bukti Nota Kas Operasional 295';
var MAX_UPLOAD_ = 4 * 1024 * 1024;
var HEADERS_ = {
  "Dana_Masuk_Setor": [
    "ID_Mutasi",
    "Tanggal",
    "Jenis",
    "Peruntukan",
    "No_Pekerjaan",
    "Nama_Project",
    "Nominal",
    "Keterangan",
    "Link_Bukti",
    "Diinput_Oleh",
    "Timestamp"
  ],
  "Pengeluaran_Ops": [
    "ID_Transaksi",
    "Tanggal",
    "Pos_Utama",
    "Lokasi_Atau_Unit",
    "Nama_Project",
    "Lokasi_Project",
    "Sub_Pos",
    "Qty",
    "Satuan",
    "Uraian",
    "Nominal",
    "Status_Nota",
    "Link_Foto_Nota",
    "Tgl_Upload_Nota",
    "Sisa_Material_Kembali",
    "ID_Meter_Atau_Jatuh_Tempo",
    "Flag_Duplikat",
    "Diinput_Oleh",
    "Timestamp"
  ],
  "Alat_Kerja": [
    "Kode_Alat",
    "Nama_Alat",
    "Kategori",
    "Lokasi_Pemegang",
    "Nama_Project_Terakhir",
    "Kondisi",
    "Tgl_Cek_Terakhir",
    "Checklist_Kembali",
    "Total_Biaya_Servis",
    "Catatan",
    "Updated_At"
  ],
  "Kendaraan_Ops": [
    "ID_Unit",
    "Nama_Kendaraan",
    "Plat_Nomor",
    "Jenis",
    "Pemegang_Lokasi",
    "Jatuh_Tempo_Pajak_Tahunan",
    "Jatuh_Tempo_STNK_5Th",
    "Jatuh_Tempo_KIR",
    "Jadwal_Servis_Berikutnya",
    "KM_Terakhir",
    "Total_Biaya_Unit",
    "Catatan",
    "Updated_At"
  ],
  "Vendor_Instalasi": [
    "ID_Vendor",
    "Nama_Vendor",
    "Bidang_Keahlian",
    "Kota_Area",
    "Nama_CP",
    "Jabatan_CP",
    "No_WA_CP",
    "Alamat_Basecamp",
    "Acuan_Tarif",
    "Rating",
    "Catatan",
    "Updated_At"
  ],
  "Penugasan_Vendor": [
    "ID_Tugas",
    "Tanggal",
    "ID_Vendor",
    "Nama_Vendor",
    "Nama_CP",
    "No_WA_CP",
    "No_Pekerjaan",
    "Nama_Project",
    "Lokasi_Project",
    "Lingkup_Kerja",
    "Nilai_Deal",
    "Sudah_Dibayar",
    "Sisa_Bayar",
    "Status_Bayar",
    "Status_Kerja",
    "Link_Bukti_Bayar",
    "Catatan",
    "Diinput_Oleh",
    "Timestamp"
  ]
,
  "Log_Harian_Ops": [
    "ID_Log",
    "Tanggal",
    "Periode",
    "Jam_Kirim",
    "PIC_SPV",
    "Fokus_Aktivitas",
    "Status_Kantor_Nologaten",
    "Status_Kantor_Maguwo",
    "Briefing_K3",
    "Tim_Hadir",
    "Ringkasan_Pekerjaan",
    "Kendala_Eskalasi",
    "Rencana_Besok",
    "Catatan_Manajer",
    "Status_Timeline_Proyek",
    "Ringkasan_Timeline_Proyek",
    "Detail_Timeline_JSON"
  ]
};
var SHEETS_ = HEADERS_;
var OPTIONS_ = {
  "pos": [
    "Kantor & Mess",
    "Kendaraan & Alat",
    "Project"
  ],
  "kantor": [
    "Office Head Nologaten",
    "Office Maguwo"
  ],
  "jenisMutasi": [
    "Dana Masuk",
    "Setor Balik Sisa",
    "Reimburse"
  ],
  "peruntukan": [
    "Kantor & Mess",
    "Kendaraan & Alat",
    "Project",
    "Umum"
  ],
  "subKantor": [
    "Listrik",
    "Gas",
    "Galon Aqua",
    "Sampah Bulanan",
    "Retribusi Warga",
    "Konsumsi",
    "Transport Rutin",
    "Lainnya"
  ],
  "subKendaraan": [
    "Servis Kendaraan",
    "Pajak / KIR",
    "Oli / Ban",
    "Maintenance Alat Kerja"
  ],
  "subProject": [
    "Transportasi/BBM/Tol",
    "Makan/Konsumsi",
    "Penginapan",
    "Pengiriman",
    "Material Tambahan",
    "Pembayaran Vendor",
    "Pembelian Unit / Item Proyek",
    "Lembur Tim"
  ],
  "statusNota": [
    "Ada",
    "Menyusul"
  ],
  "kategoriAlat": [
    "Alat Tangan",
    "Alat Listrik",
    "Alat Ukur",
    "Alat Instalasi",
    "Alat K3",
    "Lainnya"
  ],
  "kondisi": [
    "Baik",
    "Perlu Servis",
    "Rusak",
    "Hilang"
  ],
  "kembali": [
    "Sudah Kembali",
    "Di Site",
    "Servis"
  ],
  "jenisKendaraan": [
    "Mobil",
    "Motor"
  ],
  "bidangVendor": [
    "Sipil / Pondasi",
    "Pengelasan",
    "Elektrikal",
    "Instalasi Gate",
    "Instalasi Videotron",
    "Jaringan / Fiber",
    "Sewa Alat",
    "Lainnya"
  ],
  "rating": [
    "Rekomendasi",
    "Cukup",
    "Hindari"
  ],
  "statusBayar": [
    "Belum",
    "DP",
    "Termin",
    "Lunas"
  ],
  "statusKerja": [
    "Terjadwal",
    "On Progress",
    "Selesai",
    "Komplain"
  ],
  "satuan": [
    "unit",
    "pcs",
    "buah",
    "set",
    "pasang",
    "paket",
    "ls / borongan",
    "dus",
    "box",
    "karton",
    "pack",
    "bungkus",
    "rim",
    "roll",
    "batang",
    "lembar",
    "meter",
    "cm",
    "m2",
    "m3",
    "kg",
    "gram",
    "liter",
    "ml",
    "galon",
    "tabung",
    "botol",
    "kaleng",
    "jerigen",
    "sak",
    "karung",
    "ikat",
    "porsi",
    "orang",
    "jam",
    "hari",
    "malam",
    "minggu",
    "bulan",
    "tahun",
    "kali",
    "trip",
    "rit",
    "titik"
  ],
  "fokusAktivitasOps": [
    "Operasional Kantor Nologaten & Maguwo",
    "Belanja & Audit Nota Proyek",
    "Cek / Maintenance Alat Kerja",
    "Cek / Servis Kendaraan Operasional",
    "Koordinasi Vendor Instalasi",
    "Pengiriman & Logistik Proyek",
    "Briefing / K3 & Absensi Tim",
    "Administrasi & Rekap Kas"
  ],
  "statusKantor": [
    "Aman",
    "Perlu Tindak Lanjut"
  ],
  "briefingK3": [
    "Sudah",
    "Tidak Ada Lapangan",
    "Belum"
  ]
};
OPTIONS_.statusTimelineProyek=['Tidak Ada Proyek Aktif','Sesuai Timeline','Berisiko Molor','Terlambat'];
var FORMULAS_ = {
  Alat_Kerja: { field: 'Total_Biaya_Servis', template: '=IF(A{r}="","",SUMIFS(Pengeluaran_Ops!$K$2:$K,Pengeluaran_Ops!$C$2:$C,"Kendaraan & Alat",Pengeluaran_Ops!$D$2:$D,A{r}))' },
  Kendaraan_Ops: { field: 'Total_Biaya_Unit', template: '=IF(OR(A{r}="",C{r}=""),"",SUMIFS(Pengeluaran_Ops!$K$2:$K,Pengeluaran_Ops!$C$2:$C,"Kendaraan & Alat",Pengeluaran_Ops!$D$2:$D,C{r}))' },
  Penugasan_Vendor: { field: 'Sisa_Bayar', template: '=IF(A{r}="","",N(K{r})-N(L{r}))' }
};
var DATE_FIELDS_ = ['Tanggal','Tgl_Upload_Nota','Tgl_Cek_Terakhir','Jatuh_Tempo_Pajak_Tahunan','Jatuh_Tempo_STNK_5Th','Jatuh_Tempo_KIR','Jadwal_Servis_Berikutnya'];
var NUMBER_FIELDS_ = ['Nominal','Qty','Total_Biaya_Servis','KM_Terakhir','Total_Biaya_Unit','Nilai_Deal','Sudah_Dibayar','Sisa_Bayar'];

function doGet(e) {
  var action = e && e.parameter ? e.parameter.action : '';
  if (action === 'health') return jsonApi_({ok:true,data:{app:APP_TITLE_,status:'ok',time:now_()}});
  if (action) return jsonApi_(fail_(error_('Gunakan POST untuk mengakses API.')));
  return HtmlService.createHtmlOutputFromFile('Index').setTitle(APP_TITLE_)
    .addMetaTag('viewport','width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
function jsonApi_(v) {
  return ContentService.createTextOutput(JSON.stringify(v)).setMimeType(ContentService.MimeType.JSON);
}
function doPost(e) {
  try {
    if (!e || !e.postData || typeof e.postData.contents !== 'string') invalid_('Body permintaan JSON wajib diisi.');
    var b;
    try { b=JSON.parse(e.postData.contents); } catch(err) { invalid_('Body permintaan bukan JSON yang valid.'); }
    if (!b || typeof b !== 'object' || Array.isArray(b)) invalid_('Permintaan harus berupa objek JSON.');
    return jsonApi_(dispatchApi_(b.action,b.payload,b.token));
  } catch(err) { return jsonApi_(fail_(err)); }
}
function apiRequest(action,payload,token) { return dispatchApi_(action,payload,token); }

function error_(m) { var e=new Error(m); e.userError=true; return e; }
function invalid_(m) { throw error_(m); }
function fail_(e) {
  if(e && e.unauthorized) return {ok:false,unauthorized:true,error:'Silakan masuk terlebih dahulu.'};
  if(!e || !e.userError) console.error(e && e.message ? e.message : String(e));
  return {ok:false,error:e && e.message ? e.message : String(e)};
}
function unauthorized_() { var e=error_('Silakan masuk terlebih dahulu.'); e.unauthorized=true; throw e; }
function locked_(fn) {
  var lock=LockService.getScriptLock();
  if(!lock.tryLock(20000)) invalid_('Server sedang sibuk. Silakan coba beberapa saat lagi.');
  try { return fn(); } finally { lock.releaseLock(); }
}
function normalizeEmail_(v) { return typeof v==='string' ? v.trim().toLowerCase() : ''; }
function hex_(bytes) { return Array.prototype.map.call(bytes,function(b){return ('0'+(b&255).toString(16)).slice(-2);}).join(''); }
function sha256_(v) { return hex_(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,v,Utilities.Charset.UTF_8)); }
function pinHash_(pin,salt) { return sha256_(salt+':'+String(pin)); }
function hmac_(v,k) { return hex_(Utilities.computeHmacSha256Signature(v,k,Utilities.Charset.UTF_8)); }
function equal_(a,b) {
  a=String(a);b=String(b);var diff=a.length^b.length;
  for(var i=0;i<Math.max(a.length,b.length);i++) diff|=(a.charCodeAt(i)||0)^(b.charCodeAt(i)||0);
  return diff===0;
}
function props_() { return PropertiesService.getScriptProperties(); }
function initAuth_() {
  var p=props_();
  if(p.getProperty('SESSION_SECRET') && p.getProperty('AUTH_CONFIG_VERSION')===AUTH_CONFIG_VERSION_) return p;
  return locked_(function(){
    if(!p.getProperty('SESSION_SECRET')) p.setProperty('SESSION_SECRET',sha256_(Utilities.getUuid()+Utilities.getUuid()+Utilities.getUuid()));
    if(!p.getProperty('ALLOWED_USERS_JSON')) p.setProperty('ALLOWED_USERS_JSON',JSON.stringify([{email:'',role:'FINANCE',name:'Admin Finance',salt:'',pinHash:'',disabled:true}]));
    p.setProperty('AUTH_CONFIG_VERSION',AUTH_CONFIG_VERSION_);
    return p;
  });
}
function accounts_() {
  var list=JSON.parse(initAuth_().getProperty('ALLOWED_USERS_JSON')||'[]');
  if(!Array.isArray(list)) throw new Error('Konfigurasi akun tidak valid.');
  return list;
}
function activeAccounts_() {
  return accounts_().filter(function(u){return u && ['SPV_OPS','MANAJER','FINANCE'].indexOf(u.role)>=0 && !u.disabled && u.email && u.salt && u.pinHash;});
}
function publicUser_(u) { return {email:u.email,role:u.role,name:u.name}; }
function cv_(u,secret) { return hmac_(u.email+'|'+u.role+'|'+u.salt+'|'+u.pinHash,secret); }
function verifyToken_(token) {
  try {
    if(typeof token!=='string'||!token||token.length>4096) unauthorized_();
    var parts=token.split('.');
    if(parts.length!==2) unauthorized_();
    var secret=initAuth_().getProperty('SESSION_SECRET');
    if(!equal_(parts[1],hmac_(parts[0],secret))) unauthorized_();
    var d=JSON.parse(Utilities.newBlob(Utilities.base64DecodeWebSafe(parts[0])).getDataAsString('UTF-8'));
    if(!d||typeof d.exp!=='number'||d.exp<=Date.now()) unauthorized_();
    var users=activeAccounts_().filter(function(u){return u.email===d.email&&u.role===d.role;});
    if(users.length!==1||!equal_(d.cv||'',cv_(users[0],secret))) unauthorized_();
    return publicUser_(users[0]);
  } catch(e) { unauthorized_(); }
}
function login_(payload) {
  var email=normalizeEmail_(payload.email);
  var pin=typeof payload.pin==='string'||typeof payload.pin==='number'?String(payload.pin):'';
  initAuth_();
  return locked_(function(){
    var users=activeAccounts_().filter(function(u){return u.email===email;});
    if(users.length!==1) return {ok:false,error:'Email atau PIN salah.'};
    var u=users[0],p=props_(),key='AUTH_ATTEMPTS_'+u.role,now=Date.now();
    var a=JSON.parse(p.getProperty(key)||'{"count":0,"start":0,"until":0}');
    if(a.until>now) return {ok:false,error:'Terlalu banyak percobaan login. Coba lagi dalam 15 menit.'};
    if(!a.start||now-a.start>15*60*1000||a.until) a={count:0,start:now,until:0};
    if(!new RegExp("^\\d{6}$","").test(pin)||!equal_(pinHash_(pin,u.salt),u.pinHash)) {
      a.count++;
      if(a.count>=5)a.until=now+15*60*1000;
      p.setProperty(key,JSON.stringify(a));
      return {ok:false,error:a.until?'Terlalu banyak percobaan login. Coba lagi dalam 15 menit.':'Email atau PIN salah.'};
    }
    p.deleteProperty(key);
    var secret=p.getProperty('SESSION_SECRET'),exp=now+30*24*60*60*1000,user=publicUser_(u);
    var part=Utilities.base64EncodeWebSafe(JSON.stringify({email:u.email,role:u.role,exp:exp,cv:cv_(u,secret)}),Utilities.Charset.UTF_8).replace(new RegExp("=+$",""),'');
    return {ok:true,data:{token:part+'.'+hmac_(part,secret),user:user,exp:exp}};
  });
}
function requireOwnerEditor_() {
  var active=normalizeEmail_(Session.getActiveUser().getEmail());
  var owner='';
  try { var o=spreadsheet_().getOwner(); owner=o?normalizeEmail_(o.getEmail()):''; } catch(e){}
  if(!active||!owner||active!==owner) invalid_('Fungsi ini hanya dapat dijalankan oleh pemilik Spreadsheet dari editor Apps Script.');
}
function setAccount_(role,name,email,pin,allowDisable) {
  requireOwnerEditor_();
  var normalized=normalizeEmail_(email);
  if(normalized&&!new RegExp("^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$","").test(normalized))invalid_('Email tidak valid.');
  if(!normalized&&!allowDisable)invalid_('Email wajib diisi.');
  initAuth_();
  return locked_(function(){
    var p=props_(),list=JSON.parse(p.getProperty('ALLOWED_USERS_JSON')||'[]');
    if(normalized&&list.some(function(u){return u.role!==role&&u.email===normalized;}))invalid_('Email sudah digunakan oleh akun lain.');
    var old=list.filter(function(u){return u.role===role;})[0]||{};
    var u={email:normalized,role:role,name:name,salt:old.salt||'',pinHash:old.pinHash||'',disabled:!normalized};
    if(pin!==undefined&&pin!==null&&pin!=='') {
      if(!new RegExp("^\\d{6}$","").test(String(pin)))invalid_('PIN harus terdiri dari 6 digit.');
      u.salt=Utilities.getUuid().replace(new RegExp("-","g"),'');
      u.pinHash=pinHash_(String(pin),u.salt);
    }
    if(normalized&&!u.pinHash)invalid_('PIN wajib diisi saat mengaktifkan akun.');
    if(!normalized){u.salt='';u.pinHash='';}
    list=list.filter(function(x){return x.role!==role;});list.push(u);
    p.setProperty('ALLOWED_USERS_JSON',JSON.stringify(list));
    p.deleteProperty('AUTH_ATTEMPTS_'+role);
    return {ok:true,data:publicUser_(u)};
  });
}
/** Aktifkan Admin Finance. Dari editor, isi sementara FINANCE_EMAIL dan FINANCE_PIN di Script Properties. */
function setAkunFinance(email,pin) {
  requireOwnerEditor_();
  var p=props_(),fromProps=arguments.length===0;
  if(fromProps){email=p.getProperty('FINANCE_EMAIL')||'';pin=p.getProperty('FINANCE_PIN')||'';if(!email)invalid_('Isi FINANCE_EMAIL dan FINANCE_PIN di Script Properties terlebih dahulu.');}
  var result=setAccount_('FINANCE','Admin Finance',email,pin,true);
  if(fromProps){p.deleteProperty('FINANCE_EMAIL');p.deleteProperty('FINANCE_PIN');}
  return result;
}
function initializeApp() {
  requireOwnerEditor_();
  initAuth_();
  var ss=spreadsheet_();
  Object.keys(HEADERS_).forEach(function(n){readTable_(ss,n);});
  evidenceFolder_();
  return {ok:true};
}

function spreadsheet_() {
  return SpreadsheetApp.openById(APP_SPREADSHEET_ID_);
}
function sheet_(ss,n) { var s=ss.getSheetByName(n);if(!s)throw new Error('Tab "'+n+'" tidak ditemukan.');return s; }
function isDate_(v){return Object.prototype.toString.call(v)==='[object Date]'&&!isNaN(v.getTime());}
function nowDate_(){return new Date();}
function today_(){return Utilities.formatDate(nowDate_(),APP_TZ_,'yyyy-MM-dd');}
function now_(){return Utilities.formatDate(nowDate_(),APP_TZ_,"yyyy-MM-dd HH:mm:ss");}
function addDaysStr_(d,delta){
  var ms=Date.parse(d+'T00:00:00Z')+delta*86400000;
  var x=new Date(ms);
  return x.getUTCFullYear()+'-'+('0'+(x.getUTCMonth()+1)).slice(-2)+'-'+('0'+x.getUTCDate()).slice(-2);
}
function wibClock_(){
  var d=nowDate_();
  var date=Utilities.formatDate(d,APP_TZ_,'yyyy-MM-dd');
  var hhmm=Utilities.formatDate(d,APP_TZ_,'HH:mm');
  var parts=hhmm.split(':');
  var minuteOfDay=Number(parts[0])*60+Number(parts[1]);
  return {
    now:d,
    date:date,
    hhmm:hhmm,
    waktuEdit:Utilities.formatDate(d,APP_TZ_,'yyyy-MM-dd HH:mm')+' WIB',
    minuteOfDay:minuteOfDay,
    defaultLogDate:minuteOfDay<=1?addDaysStr_(date,-1):date
  };
}
function str_(v){return v===null||v===undefined?'':String(v);}
function dateStr_(v){return isDate_(v)?Utilities.formatDate(v,APP_TZ_,'yyyy-MM-dd'):str_(v).trim();}
function num_(v){var n=Number(v);return isFinite(n)?n:0;}
function norm_(v){return str_(v).trim().replace(new RegExp("\\s+","g"),' ').toUpperCase();}
function sum_(a,k){return a.reduce(function(s,x){return s+num_(typeof k==='function'?k(x):x[k]);},0);}
function text_(v,label,required,max) {
  if(v===null||v===undefined)v='';
  if(typeof v==='object')invalid_(label+' harus berupa teks.');
  var s=String(v).trim();
  if(required&&!s)invalid_(label+' wajib diisi.');
  if(s.length>(max||2000))invalid_(label+' terlalu panjang.');
  return s;
}
function choice_(v,opts,label,fallback) {
  var s=text_(v,label,false);
  if(!s&&fallback!==undefined)s=fallback;
  if(opts.indexOf(s)<0)invalid_(label+' tidak valid. Pilih: '+opts.join(', ')+'.');
  return s;
}
function number_(v,label,allowZero,integer) {
  if(v===null||v===undefined||v===''||typeof v==='boolean'||typeof v==='object'||(typeof v==='string'&&!v.trim()))invalid_(label+' wajib diisi.');
  var n=Number(v);
  if(!isFinite(n)||n<0||(!allowZero&&n===0)||n>1000000000000)invalid_(label+' harus berupa angka '+(allowZero?'minimal 0.':'lebih dari 0.'));
  if(integer&&Math.floor(n)!==n)invalid_(label+' harus berupa bilangan bulat.');
  return n;
}
function money_(v,label,zero){return number_(v,label,!!zero,true);}
function date_(v,label,required,fallback,noFuture) {
  var s=text_(v,label,false);
  if(!s&&fallback)s=today_();
  if(!s&&!required)return '';
  if(!new RegExp("^\\d{4}-\\d{2}-\\d{2}$","").test(s))invalid_(label+' wajib diisi dengan format YYYY-MM-DD.');
  var d=new Date(s+'T00:00:00Z');
  if(isNaN(d.getTime())||d.toISOString().slice(0,10)!==s)invalid_(label+' bukan tanggal yang valid.');
  if(noFuture&&s>today_())invalid_(label+' tidak boleh melebihi hari ini.');
  return s;
}
function diffDays_(a,b){return Math.round((Date.parse(b+'T00:00:00Z')-Date.parse(a+'T00:00:00Z')) * Math.pow(86400000,-1));}
function validPeriod_(p){return new RegExp("^\\d{4}-(0[1-9]|1[0-2])$","").test(p);}
function has_(o,k){return Object.prototype.hasOwnProperty.call(o,k);}
function uid_(prefix){return prefix+'_'+Utilities.getUuid().replace(new RegExp("-","g"),'').slice(0,12).toUpperCase();}

function readTable_(ss,n) {
  var sh=sheet_(ss,n),h=HEADERS_[n],last=Math.max(1,sh.getLastRow());
  var values=sh.getRange(1,1,last,h.length).getValues();
  h.forEach(function(k,i){if(String(values[0][i])!==k)throw new Error('Struktur tab '+n+' berubah pada kolom '+(i+1)+'. Header seharusnya '+k+'.');});
  var lemburCol=n==='Pengeluaran_Ops'?lemburColumnState_(sh):null;
  var records=[],lastUsed=1;
  for(var i=1;i<values.length;i++){
    var row=values[i];
    if(row[0]===''||row[0]===null||row[0]===undefined)continue;
    var o={_row:i+1};
    h.forEach(function(k,j){
      var v=row[j];
      o[k]=DATE_FIELDS_.indexOf(k)>=0?dateStr_(v):(isDate_(v)?dateStr_(v):(v===null||v===undefined?'':v));
    });
    if(lemburCol)o[LEMBUR_HEADER_]=lemburCol.present?lemburCol.values[i]:'';
    records.push(o);lastUsed=i+1;
  }
  return {sheet:sh,records:records,lastUsed:lastUsed};
}
function clean_(o){var c={};Object.keys(o).forEach(function(k){if(k!=='_row')c[k]=o[k];});return c;}
function find_(table,n,id) {
  id=text_(id,'ID',true);
  var key=HEADERS_[n][0];
  var r=table.records.filter(function(x){return String(x[key])===id;})[0];
  if(!r)invalid_('Data '+id+' tidak ditemukan.');
  return r;
}
function writeRecord_(ss,n,table,fields,existing) {
  var sh=table.sheet,h=HEADERS_[n],f=FORMULAS_[n];
  var row=existing?existing._row:table.lastUsed+1;
  if(row>sh.getMaxRows()){
    var add=row-sh.getMaxRows()+100;
    sh.insertRowsAfter(sh.getMaxRows(),add);
  }
  if(!existing&&row>2){
    sh.getRange(2,1,1,h.length).copyTo(sh.getRange(row,1,1,h.length),SpreadsheetApp.CopyPasteType.PASTE_FORMAT,false);
    sh.getRange(2,1,1,h.length).copyTo(sh.getRange(row,1,1,h.length),SpreadsheetApp.CopyPasteType.PASTE_DATA_VALIDATION,false);
  }
  var entries=[];
  h.forEach(function(k,i){
    if(f&&f.field===k)return;
    if(!has_(fields,k))return;
    var v=fields[k];
    if(v===null||v===undefined)v='';
    if(DATE_FIELDS_.indexOf(k)>=0&&v!=='')v=new Date(v+'T12:00:00+07:00');
    else if(typeof v==='string'){
      if(new RegExp("^[\\s]*[=+\\-@]","").test(v))v="'"+v;
    }
    entries.push({i:i,v:v,k:k});
  });
  // Tulis segmen berurutan tanpa menimpa kolom rumus.
  var j=0;
  while(j<entries.length){
    var start=j;
    while(j+1<entries.length&&entries[j+1].i===entries[j].i+1)j++;
    var block=entries.slice(start,j+1);
    sh.getRange(row,block[0].i+1,1,block.length).setValues([block.map(function(x){return x.v;})]);
    j++;
  }
  if(f){
    var cell=sh.getRange(row,h.indexOf(f.field)+1);
    if(!cell.getFormula())cell.setFormula(f.template.replace(new RegExp("\\{r\\}","g"),String(row)));
  }
  return row;
}
function saved_(ss,n,row) {
  var t=readTable_(ss,n);
  return clean_(t.records.filter(function(r){return r._row===row;})[0]||{});
}

function evidenceFolder_() {
  var p=props_(),id=p.getProperty('EVIDENCE_FOLDER_ID'),folder=null;
  if(id){try{folder=DriveApp.getFolderById(id);if(folder.isTrashed())folder=null;}catch(e){folder=null;}}
  if(!folder){
    var it=DriveApp.getFoldersByName(DRIVE_FOLDER_NAME_);
    while(it.hasNext()){
      var candidate=it.next();
      var owner=candidate.getOwner();
      if(owner&&normalizeEmail_(owner.getEmail())===normalizeEmail_(Session.getEffectiveUser().getEmail())){folder=candidate;break;}
    }
    if(!folder)folder=DriveApp.createFolder(DRIVE_FOLDER_NAME_);
    p.setProperty('EVIDENCE_FOLDER_ID',folder.getId());
  }
  return folder;
}
function fileInput_(p){return p.foto||p.file||p.bukti||null;}
function decodeFile_(input) {
  if(!input)return null;
  var data=typeof input==='string'?input:(input.data||input.base64||'');
  if(typeof data!=='string'||!data)invalid_('File bukti tidak valid.');
  var mime='',b64=data;
  var m=new RegExp("^data:([^;,]+);base64,([A-Za-z0-9+\\x2f=\\r\\n]+)$","").exec(data);
  if(m){mime=m[1].toLowerCase();b64=m[2];}
  else if(typeof input==='object'){mime=String(input.mimeType||input.type||'').toLowerCase();}
  b64=b64.replace(new RegExp("[\\r\\n]","g"),'');
  var allowed={'image/jpeg':'jpg','image/png':'png','image/webp':'webp','application/pdf':'pdf'};
  if(!has_(allowed,mime))invalid_('Bukti harus berupa foto JPG, PNG, WEBP, atau PDF.');
  if(b64.length>Math.ceil(MAX_UPLOAD_/3)*4)invalid_('Ukuran file bukti maksimal 4 MB.');
  if(!new RegExp("^[A-Za-z0-9+\\x2f]+={0,2}$","").test(b64)||b64.length%4!==0)invalid_('Encoding file bukti tidak valid.');
  var bytes=Utilities.base64Decode(b64);
  if(!bytes.length||bytes.length>MAX_UPLOAD_)invalid_('Ukuran file bukti maksimal 4 MB.');
  var b=function(i){return (bytes[i]||0)&255;};
  var valid=false;
  if(mime==='image/jpeg')valid=b(0)===255&&b(1)===216&&b(2)===255;
  if(mime==='image/png')valid=b(0)===137&&b(1)===80&&b(2)===78&&b(3)===71;
  if(mime==='image/webp')valid=b(0)===82&&b(1)===73&&b(2)===70&&b(3)===70&&b(8)===87&&b(9)===69&&b(10)===66&&b(11)===80;
  if(mime==='application/pdf')valid=b(0)===37&&b(1)===80&&b(2)===68&&b(3)===70;
  if(!valid)invalid_('Isi file bukti tidak sesuai dengan formatnya.');
  return {bytes:bytes,mime:mime,ext:allowed[mime]};
}
function upload_(ctx,input,id) {
  if(!input)return '';
  var d=decodeFile_(input);
  var blob=Utilities.newBlob(d.bytes,d.mime,id.replace(new RegExp("[^A-Za-z0-9_-]","g"),'_')+'_'+today_()+'.'+d.ext);
  var file=evidenceFolder_().createFile(blob);
  ctx.files.push(file);
  file.setSharing(DriveApp.Access.ANYONE_WITH_LINK,DriveApp.Permission.VIEW);
  return 'https://drive.google.com/file/d/'+file.getId()+'/view';
}
function masterData_(ss) {
  var v=sheet_(ss,'Master_Referensi').getRange(2,1,8,7).getValues();
  var result={};
  OPTIONS_.kantor.forEach(function(loc,li){
    result[loc]={};
    OPTIONS_.subKantor.forEach(function(sub,i){
      var row=v[i]||[];
      var budget=row[1+li],day=row[3+li];
      result[loc][sub]={
        plafon:budget===''||budget===null||budget===undefined||!isFinite(Number(budget))?null:Number(budget),
        jatuhTempo:day===''||day===null||day===undefined||!isFinite(Number(day))?null:Number(day),
        idMeter:str_(row[5+li])
      };
    });
  });
  return result;
}

// ---------- Lembur Tim mingguan (v1.5) ----------
// Kolom tambahan hanya ditambahkan di ujung kanan header Pengeluaran_Ops.
var LEMBUR_SUB_='Lembur Tim';
var LEMBUR_HEADER_='Detail_Lembur_JSON';
function lemburColumnState_(sh) {
  var col=HEADERS_.Pengeluaran_Ops.length+1;
  var head=str_(sh.getRange(1,col).getValue()).trim();
  if(head&&head!==LEMBUR_HEADER_)throw new Error('Struktur tab Pengeluaran_Ops berubah pada kolom '+col+'. Header seharusnya '+LEMBUR_HEADER_+' atau kosong.');
  var present=head===LEMBUR_HEADER_;
  var values=[];
  if(present){
    var last=Math.max(1,sh.getLastRow());
    values=sh.getRange(1,col,last,1).getValues().map(function(r){return r[0]===null||r[0]===undefined?'':r[0];});
  }
  return {col:col,present:present,values:values};
}
function ensureLemburColumn_(sh) {
  var st=lemburColumnState_(sh);
  if(!st.present){
    if(typeof sh.getMaxColumns==='function'&&sh.getMaxColumns()<st.col)sh.insertColumnsAfter(sh.getMaxColumns(),st.col-sh.getMaxColumns());
    var cell=sh.getRange(1,st.col);
    cell.setValues([[LEMBUR_HEADER_]]);
    try{sh.getRange(1,st.col-1).copyTo(cell,SpreadsheetApp.CopyPasteType.PASTE_FORMAT,false);}catch(e){}
  }
  return st.col;
}
function writeLemburDetail_(sh,row,value) {
  var col=ensureLemburColumn_(sh);
  var v=value===null||value===undefined?'':String(value);
  if(new RegExp("^[\\s]*[=+\\-@]","").test(v))v="'"+v;
  sh.getRange(row,col).setValues([[v]]);
}
function parseLembur_(v) {
  if(v===null||v===undefined||v==='')return null;
  if(typeof v==='object')return v;
  try{var o=JSON.parse(String(v));return o&&typeof o==='object'&&!Array.isArray(o)?o:null;}catch(e){return null;}
}
function optionalNumber_(v,label,integer) {
  if(v===null||v===undefined||(typeof v==='string'&&!v.trim()))return '';
  if(typeof v==='boolean'||typeof v==='object')invalid_(label+' harus berupa angka.');
  var raw=typeof v==='string'?v.trim().replace(',','.'):v;
  var n=Number(raw);
  if(!isFinite(n)||n<=0||n>100000)invalid_(label+' harus berupa angka lebih dari 0 bila diisi.');
  if(integer&&Math.floor(n)!==n)invalid_(label+' harus berupa bilangan bulat.');
  return integer?n:Math.round(n*100)/100;
}
function lemburFields_(p,old) {
  var prev=old&&old.Sub_Pos===LEMBUR_SUB_?parseLembur_(old[LEMBUR_HEADER_]):null;
  prev=prev||{};
  var pick=function(k,prevKey){return has_(p,k)?p[k]:prev[prevKey];};
  var mulai=date_(pick('Lembur_Mulai','mulai'),'Tanggal mulai periode lembur',true,false,true);
  var selesai=date_(pick('Lembur_Selesai','selesai'),'Tanggal selesai periode lembur',true,false,true);
  if(selesai<mulai)invalid_('Tanggal selesai periode lembur tidak boleh sebelum tanggal mulai.');
  if(diffDays_(mulai,selesai)>6)invalid_('Periode lembur maksimal 7 hari (tanggal mulai sampai tanggal selesai).');
  var orang=optionalNumber_(pick('Jumlah_Orang','jumlahOrang'),'Jumlah orang',true);
  var jam=optionalNumber_(pick('Total_Jam','totalJam'),'Total jam',false);
  var alasan=text_(pick('Alasan_Lembur','alasan'),'Alasan lembur',false,500);
  return {mulai:mulai,selesai:selesai,jumlahOrang:orang,totalJam:jam,alasan:alasan};
}
function lemburTanggal_(p,detail,oldTanggal) {
  if(has_(p,'Tanggal')&&str_(p.Tanggal).trim())return date_(p.Tanggal,'Tanggal',true,false,true);
  if(oldTanggal)return oldTanggal;
  return detail.selesai;
}
function lemburOverlapWarnings_(records,f,detail,excludeId) {
  var out=[];
  records.forEach(function(x){
    if(x.Sub_Pos!==LEMBUR_SUB_||x.Pos_Utama!=='Project')return;
    if(excludeId&&String(x.ID_Transaksi)===String(excludeId))return;
    if(norm_(x.Lokasi_Atau_Unit)!==norm_(f.Lokasi_Atau_Unit))return;
    var d=parseLembur_(x[LEMBUR_HEADER_]);
    if(!d||!d.mulai||!d.selesai)return;
    if(d.mulai<=detail.selesai&&detail.mulai<=d.selesai)
      out.push('PERIKSA LEMBUR: project '+f.Lokasi_Atau_Unit+' sudah memiliki lembur periode '+d.mulai+' s.d. '+d.selesai+' ('+x.ID_Transaksi+') yang bertumpang tindih dengan periode '+detail.mulai+' s.d. '+detail.selesai+'. Data tetap disimpan; pastikan tidak tercatat dua kali.');
  });
  return out;
}

function cash_(mutasi,expenses) {
  var masuk=sum_(mutasi.filter(function(x){return x.Jenis==='Dana Masuk'||x.Jenis==='Reimburse';}),'Nominal');
  var keluar=sum_(expenses,'Nominal');
  var setor=sum_(mutasi.filter(function(x){return x.Jenis==='Setor Balik Sisa';}),'Nominal');
  return {totalMasuk:masuk,totalKeluar:keluar,totalSetorBalik:setor,saldoDiTangan:masuk-keluar-setor};
}
function linkedTask_(id) {
  var m=new RegExp("^VBY_(TGS_[A-Z0-9]+)_[A-Z0-9]+$","").exec(str_(id));
  return m?m[1]:'';
}
function isDuplicate_(a,b) {
  return a.Tanggal===b.Tanggal&&num_(a.Nominal)===num_(b.Nominal)&&a.Pos_Utama===b.Pos_Utama&&
    (norm_(a.Lokasi_Atau_Unit)===norm_(b.Lokasi_Atau_Unit)||
    (a.Pos_Utama==='Project'&&norm_(a.Nama_Project)!==''&&norm_(a.Nama_Project)===norm_(b.Nama_Project)&&norm_(a.Lokasi_Project)===norm_(b.Lokasi_Project)));
}
function missingReceipt_(x){return x.Status_Nota!=='Ada'||!x.Link_Foto_Nota;}
function overdueReceipt_(x,today){return missingReceipt_(x)&&diffDays_(x.Tanggal,today)>2;}
function monthIndex_(p){return Number(p.slice(0,4))*12+Number(p.slice(5,7))-1;}
function subOptions_(pos) {
  if(pos==='Kantor & Mess')return OPTIONS_.subKantor;
  if(pos==='Kendaraan & Alat')return OPTIONS_.subKendaraan;
  if(pos==='Project')return OPTIONS_.subProject;
  invalid_('Pos utama tidak valid.');
}
function projectKey_(v){return text_(v,'No. Pekerjaan',true,100).toUpperCase().replace(new RegExp("\\s+","g"),' ');}
function code_(v,label,required) {
  var s=text_(v,label,required,100).toUpperCase().replace(new RegExp("\\s+","g"),' ');
  if(s&&!new RegExp("^[A-Z0-9][A-Z0-9 ._\\x2f-]*$","").test(s))invalid_(label+' hanya boleh berisi huruf, angka, spasi, titik, garis miring, atau tanda hubung.');
  return s;
}
function phone_(v) {
  var s=text_(v,'No. WA CP',true,40);
  if(!new RegExp("^[+\\d\\s().-]+$","").test(s))invalid_('No. WA CP tidak valid.');
  s=s.replace(new RegExp("\\D","g"),'');
  if(s.indexOf('00')===0)s=s.slice(2);
  if(s.indexOf('0')===0)s='62'+s.slice(1);
  else if(s.indexOf('8')===0)s='62'+s;
  if(!new RegExp("^\\d{9,15}$","").test(s))invalid_('No. WA CP harus terdiri dari 9–15 digit.');
  return s;
}

function dueAlarms_(db,today) {
  var out=[];
  function add(type,id,title,date,detail) {
    if(!date||!new RegExp("^\\d{4}-\\d{2}-\\d{2}$","").test(date))return;
    var days=diffDays_(today,date);
    if(days<=14)out.push({tipe:type,id:id,judul:title,tanggal:date,sisaHari:days,keterangan:detail||''});
  }
  db.Kendaraan_Ops.forEach(function(v){
    [['Jatuh_Tempo_Pajak_Tahunan','Pajak Tahunan'],['Jatuh_Tempo_STNK_5Th','STNK 5 Tahunan'],['Jatuh_Tempo_KIR','KIR'],['Jadwal_Servis_Berikutnya','Servis Berkala']].forEach(function(pair){
      add('JATUH_TEMPO',v.ID_Unit,pair[1]+' — '+v.Plat_Nomor,v[pair[0]],v.Nama_Kendaraan);
    });
  });
  var y=Number(today.slice(0,4)),m=Number(today.slice(5,7));
  OPTIONS_.kantor.forEach(function(loc){
    OPTIONS_.subKantor.forEach(function(sub){
      var cfg=db.master[loc][sub],day=cfg.jatuhTempo;
      if(!day||day<1||day>31)return;
      for(var offset=0;offset<=1;offset++){
        var first=new Date(Date.UTC(y,m-1+offset,1));
        var yy=first.getUTCFullYear(),mm=first.getUTCMonth()+1;
        var last=new Date(Date.UTC(yy,mm,0)).getUTCDate();
        var period=yy+'-'+('0'+mm).slice(-2);
        var due=period+'-'+('0'+Math.min(day,last)).slice(-2);
        var paid=db.Pengeluaran_Ops.some(function(x){return x.Pos_Utama==='Kantor & Mess'&&x.Lokasi_Atau_Unit===loc&&x.Sub_Pos===sub&&x.Tanggal.slice(0,7)===period;});
        if(!paid)add('JATUH_TEMPO',loc+'|'+sub+'|'+period,sub+' — '+loc,due,cfg.idMeter?'ID Meter: '+cfg.idMeter:'Tagihan rutin kantor');
      }
    });
  });
  // Tanggal jatuh tempo berikutnya yang dicatat pada pengeluaran kantor.
  var latest={};
  db.Pengeluaran_Ops.forEach(function(x){
    if(x.Pos_Utama!=='Kantor & Mess')return;
    var match=new RegExp("(?:^|[^\\d])(\\d{4}-\\d{2}-\\d{2})(?:$|[^\\d])","").exec(str_(x.ID_Meter_Atau_Jatuh_Tempo));
    if(!match)return;
    var key=x.Lokasi_Atau_Unit+'|'+x.Sub_Pos;
    if(!latest[key]||latest[key].Tanggal<=x.Tanggal)latest[key]=x;
  });
  Object.keys(latest).forEach(function(key){
    var x=latest[key];
    var due=new RegExp("(?:^|[^\\d])(\\d{4}-\\d{2}-\\d{2})(?:$|[^\\d])","").exec(str_(x.ID_Meter_Atau_Jatuh_Tempo))[1];
    var paid=db.Pengeluaran_Ops.some(function(z){
      return z.ID_Transaksi!==x.ID_Transaksi&&z.Pos_Utama==='Kantor & Mess'&&z.Lokasi_Atau_Unit===x.Lokasi_Atau_Unit&&z.Sub_Pos===x.Sub_Pos&&z.Tanggal>=x.Tanggal&&z.Tanggal.slice(0,7)===due.slice(0,7)&&z._row>x._row;
    });
    if(!paid&&!out.some(function(a){return a.judul===x.Sub_Pos+' — '+x.Lokasi_Atau_Unit&&a.tanggal===due;}))
      add('JATUH_TEMPO',x.ID_Transaksi,x.Sub_Pos+' — '+x.Lokasi_Atau_Unit,due,'Jatuh tempo dari catatan pengeluaran');
  });
  return out.sort(function(a,b){return a.sisaHari-b.sisaHari;});
}

function buildSummary_(db,period,today) {
  var inPeriod=function(x){return str_(x.Tanggal).slice(0,7)===period;};
  var monthly=db.Pengeluaran_Ops.filter(inPeriod);
  var monthlyMutasi=db.Dana_Masuk_Setor.filter(inPeriod);
  var kas=cash_(db.Dana_Masuk_Setor,db.Pengeluaran_Ops);
  var pos=OPTIONS_.pos.map(function(p){
    var rows=monthly.filter(function(x){return x.Pos_Utama===p;});
    return {pos:p,total:sum_(rows,'Nominal'),jumlah:rows.length,subPos:subOptions_(p).map(function(s){
      return {subPos:s,total:sum_(rows.filter(function(x){return x.Sub_Pos===s;}),'Nominal')};
    })};
  });

  var historyEnd=period<today.slice(0,7)?period:today.slice(0,7);
  var history=db.Pengeluaran_Ops.filter(function(x){return x.Pos_Utama==='Kantor & Mess'&&x.Tanggal&&x.Tanggal.slice(0,7)<=historyEnd;});
  var first=history.reduce(function(a,x){var p=x.Tanggal.slice(0,7);return !a||p<a?p:a;},'');
  var count=first?monthIndex_(historyEnd)-monthIndex_(first)+1:0;
  var kantor={};
  OPTIONS_.kantor.forEach(function(loc){
    var rows=OPTIONS_.subKantor.map(function(sub){
      var match=function(x){return x.Pos_Utama==='Kantor & Mess'&&x.Lokasi_Atau_Unit===loc&&x.Sub_Pos===sub;};
      var real=sum_(monthly.filter(match),'Nominal');
      var hist=history.filter(match);
      var avg=count?Math.round(sum_(hist,'Nominal') * Math.pow(count,-1)):0;
      var cfg=db.master[loc][sub];
      return {subPos:sub,realisasi:real,plafon:cfg.plafon,selisih:cfg.plafon===null?null:cfg.plafon-real,
        rataRata:avg,rataRataQty:count?Math.round(sum_(hist,'Qty') * Math.pow(count,-1)*100)/100:0,
        proyeksi:count?avg:(cfg.plafon||0),jatuhTempo:cfg.jatuhTempo,idMeter:cfg.idMeter};
    });
    var configured=rows.some(function(r){return r.plafon!==null;});
    var total=sum_(rows,'realisasi'),budget=configured?sum_(rows,function(r){return r.plafon||0;}):null;
    kantor[loc]={rows:rows,total:total,plafon:budget,selisih:budget===null?null:budget-total,
      rataRata:sum_(rows,'rataRata'),proyeksi:sum_(rows,'proyeksi')};
  });

  var projects={};
  function project_(no,name,loc) {
    var key=norm_(no);
    if(!key)return null;
    if(!projects[key])projects[key]={No_Pekerjaan:key,Nama_Project:name||'',Lokasi_Project:loc||'',
      total:0,totalKumulatif:0,operasional:0,lembur:0,pembelianUnit:0,pembayaranVendor:0,vendorLangsung:0,
      nilaiDeal:0,sisaBayarVendor:0,rincian:{},sisaMaterial:[]};
    var p=projects[key];
    if(!p.Nama_Project&&name)p.Nama_Project=name;
    if(!p.Lokasi_Project&&loc)p.Lokasi_Project=loc;
    return p;
  }
  db.Pengeluaran_Ops.forEach(function(x){
    if(x.Pos_Utama!=='Project')return;
    var p=project_(x.Lokasi_Atau_Unit,x.Nama_Project,x.Lokasi_Project);
    if(!p)return;
    var amount=num_(x.Nominal),linked=!!linkedTask_(x.ID_Transaksi);
    if(!linked)p.totalKumulatif+=amount;
    if(inPeriod(x)){
      p.total+=amount;
      p.rincian[x.Sub_Pos]=(p.rincian[x.Sub_Pos]||0)+amount;
      if(x.Sub_Pos==='Pembelian Unit / Item Proyek')p.pembelianUnit+=amount;
      else if(x.Sub_Pos==='Pembayaran Vendor')p.pembayaranVendor+=amount;
      else if(x.Sub_Pos===LEMBUR_SUB_)p.lembur+=amount;
      else p.operasional+=amount;
    }
    if(x.Sisa_Material_Kembali)p.sisaMaterial.push({tanggal:x.Tanggal,keterangan:x.Sisa_Material_Kembali});
  });
  db.Penugasan_Vendor.forEach(function(v){
    var p=project_(v.No_Pekerjaan,v.Nama_Project,v.Lokasi_Project);
    if(!p)return;
    p.totalKumulatif+=num_(v.Sudah_Dibayar);
    p.nilaiDeal+=num_(v.Nilai_Deal);
    p.sisaBayarVendor+=num_(v.Nilai_Deal)-num_(v.Sudah_Dibayar);
  });
  var lemburRows=monthly.filter(function(x){return x.Pos_Utama==='Project'&&x.Sub_Pos===LEMBUR_SUB_;});
  var lemburByProject={};
  lemburRows.forEach(function(x){
    var key=norm_(x.Lokasi_Atau_Unit);
    if(!key)return;
    if(!lemburByProject[key])lemburByProject[key]={No_Pekerjaan:key,Nama_Project:x.Nama_Project||'',Lokasi_Project:x.Lokasi_Project||'',totalNominal:0,totalJam:0,adaJam:false,jumlahEntri:0,jumlahOrang:0,entri:[]};
    var g=lemburByProject[key],d=parseLembur_(x[LEMBUR_HEADER_])||{};
    g.totalNominal+=num_(x.Nominal);
    g.jumlahEntri++;
    if(d.totalJam!==''&&d.totalJam!==undefined&&d.totalJam!==null){g.totalJam+=num_(d.totalJam);g.adaJam=true;}
    if(d.jumlahOrang)g.jumlahOrang+=num_(d.jumlahOrang);
    g.entri.push({id:x.ID_Transaksi,tanggal:x.Tanggal,mulai:d.mulai||'',selesai:d.selesai||'',nominal:num_(x.Nominal),jumlahOrang:d.jumlahOrang===undefined?'':d.jumlahOrang,totalJam:d.totalJam===undefined?'':d.totalJam,alasan:d.alasan||''});
  });
  var lemburList=Object.keys(lemburByProject).map(function(k){var g=lemburByProject[k];g.totalJam=Math.round(g.totalJam*100)/100;g.entri.sort(function(a,b){return str_(a.mulai).localeCompare(str_(b.mulai))||str_(a.tanggal).localeCompare(str_(b.tanggal));});return g;}).sort(function(a,b){return b.totalNominal-a.totalNominal||a.No_Pekerjaan.localeCompare(b.No_Pekerjaan);});
  var rekapLembur={period:period,projects:lemburList,totalNominal:sum_(lemburList,'totalNominal'),totalJam:Math.round(sum_(lemburList,'totalJam')*100)/100,adaJam:lemburList.some(function(g){return g.adaJam;}),jumlahEntri:sum_(lemburList,'jumlahEntri')};

  var projectList=Object.keys(projects).map(function(k){return projects[k];}).sort(function(a,b){return b.total-a.total||b.totalKumulatif-a.totalKumulatif||a.No_Pekerjaan.localeCompare(b.No_Pekerjaan);});

  var tanpaNota=[],duplikat=[];
  db.Pengeluaran_Ops.forEach(function(x,i,all){
    if(overdueReceipt_(x,today))tanpaNota.push({tipe:'TANPA_NOTA',id:x.ID_Transaksi,judul:x.Uraian,tanggal:x.Tanggal,nominal:num_(x.Nominal),keterangan:'Nota belum diunggah selama '+diffDays_(x.Tanggal,today)+' hari.'});
    if(x.Flag_Duplikat==='CEK DUPLIKAT')duplikat.push({tipe:'DUPLIKAT',id:x.ID_Transaksi,judul:x.Uraian,tanggal:x.Tanggal,nominal:num_(x.Nominal),keterangan:x.Pos_Utama+' — '+x.Lokasi_Atau_Unit});
  });
  var jatuhTempo=dueAlarms_(db,today);
  var alat={};OPTIONS_.kondisi.forEach(function(k){alat[k]=db.Alat_Kerja.filter(function(x){return x.Kondisi===k;}).length;});
  return {
    kas:kas,kasBulan:cash_(monthlyMutasi,monthly),totalBulan:sum_(monthly,'Nominal'),pos:pos,kantor:kantor,
    histori:{jumlahBulan:count,mulai:first,sampai:count?historyEnd:''},
    projects:projectList,rekapLembur:rekapLembur,
    alarm:{tanpaNota:tanpaNota,duplikat:duplikat,jatuhTempo:jatuhTempo,total:tanpaNota.length+duplikat.length+jatuhTempo.length},
    statusAlat:alat,jumlahVendor:db.Vendor_Instalasi.length
  };
}

function loadDb_(ss) {
  var db={};
  Object.keys(HEADERS_).forEach(function(n){
    if(n==='Log_Harian_Ops'&&!ss.getSheetByName(n))db[n]=[];
    else db[n]=readTable_(ss,n).records;
  });
  db.master=masterData_(ss);
  db.Alat_Kerja.forEach(function(a){
    a.Total_Biaya_Servis=sum_(db.Pengeluaran_Ops.filter(function(x){return x.Pos_Utama==='Kendaraan & Alat'&&norm_(x.Lokasi_Atau_Unit)===norm_(a.Kode_Alat);}),'Nominal');
  });
  db.Kendaraan_Ops.forEach(function(v){
    v.Total_Biaya_Unit=sum_(db.Pengeluaran_Ops.filter(function(x){return x.Pos_Utama==='Kendaraan & Alat'&&norm_(x.Lokasi_Atau_Unit)===norm_(v.Plat_Nomor);}),'Nominal');
  });
  db.Penugasan_Vendor.forEach(function(v){v.Sisa_Bayar=num_(v.Nilai_Deal)-num_(v.Sudah_Dibayar);});
  return db;
}
function bootstrap_(ss,p) {
  var period=text_(p.period||p.periode||'','Periode',false);
  if(!period){
    var def=sheet_(ss,'Dashboard_Audit').getRange('B3').getValue();
    period=isDate_(def)?Utilities.formatDate(def,APP_TZ_,'yyyy-MM'):str_(def);
    if(!validPeriod_(period))period=today_().slice(0,7);
  }
  if(!validPeriod_(period))invalid_('Periode harus berformat YYYY-MM.');
  var clk=wibClock_(),db=loadDb_(ss),today=clk.date,summary=buildSummary_(db,period,today);
  var revisions=readLogRevisions_(ss);
  var logs=attachRevisions_(db.Log_Harian_Ops.slice().sort(function(a,b){return str_(b.Tanggal).localeCompare(str_(a.Tanggal))||str_(b.Jam_Kirim).localeCompare(str_(a.Jam_Kirim))||b._row-a._row;}).map(logRecord_),revisions);
  var newest=function(a){return a.slice().sort(function(x,y){return str_(y.Tanggal).localeCompare(str_(x.Tanggal))||y._row-x._row;}).map(clean_);};
  var options={};
  Object.keys(OPTIONS_).forEach(function(k){options[k]=OPTIONS_[k];});
  options.proyekSuggestions=projectSuggestions_(db);
  return {
    build:APP_BUILD_,user:AUTH_USER_,period:period,today:today,
    serverTimeWib:{date:clk.date,hhmm:clk.hhmm,minuteOfDay:clk.minuteOfDay,defaultLogDate:clk.defaultLogDate},
    summary:summary,
    mutasi:newest(db.Dana_Masuk_Setor),pengeluaran:newest(db.Pengeluaran_Ops),
    alat:db.Alat_Kerja.map(clean_),kendaraan:db.Kendaraan_Ops.map(clean_),
    vendor:db.Vendor_Instalasi.map(clean_),penugasan:newest(db.Penugasan_Vendor),
    logHarian:logs,logHarianPeriode:logs.filter(function(l){return str_(l.Tanggal).slice(0,7)===period;}),
    master:db.master,options:options
  };
}

function newId_(ctx,prefix,table,n) {
  var id;
  if(ctx.requestId){
    id=prefix+'_'+sha256_(AUTH_USER_.email+'|'+ctx.action+'|'+ctx.requestId).slice(0,12).toUpperCase();
  }else id=uid_(prefix);
  if(table.records.some(function(r){return String(r[HEADERS_[n][0]])===id;}))invalid_('Permintaan ini sudah tersimpan. Muat ulang data untuk melihat hasilnya.');
  return id;
}
function audit_(fields){fields.Diinput_Oleh=AUTH_USER_.email;fields.Timestamp=now_();return fields;}

function saveMutasiKas_(ctx,p) {
  var ss=ctx.ss,n='Dana_Masuk_Setor',t=readTable_(ss,n);
  var f={
    Tanggal:date_(p.Tanggal,'Tanggal',true,true,true),
    Jenis:choice_(p.Jenis,OPTIONS_.jenisMutasi,'Jenis mutasi'),
    Peruntukan:choice_(p.Peruntukan,OPTIONS_.peruntukan,'Peruntukan'),
    No_Pekerjaan:'',Nama_Project:'',
    Nominal:money_(p.Nominal,'Nominal'),
    Keterangan:text_(p.Keterangan,'Keterangan',true),
    Link_Bukti:''
  };
  if(f.Peruntukan==='Project'){
    f.No_Pekerjaan=projectKey_(p.No_Pekerjaan);
    f.Nama_Project=text_(p.Nama_Project,'Nama Project',true,200);
  }
  f.ID_Mutasi=newId_(ctx,'KAS',t,n);
  var warnings=[];
  if(f.Jenis==='Setor Balik Sisa'){
    var balance=cash_(t.records,readTable_(ss,'Pengeluaran_Ops').records).saldoDiTangan;
    if(f.Nominal>balance)invalid_('Setor balik melebihi saldo kas yang tercatat.');
  }
  var dup=t.records.some(function(x){return x.Tanggal===f.Tanggal&&x.Jenis===f.Jenis&&num_(x.Nominal)===f.Nominal&&x.Peruntukan===f.Peruntukan&&norm_(x.No_Pekerjaan)===norm_(f.No_Pekerjaan);});
  if(dup)warnings.push('CEK DUPLIKAT: sudah ada mutasi dengan tanggal, jenis, peruntukan, dan nominal yang sama.');
  f.Link_Bukti=upload_(ctx,fileInput_(p),f.ID_Mutasi);
  var row=writeRecord_(ss,n,t,audit_(f),null);
  return {id:f.ID_Mutasi,record:saved_(ss,n,row),warnings:warnings};
}

function canonicalUnit_(ss,sub,value) {
  var c=code_(value,sub==='Maintenance Alat Kerja'?'Kode Alat':'Plat Kendaraan',true);
  if(sub==='Maintenance Alat Kerja'){
    var a=readTable_(ss,'Alat_Kerja').records.filter(function(x){return norm_(x.Kode_Alat)===c;})[0];
    if(!a)invalid_('Kode alat belum terdaftar. Tambahkan alat di menu Alat & Mobil.');
    return str_(a.Kode_Alat);
  }
  var v=readTable_(ss,'Kendaraan_Ops').records.filter(function(x){return norm_(x.Plat_Nomor)===c||norm_(x.ID_Unit)===c;})[0];
  if(!v)invalid_('Kendaraan belum terdaftar. Tambahkan kendaraan di menu Alat & Mobil.');
  return str_(v.Plat_Nomor);
}

function appendExpense_(ctx,t,f,file) {
  var duplicates=t.records.filter(function(x){return isDuplicate_(x,f);});
  f.Flag_Duplikat=duplicates.length?'CEK DUPLIKAT':'';
  f.Status_Nota='Menyusul';f.Link_Foto_Nota='';f.Tgl_Upload_Nota='';
  if(file){
    f.Link_Foto_Nota=upload_(ctx,file,f.ID_Transaksi);
    f.Status_Nota='Ada';f.Tgl_Upload_Nota=today_();
  }
  var lemburJson=f[LEMBUR_HEADER_];
  delete f[LEMBUR_HEADER_];
  var row=writeRecord_(ctx.ss,'Pengeluaran_Ops',t,audit_(f),null);
  if(lemburJson)writeLemburDetail_(t.sheet,row,lemburJson);
  var warnings=duplicates.length?['CEK DUPLIKAT: transaksi dengan tanggal, nominal, pos, dan lokasi/project yang sama sudah tercatat ('+duplicates.map(function(x){return x.ID_Transaksi;}).join(', ')+'). Transaksi tetap disimpan dan ditandai.']:[];
  var balance=cash_(readTable_(ctx.ss,'Dana_Masuk_Setor').records,readTable_(ctx.ss,'Pengeluaran_Ops').records).saldoDiTangan;
  if(balance<0)warnings.push('Saldo kas tercatat negatif. Periksa dana masuk atau catat reimbursement jika ada pengeluaran pribadi.');
  return {id:f.ID_Transaksi,record:saved_(ctx.ss,'Pengeluaran_Ops',row),warnings:warnings,duplicate:duplicates.length>0};
}

function savePengeluaran_(ctx,p) {
  var ss=ctx.ss,n='Pengeluaran_Ops',t=readTable_(ss,n);
  var pos=choice_(p.Pos_Utama,OPTIONS_.pos,'Pos utama');
  var sub=choice_(p.Sub_Pos,subOptions_(pos),'Sub-pos');
  var purchase=sub==='Pembelian Unit / Item Proyek';
  var lembur=pos==='Project'&&sub===LEMBUR_SUB_;
  var lemburDetail=lembur?lemburFields_(p,null):null;
  var f={
    Tanggal:lembur?lemburTanggal_(p,lemburDetail,''):date_(p.Tanggal,'Tanggal',true,true,true),Pos_Utama:pos,Lokasi_Atau_Unit:'',
    Nama_Project:'',Lokasi_Project:'',Sub_Pos:sub,
    Qty:lembur?1:(p.Qty===''||p.Qty===undefined||p.Qty===null?(purchase?number_(p.Qty,'Qty',false):1):number_(p.Qty,'Qty',false)),
    Satuan:lembur?'minggu':(text_(p.Satuan,'Satuan',purchase,40)||'paket'),
    Uraian:lembur?(text_(p.Uraian,'Catatan',false)||'Lembur tim mingguan '+lemburDetail.mulai+' s.d. '+lemburDetail.selesai):text_(p.Uraian,purchase?'Nama unit/item':'Uraian',true),
    Nominal:money_(p.Nominal,lembur?'Total nominal lembur':'Nominal'),
    Sisa_Material_Kembali:'',ID_Meter_Atau_Jatuh_Tempo:''
  };
  if(pos==='Kantor & Mess'){
    f.Lokasi_Atau_Unit=choice_(p.Lokasi_Atau_Unit,OPTIONS_.kantor,'Lokasi kantor');
    f.ID_Meter_Atau_Jatuh_Tempo=text_(p.ID_Meter_Atau_Jatuh_Tempo,'ID Meter / Jatuh Tempo',false,200);
  }else if(pos==='Kendaraan & Alat'){
    f.Lokasi_Atau_Unit=canonicalUnit_(ss,sub,p.Lokasi_Atau_Unit);
    f.ID_Meter_Atau_Jatuh_Tempo=text_(p.ID_Meter_Atau_Jatuh_Tempo,'Jatuh Tempo',false,200);
  }else{
    f.Lokasi_Atau_Unit=projectKey_(p.No_Pekerjaan||p.Lokasi_Atau_Unit);
    f.Nama_Project=text_(p.Nama_Project,'Nama Project',true,200);
    f.Lokasi_Project=text_(p.Lokasi_Project,'Lokasi Project',true,300);
    f.Sisa_Material_Kembali=text_(p.Sisa_Material_Kembali,'Sisa material kembali',false);
    checkProject_(ss,f.Lokasi_Atau_Unit,f.Nama_Project,f.Lokasi_Project);
  }
  f.ID_Transaksi=newId_(ctx,'TRX',t,n);
  f[LEMBUR_HEADER_]=lembur?JSON.stringify(lemburDetail):'';
  var result=appendExpense_(ctx,t,f,fileInput_(p));
  if(lembur)result.warnings=result.warnings.concat(lemburOverlapWarnings_(t.records,f,lemburDetail,f.ID_Transaksi));
  return result;
}
function checkProject_(ss,no,name,loc) {
  var existing=null;
  readTable_(ss,'Pengeluaran_Ops').records.some(function(x){
    if(x.Pos_Utama==='Project'&&norm_(x.Lokasi_Atau_Unit)===norm_(no)){existing={name:x.Nama_Project,loc:x.Lokasi_Project};return true;}return false;
  });
  if(!existing)readTable_(ss,'Penugasan_Vendor').records.some(function(x){
    if(norm_(x.No_Pekerjaan)===norm_(no)){existing={name:x.Nama_Project,loc:x.Lokasi_Project};return true;}return false;
  });
  if(existing&&(norm_(existing.name)!==norm_(name)||norm_(existing.loc)!==norm_(loc)))
    invalid_('No. Pekerjaan '+no+' sudah terdaftar untuk '+existing.name+' — '+existing.loc+'. Gunakan nama dan lokasi project yang sama.');
}

function uploadNotaSusulan_(ctx,p) {
  var ss=ctx.ss,n='Pengeluaran_Ops',t=readTable_(ss,n);
  var old=find_(t,n,p.ID_Transaksi||p.id);
  if(!missingReceipt_(old))invalid_('Transaksi ini sudah memiliki nota.');
  var file=fileInput_(p);
  if(!file)invalid_('Pilih foto nota yang akan diunggah.');
  var link=upload_(ctx,file,old.ID_Transaksi);
  var row=writeRecord_(ss,n,t,{Status_Nota:'Ada',Link_Foto_Nota:link,Tgl_Upload_Nota:today_()},old);
  var task=linkedTask_(old.ID_Transaksi);
  if(task){
    var vt=readTable_(ss,'Penugasan_Vendor'),v=find_(vt,'Penugasan_Vendor',task);
    writeRecord_(ss,'Penugasan_Vendor',vt,{Link_Bukti_Bayar:appendLinks_(v.Link_Bukti_Bayar,link)},v);
  }
  return {id:old.ID_Transaksi,record:saved_(ss,n,row),warnings:[]};
}
function appendLinks_(old,link) {
  var a=str_(old).split(new RegExp("\\s+","")).filter(Boolean);
  if(link&&a.indexOf(link)<0)a.push(link);
  return a.join('\n');
}
function merge_(old,p) {
  var m=clean_(old||{});
  Object.keys(p).forEach(function(k){if(k!=='_row')m[k]=p[k];});
  return m;
}
function entity_(ctx,p,n,update) {
  var t=readTable_(ctx.ss,n);
  var key=HEADERS_[n][0];
  var old=update?find_(t,n,p[key]||p.id):null;
  return {t:t,old:old,m:merge_(old,p)};
}
function persistEntity_(ctx,n,e,f) {
  f.Updated_At=now_();
  var row=writeRecord_(ctx.ss,n,e.t,f,e.old);
  return {id:f[HEADERS_[n][0]],record:saved_(ctx.ss,n,row),warnings:[]};
}

function saveAlatKerja_(ctx,p,update) {
  var n='Alat_Kerja',e=entity_(ctx,p,n,update),m=e.m;
  var id=e.old?e.old.Kode_Alat:(p.Kode_Alat?code_(p.Kode_Alat,'Kode Alat',true):newId_(ctx,'ALT',e.t,n));
  if(!e.old){
    if(e.t.records.some(function(x){return norm_(x.Kode_Alat)===norm_(id);}))invalid_('Kode alat sudah terdaftar.');
    if(readTable_(ctx.ss,'Kendaraan_Ops').records.some(function(x){return norm_(x.Plat_Nomor)===norm_(id);}))invalid_('Kode alat sama dengan plat kendaraan.');
  }
  var f={
    Kode_Alat:id,Nama_Alat:text_(m.Nama_Alat,'Nama Alat',true,200),
    Kategori:text_(m.Kategori,'Kategori',true,100),
    Lokasi_Pemegang:text_(m.Lokasi_Pemegang,'Lokasi / Pemegang',true,200),
    Nama_Project_Terakhir:text_(m.Nama_Project_Terakhir,'Project terakhir',false,200),
    Kondisi:choice_(m.Kondisi,OPTIONS_.kondisi,'Kondisi','Baik'),
    Tgl_Cek_Terakhir:date_(update&&!has_(p,'Tgl_Cek_Terakhir')?'':m.Tgl_Cek_Terakhir,'Tanggal cek',true,true,true),
    Checklist_Kembali:choice_(m.Checklist_Kembali,OPTIONS_.kembali,'Checklist kembali','Sudah Kembali'),
    Catatan:text_(m.Catatan,'Catatan',false)
  };
  return persistEntity_(ctx,n,e,f);
}
function saveKendaraan_(ctx,p,update) {
  var n='Kendaraan_Ops',e=entity_(ctx,p,n,update),m=e.m;
  var plate=code_(m.Plat_Nomor,'Plat Nomor',true);
  if(e.t.records.some(function(x){return x!==e.old&&norm_(x.Plat_Nomor)===plate;}))invalid_('Plat nomor sudah terdaftar.');
  if(readTable_(ctx.ss,'Alat_Kerja').records.some(function(x){return norm_(x.Kode_Alat)===plate;}))invalid_('Plat nomor sama dengan kode alat.');
  if(e.old&&norm_(e.old.Plat_Nomor)!==plate){
    var used=readTable_(ctx.ss,'Pengeluaran_Ops').records.some(function(x){return x.Pos_Utama==='Kendaraan & Alat'&&norm_(x.Lokasi_Atau_Unit)===norm_(e.old.Plat_Nomor);});
    if(used)invalid_('Plat nomor tidak dapat diubah karena sudah memiliki riwayat biaya.');
  }
  var f={
    ID_Unit:e.old?e.old.ID_Unit:newId_(ctx,'KND',e.t,n),
    Nama_Kendaraan:text_(m.Nama_Kendaraan,'Nama Kendaraan',true,200),
    Plat_Nomor:plate,Jenis:choice_(m.Jenis,OPTIONS_.jenisKendaraan,'Jenis kendaraan'),
    Pemegang_Lokasi:text_(m.Pemegang_Lokasi,'Pemegang / Lokasi',true,200),
    KM_Terakhir:m.KM_Terakhir===''||m.KM_Terakhir===undefined||m.KM_Terakhir===null?0:number_(m.KM_Terakhir,'KM Terakhir',true,true),
    Catatan:text_(m.Catatan,'Catatan',false)
  };
  ['Jatuh_Tempo_Pajak_Tahunan','Jatuh_Tempo_STNK_5Th','Jatuh_Tempo_KIR','Jadwal_Servis_Berikutnya'].forEach(function(k){f[k]=date_(m[k],k.replace(new RegExp("_","g"),' '),false);});
  return persistEntity_(ctx,n,e,f);
}
function saveVendor_(ctx,p,update) {
  var n='Vendor_Instalasi',e=entity_(ctx,p,n,update),m=e.m;
  var f={
    ID_Vendor:e.old?e.old.ID_Vendor:newId_(ctx,'VND',e.t,n),
    Nama_Vendor:text_(m.Nama_Vendor,'Nama Vendor',true,200),
    Bidang_Keahlian:text_(m.Bidang_Keahlian,'Bidang Keahlian',true,150),
    Kota_Area:text_(m.Kota_Area,'Kota / Area',true,150),
    Nama_CP:text_(m.Nama_CP,'Nama CP',true,150),
    Jabatan_CP:text_(m.Jabatan_CP,'Jabatan CP',true,150),
    No_WA_CP:phone_(m.No_WA_CP),
    Alamat_Basecamp:text_(m.Alamat_Basecamp,'Alamat Basecamp',false,500),
    Acuan_Tarif:text_(m.Acuan_Tarif,'Acuan Tarif',false,500),
    Rating:choice_(m.Rating,OPTIONS_.rating,'Rating','Cukup'),
    Catatan:text_(m.Catatan,'Catatan',false)
  };
  if(e.t.records.some(function(x){return x!==e.old&&norm_(x.Nama_Vendor)===norm_(f.Nama_Vendor)&&norm_(x.Kota_Area)===norm_(f.Kota_Area);}))invalid_('Vendor dengan nama dan kota yang sama sudah terdaftar.');
  return persistEntity_(ctx,n,e,f);
}

function paymentStatus_(deal,paid,count,requested) {
  if(paid===0)return 'Belum';
  if(paid>=deal)return 'Lunas';
  if(requested==='DP'||requested==='Termin')return requested;
  return count>1?'Termin':'DP';
}
function savePenugasanVendor_(ctx,p,update) {
  var ss=ctx.ss,n='Penugasan_Vendor',e=entity_(ctx,p,n,update),m=e.m;
  var vendor=find_(readTable_(ss,'Vendor_Instalasi'),'Vendor_Instalasi',m.ID_Vendor);
  var old=e.old;
  var payment=0;
  if(has_(p,'Pembayaran_Baru')&&p.Pembayaran_Baru!==''&&p.Pembayaran_Baru!==null)
    payment=money_(p.Pembayaran_Baru,'Pembayaran baru',true);
  else if(!update&&has_(p,'Sudah_Dibayar')&&p.Sudah_Dibayar!=='')
    payment=money_(p.Sudah_Dibayar,'Pembayaran awal',true);
  if(update&&has_(p,'Sudah_Dibayar')&&num_(p.Sudah_Dibayar)!==num_(old.Sudah_Dibayar))
    invalid_('Gunakan kolom pembayaran baru untuk menambah pembayaran vendor.');

  var id=old?old.ID_Tugas:newId_(ctx,'TGS',e.t,n);
  var f={
    ID_Tugas:id,
    Tanggal:date_(m.Tanggal,'Tanggal penugasan',true,true,false),
    ID_Vendor:vendor.ID_Vendor,
    Nama_Vendor:old&&old.ID_Vendor===vendor.ID_Vendor?old.Nama_Vendor:vendor.Nama_Vendor,
    Nama_CP:old&&old.ID_Vendor===vendor.ID_Vendor?old.Nama_CP:vendor.Nama_CP,
    No_WA_CP:old&&old.ID_Vendor===vendor.ID_Vendor?old.No_WA_CP:vendor.No_WA_CP,
    No_Pekerjaan:projectKey_(m.No_Pekerjaan),
    Nama_Project:text_(m.Nama_Project,'Nama Project',true,200),
    Lokasi_Project:text_(m.Lokasi_Project,'Lokasi Project',true,300),
    Lingkup_Kerja:text_(m.Lingkup_Kerja,'Lingkup Kerja',true),
    Nilai_Deal:money_(m.Nilai_Deal,'Nilai Deal'),
    Sudah_Dibayar:(old?num_(old.Sudah_Dibayar):0)+payment,
    Status_Kerja:choice_(m.Status_Kerja,OPTIONS_.statusKerja,'Status kerja','Terjadwal'),
    Link_Bukti_Bayar:old?str_(old.Link_Bukti_Bayar):'',
    Catatan:text_(m.Catatan,'Catatan',false)
  };
  if(old&&num_(old.Sudah_Dibayar)>0){
    ['ID_Vendor','No_Pekerjaan','Nama_Project','Lokasi_Project'].forEach(function(k){
      if(norm_(old[k])!==norm_(f[k]))invalid_('Vendor dan project tidak dapat diubah setelah ada pembayaran.');
    });
  }
  checkProject_(ss,f.No_Pekerjaan,f.Nama_Project,f.Lokasi_Project);
  if(f.Sudah_Dibayar>f.Nilai_Deal)invalid_('Total pembayaran melebihi nilai deal vendor.');
  var file=fileInput_(p);
  if(file&&!payment)invalid_('Isi nominal pembayaran baru untuk mengunggah bukti bayar.');
  if(file)decodeFile_(file);

  var et=readTable_(ss,'Pengeluaran_Ops');
  var previous=et.records.filter(function(x){return linkedTask_(x.ID_Transaksi)===id;}).length;
  f.Status_Bayar=paymentStatus_(f.Nilai_Deal,f.Sudah_Dibayar,previous+(payment?1:0),payment?p.Jenis_Pembayaran:(old?old.Status_Bayar:''));

  var result={warnings:[]};
  if(payment){
    var suffix=ctx.requestId?sha256_(AUTH_USER_.email+'|'+ctx.action+'|'+ctx.requestId).slice(0,12).toUpperCase():uid_('X').slice(2);
    var paymentId='VBY_'+id+'_'+suffix;
    if(et.records.some(function(x){return x.ID_Transaksi===paymentId;}))invalid_('Pembayaran ini sudah tersimpan. Muat ulang data.');
    var payDate=date_(p.Tanggal_Pembayaran,'Tanggal pembayaran',true,true,true);
    var expense={
      ID_Transaksi:paymentId,Tanggal:payDate,Pos_Utama:'Project',Lokasi_Atau_Unit:f.No_Pekerjaan,
      Nama_Project:f.Nama_Project,Lokasi_Project:f.Lokasi_Project,Sub_Pos:'Pembayaran Vendor',
      Qty:1,Satuan:'paket',Uraian:'Pembayaran vendor '+f.Nama_Vendor+' — '+f.Lingkup_Kerja,
      Nominal:payment,Sisa_Material_Kembali:'',ID_Meter_Atau_Jatuh_Tempo:''
    };
    result=appendExpense_(ctx,et,expense,file);
    f.Link_Bukti_Bayar=appendLinks_(f.Link_Bukti_Bayar,result.record.Link_Foto_Nota);
  }
  if(!old)audit_(f);
  var row;
  try { row=writeRecord_(ss,n,e.t,f,old); }
  catch(err) {
    if(payment){
      var current=readTable_(ss,'Pengeluaran_Ops');
      var added=current.records.filter(function(x){return x.ID_Transaksi===result.id;})[0];
      if(added)current.sheet.getRange(added._row,1,1,HEADERS_.Pengeluaran_Ops.length).clearContent();
    }
    throw err;
  }
  if(!old&&!payment) {
    var duplicates=e.t.records.filter(function(x){return x.ID_Vendor===f.ID_Vendor&&x.No_Pekerjaan===f.No_Pekerjaan&&num_(x.Nilai_Deal)===f.Nilai_Deal&&norm_(x.Lingkup_Kerja)===norm_(f.Lingkup_Kerja);});
    if(duplicates.length)result.warnings.push('Terdapat penugasan vendor serupa pada project yang sama.');
  }
  return {id:id,record:saved_(ss,n,row),warnings:result.warnings,duplicate:!!result.duplicate};
}

function logTable_(ss) {
  var n='Log_Harian_Ops';
  if(!ss.getSheetByName(n)){
    var sh=ss.insertSheet(n);
    sh.getRange(1,1,1,HEADERS_[n].length).setValues([HEADERS_[n]]);
    sh.setFrozenRows(1);
  }
  return readTable_(ss,n);
}
function parseTimeline_(v) {
  if(v===null||v===undefined||v==='')return [];
  try {
    var a=Array.isArray(v)?v:JSON.parse(String(v));
    if(!Array.isArray(a))return [];
    return a.filter(function(x){return x&&typeof x==='object'&&!Array.isArray(x);});
  }catch(e){return [];}
}
function logRecord_(r) {
  var o=clean_(r);
  o.Detail_Timeline_Proyek=parseTimeline_(r.Detail_Timeline_JSON);
  return o;
}
function projectSuggestions_(db) {
  var out=[],seen=Object.create(null);
  function add(v){
    var t=str_(v).trim().replace(new RegExp("\\s+","g"),' ');
    if(!t)return;
    var k=norm_(t);
    if(!seen[k]){seen[k]=true;out.push(t);}
  }
  function pair(name,no){
    name=str_(name).trim();no=str_(no).trim();
    if(name&&no&&norm_(name)!==norm_(no))add(name+' ('+no+')');
    add(name);add(no);
  }
  db.Pengeluaran_Ops.forEach(function(x){
    pair(x.Nama_Project,x.No_Pekerjaan||(x.Pos_Utama==='Project'?x.Lokasi_Atau_Unit:''));
  });
  db.Penugasan_Vendor.forEach(function(x){pair(x.Nama_Project,x.No_Pekerjaan);});
  db.Log_Harian_Ops.forEach(function(x){
    pair(x.Nama_Project,x.No_Pekerjaan);
    parseTimeline_(x.Detail_Timeline_JSON).forEach(function(p){add(p.namaProyek);});
  });
  return out.sort(function(a,b){return a.localeCompare(b,'id');});
}
function timelineFields_(p,old) {
  var none=p.Tidak_Ada_Proyek_Aktif===true||p.Tidak_Ada_Proyek_Aktif==='true'||
    p.Status_Timeline_Proyek==='Tidak Ada Proyek Aktif';
  var supplied=has_(p,'Detail_Timeline_Proyek');
  /* Edit parsial atau klien lama tidak boleh menghapus timeline yang sudah tersimpan. */
  if(old&&!supplied&&!none)return {};
  var raw=none?[]:(supplied?p.Detail_Timeline_Proyek:[]);
  if(raw===null||raw===undefined)raw=[];
  if(!Array.isArray(raw))invalid_('Detail timeline proyek harus berupa daftar.');
  if(raw.length>50)invalid_('Maksimal 50 proyek dalam satu log harian.');
  var priority={'Tidak Ada Proyek Aktif':0,'Sesuai Timeline':1,'Berisiko Molor':2,'Terlambat':3};
  var overall='Tidak Ada Proyek Aktif';
  var details=raw.map(function(x,i){
    var label='Proyek '+(i+1);
    if(!x||typeof x!=='object'||Array.isArray(x))invalid_(label+' tidak valid.');
    if(x.namaProyek!==undefined&&x.namaProyek!==null&&typeof x.namaProyek!=='string'&&typeof x.namaProyek!=='number')invalid_(label+': nama proyek harus berupa teks.');
    var name=text_(x.namaProyek,label+': Nama Proyek / No. SO',true,300).replace(new RegExp("\\s+","g"),' ');
    var status=choice_(x.status,['Sesuai Timeline','Berisiko Molor','Terlambat'],label+': Status Timeline');
    var target=date_(x.targetSelesai,label+': Target Selesai',false);
    var progress=0,v=x.progresPct;
    if(v!==undefined&&v!==null&&!(typeof v==='string'&&!v.trim())){
      if((typeof v!=='number'&&typeof v!=='string')||!isFinite(Number(v)))invalid_(label+': Progres harus berupa angka 0–100.');
      progress=Number(v);
      if(progress<0||progress>100)invalid_(label+': Progres harus berupa angka 0–100.');
    }
    var needsNote=status==='Berisiko Molor'||status==='Terlambat';
    var note=text_(x.catatan,label+': Penyebab & Tindak Lanjut',needsNote,1000);
    if(priority[status]>priority[overall])overall=status;
    return {namaProyek:name,targetSelesai:target,progresPct:progress,status:status,catatan:note};
  });
  if(!details.length)return {
    Status_Timeline_Proyek:'Tidak Ada Proyek Aktif',
    Ringkasan_Timeline_Proyek:'Tidak ada proyek aktif',
    Detail_Timeline_JSON:'[]'
  };
  var summary=details.map(function(x){
    var note=x.catatan.replace(new RegExp("\\s+","g"),' ');
    return '• ['+x.status+'] '+x.namaProyek+' (Target: '+(x.targetSelesai||'-')+' | Progres: '+x.progresPct+'%)'+(note?' — '+note:'');
  }).join('\n');
  var json=JSON.stringify(details,null,2);
  if(json.length>45000||summary.length>45000)invalid_('Detail timeline proyek terlalu panjang. Kurangi jumlah proyek atau panjang catatan.');
  return {Status_Timeline_Proyek:overall,Ringkasan_Timeline_Proyek:summary,Detail_Timeline_JSON:json};
}

function logRevisionSheet_(ss,createIfMissing) {
  var n='Riwayat_Edit_Log';
  var sh=ss.getSheetByName(n);
  if(!sh){
    if(!createIfMissing)return null;
    sh=ss.insertSheet(n);
    sh.getRange(1,1,1,LOG_REVISION_HEADERS_.length).setValues([LOG_REVISION_HEADERS_]);
    sh.setFrozenRows(1);
    return sh;
  }
  var header=sh.getRange(1,1,1,LOG_REVISION_HEADERS_.length).getValues()[0];
  LOG_REVISION_HEADERS_.forEach(function(k,i){
    if(String(header[i])!==k)throw new Error('Struktur tab Riwayat_Edit_Log berubah pada kolom '+(i+1)+'.');
  });
  return sh;
}
function readLogRevisions_(ss) {
  var sh=logRevisionSheet_(ss,false);
  if(!sh)return [];
  var last=Math.max(1,sh.getLastRow());
  if(last<=1)return [];
  var vals=sh.getRange(2,1,last-1,LOG_REVISION_HEADERS_.length).getValues();
  var out=[];
  for(var i=0;i<vals.length;i++){
    var r=vals[i];
    if(r[0]===''||r[0]===null||r[0]===undefined)continue;
    var o={_row:i+2};
    LOG_REVISION_HEADERS_.forEach(function(k,j){
      var v=r[j];
      o[k]=k==='Tanggal_Log'?dateStr_(v):(v===null||v===undefined?'':String(v));
    });
    out.push(o);
  }
  return out.sort(function(a,b){return str_(b.Waktu_Edit).localeCompare(str_(a.Waktu_Edit))||b._row-a._row;}).map(clean_);
}
function attachRevisions_(logs,revisions) {
  var map=Object.create(null);
  (revisions||[]).forEach(function(r){
    var id=str_(r.ID_Log);
    if(!map[id])map[id]=[];
    map[id].push(r);
  });
  return logs.map(function(l){
    var list=map[str_(l.ID_Log)]||[];
    l.Revisi_Log=list;
    l.Jumlah_Edit=list.length;
    l.Edit_Terakhir=list.length?list[0].Waktu_Edit:'';
    l.Diedit_Setelah_Batas=list.some(function(r){return r.Setelah_Batas==='Ya';});
    return l;
  });
}
function diffSnippet_(v) {
  var s=str_(v).replace(new RegExp("\\s+","g"),' ').trim();
  if(!s)return '(kosong)';
  return s.length>160?s.slice(0,157)+'...':s;
}
function buildLogChanges_(old,nextFields) {
  var labels=[
    ['Fokus_Aktivitas','Fokus Aktivitas'],
    ['Status_Kantor_Nologaten','Status Kantor Nologaten'],
    ['Status_Kantor_Maguwo','Status Kantor Maguwo'],
    ['Briefing_K3','Briefing K3'],
    ['Tim_Hadir','Tim Hadir'],
    ['Ringkasan_Pekerjaan','Ringkasan Pekerjaan'],
    ['Kendala_Eskalasi','Kendala / Eskalasi'],
    ['Rencana_Besok','Rencana Besok'],
    ['Status_Timeline_Proyek','Status Timeline'],
    ['Ringkasan_Timeline_Proyek','Ringkasan Timeline']
  ];
  var changes=[];
  labels.forEach(function(pair){
    var k=pair[0],lbl=pair[1];
    if(!has_(nextFields,k))return;
    var a=str_(old[k]).trim(),b=str_(nextFields[k]).trim();
    if(a!==b)changes.push(lbl+': '+diffSnippet_(a)+' -> '+diffSnippet_(b));
  });
  if(has_(nextFields,'Detail_Timeline_JSON')&&!changes.some(function(c){return c.indexOf('Ringkasan Timeline:')===0||c.indexOf('Status Timeline:')===0;})){
    if(str_(old.Detail_Timeline_JSON).trim()!==str_(nextFields.Detail_Timeline_JSON).trim()){
      changes.push('Detail Timeline Proyek: diperbarui');
    }
  }
  return changes;
}
function recordLogRevision_(ss,clk,user,old,afterCutoff,alasan,changes) {
  var sh=logRevisionSheet_(ss,true);
  var revId='REV_'+Utilities.formatDate(clk.now,APP_TZ_,'yyyyMMddHHmmss')+'_'+Utilities.getUuid().replace(new RegExp('-','g'),'').slice(0,6).toUpperCase();
  var editor=user.name+' ('+user.email+' | '+user.role+')';
  var row=Math.max(sh.getLastRow(),1)+1;
  var summary=changes.join('; ');
  if(summary.length>45000)summary=summary.slice(0,45000);
  sh.getRange(row,1,1,LOG_REVISION_HEADERS_.length).setValues([[
    revId,
    str_(old.ID_Log),
    str_(old.Tanggal),
    "'"+clk.waktuEdit,
    editor,
    afterCutoff?'Ya':'Tidak',
    alasan,
    summary
  ]]);
  return revId;
}

function saveLogHarian_(ctx,p) {
  var ss=ctx.ss,n='Log_Harian_Ops',user=AUTH_USER_,clk=wibClock_();
  var editId=text_(p.ID_Log||p.id||'','ID Log',false,100);
  if(user.role==='MANAJER'){
    if(!editId)invalid_('Manajer tidak dapat membuat log harian baru. Gunakan Edit pada log yang sudah ada.');
    var noteOnly=['ID_Log','id','Catatan_Manajer','requestId'];
    var onlyNote=Object.keys(p).every(function(k){return noteOnly.indexOf(k)>=0;});
    if(onlyNote){
      if(!has_(p,'Catatan_Manajer'))invalid_('Catatan Manajer wajib disertakan.');
      var mt=readTable_(ss,n),ml=find_(mt,n,editId);
      var note=text_(p.Catatan_Manajer,'Catatan Manajer',false,2000);
      var mr=writeRecord_(ss,n,mt,{Catatan_Manajer:note},ml);
      var noteRec=attachRevisions_([logRecord_(saved_(ss,n,mr))],readLogRevisions_(ss))[0];
      return {id:ml.ID_Log,record:noteRec,warnings:[]};
    }
  }
  if(user.role!=='SPV_OPS'&&user.role!=='MANAJER')invalid_('Hanya SPV Operasional yang dapat mengisi log harian.');
  var t=logTable_(ss),old=editId?find_(t,n,editId):null;
  if(old&&user.role==='SPV_OPS'&&str_(old.PIC_SPV)!==str_(user.name))invalid_('Anda hanya dapat mengedit log harian milik sendiri.');
  var cache=null,cacheKey='';
  if(!old&&ctx.requestId&&typeof CacheService!=='undefined'){
    cache=CacheService.getScriptCache();
    cacheKey='LHO_'+sha256_(user.email+'|'+ctx.requestId);
    if(cache.get(cacheKey))invalid_('Permintaan ini sudah tersimpan. Muat ulang data untuk melihat hasilnya.');
  }
  var tanggal;
  var afterCutoff=false;
  if(!old){
    var rawDate=p.Tanggal===undefined||p.Tanggal===null||String(p.Tanggal).trim()===''?clk.defaultLogDate:p.Tanggal;
    tanggal=date_(rawDate,'Tanggal',true,false,false);
    if(tanggal>clk.date)invalid_('Tanggal log tidak boleh melebihi hari ini.');
    var yesterday=addDaysStr_(clk.date,-1);
    var inWindow=(tanggal===clk.date)||(tanggal===yesterday&&clk.minuteOfDay<=1);
    if(!inWindow)invalid_('Batas pengisian log harian untuk tanggal '+tanggal+' sudah lewat (maksimal pukul 00.01 WIB hari berikutnya).');
    var dupLog=t.records.some(function(r){return str_(r.Tanggal)===tanggal&&norm_(r.PIC_SPV)===norm_(user.name);});
    if(dupLog)invalid_('Log harian untuk tanggal '+tanggal+' sudah ada. Gunakan tombol Edit pada log tersebut untuk memperbarui.');
  }else{
    tanggal=str_(old.Tanggal);
    if(has_(p,'Tanggal')&&str_(p.Tanggal).trim()&&str_(p.Tanggal).trim()!==tanggal){
      invalid_('Tanggal log tidak dapat diubah saat mengedit.');
    }
    var nextDay=addDaysStr_(tanggal,1);
    if(user.role==='SPV_OPS'&&clk.date>nextDay){
      invalid_('Batas edit log harian oleh SPV adalah sampai hari berikutnya pukul 23.59 WIB. Hubungi Manajer untuk perubahan lebih lanjut.');
    }
    afterCutoff=(clk.date>nextDay)||(clk.date===nextDay&&clk.minuteOfDay>1);
  }
  var m=old?merge_(old,p):p;
  var raw=m.Fokus_Aktivitas;
  if(typeof raw==='string')raw=raw.split(',').map(function(x){return x.trim();}).filter(Boolean);
  if(!Array.isArray(raw)||!raw.length)invalid_('Pilih minimal satu fokus aktivitas.');
  var fokus=[];
  raw.forEach(function(x){
    var c=choice_(x,OPTIONS_.fokusAktivitasOps,'Fokus aktivitas');
    if(fokus.indexOf(c)<0)fokus.push(c);
  });
  var timHadirClean=text_(m.Tim_Hadir,'Tim hadir',true,500);
  var f={
    Tanggal:tanggal,
    Periode:tanggal.slice(0,7),
    Jam_Kirim:old?str_(old.Jam_Kirim):(clk.hhmm+' WIB'),
    PIC_SPV:old?old.PIC_SPV:user.name,
    Fokus_Aktivitas:fokus.join(', '),
    Status_Kantor_Nologaten:choice_(m.Status_Kantor_Nologaten,OPTIONS_.statusKantor,'Status kantor Nologaten'),
    Status_Kantor_Maguwo:choice_(m.Status_Kantor_Maguwo,OPTIONS_.statusKantor,'Status kantor Maguwo'),
    Briefing_K3:choice_(m.Briefing_K3,OPTIONS_.briefingK3,'Briefing K3'),
    Tim_Hadir:timHadirClean,
    Ringkasan_Pekerjaan:text_(m.Ringkasan_Pekerjaan,'Ringkasan pekerjaan',true,2000),
    Kendala_Eskalasi:text_(m.Kendala_Eskalasi,'Kendala / eskalasi',false,2000),
    Rencana_Besok:text_(m.Rencana_Besok,'Rencana besok',true,2000)
  };
  var timeline=timelineFields_(p,old);
  Object.keys(timeline).forEach(function(k){f[k]=timeline[k];});
  var changes=old?buildLogChanges_(old,f):[];
  var alasan=old?text_(p.Alasan_Edit||'','Alasan edit',false,500):'';
  if(old&&changes.length>0&&user.role!=='MANAJER'&&afterCutoff&&!alasan){
    invalid_('Alasan edit wajib diisi jika mengubah log setelah batas pukul 00.01 WIB (misal: Info tambahan dari installer).');
  }
  if(!old){
    var prefix='LHO_'+tanggal.split('-').join('')+'_',max=0;
    t.records.forEach(function(r){
      var id=str_(r.ID_Log);
      if(id.indexOf(prefix)===0){
        var seq=Number(id.slice(prefix.length));
        if(isFinite(seq)&&seq>max)max=seq;
      }
    });
    var next=String(max+1);
    while(next.length<3)next='0'+next;
    f.ID_Log=prefix+next;
    f.Catatan_Manajer='';
  }
  var idSaved=old?old.ID_Log:f.ID_Log;
  /* Simpan periode dan jam sebagai teks agar tidak diubah menjadi tanggal oleh Spreadsheet. */
  f.Periode="'"+f.Periode;
  f.Jam_Kirim="'"+f.Jam_Kirim;
  if(new RegExp("^[0-9]+([.,][0-9]+)?$","").test(f.Tim_Hadir))f.Tim_Hadir="'"+f.Tim_Hadir;
  if(old&&user.role==='MANAJER'&&has_(p,'Catatan_Manajer')){
    f.Catatan_Manajer=text_(p.Catatan_Manajer,'Catatan Manajer',false,2000);
  }
  var row=writeRecord_(ss,n,t,f,old);
  if(old&&changes.length>0){
    recordLogRevision_(ss,clk,user,old,afterCutoff,alasan,changes);
  }
  if(cache)cache.put(cacheKey,idSaved,21600);
  var outRec=attachRevisions_([logRecord_(saved_(ss,n,row))],readLogRevisions_(ss))[0];
  return {id:idSaved,record:outRec,warnings:[]};
}


function editId_(p,key) {
  return text_(p[key]||p.id||'', 'ID', false, 100);
}
function requireEditorRole_() {
  if(['SPV_OPS','FINANCE','MANAJER'].indexOf(AUTH_USER_.role)<0) invalid_('Akun ini tidak dapat mengubah data.');
}
function updateMutasiKas_(ctx,p) {
  requireEditorRole_();
  var ss=ctx.ss,n='Dana_Masuk_Setor',t=readTable_(ss,n);
  var id=editId_(p,'ID_Mutasi');
  if(!id) invalid_('ID mutasi wajib disertakan untuk mengubah data.');
  var old=find_(t,n,id);
  var m=merge_(old,p);
  var f={
    ID_Mutasi:old.ID_Mutasi,
    Tanggal:date_(m.Tanggal,'Tanggal',true,true,true),
    Jenis:choice_(m.Jenis,OPTIONS_.jenisMutasi,'Jenis mutasi'),
    Peruntukan:choice_(m.Peruntukan,OPTIONS_.peruntukan,'Peruntukan'),
    No_Pekerjaan:'',Nama_Project:'',
    Nominal:money_(m.Nominal,'Nominal'),
    Keterangan:text_(m.Keterangan,'Keterangan',true),
    Link_Bukti:str_(old.Link_Bukti),
    Diinput_Oleh:old.Diinput_Oleh,
    Timestamp:now_()
  };
  if(f.Peruntukan==='Project'){
    f.No_Pekerjaan=projectKey_(m.No_Pekerjaan);
    f.Nama_Project=text_(m.Nama_Project,'Nama Project',true,200);
  }
  var others=t.records.filter(function(x){return String(x.ID_Mutasi)!==String(old.ID_Mutasi);});
  if(f.Jenis==='Setor Balik Sisa'){
    var balance=cash_(others,readTable_(ss,'Pengeluaran_Ops').records).saldoDiTangan;
    if(f.Nominal>balance) invalid_('Setor balik melebihi saldo kas yang tercatat.');
  }
  var warnings=[];
  var dup=others.some(function(x){return x.Tanggal===f.Tanggal&&x.Jenis===f.Jenis&&num_(x.Nominal)===f.Nominal&&x.Peruntukan===f.Peruntukan&&norm_(x.No_Pekerjaan)===norm_(f.No_Pekerjaan);});
  if(dup) warnings.push('CEK DUPLIKAT: sudah ada mutasi lain dengan tanggal, jenis, peruntukan, dan nominal yang sama.');
  var file=fileInput_(p);
  if(file) f.Link_Bukti=upload_(ctx,file,old.ID_Mutasi);
  var row=writeRecord_(ss,n,t,f,old);
  return {id:old.ID_Mutasi,record:saved_(ss,n,row),warnings:warnings};
}
function refreshDuplicateFlags_(ss) {
  var t=readTable_(ss,'Pengeluaran_Ops');
  t.records.forEach(function(x){
    var dup=t.records.some(function(y){return y._row!==x._row&&isDuplicate_(x,y);});
    var flag=dup?'CEK DUPLIKAT':'';
    if(str_(x.Flag_Duplikat)!==flag) writeRecord_(ss,'Pengeluaran_Ops',t,{Flag_Duplikat:flag},x);
  });
}
function syncLinkedPayment_(ss,taskId) {
  if(!taskId) return;
  var vt=readTable_(ss,'Penugasan_Vendor');
  var task=vt.records.filter(function(x){return String(x.ID_Tugas)===String(taskId);})[0];
  if(!task) return;
  var pays=readTable_(ss,'Pengeluaran_Ops').records.filter(function(x){return linkedTask_(x.ID_Transaksi)===taskId;});
  var paid=sum_(pays,'Nominal');
  var links=[];
  pays.forEach(function(x){
    str_(x.Link_Foto_Nota).split(new RegExp("\\s+","")).filter(Boolean).forEach(function(link){
      if(links.indexOf(link)<0) links.push(link);
    });
  });
  var status=paymentStatus_(num_(task.Nilai_Deal),paid,pays.length,task.Status_Bayar);
  writeRecord_(ss,'Penugasan_Vendor',vt,{Sudah_Dibayar:paid,Status_Bayar:status,Link_Bukti_Bayar:links.join('\n')},task);
}
function updatePengeluaran_(ctx,p) {
  requireEditorRole_();
  var ss=ctx.ss,n='Pengeluaran_Ops',t=readTable_(ss,n);
  var id=editId_(p,'ID_Transaksi');
  if(!id) invalid_('ID transaksi wajib disertakan untuk mengubah data.');
  var old=find_(t,n,id);
  var linked=linkedTask_(old.ID_Transaksi);
  var m=merge_(old,p);
  if(linked){
    m.Pos_Utama=old.Pos_Utama;
    m.Sub_Pos=old.Sub_Pos;
    m.No_Pekerjaan=old.Lokasi_Atau_Unit;
    m.Lokasi_Atau_Unit=old.Lokasi_Atau_Unit;
    m.Nama_Project=old.Nama_Project;
    m.Lokasi_Project=old.Lokasi_Project;
  }
  var pos=choice_(m.Pos_Utama,OPTIONS_.pos,'Pos utama');
  var sub=choice_(m.Sub_Pos,subOptions_(pos),'Sub-pos');
  var purchase=sub==='Pembelian Unit / Item Proyek';
  var lembur=pos==='Project'&&sub===LEMBUR_SUB_;
  var lemburDetail=lembur?lemburFields_(p,old):null;
  var f={
    ID_Transaksi:old.ID_Transaksi,
    Tanggal:lembur?lemburTanggal_(p,lemburDetail,has_(p,'Tanggal')?'':str_(old.Tanggal)):date_(m.Tanggal,'Tanggal',true,true,true),Pos_Utama:pos,Lokasi_Atau_Unit:'',
    Nama_Project:'',Lokasi_Project:'',Sub_Pos:sub,
    Qty:lembur?1:(m.Qty===''||m.Qty===undefined||m.Qty===null?(purchase?number_(m.Qty,'Qty',false):1):number_(m.Qty,'Qty',false)),
    Satuan:lembur?'minggu':(text_(m.Satuan,'Satuan',purchase,40)||'paket'),
    Uraian:lembur?(text_(m.Uraian,'Catatan',false)||'Lembur tim mingguan '+lemburDetail.mulai+' s.d. '+lemburDetail.selesai):text_(m.Uraian,purchase?'Nama unit/item':'Uraian',true),
    Nominal:money_(m.Nominal,lembur?'Total nominal lembur':'Nominal'),
    Status_Nota:old.Status_Nota,
    Link_Foto_Nota:str_(old.Link_Foto_Nota),
    Tgl_Upload_Nota:old.Tgl_Upload_Nota,
    Sisa_Material_Kembali:'',ID_Meter_Atau_Jatuh_Tempo:'',
    Diinput_Oleh:old.Diinput_Oleh,
    Timestamp:now_()
  };
  if(pos==='Kantor & Mess'){
    f.Lokasi_Atau_Unit=choice_(m.Lokasi_Atau_Unit,OPTIONS_.kantor,'Lokasi kantor');
    f.ID_Meter_Atau_Jatuh_Tempo=text_(m.ID_Meter_Atau_Jatuh_Tempo,'ID Meter / Jatuh Tempo',false,200);
  }else if(pos==='Kendaraan & Alat'){
    f.Lokasi_Atau_Unit=canonicalUnit_(ss,sub,m.Lokasi_Atau_Unit);
    f.ID_Meter_Atau_Jatuh_Tempo=text_(m.ID_Meter_Atau_Jatuh_Tempo,'Jatuh Tempo',false,200);
  }else{
    f.Lokasi_Atau_Unit=projectKey_(m.No_Pekerjaan||m.Lokasi_Atau_Unit);
    f.Nama_Project=text_(m.Nama_Project,'Nama Project',true,200);
    f.Lokasi_Project=text_(m.Lokasi_Project,'Lokasi Project',true,300);
    f.Sisa_Material_Kembali=text_(m.Sisa_Material_Kembali,'Sisa material kembali',false);
    if(!linked) checkProject_(ss,f.Lokasi_Atau_Unit,f.Nama_Project,f.Lokasi_Project);
  }
  if(linked){
    var task=readTable_(ss,'Penugasan_Vendor').records.filter(function(x){return String(x.ID_Tugas)===linked;})[0];
    if(task){
      var paid=sum_(t.records.filter(function(x){return linkedTask_(x.ID_Transaksi)===linked&&String(x.ID_Transaksi)!==String(old.ID_Transaksi);}),'Nominal')+f.Nominal;
      if(paid>num_(task.Nilai_Deal)) invalid_('Total pembayaran melebihi nilai deal vendor.');
    }
  }
  var file=fileInput_(p);
  if(file){
    f.Link_Foto_Nota=upload_(ctx,file,old.ID_Transaksi);
    f.Status_Nota='Ada';
    f.Tgl_Upload_Nota=today_();
  }
  var row=writeRecord_(ss,n,t,f,old);
  if(lembur)writeLemburDetail_(t.sheet,row,JSON.stringify(lemburDetail));
  else if(str_(old[LEMBUR_HEADER_]))writeLemburDetail_(t.sheet,row,'');
  refreshDuplicateFlags_(ss);
  if(linked) syncLinkedPayment_(ss,linked);
  var warnings=[];
  var saved=saved_(ss,n,row);
  if(saved.Flag_Duplikat==='CEK DUPLIKAT') warnings.push('CEK DUPLIKAT: transaksi lain dengan tanggal, nominal, pos, dan lokasi/project yang sama sudah tercatat.');
  if(lembur)warnings=warnings.concat(lemburOverlapWarnings_(readTable_(ss,n).records,f,lemburDetail,old.ID_Transaksi));
  var balance=cash_(readTable_(ss,'Dana_Masuk_Setor').records,readTable_(ss,'Pengeluaran_Ops').records).saldoDiTangan;
  if(balance<0) warnings.push('Saldo kas tercatat negatif. Periksa dana masuk atau catat reimbursement jika ada pengeluaran pribadi.');
  return {id:old.ID_Transaksi,record:saved,warnings:warnings,duplicate:saved.Flag_Duplikat==='CEK DUPLIKAT'};
}

var ARCHIVE_HEADERS_=['Waktu','Email_Penghapus','Tab_Asal','ID','Data_JSON'];
var DELETE_TABS_={
  Log_Harian_Ops:'ID_Log',
  Dana_Masuk_Setor:'ID_Mutasi',
  Pengeluaran_Ops:'ID_Transaksi',
  Alat_Kerja:'Kode_Alat',
  Kendaraan_Ops:'ID_Unit',
  Vendor_Instalasi:'ID_Vendor',
  Penugasan_Vendor:'ID_Tugas'
};
function archiveSheet_(ss) {
  var sh=ss.getSheetByName('Arsip_Hapus');
  if(!sh){
    sh=ss.insertSheet('Arsip_Hapus');
    sh.getRange(1,1,1,ARCHIVE_HEADERS_.length).setValues([ARCHIVE_HEADERS_]);
    sh.setFrozenRows(1);
  }
  var header=sh.getRange(1,1,1,ARCHIVE_HEADERS_.length).getValues()[0];
  ARCHIVE_HEADERS_.forEach(function(k,i){
    if(String(header[i])!==k) throw new Error('Struktur tab Arsip_Hapus berubah pada kolom '+(i+1)+'.');
  });
  return sh;
}
function deleteRecord_(ctx,p) {
  if(AUTH_USER_.role!=='MANAJER') invalid_('Hanya Manajer yang dapat menghapus data.');
  var tab=text_(p.tab||p.Tab||'','Tab',true,80);
  if(!has_(DELETE_TABS_,tab)) invalid_('Jenis data tidak dapat dihapus.');
  var key=DELETE_TABS_[tab];
  var id=text_(p.id||p.ID||p[key]||'','ID',true,120);
  var ss=ctx.ss;
  var t=tab==='Log_Harian_Ops'?logTable_(ss):readTable_(ss,tab);
  var old=find_(t,tab,id);
  if(tab==='Vendor_Instalasi'){
    var used=readTable_(ss,'Penugasan_Vendor').records.filter(function(x){return String(x.ID_Vendor)===String(old.ID_Vendor);});
    if(used.length) invalid_('Vendor '+old.Nama_Vendor+' masih memiliki '+used.length+' penugasan. Hapus atau pindahkan penugasan tersebut terlebih dahulu.');
  }
  if(tab==='Kendaraan_Ops'){
    var vc=readTable_(ss,'Pengeluaran_Ops').records.filter(function(x){return x.Pos_Utama==='Kendaraan & Alat'&&norm_(x.Lokasi_Atau_Unit)===norm_(old.Plat_Nomor);});
    if(vc.length) invalid_('Kendaraan '+old.Plat_Nomor+' masih memiliki '+vc.length+' riwayat biaya. Hapus pengeluaran terkait terlebih dahulu.');
  }
  if(tab==='Alat_Kerja'){
    var ac=readTable_(ss,'Pengeluaran_Ops').records.filter(function(x){return x.Pos_Utama==='Kendaraan & Alat'&&norm_(x.Lokasi_Atau_Unit)===norm_(old.Kode_Alat);});
    if(ac.length) invalid_('Alat '+old.Kode_Alat+' masih memiliki '+ac.length+' riwayat biaya. Hapus pengeluaran terkait terlebih dahulu.');
  }
  if(tab==='Penugasan_Vendor'){
    var pays=readTable_(ss,'Pengeluaran_Ops').records.filter(function(x){return linkedTask_(x.ID_Transaksi)===String(old.ID_Tugas);});
    if(pays.length) invalid_('Penugasan '+old.ID_Tugas+' masih memiliki '+pays.length+' pembayaran yang tercatat di pengeluaran. Hapus pembayaran terkait terlebih dahulu.');
  }
  var snapshot=clean_(old);
  if(tab==='Log_Harian_Ops') snapshot.Detail_Timeline_Proyek=parseTimeline_(old.Detail_Timeline_JSON);
  var archive=archiveSheet_(ss);
  var json=JSON.stringify(snapshot);
  if(json.length>45000) json=json.slice(0,45000);
  var archiveRow=Math.max(archive.getLastRow(),1)+1;
  archive.getRange(archiveRow,1,1,5).setValues([[now_(),AUTH_USER_.email,tab,String(old[key]),json]]);
  t.sheet.deleteRow(old._row);
  if(tab==='Pengeluaran_Ops'){
    refreshDuplicateFlags_(ss);
    var linked=linkedTask_(old.ID_Transaksi);
    if(linked) syncLinkedPayment_(ss,linked);
  }
  return {id:String(old[key]),tab:tab,archived:true,warnings:[]};
}

function dispatchApi_(action,payload,token) {
  try {
    var p=payload===undefined||payload===null?{}:payload;
    if(typeof p!=='object'||Array.isArray(p))invalid_('Payload harus berupa objek JSON.');
    if(action==='login')return login_(p);
    var user=verifyToken_(token);
    var handlers={
      saveLogHarian:saveLogHarian_,
      saveMutasiKas:saveMutasiKas_,
      savePengeluaran:savePengeluaran_,
      uploadNotaSusulan:uploadNotaSusulan_,
      saveAlatKerja:function(c,p){return saveAlatKerja_(c,p,false);},
      updateAlatKerja:function(c,p){return saveAlatKerja_(c,p,true);},
      saveKendaraan:function(c,p){return saveKendaraan_(c,p,false);},
      updateKendaraan:function(c,p){return saveKendaraan_(c,p,true);},
      saveVendor:function(c,p){return saveVendor_(c,p,false);},
      updateVendor:function(c,p){return saveVendor_(c,p,true);},
      savePenugasanVendor:function(c,p){return savePenugasanVendor_(c,p,false);},
      updatePenugasanVendor:function(c,p){return savePenugasanVendor_(c,p,true);},
      updateMutasiKas:updateMutasiKas_,
      updatePengeluaran:updatePengeluaran_,
      deleteRecord:deleteRecord_
    };
    var previous=AUTH_USER_;
    AUTH_USER_=user;
    try {
      if(action==='bootstrap')return {ok:true,data:bootstrap_(spreadsheet_(),p)};
      if(action==='logout')return {ok:true,data:{}};
      if(typeof action!=='string'||!has_(handlers,action))invalid_('Action tidak dikenal.');
      if(user.role==='MANAJER'&&['saveLogHarian','updateMutasiKas','updatePengeluaran','updateAlatKerja','updateKendaraan','updateVendor','updatePenugasanVendor','deleteRecord'].indexOf(action)<0)invalid_('Manajer hanya dapat mengubah atau menghapus data yang sudah ada.');
      return locked_(function(){
        var ctx={ss:spreadsheet_(),files:[],action:action,requestId:text_(p.requestId,'Request ID',false,100)};
        try {
          var result=handlers[action](ctx,p);
          SpreadsheetApp.flush();
          return {ok:true,data:result};
        }catch(err){
          // Pertahankan file jika data terkait sudah terlanjur tercatat.
          if(ctx.files.length){
            try {
              var links={};
              readTable_(ctx.ss,'Pengeluaran_Ops').records.forEach(function(x){links[x.Link_Foto_Nota]=true;});
              readTable_(ctx.ss,'Dana_Masuk_Setor').records.forEach(function(x){links[x.Link_Bukti]=true;});
              ctx.files.forEach(function(file){
                if(!links['https://drive.google.com/file/d/'+file.getId()+'/view'])file.setTrashed(true);
              });
            }catch(cleanupError){console.error(String(cleanupError));}
          }
          throw err;
        }
      });
    }finally{AUTH_USER_=previous;}
  }catch(e){return fail_(e);}
}
