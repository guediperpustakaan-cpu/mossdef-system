"use client";

import { useState, type FormEvent } from "react";

type ProgramOption = { slug: string; title: string };

export function RegistrationForm({
  programs,
  defaultProgram,
}: {
  programs: ProgramOption[];
  defaultProgram?: string;
}) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    const res = await fetch("/api/registrations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (res.ok) {
      setStatus("success");
      form.reset();
    } else {
      const body = await res.json().catch(() => ({}));
      setErrorMsg(body.error || "Gagal mengirim pendaftaran.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-8 text-center">
        <p className="text-4xl">✅</p>
        <h2 className="mt-3 text-xl font-bold text-emerald-400">Pendaftaran Berhasil!</h2>
        <p className="mt-2 text-sm text-zinc-300">
          Terima kasih telah mendaftar. Tim kami akan segera menghubungi Anda
          melalui WhatsApp atau email.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-5 rounded-full border border-emerald-500 px-6 py-2 text-sm font-bold text-emerald-400 hover:bg-emerald-500/10"
        >
          Daftarkan orang lain
        </button>
      </div>
    );
  }

  const inputCls =
    "w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-sm text-zinc-100 placeholder-zinc-500 outline-none focus:border-emerald-500";

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-sm font-semibold">Nama Lengkap *</label>
          <input name="fullName" required placeholder="Nama lengkap" className={inputCls} />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-semibold">Email *</label>
          <input name="email" type="email" required placeholder="email@contoh.com" className={inputCls} />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-semibold">No. WhatsApp *</label>
          <input name="phone" required placeholder="08xxxxxxxxxx" className={inputCls} />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-semibold">Usia *</label>
          <input name="age" type="number" min={5} max={80} required placeholder="Contoh: 17" className={inputCls} />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-semibold">Jenis Kelamin *</label>
          <select name="gender" required className={inputCls} defaultValue="">
            <option value="" disabled>Pilih…</option>
            <option value="laki-laki">Laki-laki</option>
            <option value="perempuan">Perempuan</option>
          </select>
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-semibold">Program Kelas *</label>
          <select name="programSlug" required className={inputCls} defaultValue={defaultProgram || ""}>
            <option value="" disabled>Pilih program…</option>
            {programs.map((p) => (
              <option key={p.slug} value={p.slug}>{p.title}</option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className="mb-1.5 block text-sm font-semibold">Pengalaman Bela Diri</label>
          <select name="experience" className={inputCls} defaultValue="pemula">
            <option value="pemula">Pemula (belum pernah)</option>
            <option value="menengah">Menengah (1–3 tahun)</option>
            <option value="lanjutan">Lanjutan (3+ tahun)</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className="mb-1.5 block text-sm font-semibold">Catatan (opsional)</label>
          <textarea
            name="notes"
            rows={3}
            placeholder="Riwayat cedera, pertanyaan, dsb."
            className={inputCls}
          />
        </div>
      </div>

      {status === "error" && (
        <p className="rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-2.5 text-sm text-red-400">
          {errorMsg}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full rounded-full bg-emerald-500 py-3 font-bold text-zinc-950 transition hover:bg-emerald-400 disabled:opacity-60"
      >
        {status === "loading" ? "Mengirim…" : "Kirim Pendaftaran"}
      </button>
    </form>
  );
}
