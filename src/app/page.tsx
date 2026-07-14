import Link from "next/link";
import { asc } from "drizzle-orm";
import { db } from "@/db";
import { programs, schedules, testimonials } from "@/db/schema";

export const dynamic = "force-dynamic";

const instructors = [
  {
    name: "Ust. Ahmad Fauzi",
    role: "Founder & Head Coach MOSSDEF",
    desc: "20+ tahun pengalaman bela diri jalanan praktis & pembinaan karakter.",
    icon: "🥋",
  },
  {
    name: "Coach Rizky Ramadhan",
    role: "Instruktur Striking & Grappling",
    desc: "Spesialis teknik pukulan, tendangan, dan pertahanan bawah.",
    icon: "🥊",
  },
  {
    name: "Coach Fatimah Azzahra",
    role: "Instruktur Kelas Muslimah",
    desc: "Fokus self-defense praktis untuk muslimah dan remaja putri.",
    icon: "🛡️",
  },
];

export default async function HomePage() {
  const [programList, scheduleList, testimonialList] = await Promise.all([
    db.select().from(programs).orderBy(asc(programs.sortOrder)),
    db.select().from(schedules).orderBy(asc(schedules.sortOrder)),
    db.select().from(testimonials).orderBy(asc(testimonials.sortOrder)),
  ]);

  return (
    <div>
      {/* HERO */}
      <section
        className="relative flex min-h-[85vh] items-center bg-cover bg-center"
        style={{ backgroundImage: "url('/images/hero.jpg')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950/95 via-zinc-950/70 to-zinc-950/40" />
        <div className="relative mx-auto w-full max-w-6xl px-4 py-24">
          <p className="inline-block rounded-full border border-emerald-500/50 bg-emerald-500/10 px-4 py-1 text-xs font-bold tracking-widest text-emerald-400">
            KUAT • DISIPLIN • BERAKHLAK
          </p>
          <h1 className="mt-6 max-w-3xl text-4xl font-black leading-tight sm:text-6xl">
            MOSSDEF SYSTEM
            <span className="block text-emerald-400">
              Moslem Street Fighter Academy
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-zinc-300">
            Akademi bela diri praktis yang memadukan teknik pertahanan diri
            jalanan (street self-defense) dengan pembinaan fisik, mental, dan
            akhlak islami.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/daftar"
              className="rounded-full bg-emerald-500 px-8 py-3 font-bold text-zinc-950 transition hover:bg-emerald-400"
            >
              Daftar Anggota Baru
            </Link>
            <Link
              href="/#program"
              className="rounded-full border border-zinc-600 px-8 py-3 font-bold text-zinc-200 transition hover:border-emerald-400 hover:text-emerald-400"
            >
              Lihat Program
            </Link>
          </div>
          <div className="mt-12 grid max-w-lg grid-cols-3 gap-4 text-center">
            {[
              ["500+", "Anggota Aktif"],
              ["12", "Instruktur"],
              ["8+", "Tahun Berdiri"],
            ].map(([num, label]) => (
              <div key={label} className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-4">
                <p className="text-2xl font-black text-emerald-400">{num}</p>
                <p className="text-xs text-zinc-400">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TENTANG */}
      <section id="tentang" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <img
            src="/images/about.jpg"
            alt="Latihan di M.S.F.A"
            className="h-full w-full rounded-2xl border border-zinc-800 object-cover"
          />
          <div>
            <p className="text-sm font-bold tracking-widest text-emerald-400">TENTANG KAMI</p>
            <h2 className="mt-2 text-3xl font-black sm:text-4xl">
              Bela Diri Praktis, Karakter Islami
            </h2>
            <p className="mt-4 text-zinc-400">
              MOSSDEF SYSTEM (Moslem Self Defense System) adalah metode bela
              diri praktis yang dirancang untuk situasi nyata di jalanan.
              Melalui Moslem Street Fighter Academy (M.S.F.A), kami membina
              anggota dari berbagai usia agar mampu melindungi diri, keluarga,
              dan lingkungan — dengan tetap menjunjung adab dan akhlak.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Teknik self-defense realistis untuk situasi jalanan",
                "Pembinaan fisik: stamina, kekuatan, dan kelenturan",
                "Pembinaan mental: keberanian, disiplin, dan ketenangan",
                "Pembinaan ruhiyah: adab, akhlak, dan ukhuwah",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-zinc-300">
                  <span className="mt-1 text-emerald-400">✔</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* PROGRAM */}
      <section id="program" className="scroll-mt-20 border-y border-zinc-800 bg-zinc-900/40 py-20">
        <div className="mx-auto max-w-6xl px-4">
          <p className="text-center text-sm font-bold tracking-widest text-emerald-400">PROGRAM LATIHAN</p>
          <h2 className="mt-2 text-center text-3xl font-black sm:text-4xl">Pilih Kelas Sesuai Kebutuhanmu</h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {programList.map((p) => (
              <div
                key={p.id}
                className="group rounded-2xl border border-zinc-800 bg-zinc-950 p-6 transition hover:border-emerald-500/60"
              >
                <span className="text-4xl">{p.icon}</span>
                <h3 className="mt-4 text-xl font-bold group-hover:text-emerald-400">{p.title}</h3>
                <p className="mt-1 text-xs font-semibold text-emerald-500">{p.ageGroup}</p>
                <p className="mt-3 text-sm text-zinc-400">{p.description}</p>
                <Link
                  href={`/daftar?program=${p.slug}`}
                  className="mt-5 inline-block text-sm font-bold text-emerald-400 hover:underline"
                >
                  Daftar kelas ini →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* JADWAL */}
      <section id="jadwal" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20">
        <p className="text-center text-sm font-bold tracking-widest text-emerald-400">JADWAL LATIHAN</p>
        <h2 className="mt-2 text-center text-3xl font-black sm:text-4xl">Jadwal Mingguan</h2>
        <div className="mt-10 overflow-x-auto rounded-2xl border border-zinc-800">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-zinc-900 text-xs uppercase tracking-wider text-zinc-400">
              <tr>
                <th className="px-5 py-4">Hari</th>
                <th className="px-5 py-4">Waktu</th>
                <th className="px-5 py-4">Kelas</th>
                <th className="px-5 py-4">Lokasi</th>
                <th className="px-5 py-4">Pelatih</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800">
              {scheduleList.map((s) => (
                <tr key={s.id} className="transition hover:bg-zinc-900/60">
                  <td className="px-5 py-4 font-semibold text-emerald-400">{s.day}</td>
                  <td className="px-5 py-4 text-zinc-300">{s.timeRange}</td>
                  <td className="px-5 py-4 font-medium">{s.programTitle}</td>
                  <td className="px-5 py-4 text-zinc-400">{s.location}</td>
                  <td className="px-5 py-4 text-zinc-400">{s.coach}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* INSTRUKTUR */}
      <section className="border-y border-zinc-800 bg-zinc-900/40 py-20">
        <div className="mx-auto max-w-6xl px-4">
          <p className="text-center text-sm font-bold tracking-widest text-emerald-400">INSTRUKTUR</p>
          <h2 className="mt-2 text-center text-3xl font-black sm:text-4xl">Tim Pelatih Kami</h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {instructors.map((i) => (
              <div key={i.name} className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6 text-center">
                <span className="text-5xl">{i.icon}</span>
                <h3 className="mt-4 text-lg font-bold">{i.name}</h3>
                <p className="text-xs font-semibold text-emerald-500">{i.role}</p>
                <p className="mt-3 text-sm text-zinc-400">{i.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONI */}
      <section className="mx-auto max-w-6xl px-4 py-20">
        <p className="text-center text-sm font-bold tracking-widest text-emerald-400">TESTIMONI</p>
        <h2 className="mt-2 text-center text-3xl font-black sm:text-4xl">Kata Anggota Kami</h2>
        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {testimonialList.map((t) => (
            <figure key={t.id} className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6">
              <p className="text-emerald-400">★★★★★</p>
              <blockquote className="mt-3 text-sm text-zinc-300">“{t.quote}”</blockquote>
              <figcaption className="mt-4">
                <p className="font-bold">{t.name}</p>
                <p className="text-xs text-zinc-500">{t.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-zinc-800 bg-gradient-to-r from-emerald-950 via-zinc-950 to-zinc-950 py-16">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 text-center">
          <h2 className="text-3xl font-black sm:text-4xl">
            Siap Menjadi Pribadi yang Lebih Kuat?
          </h2>
          <p className="max-w-xl text-zinc-400">
            Kelas percobaan pertama <span className="font-bold text-emerald-400">GRATIS</span>.
            Daftar online sekarang dan tim kami akan menghubungi Anda.
          </p>
          <Link
            href="/daftar"
            className="rounded-full bg-emerald-500 px-10 py-3 font-bold text-zinc-950 transition hover:bg-emerald-400"
          >
            Daftar Sekarang — Gratis Trial
          </Link>
        </div>
      </section>
    </div>
  );
}
