"use client";

import { useState, type FormEvent } from "react";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (res.ok) {
      setStatus("success");
      form.reset();
    } else {
      const body = await res.json().catch(() => ({}));
      setErrorMsg(body.error || "Gagal mengirim pesan.");
      setStatus("error");
    }
  }

  const inputCls =
    "w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-sm text-zinc-100 placeholder-zinc-500 outline-none focus:border-emerald-500";

  if (status === "success") {
    return (
      <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-6 text-center">
        <p className="text-3xl">📨</p>
        <p className="mt-2 font-bold text-emerald-400">Pesan terkirim!</p>
        <p className="mt-1 text-sm text-zinc-300">Terima kasih, kami akan segera membalas.</p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-4 text-sm font-bold text-emerald-400 hover:underline"
        >
          Kirim pesan lain
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <input name="name" required placeholder="Nama Anda" className={inputCls} />
      <input name="email" type="email" required placeholder="Email Anda" className={inputCls} />
      <input name="subject" required placeholder="Subjek" className={inputCls} />
      <textarea name="message" rows={4} required placeholder="Tulis pesan Anda…" className={inputCls} />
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
        {status === "loading" ? "Mengirim…" : "Kirim Pesan"}
      </button>
    </form>
  );
}
