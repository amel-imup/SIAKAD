"use client"

import { useMemo, useState } from "react"
import { toast } from "sonner"
import { Pencil, Save } from "lucide-react"

import type { DosenCourse, StudentGrade } from "@/lib/types"
import { DOSEN_COURSES, GRADES_BY_COURSE } from "@/lib/mock-data"
import { hitungNilaiAkhir, letterFromScore } from "@/lib/grades"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

function gradeBadge(nilai: string) {
  const cls =
    nilai === "A" || nilai === "AB"
      ? "bg-emerald-600 text-white hover:bg-emerald-600"
      : nilai === "B"
        ? "bg-emerald-500/15 text-emerald-700 hover:bg-emerald-500/15 dark:text-emerald-300"
        : nilai === "BC"
          ? "bg-amber-500/15 text-amber-700 hover:bg-amber-500/15 dark:text-amber-300"
          : nilai === "C"
            ? "bg-amber-600 text-white hover:bg-amber-600"
            : "bg-destructive text-white hover:bg-destructive"
  return (
    <Badge className={cls} variant="secondary">
      {nilai}
    </Badge>
  )
}

function clamp(v: number) {
  if (Number.isNaN(v)) return 0
  return Math.max(0, Math.min(100, Math.round(v)))
}

export function GradeEditor() {
  const [selectedCourse, setSelectedCourse] = useState<string>(DOSEN_COURSES[0]?.kodeMK ?? "")
  const [gradesByCourse, setGradesByCourse] = useState<Record<string, StudentGrade[]>>(
    () =>
      Object.fromEntries(
        Object.entries(GRADES_BY_COURSE).map(([k, v]) => [k, v.map((g) => ({ ...g }))])
      )
  )

  const [open, setOpen] = useState(false)
  const [draft, setDraft] = useState<StudentGrade | null>(null)

  const course: DosenCourse | undefined = useMemo(
    () => DOSEN_COURSES.find((c) => c.kodeMK === selectedCourse),
    [selectedCourse]
  )

  const rows: StudentGrade[] = useMemo(
    () => gradesByCourse[selectedCourse] ?? [],
    [gradesByCourse, selectedCourse]
  )

  function openEdit(student: StudentGrade) {
    setDraft({ ...student })
    setOpen(true)
  }

  const previewAkhir = draft
    ? hitungNilaiAkhir(draft.tugas, draft.uts, draft.uas)
    : 0
  const previewHuruf = letterFromScore(previewAkhir)

  function simpan() {
    if (!draft) return
    const nilaiAkhir = hitungNilaiAkhir(draft.tugas, draft.uts, draft.uas)
    const nilaiHuruf = letterFromScore(nilaiAkhir)
    const updated: StudentGrade = {
      ...draft,
      tugas: clamp(draft.tugas),
      uts: clamp(draft.uts),
      uas: clamp(draft.uas),
      nilaiAkhir,
      nilaiHuruf,
    }
    setGradesByCourse((prev) => {
      const list = prev[selectedCourse] ?? []
      return {
        ...prev,
        [selectedCourse]: list.map((g) => (g.nim === updated.nim ? updated : g)),
      }
    })
    toast.success("Nilai diperbarui", {
      description: `${updated.nama} (${updated.nim}) · nilai akhir ${updated.nilaiAkhir} · ${updated.nilaiHuruf}`,
    })
    setOpen(false)
    setDraft(null)
  }

  return (
    <div className="space-y-5">
      {/* Pilih mata kuliah */}
      <Card>
        <CardContent className="flex flex-col gap-4 p-5 md:flex-row md:items-end md:justify-between">
          <div className="w-full space-y-2 md:max-w-md">
            <Label htmlFor="mk">Mata Kuliah yang Diampu</Label>
            <Select value={selectedCourse} onValueChange={setSelectedCourse}>
              <SelectTrigger id="mk" className="w-full">
                <SelectValue placeholder="Pilih mata kuliah" />
              </SelectTrigger>
              <SelectContent>
                {DOSEN_COURSES.map((c) => (
                  <SelectItem key={c.kodeMK} value={c.kodeMK}>
                    {c.kodeMK} · {c.nama} ({c.kelas})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          {course ? (
            <div className="grid grid-cols-2 gap-4 text-sm md:flex md:gap-8">
              <div>
                <p className="text-xs text-muted-foreground">Jadwal</p>
                <p className="font-medium">{course.jadwal}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Ruang</p>
                <p className="font-medium">{course.ruang}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Mahasiswa</p>
                <p className="font-medium tabular-nums">{rows.length}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">SKS</p>
                <p className="font-medium tabular-nums">{course.sks}</p>
              </div>
            </div>
          ) : null}
        </CardContent>
      </Card>

      {/* Tabel nilai mahasiswa */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
          <CardTitle className="text-base">
            Daftar Mahasiswa & Nilai{course ? ` — ${course.nama}` : ""}
          </CardTitle>
          <Badge variant="outline" className="tabular-nums">
            {rows.length} mahasiswa
          </Badge>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>NIM</TableHead>
                  <TableHead>Nama Mahasiswa</TableHead>
                  <TableHead>Kelas</TableHead>
                  <TableHead className="text-center">Tugas</TableHead>
                  <TableHead className="text-center">UTS</TableHead>
                  <TableHead className="text-center">UAS</TableHead>
                  <TableHead className="text-center">Nilai Akhir</TableHead>
                  <TableHead className="text-center">Nilai Huruf</TableHead>
                  <TableHead className="text-right">Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rows.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={9} className="py-8 text-center text-sm text-muted-foreground">
                      Belum ada data mahasiswa.
                    </TableCell>
                  </TableRow>
                ) : (
                  rows.map((s) => (
                    <TableRow key={s.nim}>
                      <TableCell className="font-medium tabular-nums">{s.nim}</TableCell>
                      <TableCell className="font-medium">{s.nama}</TableCell>
                      <TableCell className="text-sm">{s.kelas}</TableCell>
                      <TableCell className="text-center tabular-nums">{s.tugas}</TableCell>
                      <TableCell className="text-center tabular-nums">{s.uts}</TableCell>
                      <TableCell className="text-center tabular-nums">{s.uas}</TableCell>
                      <TableCell className="text-center font-semibold tabular-nums">{s.nilaiAkhir}</TableCell>
                      <TableCell className="text-center">{gradeBadge(s.nilaiHuruf)}</TableCell>
                      <TableCell className="text-right">
                        <Button size="sm" variant="outline" onClick={() => openEdit(s)}>
                          <Pencil className="size-4" /> Ubah Nilai
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Dialog input / ubah nilai */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Input / Ubah Nilai Mahasiswa</DialogTitle>
            <DialogDescription>
              {draft ? `${draft.nama} · NIM ${draft.nim}` : ""}
              {course ? ` · ${course.kodeMK} ${course.nama}` : ""}
            </DialogDescription>
          </DialogHeader>

          {draft ? (
            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-3">
                <div className="space-y-2">
                  <Label htmlFor="tugas">Tugas (0–100)</Label>
                  <Input
                    id="tugas"
                    type="number"
                    min={0}
                    max={100}
                    value={draft.tugas}
                    onChange={(e) => setDraft({ ...draft, tugas: Number(e.target.value) })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="uts">UTS (0–100)</Label>
                  <Input
                    id="uts"
                    type="number"
                    min={0}
                    max={100}
                    value={draft.uts}
                    onChange={(e) => setDraft({ ...draft, uts: Number(e.target.value) })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="uas">UAS (0–100)</Label>
                  <Input
                    id="uas"
                    type="number"
                    min={0}
                    max={100}
                    value={draft.uas}
                    onChange={(e) => setDraft({ ...draft, uas: Number(e.target.value) })}
                  />
                </div>
              </div>

              {/* Pratinjau perhitungan */}
              <div className="rounded-lg border bg-muted/40 p-3 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Nilai Akhir (30% Tugas + 30% UTS + 40% UAS)</span>
                  <span className="font-bold tabular-nums">{previewAkhir}</span>
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-muted-foreground">Nilai Huruf</span>
                  {gradeBadge(previewHuruf)}
                </div>
              </div>
            </div>
          ) : null}

          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Batal
            </Button>
            <Button className="bg-emerald-600 hover:bg-emerald-700" onClick={simpan}>
              <Save className="size-4" /> Simpan Nilai
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
