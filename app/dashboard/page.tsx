import {
  BadgeCheck,
  CalendarClock,
  Clock,
  GraduationCap,
  MapPin,
  Megaphone,
  TrendingUp,
  Wallet,
} from "lucide-react"

import {
  ACADEMIC_PERIOD,
  ANNOUNCEMENTS,
  CURRENT_STUDENT,
  TODAY_SCHEDULE,
  UNIVERSITY,
} from "@/lib/mock-data"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { KpiCard } from "@/components/dashboard/kpi-card"

const SKS_PROGRESS = Math.round(
  (CURRENT_STUDENT.totalSks / CURRENT_STUDENT.targetSks) * 100
)

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
          Ringkasan Akademik
        </h1>
        <p className="text-sm text-muted-foreground">
          Selamat datang,{" "}
          <span className="font-medium text-foreground">
            {CURRENT_STUDENT.nama}
          </span>{" "}
          · {UNIVERSITY.name} · {ACADEMIC_PERIOD.label}
        </p>
      </div>

      {/* 4 Kartu KPI */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          title="IPK Kumulatif"
          value={CURRENT_STUDENT.ipk.toFixed(2)}
          subtitle={CURRENT_STUDENT.prodi}
          icon={GraduationCap}
          accent="emerald"
        >
          <div className="flex items-center gap-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
            <TrendingUp className="size-3.5" /> Meningkat dari semester lalu
          </div>
        </KpiCard>

        <KpiCard
          title="Total SKS Ditempuh"
          value={
            <span>
              {CURRENT_STUDENT.totalSks}
              <span className="text-base font-medium text-muted-foreground">
                {" "}
                / {CURRENT_STUDENT.targetSks} SKS
              </span>
            </span>
          }
          subtitle={`${SKS_PROGRESS}% dari target kelulusan`}
          icon={CalendarClock}
          accent="navy"
        >
          <Progress value={SKS_PROGRESS} className="h-2" />
        </KpiCard>

        <KpiCard
          title="Status Registrasi"
          value={
            <Badge className="bg-emerald-600 text-white hover:bg-emerald-600">
              <BadgeCheck className="size-3.5" /> {CURRENT_STUDENT.statusRegistrasi}
            </Badge>
          }
          subtitle={`Semester ${CURRENT_STUDENT.semester} · ${CURRENT_STUDENT.kelas}`}
          icon={BadgeCheck}
          accent="emerald"
        />

        <KpiCard
          title="Tagihan UKT"
          value={
            <Badge className="bg-emerald-600 text-white hover:bg-emerald-600">
              <Wallet className="size-3.5" /> {CURRENT_STUDENT.tagihanUKT}
            </Badge>
          }
          subtitle={`Tahun akademik ${ACADEMIC_PERIOD.tahunAkademik}`}
          icon={Wallet}
          accent="amber"
        />
      </div>

      {/* Jadwal hari ini + Pengumuman */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Jadwal Kuliah Hari Ini */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <CalendarClock className="size-4 text-emerald-600" />
              Jadwal Kuliah Hari Ini
            </CardTitle>
            <Badge variant="outline" className="tabular-nums">
              {TODAY_SCHEDULE.length} kelas
            </Badge>
          </CardHeader>
          <CardContent className="space-y-3">
            {TODAY_SCHEDULE.length === 0 ? (
              <p className="py-6 text-center text-sm text-muted-foreground">
                Tidak ada jadwal kuliah hari ini.
              </p>
            ) : (
              TODAY_SCHEDULE.map((s, i) => (
                <div key={`${s.kodeMK}-${i}`} className="space-y-3">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-start gap-3">
                      <div className="flex w-16 shrink-0 flex-col items-center rounded-lg border bg-muted/50 px-2 py-1.5 text-center">
                        <span className="text-xs font-semibold tabular-nums">
                          {s.jamMulai}
                        </span>
                        <span className="text-[10px] text-muted-foreground">
                          {s.jamSelesai}
                        </span>
                      </div>
                      <div className="min-w-0">
                        <p className="font-medium leading-tight">{s.nama}</p>
                        <p className="mt-0.5 text-xs text-muted-foreground">
                          <span className="font-medium tabular-nums">
                            {s.kodeMK}
                          </span>{" "}
                          · {s.dosen}
                        </p>
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-1.5 text-xs text-muted-foreground sm:flex-col sm:items-end">
                      <span className="flex items-center gap-1">
                        <MapPin className="size-3.5" /> {s.ruang}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="size-3.5" /> {s.sks} SKS
                      </span>
                    </div>
                  </div>
                  {i < TODAY_SCHEDULE.length - 1 ? <Separator /> : null}
                </div>
              ))
            )}
          </CardContent>
        </Card>

        {/* Pengumuman Akademik */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <Megaphone className="size-4 text-emerald-600" />
              Pengumuman Akademik
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {ANNOUNCEMENTS.slice(0, 4).map((a, i) => (
              <div key={a.id} className="space-y-3">
                <div className="space-y-1">
                  <p className="text-sm font-medium leading-tight">{a.judul}</p>
                  <p className="text-xs text-muted-foreground">{a.isi}</p>
                  <div className="flex items-center justify-between">
                    <Badge variant="secondary" className="text-[10px]">
                      {a.kategori}
                    </Badge>
                    <span className="text-[11px] text-muted-foreground">
                      {a.tanggal}
                    </span>
                  </div>
                </div>
                {i < Math.min(ANNOUNCEMENTS.length, 4) - 1 ? <Separator /> : null}
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
