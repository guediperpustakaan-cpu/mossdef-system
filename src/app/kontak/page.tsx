import { ContactForm } from "@/components/contact-form";

export default function KontakPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <p className="text-sm font-bold tracking-widest text-emerald-400">HUBUNGI KAMI</p>
      <h1 className="mt-2 text-3xl font-black sm:text-4xl">Kontak M.S.F.A</h1>
      <div className="mt-10 grid gap-10 md:grid-cols-2">
        <div className="space-y-5">
          {[
            ["📍", "Alamat", "Jl. Perjuangan No. 45, Jakarta Timur"],
            ["📞", "Telepon / WhatsApp", "+62 812-3456-7890"],
            ["✉️", "Email", "info@msfa-academy.id"],
            ["🕐", "Jam Operasional", "Senin–Sabtu, 08.00–21.00 WIB"],
          ].map(([icon, title, value]) => (
            <div key={title} className="flex items-start gap-4 rounded-xl border border-zinc-800 bg-zinc-900/40 p-5">
              <span className="text-2xl">{icon}</span>
              <div>
                <p className="font-bold">{title}</p>
                <p className="mt-1 text-sm text-zinc-400">{value}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 sm:p-8">
          <h2 className="text-xl font-bold">Kirim Pesan</h2>
          <p className="mt-1 text-sm text-zinc-400">
            Pesan Anda tersimpan di sistem kami dan akan dibalas secepatnya.
          </p>
          <div className="mt-6">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
