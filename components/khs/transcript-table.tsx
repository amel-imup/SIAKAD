"use client"

import { useMemo, useState } from "react"
import { Award, Calculator, Layers } from "lucide-react"

import {
  TRANSCRIPT_BY_SEMESTER,
  TRANSCRIPT_SEMESTERS,
  CURRENT_STUDENT,
  ALL_TRANSCRIPT,
} from "@/lib/mock-data"
import type { TranscriptEntry } from "@/lib/types"
import {
  bobotNilai,
  formatIndeks,
  hitungIndeks,
  totalSks,
} from "@/lib/grades"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const SEMUA = "__semua__"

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

export function TranscriptTable() {
  const [semester, setSemester] = useState<string>(TRANSCRIPT_SEMESTERS[TRANSCRIPT_SEMESTERS.length - 1])

  const entries: TranscriptEntry[] = useMemo(() => {
    if (semester === SEMUA) return ALL_TRANSCRIPT
    return TRANSCRIPT_BY_SEMESTER[semester] ?? []
  }, [semester])

  const ips = useMemo(() => hitungIndeks(entries), [entries])
  const sks = useMemo(() => totalSks(entries), [entries])
  const ipkKumulatif = useMemo(() => hitungIndeks(ALL_TRANSCRIPT), [])

  const label = semester === SEMUA ? "Semua Semester" : semester

  return (
    <div className="space-y-5">
      {/* Filter semester + ringkasan */}
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="w-full space-y-2 md:max-w-xs">
          <Label htmlFor="semester">Filter Semester</Label>
          <Select value={semester} onValueChange={setSemester}>
            <SelectTrigger id="semester" className="w-full">
              <SelectValue placeholder="Pilih semester" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={SEMUA}>Semua Semester</SelectItem>
              {TRANSCRIPT_SEMESTERS.map((s) => (
                <SelectItem key={s} value={s}>
                  {s}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="grid grid-cols-3 gap-3 md:w-auto">
          <Card className="bg-card">
            <CardContent className="flex items-center gap-3 p-4">
              <div className="flex size-9 items-center justify-center rounded-lg bg-emerald-600/10 text-emerald-700 dark:text-emerald-400">
                <Calculator className="size-4" />
              </div>
              <div>
                <p className="text-[11px] text-muted-foreground">IPS</p>
                <p className="text-lg font-bold tabular-nums">{formatIndeks(ips)}</p>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-card">
            <CardContent className="flex items-center gap-3 p-4">
              <div className="flex size-9 items-center justify-center rounded-lg bg-navy-900/10 text-navy-700 dark:bg-navy-100/10 dark:text-navy-200">
                <Layers className="size-4" />
              </div>
              <div>
                <p className="text-[11px] text-muted-foreground">SKS</p>
                <p className="text-lg font-bold tabular-nums">{sks}</p>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-card">
            <CardContent className="flex items-center gap-3 p-4">
              <div className="flex size-9 items-center justify-center rounded-lg bg-amber-500/10 text-amber-700 dark:text-amber-400">
                <Award className="size-4" />
              </div>
              <div>
                <p className="text-[11px] text-muted-foreground">IPK</p>
                <p className="text-lg font-bold tabular-nums">{formatIndeks(ipkKumulatif)}</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Tabel nilai */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[110px]">Kode</TableHead>
                  <TableHead>Mata Kuliah</TableHead>
                  <TableHead className="text-center">SKS</TableHead>
                  <TableHead className="text-center">Nilai Huruf</TableHead>
                  <TableHead className="text-center">Bobot</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {entries.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="py-8 text-center text-sm text-muted-foreground">
                      Belum ada nilai pada {label}.
                    </TableCell>
                  </TableRow>
                ) : (
                  entries.map((e, i) => (
                    <TableRow key={`${e.kode}-${i}`}>
                      <TableCell className="font-medium tabular-nums">{e.kode}</TableCell>
                      <TableCell>{e.nama}</TableCell>
                      <TableCell className="text-center tabular-nums">{e.sks}</TableCell>
                      <TableCell className="text-center">{gradeBadge(e.nilaiHuruf)}</TableCell>
                      <TableCell className="text-center tabular-nums">{bobotNilai(e.nilaiHuruf).toFixed(2)}</TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
              <TableFooter>
                <TableRow>
                  <TableCell colSpan={2} className="font-semibold">
                    {label}
                  </TableCell>
                  <TableCell className="text-center font-semibold tabular-nums">{sks}</TableCell>
                  <TableCell className="text-center font-semibold" colSpan={1}>
                    Total SKS {sks}
                  </TableCell>
                  <TableCell className="text-center">
                    <Separator className="mx-auto w-8" />
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell colSpan={4} className="text-right font-semibold">
                    {semester === SEMUA ? "IPK Kumulatif" : `IPS ${label}`}
                  </TableCell>
                  <TableCell className="text-center">
                    <Badge className="bg-emerald-600 text-white hover:bg-emerald-600 tabular-nums">
                      {formatIndeks(ips)}
                    </Badge>
                  </TableCell>
                </TableRow>
              </TableFooter>
            </Table>
          </div>
        </CardContent>
      </Card>

      <p className="text-xs text-muted-foreground">
        {CURRENT_STUDENT.nama} · NIM {CURRENT_STUDENT.nim} · {CURRENT_STUDENT.prodi}
        . Bobot: A=4.00, AB=3.50, B=3.00, BC=2.50, C=2.00, D=1.00, E=0.00.
        IPS = Σ(SKS × Bobot) ÷ Σ(SKS).
      </p>
    </div>
  )
}
