import {
  integer,
  pgTable,
  serial,
  text,
  timestamp,
  varchar,
} from "drizzle-orm/pg-core";

// Program latihan (kelas) — dinamis, dikelola lewat database
export const programs = pgTable("programs", {
  id: serial("id").primaryKey(),
  slug: varchar("slug", { length: 100 }).notNull().unique(),
  title: varchar("title", { length: 150 }).notNull(),
  description: text("description").notNull(),
  ageGroup: varchar("age_group", { length: 100 }).notNull(),
  icon: varchar("icon", { length: 16 }).notNull().default("🥋"),
  sortOrder: integer("sort_order").notNull().default(0),
});

// Jadwal latihan
export const schedules = pgTable("schedules", {
  id: serial("id").primaryKey(),
  day: varchar("day", { length: 20 }).notNull(),
  timeRange: varchar("time_range", { length: 50 }).notNull(),
  programTitle: varchar("program_title", { length: 150 }).notNull(),
  location: varchar("location", { length: 150 }).notNull(),
  coach: varchar("coach", { length: 100 }).notNull(),
  sortOrder: integer("sort_order").notNull().default(0),
});

// Pendaftaran anggota baru
export const registrations = pgTable("registrations", {
  id: serial("id").primaryKey(),
  fullName: varchar("full_name", { length: 150 }).notNull(),
  email: varchar("email", { length: 150 }).notNull(),
  phone: varchar("phone", { length: 30 }).notNull(),
  age: integer("age").notNull(),
  gender: varchar("gender", { length: 20 }).notNull(),
  programSlug: varchar("program_slug", { length: 100 }).notNull(),
  experience: varchar("experience", { length: 30 }).notNull().default("pemula"),
  notes: text("notes"),
  status: varchar("status", { length: 20 }).notNull().default("baru"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// Pesan dari formulir kontak
export const contactMessages = pgTable("contact_messages", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 150 }).notNull(),
  email: varchar("email", { length: 150 }).notNull(),
  subject: varchar("subject", { length: 200 }).notNull(),
  message: text("message").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// Testimoni anggota
export const testimonials = pgTable("testimonials", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 150 }).notNull(),
  role: varchar("role", { length: 150 }).notNull(),
  quote: text("quote").notNull(),
  sortOrder: integer("sort_order").notNull().default(0),
});
