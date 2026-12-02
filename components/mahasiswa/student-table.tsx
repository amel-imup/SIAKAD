"use client"

import { useMemo, useState } from "react"
import { Search } from "lucide-react"

import { STUDENTS } from "@/lib/mock-data"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

function statusBadge(status: string) {
  const cls =
    status === "Aktif"
      ? "bg-emerald-600 text-white hover:bg-emerald-600"
      : status === "Cuti"
        ? "bg-amber-500 text-white hover:bg-amber-500"
        : "bg-slate-500 text-white hover:bg-slate-500"
  return (
    <Badge className={cls} variant="secondary">
      {status}
    </Badge>
  )
}

export function StudentTable() {
  const [query, setQuery] = useState("")

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return STUDENTS
    return STUDENTS.filter(
      (s) =>
        s.nama.toLowerCase().includes(q) ||
        s.nim.includes(q) ||
        s.kelas.toLowerCase().includes(q) ||
        s.prodi.toLowerCase().includes(q)
    )
  }, [query])

  return (
    <div className="space-y-4">
      <div className="relative max-w-sm">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Cari nama, NIM, kelas…"
          className="pl-9"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>NIM</TableHead>
                  <TableHead>Nama</TableHead>
                  <TableHead>Prodi</TableHead>
                  <TableHead>Kelas</TableHead>
                  <TableHead className="text-center">Angkatan</TableHead>
                  <TableHead className="text-center">Semester</TableHead>
                  <TableHead className="text-center">IPK</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={8} className="py-8 text-center text-sm text-muted-foreground">
                      Tidak ada mahasiswa yang cocok.
                    </TableCell>
                  </TableRow>
                ) : (
                  filtered.map((s) => (
                    <TableRow key={s.nim}>
                      <TableCell className="font-medium tabular-nums">{s.nim}</TableCell>
                      <TableCell>
                        <div className="font-medium">{s.nama}</div>
                        <div className="text-xs text-muted-foreground">{s.email}</div>
                      </TableCell>
                      <TableCell className="text-sm">{s.prodi}</TableCell>
                      <TableCell className="text-sm">{s.kelas}</TableCell>
                      <TableCell className="text-center tabular-nums">{s.angkatan}</TableCell>
                      <TableCell className="text-center tabular-nums">{s.semester}</TableCell>
                      <TableCell className="text-center font-semibold tabular-nums">{s.ipk.toFixed(2)}</TableCell>
                      <TableCell>{statusBadge(s.status)}</TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
