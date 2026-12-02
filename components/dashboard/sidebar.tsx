"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  BookOpen,
  CalendarDays,
  ClipboardList,
  FileCheck2,
  GraduationCap,
  LayoutDashboard,
  Users,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { APP_NAME, CURRENT_STUDENT, UNIVERSITY } from "@/lib/mock-data"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"

export interface NavItem {
  title: string
  href: string
  icon: React.ComponentType<{ className?: string }>
  badge?: string
}

export const NAV_ITEMS: NavItem[] = [
  { title: "Ringkasan Akademik", href: "/dashboard", icon: LayoutDashboard },
  { title: "Kartu Rencana Studi (KRS)", href: "/dashboard/krs", icon: ClipboardList },
  { title: "Kartu Hasil Studi (KHS)", href: "/dashboard/khs", icon: GraduationCap },
  { title: "Jadwal Kuliah", href: "/dashboard/jadwal", icon: CalendarDays },
  { title: "Data Mahasiswa", href: "/dashboard/mahasiswa", icon: Users },
  { title: "Input Nilai (Dosen)", href: "/dashboard/dosen", icon: FileCheck2 },
]

export function Sidebar({
  mobile = false,
  onNavigate,
}: {
  mobile?: boolean
  onNavigate?: () => void
}) {
  const pathname = usePathname()

  return (
    <div
      className={cn(
        "flex h-full w-64 flex-col bg-navy-900 text-navy-50",
        mobile ? "w-full" : ""
      )}
    >
      {/* Brand */}
      <div className="flex items-center gap-3 px-5 py-5">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-sm">
          <BookOpen className="size-5" />
        </div>
        <div className="min-w-0">
          <p className="truncate text-base font-bold leading-tight text-white">
            {APP_NAME}
          </p>
          <p className="truncate text-xs text-navy-200">
            Sistem Informasi Akademik
          </p>
        </div>
      </div>

      <Separator className="bg-navy-800" />

      {/* Universitas */}
      <div className="px-5 py-3 text-xs text-navy-200">
        <p className="font-medium text-navy-100">{UNIVERSITY.name}</p>
        <p className="truncate">{UNIVERSITY.faculty}</p>
        <p className="truncate">{UNIVERSITY.program}</p>
      </div>

      {/* Navigasi */}
      <nav className="flex-1 space-y-1 px-3 py-2" aria-label="Menu utama">
        {NAV_ITEMS.map((item) => {
          const active =
            pathname === item.href ||
            (item.href !== "/dashboard" && pathname.startsWith(item.href))
          const Icon = item.icon
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={cn(
                "group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                active
                  ? "bg-emerald-600 text-white shadow-sm"
                  : "text-navy-100 hover:bg-navy-800 hover:text-white"
              )}
              aria-current={active ? "page" : undefined}
            >
              <Icon
                className={cn(
                  "size-4.5 shrink-0",
                  active ? "text-white" : "text-navy-300 group-hover:text-white"
                )}
              />
              <span className="truncate">{item.title}</span>
              {item.badge && (
                <Badge className="ml-auto bg-navy-800 text-navy-100">
                  {item.badge}
                </Badge>
              )}
            </Link>
          )
        })}
      </nav>

      <Separator className="bg-navy-800" />

      {/* Profil di sidebar */}
      <div className="px-4 py-4">
        <div className="rounded-lg border border-navy-800 bg-navy-800/50 px-3 py-2.5">
          <p className="truncate text-sm font-semibold text-white">
            {CURRENT_STUDENT.nama}
          </p>
          <p className="truncate text-xs text-navy-200">
            NIM {CURRENT_STUDENT.nim}
          </p>
          <p className="truncate text-xs text-navy-300">
            {CURRENT_STUDENT.prodi}
          </p>
        </div>
      </div>
    </div>
  )
}
