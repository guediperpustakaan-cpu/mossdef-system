import { NextResponse } from "next/server";
import { desc } from "drizzle-orm";
import { db } from "@/db";
import { registrations } from "@/db/schema";

export async function GET() {
  const rows = await db
    .select()
    .from(registrations)
    .orderBy(desc(registrations.createdAt));
  return NextResponse.json(rows);
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { fullName, email, phone, age, gender, programSlug, experience, notes } = body;

    if (!fullName || !email || !phone || !age || !gender || !programSlug) {
      return NextResponse.json(
        { error: "Semua kolom wajib diisi." },
        { status: 400 }
      );
    }

    const parsedAge = Number(age);
    if (!Number.isFinite(parsedAge) || parsedAge < 5 || parsedAge > 80) {
      return NextResponse.json(
        { error: "Usia harus antara 5 dan 80 tahun." },
        { status: 400 }
      );
    }

    const [row] = await db
      .insert(registrations)
      .values({
        fullName: String(fullName).trim(),
        email: String(email).trim(),
        phone: String(phone).trim(),
        age: parsedAge,
        gender: String(gender),
        programSlug: String(programSlug),
        experience: String(experience || "pemula"),
        notes: notes ? String(notes) : null,
      })
      .returning();

    return NextResponse.json(row, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Terjadi kesalahan server." },
      { status: 500 }
    );
  }
}
