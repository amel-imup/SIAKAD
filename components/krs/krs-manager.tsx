"use client"

import { useMemo, useState } from "react"
import { toast } from "sonner"
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  MapPin,
  MinusCircle,
  PlusCircle,
  Users,
} from "lucide-react"

import type { KRSCourse } from "@/lib/types"
import { CURRENT_STUDENT, KRS_COURSES } from "@/lib/mock-data"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export function KRSManager() {
  const MAX_SKS = CURRENT_STUDENT.maxSksPerSemester
  const [takenIds, setTakenIds] = useState<string[]>([])

  const takenCourses = useMemo(
    () => KRS_COURSES.filter((c) => takenIds.includes(c.id)),
    [takenIds]
  )

  const takenSks = useMemo(
    () => takenCourses.reduce((acc, c) => acc + c.sks, 0),
    [takenCourses]
  )

  const progress = Math.min(100, Math.round((takenSks / MAX_SKS) * 100))
  const kuotaPenuh = (c: KRSCourse) => c.kuotaTerisi >= c.kuota

  function ambil(course: KRSCourse) {
    if (takenIds.includes(course.id)) return
    if (kuotaPenuh(course)) {
      toast.error("Kuota kelas penuh", {
        description: `${course.nama} sudah penuh (${course.kuotaTerisi}/${course.kuota}).`,
      })
      return
    }
    if (takenSks + course.sks > MAX_SKS) {
      toast.error("Melebihi batas SKS", {
        description: `Mengambil ${course.nama} (${course.sks} SKS) membuat total ${takenSks + course.sks} SKS, melebihi batas maksimal ${MAX_SKS} SKS. Batalkan mata kuliah lain terlebih dahulu.`,
      })
      return
    }
    setTakenIds((prev) => [...prev, course.id])
    toast.success("Mata kuliah diambil", {
      description: `${course.kodeMK} · ${course.nama} ditambahkan ke KRS. Total ${takenSks + course.sks}/${MAX_SKS} SKS.`,
    })
  }

  function batal(course: KRSCourse) {
    setTakenIds((prev) => prev.filter((id) => id !== course.id))
    toast.info("Mata kuliah dibatalkan", {
      description: `${course.kodeMK} · ${course.nama} dikeluarkan dari KRS.`,
    })
  }

  function toggle(course: KRSCourse) {
    if (takenIds.includes(course.id)) batal(course)
    else ambil(course)
  }

  return (
    <div className="space-y-5">
      {/* Indikator batas SKS */}
      <Card>
        <CardContent className="space-y-3 p-5">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-medium">Batas Maksimal SKS Semester Ini</p>
              <p className="text-xs text-muted-foreground">
                Pengisian KRS Semester Ganjil 2026/2027
              </p>
            </div>
            <div className="text-sm font-semibold tabular-nums">
              Terambil:{" "}
              <span
                className={
                  takenSks > MAX_SKS ? "text-destructive" : "text-emerald-600"
                }
              >
                {takenSks}
              </span>{" "}
              / {MAX_SKS} SKS
            </div>
          </div>
          <Progress value={progress} className="h-2.5" />
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>{takenCourses.length} mata kuliah dipilih</span>
            <span>Sisa kuota: {Math.max(0, MAX_SKS - takenSks)} SKS</span>
          </div>
        </CardContent>
      </Card>

      {takenSks >= MAX_SKS && takenSks > 0 ? (
        <Alert className="border-emerald-600/30 bg-emerald-600/5">
          <CheckCircle2 className="size-4 text-emerald-600" />
          <AlertTitle>Batas SKS tercapai</AlertTitle>
          <AlertDescription>
            Anda telah mengambil {takenSks}/{MAX_SKS} SKS. Batalkan mata kuliah
            jika ingin mengganti.
          </AlertDescription>
        </Alert>
      ) : null}

      <Tabs defaultValue="tersedia" className="w-full">
        <TabsList>
          <TabsTrigger value="tersedia">Daftar Mata Kuliah</TabsTrigger>
          <TabsTrigger value="dipilih">
            Mata Kuliah Dipilih ({takenCourses.length})
          </TabsTrigger>
        </TabsList>

        {/* Tab: daftar mata kuliah tersedia */}
        <TabsContent value="tersedia" className="mt-4">
          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[110px]">Kode MK</TableHead>
                      <TableHead>Nama Mata Kuliah</TableHead>
                      <TableHead className="text-center">SKS</TableHead>
                      <TableHead>Dosen Pengampu</TableHead>
                      <TableHead>Hari / Jam</TableHead>
                      <TableHead>Kuota Kelas</TableHead>
                      <TableHead className="text-right">Aksi</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {KRS_COURSES.map((course) => {
                      const taken = takenIds.includes(course.id)
                      const full = kuotaPenuh(course)
                      return (
                        <TableRow key={course.id} data-state={taken ? "selected" : undefined}>
                          <TableCell className="font-medium tabular-nums">
                            {course.kodeMK}
                          </TableCell>
                          <TableCell>
                            <div className="font-medium">{course.nama}</div>
                            <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
                              <span className="flex items-center gap-1">
                                <MapPin className="size-3" /> {course.ruang}
                              </span>
                              <span>· {course.kelas}</span>
                            </div>
                          </TableCell>
                          <TableCell className="text-center tabular-nums">
                            {course.sks}
                          </TableCell>
                          <TableCell className="max-w-[180px] text-sm">
                            {course.dosen}
                          </TableCell>
                          <TableCell>
                            <div className="text-sm">{course.hari}</div>
                            <div className="flex items-center gap-1 text-xs text-muted-foreground">
                              <Clock className="size-3" /> {course.jam}
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge
                              variant="outline"
                              className={
                                full
                                  ? "border-destructive/40 text-destructive"
                                  : "text-muted-foreground"
                              }
                            >
                              <Users className="size-3" />
                              {course.kuotaTerisi}/{course.kuota}
                              {full ? " · Penuh" : ""}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            <Button
                              size="sm"
                              variant={taken ? "destructive" : "default"}
                              className={
                                taken
                                  ? ""
                                  : "bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-500 dark:text-emerald-950 dark:hover:bg-emerald-400"
                              }
                              onClick={() => toggle(course)}
                              disabled={!taken && full}
                            >
                              {taken ? (
                                <>
                                  <MinusCircle className="size-4" /> Batal
                                </>
                              ) : (
                                <>
                                  <PlusCircle className="size-4" /> Ambil
                                </>
                              )}
                            </Button>
                          </TableCell>
                        </TableRow>
                      )
                    })}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Tab: mata kuliah dipilih */}
        <TabsContent value="dipilih" className="mt-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">
                KRS Anda — {takenSks} SKS
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {takenCourses.length === 0 ? (
                <div className="flex flex-col items-center gap-2 px-6 py-10 text-center text-sm text-muted-foreground">
                  <AlertTriangle className="size-5" />
                  Belum ada mata kuliah dipilih. Pilih dari tab “Daftar Mata Kuliah”.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Kode MK</TableHead>
                        <TableHead>Nama Mata Kuliah</TableHead>
                        <TableHead className="text-center">SKS</TableHead>
                        <TableHead>Hari / Jam</TableHead>
                        <TableHead className="text-right">Aksi</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {takenCourses.map((course) => (
                        <TableRow key={course.id}>
                          <TableCell className="font-medium tabular-nums">
                            {course.kodeMK}
                          </TableCell>
                          <TableCell>{course.nama}</TableCell>
                          <TableCell className="text-center tabular-nums">
                            {course.sks}
                          </TableCell>
                          <TableCell className="text-sm text-muted-foreground">
                            {course.hari}, {course.jam}
                          </TableCell>
                          <TableCell className="text-right">
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={() => batal(course)}
                            >
                              <MinusCircle className="size-4" /> Batal
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {takenSks > MAX_SKS ? (
        <Alert variant="destructive">
          <AlertTriangle className="size-4" />
          <AlertTitle>SKS melebihi batas</AlertTitle>
          <AlertDescription>
            Total {takenSks} SKS melebihi batas maksimal {MAX_SKS} SKS.
          </AlertDescription>
        </Alert>
      ) : null}

      <Separator />
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted-foreground">
          Data mata kuliah bersifat simulasi. Pastikan ketersediaan kuota
          sebelum menyimpan KRS.
        </p>
        <Button
          className="bg-emerald-600 hover:bg-emerald-700"
          disabled={takenSks === 0}
          onClick={() =>
            toast.success("KRS disimpan", {
              description: `${takenSks} SKS tersimpan untuk ${CURRENT_STUDENT.nama}.`,
            })
          }
        >
          Simpan KRS
        </Button>
      </div>
    </div>
  )
}
