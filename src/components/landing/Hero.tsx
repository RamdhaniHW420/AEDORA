"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Check, Download } from "lucide-react";
import { MaskWords, Orbit } from "@/components/Reveal";

const CHIPS = [
  "Misi 3M Plus berbasis AI",
  "Terhubung real-time ke dasbor guru",
  "Pantauan terpusat oleh admin",
];

const KABUT_BAWAH =
  "linear-gradient(to bottom, rgba(255,255,255,0) 0%, rgba(255,255,255,0.45) 45%, rgba(255,255,255,0.9) 80%, #ffffff 100%)";

export default function Hero() {
  return (
    <section
      id="beranda"
      className="relative flex min-h-screen flex-col overflow-hidden bg-gradient-to-b from-brand-surface via-white to-white lg:flex-row lg:items-center"
    >
      {/* Teks Kiri */}
      <div className="relative z-10 px-6 pb-8 pt-28 lg:w-[54%] lg:pb-16 lg:pl-[calc(3.5vw+2rem)] lg:pr-6 lg:pt-24">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand-line bg-brand-ice px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-brand-hot"
        >
          Inovasi Digital Pencegahan DBD
        </motion.p>

        <h1 className="text-[clamp(2.1rem,3.6vw,4.3rem)] font-extrabold uppercase leading-[1.06] tracking-tight text-brand-deep">
          <MaskWords text="Dari kebiasaan 3M Plus, sekolahmu jadi" delay={0.3} />
          <br />
          <MaskWords
            text="bebas demam berdarah"
            delay={0.65}
            className="text-brand"
          />
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.95, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 max-w-[34rem] text-lg font-semibold leading-relaxed text-slate-600 lg:text-[1.15rem]"
        >
          AEDORA memadukan aplikasi game edukasi mobile siswa dengan verifikasi
          foto AI dan dasbor pemantauan guru serta admin dalam satu ekosistem
          Firebase real-time.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.15, duration: 0.65 }}
          className="mt-8 flex flex-wrap items-center gap-3"
        >
          <a
            href="#download"
            className="inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3.5 text-sm font-extrabold uppercase tracking-wide text-white shadow-[0_14px_30px_rgba(22,119,200,0.36)] transition hover:bg-brand-hot"
          >
            <Download className="h-4 w-4" />
            Download Game
          </a>
          <Link
            href="/login"
            className="inline-flex items-center gap-2 rounded-full border-2 border-brand/30 bg-white px-7 py-3.5 text-sm font-extrabold uppercase tracking-wide text-brand transition hover:border-brand hover:bg-brand hover:text-white"
          >
            Masuk Dashboard
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/register"
            className="inline-flex items-center rounded-full bg-brand-lemon px-6 py-3.5 text-sm font-extrabold uppercase tracking-wide text-brand-deep shadow-sm transition hover:brightness-95"
          >
            Daftar Guru
          </Link>
        </motion.div>

        <motion.ul
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.35, duration: 0.6 }}
          className="mt-8 flex flex-wrap gap-x-6 gap-y-2.5 text-sm font-bold text-slate-600"
        >
          {CHIPS.map((c) => (
            <li key={c} className="flex items-center gap-2">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-leaf/15 text-brand-leaf">
                <Check className="h-3.5 w-3.5 stroke-[3]" />
              </span>
              {c}
            </li>
          ))}
        </motion.ul>
      </div>

      {/* Visual Kanan — Ilustrasi Sekolah & Karakter AEDORA (tanpa mockup HP) */}
      <div className="relative flex min-h-[420px] w-full items-center justify-center px-6 pb-16 lg:absolute lg:inset-y-0 lg:right-0 lg:w-[46%] lg:pb-0">
        <motion.div
          initial={{ scale: 0.75, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.4, duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
          className="absolute -right-[14vw] top-[6vh] h-[72vw] w-[72vw] rounded-full bg-gradient-to-br from-brand-sky/30 via-brand-ice to-brand/15 lg:-right-[8vw] lg:top-[4vh] lg:h-[42vw] lg:w-[42vw]"
        />
        <Orbit className="h-[340px] w-[340px] lg:h-[450px] lg:w-[450px]" />

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 w-full max-w-[420px] space-y-4"
        >
          {/* Ilustrasi utama sekolah */}
          <div className="overflow-hidden rounded-[32px] border-4 border-white bg-brand-ice shadow-[0_24px_60px_rgba(16,46,74,0.16)]">
            <Image
              src="/assets/bg_histori.png"
              alt="Ilustrasi Gerakan 3M Plus di Sekolah"
              width={756}
              height={1344}
              priority
              className="h-[320px] w-full object-cover object-bottom sm:h-[360px]"
            />
          </div>

          {/* Kartu ringkas karakter & misi di bawah gambar (rapi, tidak bertumpuk) */}
          <div className="grid grid-cols-2 gap-3">
            <div className="flex items-center gap-3 rounded-2xl border border-brand-line bg-white/95 p-3.5 shadow-md">
              <Image
                src="/assets/boy1.png"
                alt="Siswa AEDORA"
                width={44}
                height={44}
                className="h-11 w-11 rounded-full border-2 border-brand-sky"
              />
              <div className="min-w-0">
                <p className="truncate text-xs font-extrabold text-brand-deep">
                  Pahlawan 3M
                </p>
                <p className="text-[11px] font-bold text-brand-leaf">
                  Misi &amp; Streak Harian
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-brand-line bg-white/95 p-3.5 shadow-md">
              <Image
                src="/assets/dora.png"
                alt="Dora AI"
                width={44}
                height={44}
                className="h-11 w-11 rounded-full border-2 border-brand-sky"
              />
              <div className="min-w-0">
                <p className="truncate text-xs font-extrabold text-brand-deep">
                  Dora AI Vision
                </p>
                <p className="text-[11px] font-bold text-brand">
                  Verifikasi Foto 3M
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Kabut bawah halus */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-28 lg:h-36"
        style={{ background: KABUT_BAWAH }}
      />
    </section>
  );
}
