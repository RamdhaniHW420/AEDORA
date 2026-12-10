"use client";

import Image from "next/image";
import { ShieldCheck, Sparkles, Trophy, Users } from "lucide-react";
import { FadeUp } from "@/components/Reveal";

const STATS = [
  {
    icon: ShieldCheck,
    value: "3M Plus",
    label: "Aksi nyata menguras, menutup, mendaur ulang",
    tone: "bg-brand-ice text-brand",
  },
  {
    icon: Sparkles,
    value: "AI Vision",
    label: "Verifikasi foto sebelum & sesudah pembersihan",
    tone: "bg-brand-leaf/15 text-brand-leaf",
  },
  {
    icon: Trophy,
    value: "Gamifikasi",
    label: "Misi telur, streak harian, kuis, & papan peringkat",
    tone: "bg-brand-lemon/30 text-amber-700",
  },
  {
    icon: Users,
    value: "Real-Time",
    label: "Terhubung langsung ke dasbor guru & admin",
    tone: "bg-brand-grape/15 text-brand-grape",
  },
];

export default function About() {
  return (
    <section id="tentang" className="relative bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <FadeUp className="lg:col-span-6">
            <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-brand">
              Tentang AEDORA
            </p>
            <h2 className="mt-3 text-3xl font-extrabold uppercase leading-tight tracking-tight text-brand-deep sm:text-4xl">
              Edukasi DBD tidak cukup hanya dibaca — harus{" "}
              <span className="text-brand">dipraktikkan bersama</span>
            </h2>
            <p className="mt-5 text-base font-medium leading-relaxed text-slate-600">
              Demam Berdarah Dengue (DBD) menyebar lewat nyamuk{" "}
              <strong className="font-bold text-brand-deep">Aedes aegypti</strong>{" "}
              yang berkembang biak di genangan air bersih sekitar rumah dan
              sekolah. AEDORA mengubah kebiasaan pemberantasan sarang nyamuk
              (PSN 3M Plus) menjadi petualangan harian yang menyenangkan bagi
              siswa SMP.
            </p>
            <p className="mt-4 text-base font-medium leading-relaxed text-slate-600">
              Setiap misi foto kebersihan, skor kuis, dan konsistensi streak
              siswa langsung terekam di Firebase sehingga guru dapat memantau
              perkembangan kelas secara transparan dan terukur.
            </p>
          </FadeUp>

          <FadeUp delay={0.12} className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border-2 border-brand-line bg-brand-surface p-3 shadow-[0_18px_45px_rgba(14,72,120,0.10)]">
              <Image
                src="/assets/slide_dbd.png"
                alt="Infografis Apa Itu DBD"
                width={960}
                height={540}
                className="h-auto w-full rounded-2xl"
              />
            </div>
          </FadeUp>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((s, idx) => (
            <FadeUp key={s.value} delay={idx * 0.08}>
              <div className="h-full rounded-3xl border border-brand-line/80 bg-brand-surface/60 p-6 transition hover:-translate-y-1 hover:bg-white hover:shadow-[0_14px_30px_rgba(14,72,120,0.09)]">
                <div
                  className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${s.tone}`}
                >
                  <s.icon className="h-6 w-6" />
                </div>
                <p className="mt-4 text-xl font-extrabold text-brand-deep">
                  {s.value}
                </p>
                <p className="mt-1.5 text-sm font-medium leading-relaxed text-slate-600">
                  {s.label}
                </p>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
