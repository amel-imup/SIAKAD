"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import {
  BookOpen,
  GraduationCap,
  IdCard,
  Lock,
  User,
  Users,
} from "lucide-react"

import { cn } from "@/lib/utils"
import type { PeranPengguna } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { ThemeToggle } from "@/components/theme-toggle"

export function LoginForm() {
  const router = useRouter()
  const [peran, setPeran] = useState<PeranPengguna>("Mahasiswa")
  const [identitas, setIdentitas] = useState("230104012")
  const [kataSandi, setKataSandi] = useState("")
  const [loading, setLoading] = useState(false)

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!identitas.trim()) {
      toast.error("NIM/NIP wajib diisi")
      return
    }
    setLoading(true)
    // Simulasi autentikasi (mock) — langsung masuk ke dashboard
    try {
      await new Promise((r) => setTimeout(r, 500))
      toast.success(`Selamat datang, ${peran}!`, {
        description: "Mengalihkan ke Ringkasan Akademik…",
      })
      router.push("/dashboard")
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      {/* Toggle tema */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Masuk Portal
          </h1>
          <p className="text-sm text-muted-foreground">
            Sistem Informasi Akademik Akademika
          </p>
        </div>
        <ThemeToggle />
      </div>

      {/* Peran */}
      <div className="space-y-2">
        <Label htmlFor="peran">Masuk sebagai</Label>
        <Select value={peran} onValueChange={(v) => setPeran(v as PeranPengguna)}>
          <SelectTrigger id="peran" className="w-full">
            <SelectValue placeholder="Pilih peran" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Mahasiswa">
              <span className="flex items-center gap-2">
                <GraduationCap className="size-4" /> Mahasiswa
              </span>
            </SelectItem>
            <SelectItem value="Dosen">
              <span className="flex items-center gap-2">
                <Users className="size-4" /> Dosen
              </span>
            </SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Identitas */}
      <div className="space-y-2">
        <Label htmlFor="identitas">
          {peran === "Dosen" ? "NIP Dosen" : "NIM Mahasiswa"}
        </Label>
        <div className="relative">
          <IdCard className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            id="identitas"
            className="pl-9"
            placeholder={peran === "Dosen" ? "NIP" : "Contoh: 230104012"}
            value={identitas}
            onChange={(e) => setIdentitas(e.target.value)}
            autoComplete="username"
          />
        </div>
      </div>

      {/* Kata sandi */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label htmlFor="kataSandi">Kata Sandi</Label>
          <button
            type="button"
            className="text-xs font-medium text-emerald-700 hover:underline dark:text-emerald-400"
          >
            Lupa kata sandi?
          </button>
        </div>
        <div className="relative">
          <Lock className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            id="kataSandi"
            type="password"
            className="pl-9"
            placeholder="••••••••"
            value={kataSandi}
            onChange={(e) => setKataSandi(e.target.value)}
            autoComplete="current-password"
          />
        </div>
      </div>

      {/* Tombol masuk */}
      <Button
        type="submit"
        className={cn(
          "h-11 w-full bg-emerald-600 text-white hover:bg-emerald-700",
          "dark:bg-emerald-500 dark:text-emerald-950 dark:hover:bg-emerald-400"
        )}
        disabled={loading}
      >
        {loading ? (
          <span className="flex items-center gap-2">
            <span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
            Memproses…
          </span>
        ) : (
          <span className="flex items-center gap-2">
            <BookOpen className="size-4" />
            Masuk ke {peran === "Dosen" ? "Portal Dosen" : "Portal Mahasiswa"}
          </span>
        )}
      </Button>

      <p className="text-center text-xs text-muted-foreground">
        Gunakan akun kampus resmi. Bantuan?{" "}
        <a
          href="mailto:helpdesk@nusantara-digital.ac.id"
          className="font-medium text-emerald-700 hover:underline dark:text-emerald-400"
        >
          helpdesk@nusantara-digital.ac.id
        </a>
      </p>

      <p className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
        <User className="size-3.5" />
        Demo: peran apa pun dapat masuk tanpa verifikasi.
      </p>
    </form>
  )
}
