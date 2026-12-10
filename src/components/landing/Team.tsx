"use client";

import { Crown, UserRound } from "lucide-react";
import { FadeUp } from "@/components/Reveal";

const LEADER = {
  name: "Ketua Tim AEDORA",
  role: "Ketua Tim & Project Lead",
  note: "Foto menyusul",
};

const MEMBERS = [
  { name: "Anggota Tim 1", role: "Pengembang Aplikasi & Sistem" },
  { name: "Anggota Tim 2", role: "Desain UI/UX & Ilustrasi" },
  { name: "Anggota Tim 3", role: "Riset & Materi Edukasi DBD" },
  { name: "Anggota Tim 4", role: "Integrasi AI & Evaluasi" },
  { name: "Anggota Tim 5", role: "Publikasi & Pendampingan Sekolah" },
];

export default function Team() {
  return (
    <section id="tim" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <FadeUp className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-brand">
            Tim Pengembang
          </p>
          <h2 className="mt-3 text-3xl font-extrabold uppercase tracking-tight text-brand-deep sm:text-4xl">
            Enam inovator di balik <span className="text-brand">AEDORA</span>
          </h2>
          <p className="mt-4 text-base font-medium text-slate-600">
            Terdiri dari 1 ketua dan 5 anggota yang berkolaborasi membangun
            ekosistem pencegahan DBD untuk sekolah Indonesia.
          </p>
        </FadeUp>

        {/* 1 Ketua Tim */}
        <FadeUp delay={0.08} className="mx-auto mt-12 max-w-sm">
          <div className="flex flex-col items-center rounded-3xl border-2 border-brand-line bg-brand-surface/70 p-7 text-center shadow-[0_14px_34px_rgba(14,72,120,0.09)]">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white">
              <Crown className="h-3.5 w-3.5 text-brand-lemon" />
              Ketua Tim
            </span>

            <div className="mt-5 flex h-28 w-28 items-center justify-center rounded-full border-4 border-white bg-brand-ice text-brand shadow-md">
              <UserRound className="h-11 w-11" />
            </div>
            <span className="mt-2.5 rounded-full bg-white px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-500 ring-1 ring-brand-line/70">
              {LEADER.note}
            </span>

            <h3 className="mt-3 text-lg font-extrabold text-brand-deep">
              {LEADER.name}
            </h3>
            <p className="mt-1 text-xs font-extrabold uppercase tracking-wider text-brand">
              {LEADER.role}
            </p>
          </div>
        </FadeUp>

        {/* 5 Anggota Tim */}
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {MEMBERS.map((m, idx) => (
            <FadeUp key={m.name} delay={0.12 + idx * 0.06}>
              <div className="flex h-full flex-col items-center rounded-3xl border border-brand-line bg-brand-surface/60 p-6 text-center transition hover:-translate-y-1 hover:bg-white hover:shadow-[0_14px_34px_rgba(14,72,120,0.09)]">
                <div className="flex h-20 w-20 items-center justify-center rounded-full border-4 border-white bg-brand-ice text-brand shadow-sm">
                  <UserRound className="h-9 w-9" />
                </div>
                <span className="mt-2.5 rounded-full bg-white px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-500 ring-1 ring-brand-line/60">
                  Foto menyusul
                </span>
                <h3 className="mt-3 text-base font-extrabold text-brand-deep">
                  {m.name}
                </h3>
                <p className="mt-1 text-xs font-semibold leading-snug text-slate-600">
                  {m.role}
                </p>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
