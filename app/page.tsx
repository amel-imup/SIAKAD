import {
  BadgeCheck,
  BookOpen,
  CalendarCheck2,
  GraduationCap,
  MapPin,
  ShieldCheck,
  Sparkles,
} from "lucide-react"

import { ACADEMIC_CALENDAR, ACADEMIC_PERIOD, APP_NAME, UNIVERSITY } from "@/lib/mock-data"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { LoginForm } from "@/components/login/login-form"

export default function LoginPage() {
  return (
    <div className="flex min-h-screen w-full">
      {/* ===================== Sisi kiri ===================== */}
      <section className="relative hidden w-1/2 flex-col justify-between overflow-hidden bg-navy-900 p-10 text-navy-50 lg:flex xl:w-[55%]">
        {/* Dekorasi latar */}
        <div className="pointer-events-none absolute -right-24 -top-24 size-96 rounded-full bg-emerald-600/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 size-96 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.06)_1px,transparent_0)] bg-[size:28px_28px]" />

        {/* Brand */}
        <div className="relative flex items-center gap-3">
          <div className="flex size-12 items-center justify-center rounded-2xl bg-emerald-600 shadow-lg shadow-emerald-600/30">
            <BookOpen className="size-6 text-white" />
          </div>
          <div>
            <p className="text-xl font-bold tracking-tight text-white">{APP_NAME}</p>
            <p className="text-sm text-navy-200">Sistem Informasi Akademik</p>
          </div>
        </div>

        {/* Identitas kampus */}
        <div className="relative max-w-xl space-y-8">
          <div className="space-y-4">
            <Badge className="bg-emerald-600/20 text-emerald-200 hover:bg-emerald-600/20">
              <Sparkles className="size-3.5" /> Portal Akademik Resmi
            </Badge>
            <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-white xl:text-5xl">
              Selamat datang di
              <br />
              {UNIVERSITY.name}
            </h1>
            <p className="text-lg text-navy-200">{UNIVERSITY.tagline}</p>
            <p className="text-sm text-navy-300">
              {UNIVERSITY.faculty} · {UNIVERSITY.program}
            </p>
          </div>

          {/* Pengumuman kalender akademik aktif */}
          <Card className="border-navy-700 bg-navy-800/60 text-navy-50 backdrop-blur">
            <CardContent className="space-y-4 p-6">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <CalendarCheck2 className="size-5 text-emerald-400" />
                  <h2 className="font-semibold text-white">
                    Kalender Akademik Aktif
                  </h2>
                </div>
                <Badge className="bg-emerald-500 text-emerald-950">
                  Semester Ganjil {ACADEMIC_PERIOD.tahunAkademik}
                </Badge>
              </div>
              <Separator className="bg-navy-700" />
              <ul className="space-y-2.5">
                {ACADEMIC_CALENDAR.map((ev) => (
                  <li key={ev.id} className="flex items-start gap-3 text-sm">
                    <span className="mt-0.5 shrink-0 rounded-md bg-emerald-600/20 px-2 py-0.5 text-xs font-medium tabular-nums text-emerald-200">
                      {ev.tanggal}
                    </span>
                    <span className="text-navy-100">
                      <span className="font-medium text-white">{ev.judul}</span>
                      {ev.keterangan ? (
                        <span className="block text-xs text-navy-300">
                          {ev.keterangan}
                        </span>
                      ) : null}
                    </span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Kontak */}
          <div className="flex flex-wrap items-center gap-4 text-xs text-navy-300">
            <span className="flex items-center gap-1.5">
              <MapPin className="size-3.5" /> {UNIVERSITY.address}
            </span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="size-3.5" /> {UNIVERSITY.email}
            </span>
          </div>
        </div>

        {/* Footer */}
        <p className="relative text-xs text-navy-400">
          © 2026 {UNIVERSITY.name}. Semua hak dilindungi.
        </p>
      </section>

      {/* ===================== Sisi kanan ===================== */}
      <section className="flex w-full flex-col items-center justify-center bg-slate-50 px-6 py-12 dark:bg-navy-950 lg:w-1/2 xl:w-[45%]">
        <div className="w-full max-w-md space-y-8">
          {/* Brand mobile */}
          <div className="flex items-center justify-center gap-3 lg:hidden">
            <div className="flex size-11 items-center justify-center rounded-2xl bg-emerald-600 shadow-lg shadow-emerald-600/30">
              <BookOpen className="size-6 text-white" />
            </div>
            <div>
              <p className="text-lg font-bold text-foreground">{APP_NAME}</p>
              <p className="text-xs text-muted-foreground">
                {UNIVERSITY.name}
              </p>
            </div>
          </div>

          <Card className="border-border shadow-xl">
            <CardContent className="p-6 sm:p-8">
              <LoginForm />
            </CardContent>
          </Card>

          {/* Keunggulan */}
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="rounded-xl border bg-card p-3">
              <BadgeCheck className="mx-auto size-5 text-emerald-600" />
              <p className="mt-1 text-xs font-medium">KRS Online</p>
            </div>
            <div className="rounded-xl border bg-card p-3">
              <GraduationCap className="mx-auto size-5 text-emerald-600" />
              <p className="mt-1 text-xs font-medium">KHS & Transkrip</p>
            </div>
            <div className="rounded-xl border bg-card p-3">
              <ShieldCheck className="mx-auto size-5 text-emerald-600" />
              <p className="mt-1 text-xs font-medium">Aman & Aman</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
