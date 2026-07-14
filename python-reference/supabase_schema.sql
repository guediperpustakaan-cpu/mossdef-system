-- Jalankan file ini di Supabase SQL Editor
-- Membuat tabel + data awal untuk website M.S.F.A

create table if not exists programs (
  id bigint generated always as identity primary key,
  slug varchar(100) not null unique,
  title varchar(150) not null,
  description text not null,
  age_group varchar(100) not null,
  icon varchar(16) not null default '🥋',
  sort_order int not null default 0
);

create table if not exists schedules (
  id bigint generated always as identity primary key,
  day varchar(20) not null,
  time_range varchar(50) not null,
  program_title varchar(150) not null,
  location varchar(150) not null,
  coach varchar(100) not null,
  sort_order int not null default 0
);

create table if not exists registrations (
  id bigint generated always as identity primary key,
  full_name varchar(150) not null,
  email varchar(150) not null,
  phone varchar(30) not null,
  age int not null,
  gender varchar(20) not null,
  program_slug varchar(100) not null,
  experience varchar(30) not null default 'pemula',
  notes text,
  status varchar(20) not null default 'baru',
  created_at timestamptz not null default now()
);

create table if not exists contact_messages (
  id bigint generated always as identity primary key,
  name varchar(150) not null,
  email varchar(150) not null,
  subject varchar(200) not null,
  message text not null,
  created_at timestamptz not null default now()
);

create table if not exists testimonials (
  id bigint generated always as identity primary key,
  name varchar(150) not null,
  role varchar(150) not null,
  quote text not null,
  sort_order int not null default 0
);

-- Data awal
insert into programs (slug, title, description, age_group, icon, sort_order) values
('kids-warrior', 'Kids Warrior', 'Kelas dasar bela diri untuk anak: motorik, keberanian, disiplin, dan adab.', 'Usia 5–12 tahun', '🧒', 1),
('junior-fighter', 'Junior Fighter', 'Teknik dasar striking, kuda-kuda, dan pertahanan diri untuk remaja.', 'Usia 13–17 tahun', '🥋', 2),
('mossdef-core', 'MOSSDEF Core System', 'Program inti self-defense jalanan: teknik praktis menghadapi serangan nyata.', 'Usia 18–45 tahun', '🥊', 3),
('muslimah-defense', 'Muslimah Self-Defense', 'Kelas khusus muslimah dengan instruktur perempuan.', 'Muslimah semua usia', '🛡️', 4),
('street-conditioning', 'Street Conditioning', 'Latihan fisik intensif: kekuatan, stamina, dan daya tahan tubuh.', 'Usia 15+ tahun', '💪', 5),
('private-class', 'Kelas Privat', 'Sesi latihan pribadi 1-on-1 dengan instruktur senior.', 'Semua usia', '🎯', 6)
on conflict (slug) do nothing;

insert into schedules (day, time_range, program_title, location, coach, sort_order) values
('Senin', '16.00–17.30', 'Kids Warrior', 'Dojo Utama M.S.F.A', 'Coach Rizky', 1),
('Senin', '19.30–21.00', 'MOSSDEF Core System', 'Dojo Utama M.S.F.A', 'Ust. Ahmad Fauzi', 2),
('Rabu', '16.00–17.30', 'Junior Fighter', 'Dojo Utama M.S.F.A', 'Coach Rizky', 3),
('Rabu', '19.30–21.00', 'Street Conditioning', 'Lapangan Outdoor', 'Coach Rizky', 4),
('Jumat', '16.00–17.30', 'Muslimah Self-Defense', 'Aula Khusus Muslimah', 'Coach Fatimah', 5),
('Sabtu', '08.00–09.30', 'Kids Warrior', 'Dojo Utama M.S.F.A', 'Coach Fatimah', 6),
('Sabtu', '10.00–12.00', 'MOSSDEF Core System', 'Dojo Utama M.S.F.A', 'Ust. Ahmad Fauzi', 7),
('Ahad', '07.00–09.00', 'Latihan Gabungan & Sparring', 'Lapangan Outdoor', 'Semua Instruktur', 8);

insert into testimonials (name, role, quote, sort_order) values
('Budi Santoso', 'Anggota MOSSDEF Core, 2 tahun', 'Bukan sekadar belajar bela diri — di sini saya belajar disiplin dan tanggung jawab.', 1),
('Siti Nurhaliza', 'Anggota Kelas Muslimah', 'Instruktur perempuan, suasana nyaman, tekniknya benar-benar praktis.', 2),
('Rangga Pratama', 'Orang tua anggota Kids Warrior', 'Anak saya jadi lebih berani dan disiplin. Pelatihnya sabar dan menanamkan adab.', 3);
