export type NilaiHuruf = "A" | "AB" | "B" | "BC" | "C" | "D" | "E"

export type HariKuliah =
  | "Senin"
  | "Selasa"
  | "Rabu"
  | "Kamis"
  | "Jumat"
  | "Sabtu"

export type PeranPengguna = "Mahasiswa" | "Dosen"

export interface University {
  name: string
  shortName: string
  tagline: string
  address: string
  email: string
  phone: string
  website: string
  faculty: string
  program: string
  logoInitials: string
}

export interface AcademicPeriod {
  semester: "Ganjil" | "Genap"
  tahunAkademik: string
  label: string
}

export interface CalendarEvent {
  id: string
  tanggal: string
  judul: string
  keterangan?: string
  kategori?: "Akademik" | "Ujian" | "Registrasi" | "Libur"
}

export interface Lecturer {
  nip: string
  nama: string
  gelar: string
  prodi: string
  email: string
  bidangKeahlian: string
}

export interface Student {
  nim: string
  nama: string
  prodi: string
  fakultas: string
  kelas: string
  angkatan: number
  semester: number
  email: string
  status: "Aktif" | "Cuti" | "Lulus" | "DO"
  ipk: number
}

export interface CurrentStudent extends Student {
  totalSks: number
  targetSks: number
  maxSksPerSemester: number
  statusRegistrasi: "Aktif" | "Belum Registrasi" | "Cuti"
  tagihanUKT: "Lunas" | "Belum Lunas" | "Cicilan"
}

export interface KRSCourse {
  id: string
  kodeMK: string
  nama: string
  sks: number
  dosen: string
  hari: HariKuliah
  jam: string
  ruang: string
  kuota: number
  kuotaTerisi: number
  semester: number
  kelas: string
}

export interface ScheduleItem {
  hari: HariKuliah
  jamMulai: string
  jamSelesai: string
  kodeMK: string
  nama: string
  dosen: string
  ruang: string
  kelas: string
  sks: number
}

export interface TranscriptEntry {
  kode: string
  nama: string
  sks: number
  nilaiHuruf: NilaiHuruf
  semester: string
}

export interface Announcement {
  id: string
  judul: string
  isi: string
  tanggal: string
  kategori: "Akademik" | "Ujian" | "Beasiswa" | "KRS" | "Umum"
}

export interface StudentGrade {
  nim: string
  nama: string
  kelas: string
  tugas: number
  uts: number
  uas: number
  nilaiAkhir: number
  nilaiHuruf: NilaiHuruf
}

export interface DosenCourse {
  kodeMK: string
  nama: string
  sks: number
  kelas: string
  jadwal: string
  ruang: string
  jumlahMahasiswa: number
}

export interface CurrentDosen {
  nip: string
  nama: string
  gelar: string
  prodi: string
  email: string
  bidangKeahlian: string
}
