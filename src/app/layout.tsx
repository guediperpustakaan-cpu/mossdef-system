import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import "./globals.css";
import { Navbar } from "@/components/navbar";

export const metadata: Metadata = {
  title: "MOSSDEF SYSTEM & M.S.F.A — Moslem Street Fighter Academy",
  description:
    "Akademi bela diri MOSSDEF SYSTEM & Moslem Street Fighter Academy (M.S.F.A). Latihan self-defense, disiplin, dan akhlak. Daftar online sekarang.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id">
      <body className="bg-zinc-950 text-zinc-100 antialiased">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <footer className="border-t border-zinc-800 bg-zinc-950">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-3">
            <div>
              <p className="text-lg font-black tracking-wide text-emerald-400">
                MOSSDEF SYSTEM
              </p>
              <p className="mt-1 text-sm font-semibold text-zinc-300">
                Moslem Street Fighter Academy (M.S.F.A)
              </p>
              <p className="mt-3 text-sm text-zinc-500">
                Membentuk pribadi kuat, disiplin, dan berakhlak melalui seni
                bela diri praktis.
              </p>
            </div>
            <div className="text-sm">
              <p className="font-semibold text-zinc-200">Navigasi</p>
              <ul className="mt-3 space-y-2 text-zinc-400">
                <li><Link href="/" className="hover:text-emerald-400">Beranda</Link></li>
                <li><Link href="/#program" className="hover:text-emerald-400">Program</Link></li>
                <li><Link href="/#jadwal" className="hover:text-emerald-400">Jadwal</Link></li>
                <li><Link href="/daftar" className="hover:text-emerald-400">Pendaftaran</Link></li>
                <li><Link href="/kontak" className="hover:text-emerald-400">Kontak</Link></li>
              </ul>
            </div>
            <div className="text-sm">
              <p className="font-semibold text-zinc-200">Kontak</p>
              <ul className="mt-3 space-y-2 text-zinc-400">
                <li>📍 Jl. Perjuangan No. 45, Jakarta</li>
                <li>📞 +62 812-3456-7890</li>
                <li>✉️ info@msfa-academy.id</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-zinc-900 py-4 text-center text-xs text-zinc-600">
            © {new Date().getFullYear()} MOSSDEF SYSTEM & M.S.F.A. Semua hak dilindungi.
          </div>
        </footer>
      </body>
    </html>
  );
}
