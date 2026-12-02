import { FileCheck2 } from "lucide-react"

import { ACADEMIC_PERIOD, CURRENT_DOSEN } from "@/lib/mock-data"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { GradeEditor } from "@/components/dosen/grade-editor"

function initials(name: string) {
  return name
    .replace(/^(Dr\.|Prof\.|Ir\.)\s*/g, "")
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase()
}

export default function DosenPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="flex items-center gap-2 text-2xl font-bold tracking-tight md:text-3xl">
          <FileCheck2 className="size-6 text-emerald-600" />
          Input Nilai Dosen
        </h1>
        <p className="text-sm text-muted-foreground">
          Portal khusus peran Dosen · {ACADEMIC_PERIOD.label}. Input atau ubah
          nilai mahasiswa pada mata kuliah yang diampu.
        </p>
      </div>

      {/* Profil dosen */}
      <Card>
        <CardContent className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <Avatar className="size-14">
              <AvatarFallback className="bg-navy-900 text-lg text-white">
                {initials(CURRENT_DOSEN.nama)}
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="text-lg font-semibold">
                {CURRENT_DOSEN.nama}, {CURRENT_DOSEN.gelar}
              </p>
              <p className="text-sm text-muted-foreground">
                NIP {CURRENT_DOSEN.nip} · {CURRENT_DOSEN.prodi}
              </p>
              <p className="text-xs text-muted-foreground">
                {CURRENT_DOSEN.bidangKeahlian} · {CURRENT_DOSEN.email}
              </p>
            </div>
          </div>
          <Badge className="bg-emerald-600 text-white hover:bg-emerald-600">Dosen</Badge>
        </CardContent>
      </Card>

      <GradeEditor />
    </div>
  )
}
