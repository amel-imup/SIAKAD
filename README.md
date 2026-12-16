# Akademika: Sistem Informasi Akademik

Aplikasi web demo portal akademik "Universitas Nusantara Digital", dibuat dengan Next.js (App Router) sebagai luaran Praktikum Pemrograman Web.

## 1. Fitur Utama
- Halaman login dengan pilihan peran Mahasiswa/Dosen (demo, tanpa verifikasi)
- Ringkasan akademik: IPK, SKS, status registrasi, UKT, jadwal, dan pengumuman
- Pengisian KRS dengan batas 24 SKS dan pengecekan kuota
- KHS dan transkrip dengan filter semester serta perhitungan IPS/IPK
- Jadwal kuliah mingguan
- Data mahasiswa dengan pencarian
- Input nilai dosen
- Mode gelap/terang dan tampilan responsif

## 2. Tech Stack
- Next.js 16, React 19, TypeScript
- Tailwind CSS 4, Radix UI, shadcn/ui, Lucide React
- next-themes, Sonner
- Data tiruan di `lib/mock-data.ts` (tanpa database)

## 3. Instalasi Lokal
Butuh Node.js 20.9 atau lebih baru.

1. `git clone https://github.com/amel-imup/SIAKAD`
2. `cd SIAKAD`
3. `npm install`
4. `npm run dev`
5. Buka http://localhost:3000

Aplikasi ini tidak memerlukan berkas `.env` maupun MySQL.

## 4. Live Deployment
Vercel: https://vercel.com/2406122-1918s-projects/siakad

## 5. Pengujian
Hasil black-box testing ada di [TESTING.md](TESTING.md).

## 6. Batasan Sistem
- Login belum memverifikasi akun dan halaman dashboard belum diproteksi.
- Perubahan KRS dan nilai hilang saat halaman dimuat ulang.
- Belum ada registrasi, pemulihan kata sandi, notifikasi, dan pengaturan akun.
