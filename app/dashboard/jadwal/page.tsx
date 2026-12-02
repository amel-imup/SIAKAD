import { CalendarDays, Clock, MapPin } from "lucide-react"

import { ACADEMIC_PERIOD, CURRENT_STUDENT, WEEKLY_SCHEDULE } from "@/lib/mock-data"
import type { HariKuliah } from "@/lib/types"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"

const HARI_ORDER: HariKuliah[] = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"]

export default function JadwalPage() {
  const sorted = [...WEEKLY_SCHEDULE].sort(
    (a, b) =>
      HARI_ORDER.indexOf(a.hari) - HARI_ORDER.indexOf(b.hari) ||
      a.jamMulai.localeCompare(b.jamMulai)
  )

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="flex items-center gap-2 text-2xl font-bold tracking-tight md:text-3xl">
          <CalendarDays className="size-6 text-emerald-600" />
          Jadwal Kuliah
        </h1>
        <p className="text-sm text-muted-foreground">
          {CURRENT_STUDENT.kelas} · {CURRENT_STUDENT.prodi} · {ACADEMIC_PERIOD.label}
        </p>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
          <CardTitle className="text-base">Jadwal Mingguan</CardTitle>
          <Badge variant="outline" className="tabular-nums">
            {sorted.length} sesi
          </Badge>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Hari</TableHead>
                  <TableHead>Jam</TableHead>
                  <TableHead>Kode MK</TableHead>
                  <TableHead>Mata Kuliah</TableHead>
                  <TableHead>Dosen</TableHead>
                  <TableHead>Ruang</TableHead>
                  <TableHead className="text-center">SKS</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sorted.map((s, i) => (
                  <TableRow key={`${s.kodeMK}-${s.hari}-${i}`}>
                    <TableCell>
                      <Badge variant="secondary">{s.hari}</Badge>
                    </TableCell>
                    <TableCell>
                      <span className="flex items-center gap-1 text-sm tabular-nums">
                        <Clock className="size-3.5 text-muted-foreground" />
                        {s.jamMulai}–{s.jamSelesai}
                      </span>
                    </TableCell>
                    <TableCell className="font-medium tabular-nums">{s.kodeMK}</TableCell>
                    <TableCell className="font-medium">{s.nama}</TableCell>
                    <TableCell className="text-sm">{s.dosen}</TableCell>
                    <TableCell>
                      <span className="flex items-center gap-1 text-sm text-muted-foreground">
                        <MapPin className="size-3.5" /> {s.ruang}
                      </span>
                    </TableCell>
                    <TableCell className="text-center tabular-nums">{s.sks}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
