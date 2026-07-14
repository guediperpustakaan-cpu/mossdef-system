import { asc } from "drizzle-orm";
import { db } from "@/db";
import { programs } from "@/db/schema";
import { RegistrationForm } from "@/components/registration-form";

export const dynamic = "force-dynamic";

export default async function DaftarPage({
  searchParams,
}: {
  searchParams: Promise<{ program?: string }>;
}) {
  const { program } = await searchParams;
  const programList = await db
    .select({ slug: programs.slug, title: programs.title })
    .from(programs)
    .orderBy(asc(programs.sortOrder));

  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <p className="text-sm font-bold tracking-widest text-emerald-400">PENDAFTARAN ONLINE</p>
      <h1 className="mt-2 text-3xl font-black sm:text-4xl">Formulir Anggota Baru</h1>
      <p className="mt-3 text-zinc-400">
        Isi formulir di bawah ini. Data Anda tersimpan aman di database kami
        dan tim M.S.F.A akan menghubungi Anda dalam 1×24 jam.
      </p>
      <div className="mt-10 rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 sm:p-8">
        <RegistrationForm programs={programList} defaultProgram={program} />
      </div>
    </div>
  );
}
