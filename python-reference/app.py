"""
MOSSDEF SYSTEM & M.S.F.A — Website versi Python (Flask) + Supabase
==================================================================
Jalankan:  flask --app app run --debug
Dokumentasi setup lengkap ada di README.md
"""

import os

from dotenv import load_dotenv
from flask import Flask, flash, redirect, render_template, request, url_for
from supabase import Client, create_client

load_dotenv()

SUPABASE_URL = os.environ["SUPABASE_URL"]
SUPABASE_KEY = os.environ["SUPABASE_KEY"]

supabase: Client = create_client(SUPABASE_URL, SUPABASE_KEY)

app = Flask(__name__)
app.secret_key = os.environ.get("FLASK_SECRET_KEY", "dev-secret")


# ---------------------------------------------------------------------------
# Halaman publik
# ---------------------------------------------------------------------------

@app.route("/")
def index():
    """Beranda: program, jadwal, dan testimoni diambil dinamis dari Supabase."""
    programs = (
        supabase.table("programs").select("*").order("sort_order").execute().data
    )
    schedules = (
        supabase.table("schedules").select("*").order("sort_order").execute().data
    )
    testimonials = (
        supabase.table("testimonials").select("*").order("sort_order").execute().data
    )
    return render_template(
        "index.html",
        programs=programs,
        schedules=schedules,
        testimonials=testimonials,
    )


@app.route("/daftar", methods=["GET", "POST"])
def daftar():
    """Formulir pendaftaran anggota baru -> tabel `registrations`."""
    programs = (
        supabase.table("programs")
        .select("slug,title")
        .order("sort_order")
        .execute()
        .data
    )

    if request.method == "POST":
        form = request.form
        required = ["full_name", "email", "phone", "age", "gender", "program_slug"]
        if not all(form.get(f) for f in required):
            flash("Semua kolom wajib diisi.", "error")
            return render_template("daftar.html", programs=programs), 400

        try:
            age = int(form["age"])
            if not 5 <= age <= 80:
                raise ValueError
        except ValueError:
            flash("Usia harus antara 5 dan 80 tahun.", "error")
            return render_template("daftar.html", programs=programs), 400

        supabase.table("registrations").insert(
            {
                "full_name": form["full_name"].strip(),
                "email": form["email"].strip(),
                "phone": form["phone"].strip(),
                "age": age,
                "gender": form["gender"],
                "program_slug": form["program_slug"],
                "experience": form.get("experience", "pemula"),
                "notes": form.get("notes") or None,
            }
        ).execute()

        flash("Pendaftaran berhasil! Tim kami akan segera menghubungi Anda.", "success")
        return redirect(url_for("daftar"))

    return render_template(
        "daftar.html",
        programs=programs,
        default_program=request.args.get("program", ""),
    )


@app.route("/kontak", methods=["GET", "POST"])
def kontak():
    """Formulir kontak -> tabel `contact_messages`."""
    if request.method == "POST":
        form = request.form
        if not all(form.get(f) for f in ["name", "email", "subject", "message"]):
            flash("Semua kolom wajib diisi.", "error")
            return render_template("kontak.html"), 400

        supabase.table("contact_messages").insert(
            {
                "name": form["name"].strip(),
                "email": form["email"].strip(),
                "subject": form["subject"].strip(),
                "message": form["message"].strip(),
            }
        ).execute()

        flash("Pesan terkirim! Kami akan segera membalas.", "success")
        return redirect(url_for("kontak"))

    return render_template("kontak.html")


# ---------------------------------------------------------------------------
# Admin (untuk produksi: lindungi dengan login!)
# ---------------------------------------------------------------------------

@app.route("/admin")
def admin():
    registrations = (
        supabase.table("registrations")
        .select("*")
        .order("created_at", desc=True)
        .execute()
        .data
    )
    messages = (
        supabase.table("contact_messages")
        .select("*")
        .order("created_at", desc=True)
        .execute()
        .data
    )
    programs = supabase.table("programs").select("slug,title").execute().data
    program_map = {p["slug"]: p["title"] for p in programs}

    return render_template(
        "admin.html",
        registrations=registrations,
        messages=messages,
        program_map=program_map,
        program_count=len(programs),
    )


if __name__ == "__main__":
    app.run(debug=True)
