"use client";

import { Compass, Target } from "lucide-react";
import { FadeUp } from "@/components/Reveal";

const MISI = [
  "Menghadirkan media belajar DBD dan 3M Plus yang interaktif, ramah siswa, dan berbasis gamifikasi.",
  "Mendorong praktik nyata pemberantasan sarang nyamuk di rumah dan sekolah dengan verifikasi foto AI.",
  "Memberikan dasbor pemantauan terukur bagi guru dan kendali evaluasi penuh bagi admin sekolah.",
  "Membangun budaya gotong royong jumantik cilik yang konsisten lewat streak harian dan penghargaan.",
];

export default function VisiMisi() {
  return (
    <section
      id="visi-misi"
      className="bg-gradient-to-b from-brand-surface to-brand-ice/70 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <FadeUp className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-brand">
            Arah Gerakan
          </p>
          <h2 className="mt-3 text-3xl font-extrabold uppercase tracking-tight text-brand-deep sm:text-4xl">
            Visi &amp; <span className="text-brand">Misi AEDORA</span>
          </h2>
        </FadeUp>

        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          <FadeUp className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-3xl bg-gradient-to-br from-brand to-brand-hot p-8 text-white shadow-[0_20px_48px_rgba(15,98,168,0.28)]">
              <div>
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15">
                  <Compass className="h-6 w-6 text-white" />
                </div>
                <p className="mt-6 text-xs font-extrabold uppercase tracking-[0.2em] text-brand-ice">
                  Visi Kami
                </p>
                <h3 className="mt-2 text-2xl font-extrabold leading-snug">
                  Mewujudkan generasi pelajar Indonesia yang peduli, tanggap,
                  dan aktif menciptakan lingkungan sekolah serta rumah bebas
                  Demam Berdarah Dengue.
                </h3>
              </div>
              <p className="mt-8 text-sm font-semibold text-brand-ice/90">
                AEDORA — Digital Innovation, Dengue Prevention
              </p>
            </div>
          </FadeUp>

          <FadeUp delay={0.12} className="lg:col-span-7">
            <div className="h-full rounded-3xl border border-brand-line bg-white p-8 shadow-[0_14px_36px_rgba(14,72,120,0.08)]">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-ice text-brand">
                <Target className="h-6 w-6" />
              </div>
              <p className="mt-5 text-xs font-extrabold uppercase tracking-[0.2em] text-brand">
                Misi Kami
              </p>
              <ul className="mt-4 space-y-4">
                {MISI.map((item, i) => (
                  <li key={i} className="flex items-start gap-3.5">
                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-leaf text-xs font-extrabold text-white">
                      {i + 1}
                    </span>
                    <p className="text-sm font-semibold leading-relaxed text-brand-deep sm:text-base">
                      {item}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
