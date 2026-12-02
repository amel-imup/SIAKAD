import { Users } from "lucide-react"

import { CURRENT_STUDENT, UNIVERSITY } from "@/lib/mock-data"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { StudentTable } from "@/components/mahasiswa/student-table"

export default function MahasiswaPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="flex items-center gap-2 text-2xl font-bold tracking-tight md:text-3xl">
          <Users className="size-6 text-emerald-600" />
          Data Mahasiswa
        </h1>
        <p className="text-sm text-muted-foreground">
          {UNIVERSITY.faculty} · {UNIVERSITY.program} · Direktori mahasiswa aktif.
        </p>
      </div>

      {/* Profil pengguna saat ini */}
      <Card>
        <CardContent className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex size-14 items-center justify-center rounded-full bg-emerald-600 text-lg font-bold text-white">
              {CURRENT_STUDENT.nama
                .split(" ")
                .map((p) => p[0])
                .slice(0, 2)
                .join("")
                .toUpperCase()}
            </div>
            <div>
              <p className="text-lg font-semibold">{CURRENT_STUDENT.nama}</p>
              <p className="text-sm text-muted-foreground">
                NIM {CURRENT_STUDENT.nim} · {CURRENT_STUDENT.prodi}
              </p>
              <p className="text-xs text-muted-foreground">
                {CURRENT_STUDENT.kelas} · Angkatan {CURRENT_STUDENT.angkatan} · Semester{" "}
                {CURRENT_STUDENT.semester}
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 text-sm sm:flex sm:gap-8">
            <div>
              <p className="text-xs text-muted-foreground">IPK</p>
              <p className="text-lg font-bold tabular-nums">{CURRENT_STUDENT.ipk.toFixed(2)}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Total SKS</p>
              <p className="text-lg font-bold tabular-nums">
                {CURRENT_STUDENT.totalSks}/{CURRENT_STUDENT.targetSks}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Separator />

      <StudentTable />
    </div>
  )
}
