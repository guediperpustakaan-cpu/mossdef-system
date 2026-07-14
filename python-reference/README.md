# M.S.F.A — Versi Python (Flask) + Supabase

Ini adalah versi Python dari website MOSSDEF SYSTEM & M.S.F.A, sebagai
referensi. Versi ini TIDAK berjalan di sandbox preview (yang berjalan adalah
versi Next.js), tetapi bisa Anda jalankan sendiri di komputer atau hosting
yang mendukung Python (Railway, Render, PythonAnywhere, VPS, dll).

## Struktur

```
python-reference/
├── app.py                 # Aplikasi Flask utama (routes + logika)
├── requirements.txt       # Dependensi Python
├── supabase_schema.sql    # SQL untuk membuat tabel di Supabase
├── .env.example           # Contoh konfigurasi environment
└── templates/             # Template HTML (Jinja2) — responsif dengan Tailwind CDN
    ├── base.html
    ├── index.html
    ├── daftar.html
    ├── kontak.html
    └── admin.html
```

## Langkah Setup

### 1. Siapkan Supabase
1. Buat project baru di https://supabase.com
2. Buka **SQL Editor** di dashboard Supabase
3. Jalankan seluruh isi file `supabase_schema.sql` (membuat tabel + data awal)
4. Buka **Project Settings → API**, salin:
   - `Project URL`  → jadi `SUPABASE_URL`
   - `service_role key` (atau `anon key`) → jadi `SUPABASE_KEY`

### 2. Jalankan Aplikasi
```bash
cd python-reference
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt

cp .env.example .env            # lalu isi SUPABASE_URL & SUPABASE_KEY

flask --app app run --debug     # buka http://127.0.0.1:5000
```

## Catatan Keamanan
- `service_role key` hanya boleh dipakai di server (jangan pernah di browser).
- Untuk produksi, aktifkan **Row Level Security (RLS)** di Supabase dan
  lindungi halaman `/admin` dengan login (mis. Flask-Login atau Supabase Auth).

## Alternatif: Tetap Pakai Versi Next.js + Supabase
Website Next.js yang sudah jadi juga bisa langsung memakai Supabase:
1. Di dashboard Supabase, buka **Project Settings → Database → Connection string (URI)**
2. Salin URI tersebut ke file `.env` proyek Next.js:
   `DATABASE_URL=postgresql://postgres:[PASSWORD]@db.xxxx.supabase.co:5432/postgres`
3. Jalankan `npx drizzle-kit push` untuk membuat tabel di Supabase.
Tidak ada kode yang perlu diubah — karena Supabase adalah PostgreSQL.
