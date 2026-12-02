"use client"

import Link from "next/link"
import {
  Bell,
  GraduationCap,
  LogOut,
  Menu,
  Settings,
  User,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { ACADEMIC_PERIOD, CURRENT_STUDENT } from "@/lib/mock-data"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ThemeToggle } from "@/components/theme-toggle"

function initials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase()
}

export function Topbar({ onOpenMobile }: { onOpenMobile: () => void }) {
  const { nama, nim, prodi } = CURRENT_STUDENT

  return (
    <header
      className={cn(
        "sticky top-0 z-30 flex h-16 items-center gap-3 border-b bg-background/80 px-4 backdrop-blur md:px-6"
      )}
    >
      {/* Tombol menu mobile */}
      <Button
        variant="outline"
        size="icon"
        className="size-9 lg:hidden"
        onClick={onOpenMobile}
        aria-label="Buka menu"
      >
        <Menu className="size-4" />
      </Button>

      {/* Semester aktif */}
      <div className="flex min-w-0 items-center gap-2">
        <div className="hidden size-8 items-center justify-center rounded-lg bg-emerald-600/10 text-emerald-700 dark:text-emerald-400 sm:flex">
          <GraduationCap className="size-4" />
        </div>
        <div className="min-w-0">
          <p className="truncate text-xs text-muted-foreground">
            Semester aktif
          </p>
          <p className="truncate text-sm font-semibold tabular-nums">
            {ACADEMIC_PERIOD.label}
          </p>
        </div>
        <Badge className="ml-1 hidden bg-emerald-600 text-white sm:inline-flex">
          Aktif
        </Badge>
      </div>

      <div className="ml-auto flex items-center gap-2">
        {/* Notifikasi */}
        <Button variant="outline" size="icon" className="size-9" aria-label="Notifikasi">
          <Bell className="size-4" />
        </Button>

        {/* Toggle tema */}
        <ThemeToggle />

        <Separator orientation="vertical" className="mx-1 hidden h-6 sm:block" />

        {/* Profil pengguna */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-9 gap-2 px-2" aria-label="Profil pengguna">
              <Avatar className="size-7">
                <AvatarFallback className="bg-emerald-600 text-xs text-white">
                  {initials(nama)}
                </AvatarFallback>
              </Avatar>
              <div className="hidden min-w-0 text-left sm:block">
                <p className="truncate text-sm font-medium leading-tight">{nama}</p>
                <p className="truncate text-xs text-muted-foreground">
                  NIM {nim} · {prodi}
                </p>
              </div>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>
              <div className="space-y-0.5">
                <p className="text-sm font-semibold">{nama}</p>
                <p className="text-xs font-normal text-muted-foreground">
                  NIM {nim}
                </p>
                <p className="text-xs font-normal text-muted-foreground">{prodi}</p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href="/dashboard/mahasiswa">
                <User className="size-4" /> Profil Saya
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Settings className="size-4" /> Pengaturan Akun
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href="/">
                <LogOut className="size-4" /> Keluar
              </Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
