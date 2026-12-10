"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FadeUp } from "@/components/Reveal";

const STEPS = [
  {
    num: "01",
    title: "Guru Mendaftar & Di-ACC Admin",
    desc: "Guru mendaftar melalui portal web AEDORA. Admin memverifikasi dan menyetujui akun guru agar data sekolah tetap aman dan terkontrol.",
  },
  {
    num: "02",
    title: "Guru Membuat Kelas & Kode Unik",
    desc: "Setelah disetujui, guru membuat kelas (mis. VII-A, VIII-B) dan memperoleh kode kelas otomatis yang dibagikan kepada siswa.",
  },
  {
    num: "03",
    title: "Siswa Jalankan Misi 3M Plus",
    desc: "Siswa mendaftar di aplikasi mobile memakai kode kelas, memecahkan telur misi, memotret sebelum & sesudah pembersihan, lalu menyelesaikan kuis DBD.",
  },
  {
    num: "04",
    title: "Pantau Progres & Evaluasi Real-Time",
    desc: "Skor misi, temuan jentik, streak harian, dan papan peringkat otomatis tampil di dasbor guru dan panel admin secara langsung.",
  },
];

export default function HowItWorks() {
  return (
    <section id="cara-kerja" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <FadeUp className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-brand">
            Alur Penggunaan
          </p>
          <h2 className="mt-3 text-3xl font-extrabold uppercase tracking-tight text-brand-deep sm:text-4xl">
            Cara kerja <span className="text-brand">AEDORA</span> di sekolah
          </h2>
          <p className="mt-4 text-base font-medium text-slate-600">
            Empat langkah sederhana dari pendaftaran guru hingga pemantauan
            harian siswa.
          </p>
        </FadeUp>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, idx) => (
            <FadeUp key={s.num} delay={idx * 0.08}>
              <div className="relative flex h-full flex-col rounded-3xl border border-brand-line bg-brand-surface/70 p-6 transition hover:bg-white hover:shadow-[0_14px_34px_rgba(14,72,120,0.09)]">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand text-lg font-extrabold text-white shadow-sm">
                  {s.num}
                </span>
                <h3 className="mt-5 text-lg font-extrabold text-brand-deep">
                  {s.title}
                </h3>
                <p className="mt-2.5 flex-1 text-sm font-medium leading-relaxed text-slate-600">
                  {s.desc}
                </p>
              </div>
            </FadeUp>
          ))}
        </div>

        <FadeUp delay={0.2} className="mt-12 text-center">
          <Link
            href="/register"
            className="inline-flex items-center gap-2 rounded-full bg-brand px-8 py-4 text-sm font-extrabold uppercase tracking-wide text-white shadow-[0_14px_30px_rgba(22,119,200,0.34)] transition hover:bg-brand-hot"
          >
            Mulai Daftarkan Sekolah Anda
            <ArrowRight className="h-4 w-4" />
          </Link>
        </FadeUp>
      </div>
    </section>
  );
}
