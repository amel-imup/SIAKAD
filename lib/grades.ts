import type { NilaiHuruf, TranscriptEntry } from "@/lib/types"

/** Bobot nilai (mutu) per nilai huruf. */
export const BOBOT_NILAI: Record<NilaiHuruf, number> = {
  A: 4,
  AB: 3.5,
  B: 3,
  BC: 2.5,
  C: 2,
  D: 1,
  E: 0,
}

export const SEMUA_NILAI_HURUF: NilaiHuruf[] = [
  "A",
  "AB",
  "B",
  "BC",
  "C",
  "D",
  "E",
]

/** Konversi nilai akhir angka (0–100) → nilai huruf. */
export function letterFromScore(score: number): NilaiHuruf {
  if (score >= 85) return "A"
  if (score >= 80) return "AB"
  if (score >= 75) return "B"
  if (score >= 70) return "BC"
  if (score >= 65) return "C"
  if (score >= 55) return "D"
  return "E"
}

/** Bobot untuk nilai huruf. */
export function bobotNilai(nilai: NilaiHuruf): number {
  return BOBOT_NILAI[nilai] ?? 0
}

/** Hitung IPS/IPK dari daftar nilai (tertimbang SKS). */
export function hitungIndeks(entries: TranscriptEntry[]): number {
  let totalSks = 0
  let totalMutu = 0
  for (const e of entries) {
    totalSks += e.sks
    totalMutu += e.sks * bobotNilai(e.nilaiHuruf)
  }
  if (totalSks === 0) return 0
  return totalMutu / totalSks
}

/** Total SKS dari daftar nilai. */
export function totalSks(entries: TranscriptEntry[]): number {
  return entries.reduce((acc, e) => acc + e.sks, 0)
}

export function formatIndeks(value: number): string {
  return (Math.round(value * 100) / 100).toFixed(2)
}

/** Nilai akhir = 30% Tugas + 30% UTS + 40% UAS. */
export function hitungNilaiAkhir(tugas: number, uts: number, uas: number): number {
  const nilai = 0.3 * tugas + 0.3 * uts + 0.4 * uas
  return Math.max(0, Math.min(100, Math.round(nilai)))
}
