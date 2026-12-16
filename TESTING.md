
| ID | Fitur Diuji | Skenario & Data Uji | Hasil Diharapkan | Hasil Aktual | Status |
|---|---|---|---|---|---|
| TC-01 | Login Mahasiswa dan Dosen | Sandi kosong/salah; login sebagai Dosen | Data tidak valid ditolak, identitas sesuai peran | Sandi kosong/salah tetap masuk; Dosen tampil sebagai mahasiswa | FAIL |
| TC-02 | Proteksi halaman dan logout | Buka dashboard tanpa login; Keluar lalu tekan Back | Halaman tidak bisa dibuka tanpa login | Halaman terbuka tanpa login dan setelah logout | FAIL |
| TC-03 | Navigasi dan tampilan | Menu sidebar, lebar 375 px, mode gelap | Navigasi berfungsi dan responsif | Sesuai harapan | PASS |
| TC-04 | Tombol pendukung | Lupa kata sandi, Notifikasi, Pengaturan Akun | Setiap tombol memberi respons | Ketiganya tidak merespons | FAIL |
| TC-05 | Ringkasan Akademik | Buka dashboard hari Rabu, bandingkan dengan KHS | Data konsisten, jadwal sesuai hari | IPK/SKS 3,82/96 berbeda dengan KHS 3,62/81; jadwal menampilkan hari Senin | FAIL |
| TC-06 | Pengisian KRS | Ambil, batalkan, kuota penuh, lewati 24 SKS | Aturan KRS dipatuhi | Sesuai harapan | PASS |
| TC-07 | Penyimpanan KRS | Simpan KRS lalu muat ulang | Pilihan tetap tersimpan | Pilihan hilang (0/24 SKS) | FAIL |
| TC-08 | KHS dan Jadwal | Filter semester; buka Jadwal | IPS/IPK benar, jadwal urut | IPS sesuai, IPK 3,62; 12 sesi urut | PASS |
| TC-09 | Data Mahasiswa | Cari nama, NIM, kelas, dan "zzz" | Hasil sesuai kata kunci | Sesuai harapan, "zzz" menampilkan pesan kosong | PASS |
| TC-10 | Input Nilai (Dosen) | Isi 90/80/85; lalu 200/50/50 dan kosong; muat ulang | Nilai valid tersimpan, lainnya ditolak | 200/50/50 menghasilkan 95 (A), kosong dianggap 0, nilai hilang saat dimuat ulang | FAIL |
| TC-11 | Login Mahasiswa (+) | Peran Mahasiswa, NIM 230104012, klik Masuk | Masuk ke dashboard | Diarahkan ke /dashboard | PASS |
| TC-12 | Validasi NIM kosong (-) | Kosongkan NIM, klik Masuk | Ditolak dengan pesan validasi | Muncul "NIM/NIP wajib diisi" | PASS |
| TC-13 | Tombol Keluar | Menu profil, klik Keluar | Kembali ke halaman login | Kembali ke halaman login | PASS |
| TC-14 | Menu Profil Saya | Menu profil, klik Profil Saya | Membuka data profil | Halaman Data Mahasiswa terbuka | PASS |
| TC-15 | Kartu KPI dan pengumuman | Buka dashboard | Kartu dan pengumuman tampil | IPK, SKS, registrasi, UKT, dan pengumuman tampil | PASS |
| TC-16 | Tab Mata Kuliah Dipilih | Ambil 8 mata kuliah, buka tab | 8 mata kuliah tampil | 8 baris tampil | PASS |
| TC-17 | Simpan KRS kosong (-) | Belum memilih mata kuliah | Tombol Simpan nonaktif | Tombol nonaktif | PASS |
| TC-18 | Notifikasi simpan KRS | Pilih mata kuliah, klik Simpan KRS | Muncul notifikasi sukses | Muncul "KRS disimpan" | PASS |
| TC-19 | Pilih mata kuliah (Dosen) | Ganti pilihan pada 3 mata kuliah | Daftar mahasiswa berubah | 8, 7, dan 6 mahasiswa tampil | PASS |
| TC-20 | Batal ubah nilai | Ubah nilai menjadi 10/10/10, klik Batal | Nilai tidak berubah | Nilai tetap | PASS |

**Kesimpulan:** 14 PASS dan 6 FAIL dari 20 test case (keberhasilan 70%).

## Catatan Bug (belum diperbaiki)

1. **Login tidak memeriksa sandi** dan identitas Dosen tidak tampil (TC-01).
2. **Halaman tidak diproteksi**; mahasiswa juga bisa membuka Input Nilai (TC-02).
3. **Tombol Lupa kata sandi, Notifikasi, dan Pengaturan Akun belum berfungsi** (TC-04).
4. **IPK/SKS tidak konsisten dan jadwal hari ini selalu Senin** (TC-05).
5. **KRS tidak tersimpan** setelah halaman dimuat ulang (TC-07).
6. **Perhitungan nilai salah** untuk input di luar 0–100, kolom kosong dianggap 0, dan nilai tidak tersimpan (TC-10).

## Batasan Sistem
- Belum ada registrasi, database, maupun manajemen sesi, sehingga skenario Registrasi dan Kegagalan Koneksi DB pada Modul 11 tidak berlaku.
- KRS dan nilai hanya tersimpan sementara di memori browser.
