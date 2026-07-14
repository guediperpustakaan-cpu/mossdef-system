"use client";

import Link from "next/link";
import { useState } from "react";

const links = [
  { href: "/", label: "Beranda" },
  { href: "/#tentang", label: "Tentang" },
  { href: "/#program", label: "Program" },
  { href: "/#jadwal", label: "Jadwal" },
  { href: "/kontak", label: "Kontak" },
  { href: "/admin", label: "Admin" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800/80 bg-zinc-950/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-500 text-lg font-black text-zinc-950">
            M
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-black tracking-widest text-emerald-400">
              MOSSDEF SYSTEM
            </span>
            <span className="block text-[10px] font-semibold tracking-wide text-zinc-400">
              MOSLEM STREET FIGHTER ACADEMY
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-zinc-300 transition hover:text-emerald-400"
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/daftar"
            className="rounded-full bg-emerald-500 px-5 py-2 text-sm font-bold text-zinc-950 transition hover:bg-emerald-400"
          >
            Daftar Sekarang
          </Link>
        </nav>

        <button
          onClick={() => setOpen(!open)}
          className="rounded-md border border-zinc-700 p-2 text-zinc-300 md:hidden"
          aria-label="Menu"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <nav className="border-t border-zinc-800 bg-zinc-950 px-4 py-3 md:hidden">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block py-2 text-sm font-medium text-zinc-300 hover:text-emerald-400"
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/daftar"
            onClick={() => setOpen(false)}
            className="mt-2 block rounded-full bg-emerald-500 px-5 py-2 text-center text-sm font-bold text-zinc-950"
          >
            Daftar Sekarang
          </Link>
        </nav>
      )}
    </header>
  );
}
