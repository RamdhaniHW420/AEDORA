"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { AlertCircle, ArrowLeft, Clock, LogIn, LogOut, RefreshCw } from "lucide-react";
import { useAuth } from "@/lib/auth";
import { loginWebAccount } from "@/lib/api";

export default function LoginPage() {
  const router = useRouter();
  const { profile, loading, refreshProfile, signOut } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (loading || !profile) return;
    if (profile.role === "admin") router.replace("/admin");
    else if (profile.role === "teacher" && profile.approved) router.replace("/dashboard");
  }, [loading, profile, router]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr("");
    setBusy(true);
    try {
      const p = await loginWebAccount(email, password);
      await refreshProfile();
      if (p?.role === "admin") router.replace("/admin");
      else if (p?.role === "teacher" && p.approved) router.replace("/dashboard");
    } catch (ex) {
      setErr((ex as Error).message);
    } finally {
      setBusy(false);
    }
  };

  // Jika guru sudah login namun belum di-ACC admin
  if (!loading && profile?.role === "teacher" && !profile.approved) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-brand-ice via-brand-surface to-white px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md rounded-3xl border-2 border-brand-line bg-white p-8 text-center shadow-[0_20px_50px_rgba(14,72,120,0.12)]"
        >
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-lemon/30 text-amber-700">
            <Clock className="h-8 w-8" />
          </div>
          <h1 className="mt-5 text-2xl font-extrabold text-brand-deep">
            Menunggu Persetujuan Admin
          </h1>
          <p className="mt-2.5 text-sm font-medium leading-relaxed text-slate-600">
            Halo <strong className="text-brand-deep">{profile.name}</strong>,
            akun guru kamu ({profile.school}) sudah terdaftar dan sedang
            menunggu ACC dari Admin AEDORA.
          </p>
          <div className="mt-6 flex flex-col gap-3">
            <button
              type="button"
              onClick={() => void refreshProfile()}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-brand px-5 py-3 text-sm font-extrabold text-white transition hover:bg-brand-hot"
            >
              <RefreshCw className="h-4 w-4" />
              Cek Status Persetujuan
            </button>
            <button
              type="button"
              onClick={() => void signOut()}
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-brand-line bg-white px-5 py-3 text-sm font-bold text-brand-deep transition hover:bg-brand-surface"
            >
              <LogOut className="h-4 w-4" />
              Keluar
            </button>
          </div>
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
        className="relative z-10 w-full max-w-md"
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
              Masuk Portal AEDORA
            </h1>
            <p className="mt-1 text-sm font-medium text-slate-500">
              Untuk Guru Pembina &amp; Admin Pusat
            </p>
          </div>

          {!loading && profile?.role === "student" ? (
            <div className="mt-5 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm font-semibold text-amber-800">
              Akun ini adalah akun <strong>Siswa</strong>. Silakan login melalui
              aplikasi mobile AEDORA, atau keluar untuk masuk sebagai Guru/Admin.
              <button
                type="button"
                onClick={() => void signOut()}
                className="mt-3 block w-full rounded-xl bg-amber-600 py-2 text-xs font-extrabold uppercase text-white"
              >
                Keluar Akun Siswa
              </button>
            </div>
          ) : null}

          <form onSubmit={onSubmit} className="mt-6 space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-brand-deep">
                Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="guru@sekolah.sch.id"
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
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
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
              <LogIn className="h-4 w-4" />
              {busy ? "Memproses..." : "Masuk"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm font-medium text-slate-600">
            Belum punya akun?{" "}
            <Link
              href="/register"
              className="font-extrabold text-brand underline-offset-4 hover:underline"
            >
              Daftar Guru / Admin
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
