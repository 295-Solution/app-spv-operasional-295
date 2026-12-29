# Aplikasi SPV Operasional 295 — Audit Kas, Alat Kerja & Vendor

Spreadsheet: https://docs.google.com/spreadsheets/d/1gmXg3M4ixnooo44hXmfRx4kptWuRYk60lZPWB_LC1LA/edit

Pemilik: akun pengelola 295 Development.

Situs standalone: https://295-solution.github.io/app-spv-operasional-295/

Web App API: https://script.google.com/macros/s/AKfycbwidJYrnFZY_b9JTxh6gvvW_6xXuMnbLjniHxISRUR6nbywCHOxpGfZSSbkO4yJzWyMHg/exec

## Deployment

1. Buka Spreadsheet sebagai pemilik, lalu pilih **Ekstensi → Apps Script**.
2. Salin `Code.gs` ke file skrip dan `Index.html` ke file HTML bernama `Index`. Gunakan manifes `appsscript.json`.
3. Tambahkan sementara file skrip privat untuk inisialisasi akun, jalankan `setupAkunAwal`, berikan izin, lalu hapus file skrip privat tersebut dari proyek Apps Script. Jangan unggah kredensial ke GitHub.
4. Deploy sebagai **Web app**, jalankan sebagai **Saya (pemilik)**, dengan akses **Siapa saja**. Data API tetap dilindungi login Email + PIN.
5. `const API_URL` di `docs/index.html` sudah diarahkan ke URL Web App live: `https://script.google.com/macros/s/AKfycbwidJYrnFZY_b9JTxh6gvvW_6xXuMnbLjniHxISRUR6nbywCHOxpGfZSSbkO4yJzWyMHg/exec`.
6. Publikasikan folder `docs` melalui GitHub Pages.

## Mengaktifkan Admin Finance

Tambahkan sementara Script Properties `FINANCE_EMAIL` dan `FINANCE_PIN`, lalu jalankan `setAkunFinance` dari editor sebagai pemilik. Kedua properti sementara akan dihapus setelah akun diaktifkan. Fungsi ini juga menerima argumen `setAkunFinance(email, pin)`.

## Aturan pencatatan

- Saldo kas = Dana Masuk + Reimburse − Pengeluaran − Setor Balik Sisa.
- Setiap pembayaran penugasan vendor otomatis membuat satu transaksi `VBY_` di `Pengeluaran_Ops`. Jangan mencatat pembayaran yang sama secara manual.
- Rekap project menggabungkan pengeluaran langsung dan pembayaran vendor tanpa penghitungan ganda.
- Manajer dapat memantau seluruh data dan menambahkan Catatan Manajer pada Log Harian. SPV Operasional dan Finance dapat mencatat data.
- Log Harian disimpan di tab Log_Harian_Ops. Hanya SPV Operasional yang dapat membuat dan mengedit log hariannya sendiri. Ekspor CSV mencakup Log Harian pada periode terpilih.
- Plafon bulanan, tanggal jatuh tempo (1–31), dan ID meter kantor diisi pada `Master_Referensi`. Nilai awal dikosongkan karena belum ditetapkan.
- Rata-rata kebutuhan kantor dihitung sejak bulan pertama pengeluaran kantor hingga bulan terpilih, termasuk bulan tanpa pengeluaran.
- Bukti diunggah ke folder Google Drive **Bukti Nota Kas Operasional 295**. Setiap file dapat dilihat oleh siapa saja yang memiliki tautannya.

## Pengujian

```bash
node --test tests/backend.test.js
node tests/browser.test.js
```

## Versi 1.1

- 44 pilihan Satuan, dengan opsi mengetik satuan khusus.
- Menu Log Harian untuk pencatatan aktivitas, kondisi kantor, briefing K3, kendala, dan rencana berikutnya.

## Versi 1.2

- Verifikasi Timeline Proyek pada Log Harian: beberapa proyek dalam satu log, status keseluruhan otomatis, saran proyek, serta penyebab dan tindak lanjut wajib untuk proyek berisiko molor atau terlambat.
- Riwayat Log Harian menampilkan tabel di desktop dan kartu di perangkat yang lebih kecil. Ekspor CSV mencakup status dan ringkasan timeline.
- Pengujian tambahan: BACKEND_SOURCE=/tmp/one.js node --test tests/backend.test.js dan node tests/timeline-browser.test.js.

## Versi 1.3

- Sesi login bertahan saat halaman dimuat ulang. Form login tidak ditampilkan selama pemuatan jika sesi masih tersimpan.
- Manajer dapat mengedit seluruh jenis data dan menghapus data. Penghapusan hanya untuk Manajer dan baris yang dihapus diarsipkan di tab Arsip_Hapus.
- SPV Operasional dan Finance dapat mengedit mutasi kas dan pengeluaran pada baris yang sama.
