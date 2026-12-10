"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { AlertCircle, ArrowLeft, CheckCircle2, GraduationCap, Shield, UserPlus } from "lucide-react";
import { registerWebAccount } from "@/lib/api";
import { useAuth } from "@/lib/auth";

export default function RegisterPage() {
  const router = useRouter();
  const { refreshProfile } = useAuth();
  const [role, setRole] = useState<"teacher" | "admin">("teacher");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [school, setSchool] = useState("");
  const [adminCode, setAdminCode] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [doneTeacher, setDoneTeacher] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr("");
    setBusy(true);
    try {
      const profile = await registerWebAccount({
        role,
        name,
        email,
        password,
        school,
        adminCode,
      });
      await refreshProfile();
      if (profile.role === "admin") {
        router.replace("/admin");
      } else {
        setDoneTeacher(true);
      }
    } catch (ex) {
      setErr((ex as Error).message);
    } finally {
      setBusy(false);
    }
  };

  if (doneTeacher) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-brand-ice via-brand-surface to-white px-4 py-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md rounded-3xl border-2 border-brand-line bg-white p-8 text-center shadow-[0_20px_50px_rgba(14,72,120,0.12)]"
        >
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-leaf/15 text-brand-leaf">
            <CheckCircle2 className="h-9 w-9" />
          </div>
          <h1 className="mt-5 text-2xl font-extrabold text-brand-deep">
            Pendaftaran Guru Berhasil!
          </h1>
          <p className="mt-2.5 text-sm font-medium leading-relaxed text-slate-600">
            Akun guru kamu sudah masuk ke daftar persetujuan. Setelah{" "}
            <strong className="text-brand-deep">Admin menyetujui (ACC)</strong>,
            kamu bisa langsung login, membuat kelas, dan membagikan kode kelas
            ke siswa.
          </p>
          <Link
            href="/login"
            className="mt-6 inline-flex w-full items-center justify-center rounded-2xl bg-brand px-6 py-3.5 text-sm font-extrabold uppercase tracking-wide text-white transition hover:bg-brand-hot"
          >
            Ke Halaman Masuk
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-b from-brand-ice via-brand-surface to-white px-4 py-12">
      <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-brand-sky/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-brand/15 blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
        className="relative z-10 w-full max-w-lg"
      >
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-line bg-white px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-brand-deep shadow-sm transition hover:bg-brand-surface"
        >
          <ArrowLeft className="h-4 w-4 text-brand" />
          Kembali ke Beranda
        </Link>

        <div className="rounded-3xl border-2 border-brand-line bg-white p-8 shadow-[0_20px_50px_rgba(14,72,120,0.12)]">
          <div className="flex flex-col items-center text-center">
            <Image
              src="/assets/logo.png"
              alt="AEDORA"
              width={150}
              height={64}
              className="h-12 w-auto"
            />
            <h1 className="mt-4 text-2xl font-extrabold text-brand-deep">
              Daftar Akun Portal Web
            </h1>
            <p className="mt-1 text-sm font-medium text-slate-500">
              Pilih peran Guru (perlu ACC Admin) atau Admin Pusat
            </p>
          </div>

          {/* Pilihan Peran */}
          <div className="mt-6 grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setRole("teacher")}
              className={`flex items-center justify-center gap-2 rounded-2xl border-2 py-3 text-sm font-extrabold transition ${
                role === "teacher"
                  ? "border-brand bg-brand-ice text-brand-hot"
                  : "border-brand-line/60 bg-white text-slate-500 hover:bg-brand-surface"
              }`}
            >
              <GraduationCap className="h-5 w-5" />
              Akun Guru
            </button>
            <button
              type="button"
              onClick={() => setRole("admin")}
              className={`flex items-center justify-center gap-2 rounded-2xl border-2 py-3 text-sm font-extrabold transition ${
                role === "admin"
                  ? "border-brand bg-brand-ice text-brand-hot"
                  : "border-brand-line/60 bg-white text-slate-500 hover:bg-brand-surface"
              }`}
            >
              <Shield className="h-5 w-5" />
              Akun Admin
            </button>
          </div>

          <form onSubmit={onSubmit} className="mt-6 space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-brand-deep">
                Nama Lengkap
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={role === "teacher" ? "Ibu Siti Rahmawati, S.Pd" : "Admin AEDORA"}
                className="w-full rounded-2xl border border-brand-line bg-brand-surface/40 px-4 py-3 text-sm font-semibold text-brand-deep outline-none transition focus:border-brand focus:bg-white focus:ring-2 focus:ring-brand/20"
              />
            </div>

            {role === "teacher" ? (
              <div>
                <label className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-brand-deep">
                  Nama Sekolah
                </label>
                <input
                  type="text"
                  required
                  value={school}
                  onChange={(e) => setSchool(e.target.value)}
                  placeholder="SMP Muhammadiyah PK"
                  className="w-full rounded-2xl border border-brand-line bg-brand-surface/40 px-4 py-3 text-sm font-semibold text-brand-deep outline-none transition focus:border-brand focus:bg-white focus:ring-2 focus:ring-brand/20"
                />
              </div>
            ) : (
              <div>
                <label className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-brand-deep">
                  Kode Akses Admin
                </label>
                <input
                  type="password"
                  required
                  value={adminCode}
                  onChange={(e) => setAdminCode(e.target.value)}
                  placeholder="Masukkan kode akses admin"
                  className="w-full rounded-2xl border border-brand-line bg-brand-surface/40 px-4 py-3 text-sm font-semibold text-brand-deep outline-none transition focus:border-brand focus:bg-white focus:ring-2 focus:ring-brand/20"
                />
              </div>
            )}

            <div>
              <label className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-brand-deep">
                Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email@sekolah.sch.id"
                className="w-full rounded-2xl border border-brand-line bg-brand-surface/40 px-4 py-3 text-sm font-semibold text-brand-deep outline-none transition focus:border-brand focus:bg-white focus:ring-2 focus:ring-brand/20"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-brand-deep">
                Kata Sandi
              </label>
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimal 6 karakter"
                className="w-full rounded-2xl border border-brand-line bg-brand-surface/40 px-4 py-3 text-sm font-semibold text-brand-deep outline-none transition focus:border-brand focus:bg-white focus:ring-2 focus:ring-brand/20"
              />
            </div>

            {err ? (
              <div className="flex items-start gap-2.5 rounded-2xl border border-red-200 bg-red-50 p-3.5 text-sm font-semibold text-red-700">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{err}</span>
              </div>
            ) : null}

            <button
              type="submit"
              disabled={busy}
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-brand px-6 py-3.5 text-sm font-extrabold uppercase tracking-wide text-white shadow-[0_12px_24px_rgba(22,119,200,0.3)] transition hover:bg-brand-hot disabled:opacity-60"
            >
              <UserPlus className="h-4 w-4" />
              {busy
                ? "Mendaftarkan..."
                : role === "teacher"
                  ? "Ajukan Akun Guru"
                  : "Daftar Sebagai Admin"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm font-medium text-slate-600">
            Sudah punya akun?{" "}
            <Link
              href="/login"
              className="font-extrabold text-brand underline-offset-4 hover:underline"
            >
              Masuk di sini
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
