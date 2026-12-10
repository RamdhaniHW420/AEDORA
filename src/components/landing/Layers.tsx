"use client";

import Image from "next/image";
import { Camera, GraduationCap, ShieldAlert, Smartphone } from "lucide-react";
import { FadeUp } from "@/components/Reveal";

const LAYERS = [
  {
    step: "01",
    icon: Smartphone,
    title: "Aplikasi Mobile Siswa",
    badge: "Expo / Android & iOS",
    desc: "Siswa memecahkan telur misi harian, membaca materi infografis DBD, mengerjakan kuis latihan, bertanya ke Dora AI, dan mengumpulkan lencana pencapaian.",
    color: "from-brand to-brand-sky",
  },
  {
    step: "02",
    icon: Camera,
    title: "Verifikasi Foto 3M Plus AI",
    badge: "Computer Vision",
    desc: "Kamera memotret kondisi bak mandi, tandon, vas, atau selokan sebelum dan sesudah dibersihkan. AI menilai keberadaan jentik dan kebersihan wadah secara objektif.",
    color: "from-brand-leaf to-emerald-400",
  },
  {
    step: "03",
    icon: GraduationCap,
    title: "Dasbor Guru & Kode Kelas",
    badge: "Web Dashboard",
    desc: "Guru membuat kelas, membagikan kode unik ke siswa, lalu memantau nilai misi, temuan jentik, streak harian, dan riwayat aktivitas tiap anak secara langsung.",
    color: "from-brand-grape to-indigo-400",
  },
  {
    step: "04",
    icon: ShieldAlert,
    title: "Panel Kontrol Admin Pusat",
    badge: "Full Access",
    desc: "Admin menyetujui (ACC) pendaftaran akun guru, memantau seluruh sekolah dan kelas lintas wilayah, serta memiliki kendali penuh termasuk reset data evaluasi.",
    color: "from-brand-sun to-amber-400",
  },
];

export default function Layers() {
  return (
    <section
      id="ekosistem"
      className="relative overflow-hidden bg-gradient-to-b from-brand-surface via-brand-ice/60 to-white py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <FadeUp className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-brand">
            Ekosistem Terpadu
          </p>
          <h2 className="mt-3 text-3xl font-extrabold uppercase tracking-tight text-brand-deep sm:text-4xl">
            Empat pilar sistem <span className="text-brand">AEDORA</span>
          </h2>
          <p className="mt-4 text-base font-medium text-slate-600">
            Satu database Firebase yang menyatukan aksi lapangan siswa di ponsel
            dengan pemantauan terstruktur di web.
          </p>
        </FadeUp>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {LAYERS.map((l, i) => (
            <FadeUp key={l.step} delay={i * 0.08}>
              <div className="group relative h-full overflow-hidden rounded-3xl border border-brand-line bg-white p-7 shadow-[0_12px_32px_rgba(14,72,120,0.07)] transition hover:-translate-y-1 hover:shadow-[0_20px_44px_rgba(14,72,120,0.12)]">
                <div className="flex items-start justify-between gap-4">
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${l.color} text-white shadow-md`}
                  >
                    <l.icon className="h-7 w-7" />
                  </div>
                  <span className="rounded-full bg-brand-ice px-3 py-1 text-xs font-extrabold text-brand-hot">
                    {l.badge}
                  </span>
                </div>
                <p className="mt-6 text-xs font-extrabold uppercase tracking-widest text-brand-sky">
                  Lapisan {l.step}
                </p>
                <h3 className="mt-1 text-xl font-extrabold text-brand-deep">
                  {l.title}
                </h3>
                <p className="mt-3 text-sm font-medium leading-relaxed text-slate-600">
                  {l.desc}
                </p>
              </div>
            </FadeUp>
          ))}
        </div>

        {/* Highlight infografis 3M Plus */}
        <FadeUp delay={0.18} className="mt-12">
          <div className="grid items-center gap-8 rounded-3xl border-2 border-brand-line bg-white p-6 shadow-[0_16px_40px_rgba(14,72,120,0.08)] lg:grid-cols-12 lg:p-8">
            <div className="lg:col-span-7">
              <Image
                src="/assets/slide_m3.png"
                alt="Cegah DBD dengan 3M Plus"
                width={960}
                height={540}
                className="h-auto w-full rounded-2xl border border-brand-line/60"
              />
            </div>
            <div className="lg:col-span-5">
              <span className="inline-block rounded-full bg-brand-leaf/15 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-brand-leaf">
                Standar Kemenkes 3M Plus
              </span>
              <h3 className="mt-3 text-2xl font-extrabold text-brand-deep">
                Materi visual ramah remaja yang langsung diuji di lapangan
              </h3>
              <p className="mt-3 text-sm font-medium leading-relaxed text-slate-600">
                Siswa tidak sekadar menghafal teori — mereka diajak langsung
                menguras bak mandi, menutup tandon air, dan membersihkan barang
                bekas, lalu membuktikannya lewat foto di aplikasi AEDORA.
              </p>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
