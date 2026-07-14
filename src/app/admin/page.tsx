import { desc, asc } from "drizzle-orm";
import { db } from "@/db";
import { contactMessages, programs, registrations } from "@/db/schema";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const [regs, msgs, programList] = await Promise.all([
    db.select().from(registrations).orderBy(desc(registrations.createdAt)),
    db.select().from(contactMessages).orderBy(desc(contactMessages.createdAt)),
    db.select().from(programs).orderBy(asc(programs.sortOrder)),
  ]);

  const programMap = new Map(programList.map((p) => [p.slug, p.title]));
  const fmt = (d: Date) =>
    new Intl.DateTimeFormat("id-ID", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(d);

  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <p className="text-sm font-bold tracking-widest text-emerald-400">DASBOR ADMIN</p>
      <h1 className="mt-2 text-3xl font-black sm:text-4xl">Data Masuk</h1>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {[
          ["Total Pendaftar", regs.length, "📝"],
          ["Pesan Masuk", msgs.length, "📩"],
          ["Program Aktif", programList.length, "🥋"],
        ].map(([label, num, icon]) => (
          <div key={String(label)} className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6">
            <p className="text-3xl">{icon}</p>
            <p className="mt-2 text-3xl font-black text-emerald-400">{num}</p>
            <p className="text-sm text-zinc-400">{label}</p>
          </div>
        ))}
      </div>

      <h2 className="mt-14 text-2xl font-bold">📝 Pendaftar Terbaru</h2>
      {regs.length === 0 ? (
        <p className="mt-4 rounded-xl border border-zinc-800 bg-zinc-900/40 p-6 text-sm text-zinc-400">
          Belum ada pendaftar.
        </p>
      ) : (
        <div className="mt-4 overflow-x-auto rounded-2xl border border-zinc-800">
          <table className="w-full min-w-[800px] text-left text-sm">
            <thead className="bg-zinc-900 text-xs uppercase tracking-wider text-zinc-400">
              <tr>
                <th className="px-4 py-3">Nama</th>
                <th className="px-4 py-3">Kontak</th>
                <th className="px-4 py-3">Usia</th>
                <th className="px-4 py-3">Gender</th>
                <th className="px-4 py-3">Program</th>
                <th className="px-4 py-3">Pengalaman</th>
                <th className="px-4 py-3">Waktu Daftar</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800">
              {regs.map((r) => (
                <tr key={r.id} className="hover:bg-zinc-900/60">
                  <td className="px-4 py-3 font-semibold">{r.fullName}</td>
                  <td className="px-4 py-3 text-zinc-400">
                    <span className="block">{r.email}</span>
                    <span className="block text-xs">{r.phone}</span>
                  </td>
                  <td className="px-4 py-3">{r.age}</td>
                  <td className="px-4 py-3 capitalize">{r.gender}</td>
                  <td className="px-4 py-3 text-emerald-400">
                    {programMap.get(r.programSlug) ?? r.programSlug}
                  </td>
                  <td className="px-4 py-3 capitalize">{r.experience}</td>
                  <td className="px-4 py-3 text-zinc-400">{fmt(r.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <h2 className="mt-14 text-2xl font-bold">📩 Pesan Kontak</h2>
      {msgs.length === 0 ? (
        <p className="mt-4 rounded-xl border border-zinc-800 bg-zinc-900/40 p-6 text-sm text-zinc-400">
          Belum ada pesan masuk.
        </p>
      ) : (
        <div className="mt-4 space-y-4">
          {msgs.map((m) => (
            <div key={m.id} className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-bold">
                  {m.name} <span className="font-normal text-zinc-500">({m.email})</span>
                </p>
                <p className="text-xs text-zinc-500">{fmt(m.createdAt)}</p>
              </div>
              <p className="mt-1 text-sm font-semibold text-emerald-400">{m.subject}</p>
              <p className="mt-2 text-sm text-zinc-300">{m.message}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
