"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUp, QrCode, Smartphone } from "lucide-react";

const DOWNLOAD_STEPS = [
  {
    num: "01",
    title: "Scan QR Code",
    desc: "Arahkan kamera ponsel Android kamu ke QR code di atas.",
  },
  {
    num: "02",
    title: "Download AEDORA",
    desc: "Unduh file aplikasi Android (.APK) dan instal di perangkatmu.",
  },
  {
    num: "03",
    title: "Mulai Misi 3M Plus",
    desc: "Masukkan kode kelas dari guru dan mulai petualangan bebas DBD!",
  },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      id="download"
      className="relative overflow-hidden border-t border-brand-line bg-brand-deep text-white"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[760px] -translate-x-1/2 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(75,168,240,0.28) 0%, rgba(16,46,74,0) 72%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 pb-10 pt-20">
        {/* Seksi Download Game di bagian atas Footer */}
        <div className="flex flex-col items-center border-b border-white/10 pb-16 text-center">
          <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-brand-sky">
            Download Aplikasi Mobile
          </p>
          <h2 className="mt-3 max-w-2xl text-[clamp(1.9rem,4vw,3.2rem)] font-extrabold leading-tight tracking-tight text-white">
            Cegah DBD bisa dimulai dari langkah kecil hari ini.
          </h2>
          <p className="mt-4 max-w-xl text-sm font-medium leading-relaxed text-brand-ice/80 sm:text-base">
            Unduh game edukasi AEDORA di ponsel Android untuk mulai mengerjakan
            misi 3M Plus, kuis DBD, dan kumpulkan poin bersama teman sekelas.
          </p>

          {/* QR Code Box */}
          <div className="mt-9 flex flex-col items-center">
            <div className="relative rounded-[24px] bg-white p-4 shadow-[0_20px_48px_rgba(0,0,0,0.25)]">
              <span className="absolute -left-1.5 -top-1.5 h-6 w-6 rounded-tl-xl border-l-[3px] border-t-[3px] border-brand-sky" />
              <span className="absolute -right-1.5 -top-1.5 h-6 w-6 rounded-tr-xl border-r-[3px] border-t-[3px] border-brand-sky" />
              <span className="absolute -bottom-1.5 -left-1.5 h-6 w-6 rounded-bl-xl border-b-[3px] border-l-[3px] border-brand-sky" />
              <span className="absolute -bottom-1.5 -right-1.5 h-6 w-6 rounded-br-xl border-b-[3px] border-r-[3px] border-brand-sky" />

              <div className="flex h-[152px] w-[152px] items-center justify-center rounded-2xl bg-brand-surface text-brand-deep">
                <QrCode className="h-28 w-28 stroke-[1.6]" />
              </div>
            </div>
            <p className="mt-3.5 inline-flex items-center gap-1.5 text-xs font-bold text-brand-ice/90">
              <QrCode className="h-3.5 w-3.5 text-brand-sky" />
              Scan untuk download aplikasi AEDORA
            </p>
          </div>

          {/* Kartu Tombol Download APK */}
          <a
            href="/downloads/aedora-v2.apk"
            download
            className="group mt-7 flex w-full max-w-[320px] items-center justify-between gap-4 rounded-2xl bg-white p-3.5 text-left shadow-[0_18px_40px_rgba(0,0,0,0.22)] transition hover:-translate-y-0.5"
          >
            <div className="flex items-center gap-3.5">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-ice text-brand">
                <Smartphone className="h-6 w-6" />
              </div>
              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-slate-400">
                  Format Android (.APK)
                </p>
                <p className="text-base font-extrabold text-brand-deep">
                  Download APK
                </p>
              </div>
            </div>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-ice text-brand transition group-hover:bg-brand group-hover:text-white">
              <ArrowRight className="h-4 w-4" />
            </span>
          </a>

          {/* 3-Step Strip */}
          <div className="mt-10 w-full max-w-[760px] rounded-2xl border border-white/10 bg-white/[0.05] p-5 text-left sm:p-6">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-brand-sky">
              Mulai di AEDORA
            </p>
            <div className="mt-4 grid gap-5 sm:grid-cols-3">
              {DOWNLOAD_STEPS.map((st) => (
                <div key={st.num} className="flex items-start gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-brand-sky/20 text-xs font-extrabold text-brand-sky">
                    {st.num}
                  </span>
                  <div>
                    <p className="text-sm font-extrabold text-white">
                      {st.title}
                    </p>
                    <p className="mt-0.5 text-xs font-medium leading-relaxed text-brand-ice/75">
                      {st.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Navigasi Footer */}
        <div className="grid gap-10 py-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="inline-block rounded-2xl bg-white/95 px-4 py-2">
              <Image
                src="/assets/logo.png"
                alt="AEDORA"
                width={140}
                height={56}
                className="h-10 w-auto"
              />
            </div>
            <p className="mt-4 max-w-sm text-sm font-medium leading-relaxed text-brand-ice/80">
              Platform edukasi pencegahan Demam Berdarah Dengue (DBD) berbasis
              gamifikasi 3M Plus, verifikasi AI, dan dasbor pemantauan sekolah.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-extrabold uppercase tracking-widest text-brand-sky">
              Navigasi
            </p>
            <ul className="mt-4 space-y-2.5 text-sm font-semibold text-brand-ice/85">
              <li>
                <a href="#beranda" className="hover:text-white">
                  Beranda
                </a>
              </li>
              <li>
                <a href="#tentang" className="hover:text-white">
                  Tentang AEDORA
                </a>
              </li>
              <li>
                <a href="#ekosistem" className="hover:text-white">
                  Ekosistem
                </a>
              </li>
              <li>
                <a href="#tim" className="hover:text-white">
                  Tim Kami
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-extrabold uppercase tracking-widest text-brand-sky">
              Portal Web
            </p>
            <ul className="mt-4 space-y-2.5 text-sm font-semibold text-brand-ice/85">
              <li>
                <Link href="/login" className="hover:text-white">
                  Masuk Guru / Admin
                </Link>
              </li>
              <li>
                <Link href="/register" className="hover:text-white">
                  Daftar Akun Guru / Admin
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-white">
                  Dasbor Guru
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-white">
                  Panel Admin
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs font-semibold text-brand-ice/60">
          <p>© {new Date().getFullYear()} AEDORA — Nexty Labs. All rights reserved.</p>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Kembali ke atas"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-xs font-bold text-white transition hover:bg-brand-sky hover:text-brand-deep"
          >
            Kembali ke atas
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>

        <p
          aria-hidden
          className="pointer-events-none mt-6 select-none text-center text-[clamp(4.5rem,16vw,12rem)] font-extrabold leading-none tracking-[-0.05em] text-white/[0.08]"
        >
          AEDORA
        </p>
      </div>
    </footer>
  );
}
