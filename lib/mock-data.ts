import type {
  AcademicPeriod,
  Announcement,
  CalendarEvent,
  CurrentDosen,
  CurrentStudent,
  DosenCourse,
  KRSCourse,
  Lecturer,
  ScheduleItem,
  Student,
  StudentGrade,
  TranscriptEntry,
  University,
} from "@/lib/types"
import { hitungNilaiAkhir, letterFromScore } from "@/lib/grades"

/* ------------------------------------------------------------------ */
/* Universitas                                                         */
/* ------------------------------------------------------------------ */

export const UNIVERSITY: University = {
  name: "Universitas Nusantara Digital",
  shortName: "UND",
  tagline: "Mewujudkan Kampus Digital Berprestasi",
  address: "Jl. Pendidikan No. 45, Bandung, Jawa Barat 40132",
  email: "info@nusantara-digital.ac.id",
  phone: "(022) 1234-5678",
  website: "https://nusantara-digital.ac.id",
  faculty: "Fakultas Teknik",
  program: "Teknik Informatika",
  logoInitials: "UND",
}

export const APP_NAME = "Akademika"

/* ------------------------------------------------------------------ */
/* Periode akademik aktif                                              */
/* ------------------------------------------------------------------ */

export const ACADEMIC_PERIOD: AcademicPeriod = {
  semester: "Ganjil",
  tahunAkademik: "2026/2027",
  label: "2026/2027 - Ganjil",
}

/* ------------------------------------------------------------------ */
/* Kalender akademik aktif                                             */
/* ------------------------------------------------------------------ */

export const ACADEMIC_CALENDAR: CalendarEvent[] = [
  {
    id: "cal-1",
    tanggal: "5 Januari 2026",
    judul: "Awal Perkuliahan Semester Ganjil 2026/2027",
    kategori: "Akademik",
  },
  {
    id: "cal-2",
    tanggal: "1–12 Januari 2026",
    judul: "Pengisian KRS & Registrasi Ulang",
    kategori: "Registrasi",
    keterangan: "Pembayaran UKT dan verifikasi KRS",
  },
  {
    id: "cal-3",
    tanggal: "16–20 Maret 2026",
    judul: "Ujian Tengah Semester (UTS)",
    kategori: "Ujian",
  },
  {
    id: "cal-4",
    tanggal: "18–22 Mei 2026",
    judul: "Ujian Akhir Semester (UAS)",
    kategori: "Ujian",
  },
  {
    id: "cal-5",
    tanggal: "1–5 Juni 2026",
    judul: "Pengumuman Nilai & Kerja Praktik",
    kategori: "Akademik",
  },
]

/* ------------------------------------------------------------------ */
/* Dosen                                                               */
/* ------------------------------------------------------------------ */

export const LECTURERS: Lecturer[] = [
  {
    nip: "198501012010011001",
    nama: "Dr. Andi Nugroho",
    gelar: "S.T., M.T.",
    prodi: "Teknik Informatika",
    email: "andi.nugroho@nusantara-digital.ac.id",
    bidangKeahlian: "Rekayasa Perangkat Lunak",
  },
  {
    nip: "197803152005012002",
    nama: "Prof. Dr. Siti Aminah",
    gelar: "M.Sc.",
    prodi: "Teknik Informatika",
    email: "siti.aminah@nusantara-digital.ac.id",
    bidangKeahlian: "Kecerdasan Buatan",
  },
  {
    nip: "198210102008011003",
    nama: "Dr. Budi Santoso",
    gelar: "M.Kom.",
    prodi: "Teknik Informatika",
    email: "budi.santoso@nusantara-digital.ac.id",
    bidangKeahlian: "Basis Data",
  },
  {
    nip: "197506201999031004",
    nama: "Ir. Hendra Gunawan",
    gelar: "M.T.",
    prodi: "Teknik Informatika",
    email: "hendra.gunawan@nusantara-digital.ac.id",
    bidangKeahlian: "Jaringan Komputer",
  },
  {
    nip: "198908172015042005",
    nama: "Dr. Dewi Lestari",
    gelar: "M.Pd.",
    prodi: "Teknik Informatika",
    email: "dewi.lestari@nusantara-digital.ac.id",
    bidangKeahlian: "Pendidikan & Interaksi Manusia",
  },
  {
    nip: "198404052012011006",
    nama: "Ahmad Fauzi",
    gelar: "S.Kom., M.T.",
    prodi: "Teknik Informatika",
    email: "ahmad.fauzi@nusantara-digital.ac.id",
    bidangKeahlian: "Keamanan Siber",
  },
  {
    nip: "199001122018012007",
    nama: "Rina Wulandari",
    gelar: "S.T., M.Kom.",
    prodi: "Teknik Informatika",
    email: "rina.wulandari@nusantara-digital.ac.id",
    bidangKeahlian: "Pemrograman Web",
  },
  {
    nip: "197001011995031008",
    nama: "Prof. Dr. Ir. Bambang Suryo",
    gelar: "M.Sc.",
    prodi: "Teknik Informatika",
    email: "bambang.suryo@nusantara-digital.ac.id",
    bidangKeahlian: "Sistem Informasi",
  },
  {
    nip: "198703232014041009",
    nama: "Dr. Taufik Hidayat",
    gelar: "S.T., M.T.",
    prodi: "Teknik Informatika",
    email: "taufik.hidayat@nusantara-digital.ac.id",
    bidangKeahlian: "Matematika & Statistika",
  },
]

export function namaDosenLengkap(l: Lecturer): string {
  return `${l.nama}, ${l.gelar}`
}

/* ------------------------------------------------------------------ */
/* Pengguna saat ini                                                   */
/* ------------------------------------------------------------------ */

export const CURRENT_STUDENT: CurrentStudent = {
  nim: "230104012",
  nama: "Raka Pratama",
  prodi: "Teknik Informatika",
  fakultas: "Fakultas Teknik",
  kelas: "Informatika A",
  angkatan: 2023,
  semester: 5,
  email: "raka.pratama@mahasiswa.nusantara-digital.ac.id",
  status: "Aktif",
  ipk: 3.82,
  totalSks: 96,
  targetSks: 144,
  maxSksPerSemester: 24,
  statusRegistrasi: "Aktif",
  tagihanUKT: "Lunas",
}

export const CURRENT_DOSEN: CurrentDosen = {
  nip: "198501012010011001",
  nama: "Dr. Andi Nugroho",
  gelar: "S.T., M.T.",
  prodi: "Teknik Informatika",
  email: "andi.nugroho@nusantara-digital.ac.id",
  bidangKeahlian: "Rekayasa Perangkat Lunak",
}

/* ------------------------------------------------------------------ */
/* KRS — Mata kuliah tersedia Semester Ganjil 2026/2027                */
/* ------------------------------------------------------------------ */

export const KRS_COURSES: KRSCourse[] = [
  {
    id: "krs-if184305-a",
    kodeMK: "IF184305",
    nama: "Pemrograman Web",
    sks: 3,
    dosen: "Rina Wulandari, S.T., M.Kom.",
    hari: "Senin",
    jam: "08.00–10.30",
    ruang: "Lab Komputer 1",
    kuota: 40,
    kuotaTerisi: 32,
    semester: 5,
    kelas: "Informatika A",
  },
  {
    id: "krs-if184306-a",
    kodeMK: "IF184306",
    nama: "Rekayasa Perangkat Lunak",
    sks: 3,
    dosen: "Dr. Andi Nugroho, S.T., M.T.",
    hari: "Selasa",
    jam: "13.00–15.30",
    ruang: "Ruang TC-301",
    kuota: 40,
    kuotaTerisi: 28,
    semester: 5,
    kelas: "Informatika A",
  },
  {
    id: "krs-if184307-a",
    kodeMK: "IF184307",
    nama: "Kecerdasan Buatan",
    sks: 3,
    dosen: "Prof. Dr. Siti Aminah, M.Sc.",
    hari: "Rabu",
    jam: "08.00–10.30",
    ruang: "Ruang TC-302",
    kuota: 36,
    kuotaTerisi: 36,
    semester: 5,
    kelas: "Informatika A",
  },
  {
    id: "krs-if184308-a",
    kodeMK: "IF184308",
    nama: "Basis Data Lanjut",
    sks: 3,
    dosen: "Dr. Budi Santoso, M.Kom.",
    hari: "Kamis",
    jam: "10.30–13.00",
    ruang: "Lab Basis Data",
    kuota: 36,
    kuotaTerisi: 24,
    semester: 5,
    kelas: "Informatika A",
  },
  {
    id: "krs-if184309-a",
    kodeMK: "IF184309",
    nama: "Jaringan Komputer Lanjut",
    sks: 3,
    dosen: "Ir. Hendra Gunawan, M.T.",
    hari: "Jumat",
    jam: "08.00–10.30",
    ruang: "Lab Jaringan",
    kuota: 32,
    kuotaTerisi: 19,
    semester: 5,
    kelas: "Informatika A",
  },
  {
    id: "krs-if184310-a",
    kodeMK: "IF184310",
    nama: "Interaksi Manusia dan Komputer",
    sks: 2,
    dosen: "Dr. Dewi Lestari, M.Pd.",
    hari: "Senin",
    jam: "10.30–12.00",
    ruang: "Ruang TC-205",
    kuota: 40,
    kuotaTerisi: 30,
    semester: 5,
    kelas: "Informatika A",
  },
  {
    id: "krs-if184311-a",
    kodeMK: "IF184311",
    nama: "Keamanan Siber",
    sks: 3,
    dosen: "Ahmad Fauzi, S.Kom., M.T.",
    hari: "Selasa",
    jam: "08.00–10.30",
    ruang: "Lab Keamanan",
    kuota: 32,
    kuotaTerisi: 21,
    semester: 5,
    kelas: "Informatika A",
  },
  {
    id: "krs-if184312-a",
    kodeMK: "IF184312",
    nama: "Manajemen Proyek Perangkat Lunak",
    sks: 2,
    dosen: "Dr. Andi Nugroho, S.T., M.T.",
    hari: "Kamis",
    jam: "13.00–14.30",
    ruang: "Ruang TC-303",
    kuota: 40,
    kuotaTerisi: 27,
    semester: 5,
    kelas: "Informatika A",
  },
  {
    id: "krs-if184313-a",
    kodeMK: "IF184313",
    nama: "Machine Learning",
    sks: 3,
    dosen: "Prof. Dr. Siti Aminah, M.Sc.",
    hari: "Jumat",
    jam: "13.00–15.30",
    ruang: "Lab Komputer 2",
    kuota: 32,
    kuotaTerisi: 18,
    semester: 5,
    kelas: "Informatika A",
  },
  {
    id: "krs-mku1105-a",
    kodeMK: "MKU1105",
    nama: "Kewirausahaan",
    sks: 2,
    dosen: "Prof. Dr. Ir. Bambang Suryo, M.Sc.",
    hari: "Rabu",
    jam: "13.00–14.30",
    ruang: "Ruang TC-101",
    kuota: 60,
    kuotaTerisi: 45,
    semester: 5,
    kelas: "Informatika A",
  },
  {
    id: "krs-mku4103-a",
    kodeMK: "MKU4103",
    nama: "Ketrampilan Berbahasa Indonesia",
    sks: 2,
    dosen: "Dr. Dewi Lestari, M.Pd.",
    hari: "Senin",
    jam: "15.30–17.00",
    ruang: "Ruang TC-104",
    kuota: 60,
    kuotaTerisi: 41,
    semester: 5,
    kelas: "Informatika A",
  },
  {
    id: "krs-if184399-a",
    kodeMK: "IF184399",
    nama: "Mata Kuliah Pilihan: Cloud Computing",
    sks: 3,
    dosen: "Dr. Taufik Hidayat, S.T., M.T.",
    hari: "Kamis",
    jam: "15.30–18.00",
    ruang: "Lab Komputer 3",
    kuota: 30,
    kuotaTerisi: 14,
    semester: 5,
    kelas: "Informatika A",
  },
]

/* ------------------------------------------------------------------ */
/* Jadwal kuliah mingguan                                              */
/* ------------------------------------------------------------------ */

export const WEEKLY_SCHEDULE: ScheduleItem[] = [
  // Senin
  { hari: "Senin", jamMulai: "08.00", jamSelesai: "10.30", kodeMK: "IF184305", nama: "Pemrograman Web", dosen: "Rina Wulandari, S.T., M.Kom.", ruang: "Lab Komputer 1", kelas: "Informatika A", sks: 3 },
  { hari: "Senin", jamMulai: "10.30", jamSelesai: "12.00", kodeMK: "IF184310", nama: "Interaksi Manusia dan Komputer", dosen: "Dr. Dewi Lestari, M.Pd.", ruang: "Ruang TC-205", kelas: "Informatika A", sks: 2 },
  { hari: "Senin", jamMulai: "15.30", jamSelesai: "17.00", kodeMK: "MKU4103", nama: "Ketrampilan Berbahasa Indonesia", dosen: "Dr. Dewi Lestari, M.Pd.", ruang: "Ruang TC-104", kelas: "Informatika A", sks: 2 },
  // Selasa
  { hari: "Selasa", jamMulai: "08.00", jamSelesai: "10.30", kodeMK: "IF184311", nama: "Keamanan Siber", dosen: "Ahmad Fauzi, S.Kom., M.T.", ruang: "Lab Keamanan", kelas: "Informatika A", sks: 3 },
  { hari: "Selasa", jamMulai: "13.00", jamSelesai: "15.30", kodeMK: "IF184306", nama: "Rekayasa Perangkat Lunak", dosen: "Dr. Andi Nugroho, S.T., M.T.", ruang: "Ruang TC-301", kelas: "Informatika A", sks: 3 },
  // Rabu
  { hari: "Rabu", jamMulai: "08.00", jamSelesai: "10.30", kodeMK: "IF184307", nama: "Kecerdasan Buatan", dosen: "Prof. Dr. Siti Aminah, M.Sc.", ruang: "Ruang TC-302", kelas: "Informatika A", sks: 3 },
  { hari: "Rabu", jamMulai: "13.00", jamSelesai: "14.30", kodeMK: "MKU1105", nama: "Kewirausahaan", dosen: "Prof. Dr. Ir. Bambang Suryo, M.Sc.", ruang: "Ruang TC-101", kelas: "Informatika A", sks: 2 },
  // Kamis
  { hari: "Kamis", jamMulai: "10.30", jamSelesai: "13.00", kodeMK: "IF184308", nama: "Basis Data Lanjut", dosen: "Dr. Budi Santoso, M.Kom.", ruang: "Lab Basis Data", kelas: "Informatika A", sks: 3 },
  { hari: "Kamis", jamMulai: "13.00", jamSelesai: "14.30", kodeMK: "IF184312", nama: "Manajemen Proyek Perangkat Lunak", dosen: "Dr. Andi Nugroho, S.T., M.T.", ruang: "Ruang TC-303", kelas: "Informatika A", sks: 2 },
  { hari: "Kamis", jamMulai: "15.30", jamSelesai: "18.00", kodeMK: "IF184399", nama: "Mata Kuliah Pilihan: Cloud Computing", dosen: "Dr. Taufik Hidayat, S.T., M.T.", ruang: "Lab Komputer 3", kelas: "Informatika A", sks: 3 },
  // Jumat
  { hari: "Jumat", jamMulai: "08.00", jamSelesai: "10.30", kodeMK: "IF184309", nama: "Jaringan Komputer Lanjut", dosen: "Ir. Hendra Gunawan, M.T.", ruang: "Lab Jaringan", kelas: "Informatika A", sks: 3 },
  { hari: "Jumat", jamMulai: "13.00", jamSelesai: "15.30", kodeMK: "IF184313", nama: "Machine Learning", dosen: "Prof. Dr. Siti Aminah, M.Sc.", ruang: "Lab Komputer 2", kelas: "Informatika A", sks: 3 },
]

/** Jadwal kuliah hari ini (contoh hari Senin). */
export const TODAY_SCHEDULE: ScheduleItem[] = WEEKLY_SCHEDULE.filter(
  (s) => s.hari === "Senin"
)

/* ------------------------------------------------------------------ */
/* KHS / Transkrip nilai per semester                                  */
/* ------------------------------------------------------------------ */

export const TRANSCRIPT_BY_SEMESTER: Record<string, TranscriptEntry[]> = {
  "Semester 1": [
    { kode: "MKU1101", nama: "Pancasila", sks: 2, nilaiHuruf: "A", semester: "Semester 1" },
    { kode: "MKU1102", nama: "Bahasa Indonesia", sks: 2, nilaiHuruf: "AB", semester: "Semester 1" },
    { kode: "MKU1103", nama: "Pendidikan Kewarganegaraan", sks: 2, nilaiHuruf: "A", semester: "Semester 1" },
    { kode: "MKU1104", nama: "Bahasa Inggris", sks: 2, nilaiHuruf: "B", semester: "Semester 1" },
    { kode: "MKKU1201", nama: "Kalkulus I", sks: 3, nilaiHuruf: "B", semester: "Semester 1" },
    { kode: "IF184101", nama: "Algoritma dan Pemrograman", sks: 4, nilaiHuruf: "A", semester: "Semester 1" },
    { kode: "IF184102", nama: "Pengantar Teknik Informatika", sks: 2, nilaiHuruf: "A", semester: "Semester 1" },
    { kode: "IF184103", nama: "Dasar Sistem Digital", sks: 3, nilaiHuruf: "AB", semester: "Semester 1" },
  ],
  "Semester 2": [
    { kode: "MKU2101", nama: "Kewarganegaraan", sks: 2, nilaiHuruf: "A", semester: "Semester 2" },
    { kode: "MKKU2201", nama: "Kalkulus II", sks: 3, nilaiHuruf: "AB", semester: "Semester 2" },
    { kode: "MKKU2202", nama: "Aljabar Linier", sks: 3, nilaiHuruf: "B", semester: "Semester 2" },
    { kode: "IF184201", nama: "Struktur Data", sks: 4, nilaiHuruf: "A", semester: "Semester 2" },
    { kode: "IF184202", nama: "Pemrograman Berorientasi Objek", sks: 3, nilaiHuruf: "AB", semester: "Semester 2" },
    { kode: "IF184203", nama: "Logika Informatika", sks: 2, nilaiHuruf: "A", semester: "Semester 2" },
    { kode: "IF184204", nama: "Organisasi dan Arsitektur Komputer", sks: 3, nilaiHuruf: "B", semester: "Semester 2" },
    { kode: "MKU2105", nama: "Kewirausahaan Dasar", sks: 2, nilaiHuruf: "A", semester: "Semester 2" },
  ],
  "Semester 3": [
    { kode: "MKKU3201", nama: "Statistika dan Probabilitas", sks: 3, nilaiHuruf: "B", semester: "Semester 3" },
    { kode: "IF184301", nama: "Basis Data", sks: 4, nilaiHuruf: "A", semester: "Semester 3" },
    { kode: "IF184302", nama: "Sistem Operasi", sks: 3, nilaiHuruf: "AB", semester: "Semester 3" },
    { kode: "IF184303", nama: "Jaringan Komputer", sks: 3, nilaiHuruf: "B", semester: "Semester 3" },
    { kode: "IF184304", nama: "Metode Numerik", sks: 3, nilaiHuruf: "AB", semester: "Semester 3" },
    { kode: "IF184305", nama: "Pemrograman Web", sks: 3, nilaiHuruf: "A", semester: "Semester 3" },
    { kode: "MKU3104", nama: "Bahasa Inggris Teknik", sks: 2, nilaiHuruf: "A", semester: "Semester 3" },
  ],
  "Semester 4": [
    { kode: "IF184401", nama: "Rekayasa Perangkat Lunak", sks: 3, nilaiHuruf: "A", semester: "Semester 4" },
    { kode: "IF184402", nama: "Basis Data Lanjut", sks: 3, nilaiHuruf: "AB", semester: "Semester 4" },
    { kode: "IF184403", nama: "Kecerdasan Buatan", sks: 3, nilaiHuruf: "A", semester: "Semester 4" },
    { kode: "IF184404", nama: "Jaringan Komputer Lanjut", sks: 3, nilaiHuruf: "B", semester: "Semester 4" },
    { kode: "IF184405", nama: "Interaksi Manusia dan Komputer", sks: 2, nilaiHuruf: "A", semester: "Semester 4" },
    { kode: "IF184406", nama: "Manajemen Proyek Perangkat Lunak", sks: 2, nilaiHuruf: "AB", semester: "Semester 4" },
    { kode: "MKU4103", nama: "Ketrampilan Berbahasa Indonesia", sks: 2, nilaiHuruf: "A", semester: "Semester 4" },
  ],
}

export const TRANSCRIPT_SEMESTERS = Object.keys(TRANSCRIPT_BY_SEMESTER)

/** Seluruh transkrip (untuk IPK kumulatif). */
export const ALL_TRANSCRIPT: TranscriptEntry[] = TRANSCRIPT_SEMESTERS.flatMap(
  (s) => TRANSCRIPT_BY_SEMESTER[s]
)

/* ------------------------------------------------------------------ */
/* Pengumuman akademik                                                 */
/* ------------------------------------------------------------------ */

export const ANNOUNCEMENTS: Announcement[] = [
  {
    id: "ann-1",
    judul: "Pengisian KRS Semester Ganjil 2026/2027 Dibuka",
    isi: "Mahasiswa aktif diwajibkan mengisi KRS paling lambat 12 Januari 2026 melalui portal Akademika.",
    tanggal: "2 Januari 2026",
    kategori: "KRS",
  },
  {
    id: "ann-2",
    judul: "Batas Pembayaran UKT Tahap 1",
    isi: "Pembayaran UKT tahap 1 dibayar paling lambat 10 Januari 2026 untuk menghindari pemblokiran akun.",
    tanggal: "28 Desember 2025",
    kategori: "Umum",
  },
  {
    id: "ann-3",
    judul: "Jadwal UTS Semester Ganjil 2026/2027",
    isi: "Ujian Tengah Semester dilaksanakan 16–20 Maret 2026. Silakan cek jadwal per mata kuliah.",
    tanggal: "1 Maret 2026",
    kategori: "Ujian",
  },
  {
    id: "ann-4",
    judul: "Beasiswa Prestasi Akademik Tahun 2026",
    isi: "Pendaftaran beasiswa prestasi bagi mahasiswa dengan IPK ≥ 3.50 dibuka hingga 28 Februari 2026.",
    tanggal: "5 Februari 2026",
    kategori: "Beasiswa",
  },
  {
    id: "ann-5",
    judul: "Perkuliahan Tatap Muka & Daring",
    isi: "Sebagian mata kuliah dilaksanakan secara hybrid. Ruang daring tersedia di sistem LMS kampus.",
    tanggal: "4 Januari 2026",
    kategori: "Akademik",
  },
]

/* ------------------------------------------------------------------ */
/* Data mahasiswa                                                      */
/* ------------------------------------------------------------------ */

export const STUDENTS: Student[] = [
  { nim: "230104012", nama: "Raka Pratama", prodi: "Teknik Informatika", fakultas: "Fakultas Teknik", kelas: "Informatika A", angkatan: 2023, semester: 5, email: "raka.pratama@mahasiswa.nusantara-digital.ac.id", status: "Aktif", ipk: 3.82 },
  { nim: "230104015", nama: "Salsabila Putri", prodi: "Teknik Informatika", fakultas: "Fakultas Teknik", kelas: "Informatika A", angkatan: 2023, semester: 5, email: "salsabila.putri@mahasiswa.nusantara-digital.ac.id", status: "Aktif", ipk: 3.95 },
  { nim: "230104023", nama: "Bayu Anggara", prodi: "Teknik Informatika", fakultas: "Fakultas Teknik", kelas: "Informatika A", angkatan: 2023, semester: 5, email: "bayu.anggara@mahasiswa.nusantara-digital.ac.id", status: "Aktif", ipk: 3.41 },
  { nim: "230104031", nama: "Nabila Salsabila", prodi: "Teknik Informatika", fakultas: "Fakultas Teknik", kelas: "Informatika B", angkatan: 2023, semester: 5, email: "nabila.salsabila@mahasiswa.nusantara-digital.ac.id", status: "Aktif", ipk: 3.77 },
  { nim: "230104044", nama: "Fajar Ramadhan", prodi: "Teknik Informatika", fakultas: "Fakultas Teknik", kelas: "Informatika B", angkatan: 2023, semester: 5, email: "fajar.ramadhan@mahasiswa.nusantara-digital.ac.id", status: "Aktif", ipk: 3.55 },
  { nim: "230104057", nama: "Citra Dewi Anggraini", prodi: "Teknik Informatika", fakultas: "Fakultas Teknik", kelas: "Informatika A", angkatan: 2023, semester: 5, email: "citra.dewi@mahasiswa.nusantara-digital.ac.id", status: "Aktif", ipk: 3.88 },
  { nim: "230104068", nama: "Dimas Prasetyo", prodi: "Teknik Informatika", fakultas: "Fakultas Teknik", kelas: "Informatika B", angkatan: 2023, semester: 5, email: "dimas.prasetyo@mahasiswa.nusantara-digital.ac.id", status: "Cuti", ipk: 3.12 },
  { nim: "230104079", nama: "Aulia Rahmawati", prodi: "Teknik Informatika", fakultas: "Fakultas Teknik", kelas: "Informatika A", angkatan: 2023, semester: 5, email: "aulia.rahmawati@mahasiswa.nusantara-digital.ac.id", status: "Aktif", ipk: 3.69 },
  { nim: "220104011", nama: "Reza Firmansyah", prodi: "Teknik Informatika", fakultas: "Fakultas Teknik", kelas: "Informatika C", angkatan: 2022, semester: 7, email: "reza.firmansyah@mahasiswa.nusantara-digital.ac.id", status: "Aktif", ipk: 3.34 },
  { nim: "220104022", nama: "Putri Maharani", prodi: "Teknik Informatika", fakultas: "Fakultas Teknik", kelas: "Informatika C", angkatan: 2022, semester: 7, email: "putri.maharani@mahasiswa.nusantara-digital.ac.id", status: "Aktif", ipk: 3.71 },
]

/* ------------------------------------------------------------------ */
/* Dosen — mata kuliah yang diampu & input nilai                       */
/* ------------------------------------------------------------------ */

export const DOSEN_COURSES: DosenCourse[] = [
  { kodeMK: "IF184306", nama: "Rekayasa Perangkat Lunak", sks: 3, kelas: "Informatika A", jadwal: "Selasa, 13.00–15.30", ruang: "Ruang TC-301", jumlahMahasiswa: 38 },
  { kodeMK: "IF184305", nama: "Pemrograman Web", sks: 3, kelas: "Informatika A", jadwal: "Senin, 08.00–10.30", ruang: "Lab Komputer 1", jumlahMahasiswa: 32 },
  { kodeMK: "IF184312", nama: "Manajemen Proyek Perangkat Lunak", sks: 2, kelas: "Informatika A", jadwal: "Kamis, 13.00–14.30", ruang: "Ruang TC-303", jumlahMahasiswa: 27 },
]

function gradeRow(
  nim: string,
  nama: string,
  kelas: string,
  tugas: number,
  uts: number,
  uas: number
): StudentGrade {
  const nilaiAkhir = hitungNilaiAkhir(tugas, uts, uas)
  return {
    nim,
    nama,
    kelas,
    tugas,
    uts,
    uas,
    nilaiAkhir,
    nilaiHuruf: letterFromScore(nilaiAkhir),
  }
}

const NAMA_MAHASISWA = [
  "Raka Pratama",
  "Salsabila Putri",
  "Bayu Anggara",
  "Nabila Salsabila",
  "Fajar Ramadhan",
  "Citra Dewi Anggraini",
  "Dimas Prasetyo",
  "Aulia Rahmawati",
]

export const GRADES_BY_COURSE: Record<string, StudentGrade[]> = {
  IF184306: [
    gradeRow("230104012", "Raka Pratama", "Informatika A", 88, 85, 90),
    gradeRow("230104015", "Salsabila Putri", "Informatika A", 92, 90, 95),
    gradeRow("230104023", "Bayu Anggara", "Informatika A", 78, 72, 75),
    gradeRow("230104031", "Nabila Salsabila", "Informatika A", 85, 88, 84),
    gradeRow("230104044", "Fajar Ramadhan", "Informatika A", 80, 76, 82),
    gradeRow("230104057", "Citra Dewi Anggraini", "Informatika A", 90, 92, 91),
    gradeRow("230104068", "Dimas Prasetyo", "Informatika A", 65, 60, 68),
    gradeRow("230104079", "Aulia Rahmawati", "Informatika A", 83, 80, 85),
  ],
  IF184305: [
    gradeRow("230104012", "Raka Pratama", "Informatika A", 86, 84, 88),
    gradeRow("230104015", "Salsabila Putri", "Informatika A", 90, 92, 89),
    gradeRow("230104023", "Bayu Anggara", "Informatika A", 75, 70, 78),
    gradeRow("230104031", "Nabila Salsabila", "Informatika A", 82, 85, 80),
    gradeRow("230104044", "Fajar Ramadhan", "Informatika A", 79, 74, 77),
    gradeRow("230104057", "Citra Dewi Anggraini", "Informatika A", 91, 90, 93),
    gradeRow("230104079", "Aulia Rahmawati", "Informatika A", 84, 81, 86),
  ],
  IF184312: [
    gradeRow("230104012", "Raka Pratama", "Informatika A", 85, 82, 87),
    gradeRow("230104015", "Salsabila Putri", "Informatika A", 88, 90, 92),
    gradeRow("230104023", "Bayu Anggara", "Informatika A", 72, 70, 74),
    gradeRow("230104031", "Nabila Salsabila", "Informatika A", 80, 83, 79),
    gradeRow("230104057", "Citra Dewi Anggraini", "Informatika A", 92, 89, 90),
    gradeRow("230104068", "Dimas Prasetyo", "Informatika A", 68, 65, 70),
  ],
}

/** Nama mahasiswa dummy untuk fallback. */
export const DUMMY_STUDENT_NAMES = NAMA_MAHASISWA
