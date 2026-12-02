import { GraduationCap } from "lucide-react"

import { ACADEMIC_PERIOD, CURRENT_STUDENT } from "@/lib/mock-data"
import { TranscriptTable } from "@/components/khs/transcript-table"

export default function KHSPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="flex items-center gap-2 text-2xl font-bold tracking-tight md:text-3xl">
          <GraduationCap className="size-6 text-emerald-600" />
          Kartu Hasil Studi (KHS) & Transkrip
        </h1>
        <p className="text-sm text-muted-foreground">
          Nilai {CURRENT_STUDENT.nama} · NIM {CURRENT_STUDENT.nim} ·{" "}
          {ACADEMIC_PERIOD.label}. Filter per semester; IPS dihitung otomatis.
        </p>
      </div>

      <TranscriptTable />
    </div>
  )
}
