import { ClipboardList } from "lucide-react"

import { ACADEMIC_PERIOD } from "@/lib/mock-data"
import { KRSManager } from "@/components/krs/krs-manager"

export default function KRSPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="flex items-center gap-2 text-2xl font-bold tracking-tight md:text-3xl">
          <ClipboardList className="size-6 text-emerald-600" />
          Kartu Rencana Studi (KRS)
        </h1>
        <p className="text-sm text-muted-foreground">
          Pengisian KRS {ACADEMIC_PERIOD.label}. Ambil mata kuliah tanpa melewati
          batas maksimal 24 SKS per semester.
        </p>
      </div>

      <KRSManager />
    </div>
  )
}
