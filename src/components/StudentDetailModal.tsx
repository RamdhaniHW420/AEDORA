"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { CheckCircle2, Flame, ShieldAlert, Sparkles, Trophy, X } from "lucide-react";
import { fetchStudentEvents } from "@/lib/api";
import type { ActivityEvent, ProgressDoc } from "@/lib/types";

export function StudentDetailModal({
  student,
  onClose,
}: {
  student: ProgressDoc | null;
  onClose: () => void;
}) {
  const [events, setEvents] = useState<ActivityEvent[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!student) return;
    setLoading(true);
    void fetchStudentEvents(student.uid)
      .then(setEvents)
      .finally(() => setLoading(false));
  }, [student]);

  if (!student) return null;
  const missions = Object.values(student.missions ?? {}).sort(
    (a, b) => b.finishedAt - a.finishedAt,
  );
  const avg = student.stats?.missions
    ? Math.round((student.stats.scoreSum ?? 0) / student.stats.missions)
    : 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-brand-deep/50 p-4 backdrop-blur-sm">
      <div className="flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border-2 border-brand-line bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-brand-line bg-brand-surface px-6 py-4">
          <div className="flex items-center gap-3.5">
            <Image
              src={`/assets/${student.avatar || "boy1"}.png`}
              alt={student.name}
              width={52}
              height={52}
              className="h-13 w-13 rounded-full border-2 border-brand-sky"
            />
            <div>
              <h2 className="text-lg font-extrabold text-brand-deep">
                {student.name}
              </h2>
              <p className="text-xs font-semibold text-slate-500">
                Kelas {student.grade} • {student.school} • Level {student.level}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-white p-2 text-slate-500 ring-1 ring-brand-line transition hover:bg-brand-ice hover:text-brand-deep"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 space-y-6 overflow-y-auto p-6">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-2xl border border-brand-line bg-brand-surface p-3.5 text-center">
              <Trophy className="mx-auto h-5 w-5 text-amber-500" />
              <p className="mt-1 text-xl font-extrabold text-brand-deep">
                {student.poin ?? 0}
              </p>
              <p className="text-[11px] font-bold text-slate-500">Total Poin</p>
            </div>
            <div className="rounded-2xl border border-brand-line bg-brand-surface p-3.5 text-center">
              <CheckCircle2 className="mx-auto h-5 w-5 text-brand-leaf" />
              <p className="mt-1 text-xl font-extrabold text-brand-deep">
                {student.stats?.missions ?? 0}
              </p>
              <p className="text-[11px] font-bold text-slate-500">
                Misi (Rata {avg})
              </p>
            </div>
            <div className="rounded-2xl border border-brand-line bg-brand-surface p-3.5 text-center">
              <ShieldAlert className="mx-auto h-5 w-5 text-brand-red" />
              <p className="mt-1 text-xl font-extrabold text-brand-deep">
                {student.stats?.larvae ?? 0}
              </p>
              <p className="text-[11px] font-bold text-slate-500">
                Temuan Jentik
              </p>
            </div>
            <div className="rounded-2xl border border-brand-line bg-brand-surface p-3.5 text-center">
              <Flame className="mx-auto h-5 w-5 text-brand-sun" />
              <p className="mt-1 text-xl font-extrabold text-brand-deep">
                {student.streak ?? 0} hr
              </p>
              <p className="text-[11px] font-bold text-slate-500">
                Kuis: {student.quiz?.best ?? 0}/10
              </p>
            </div>
          </div>

          {/* Misi terbaru */}
          <div>
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-brand-deep">
              Riwayat Misi 3M Plus ({missions.length})
            </h3>
            {missions.length === 0 ? (
              <p className="mt-2 rounded-2xl bg-brand-surface p-4 text-sm font-medium text-slate-500">
                Siswa ini belum menyelesaikan misi foto 3M Plus.
              </p>
            ) : (
              <div className="mt-3 space-y-2.5">
                {missions.slice(0, 12).map((m) => (
                  <div
                    key={m.id}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-brand-line/80 bg-white p-3.5"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-extrabold text-brand-deep">
                          {m.title}
                        </p>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold uppercase ${
                            m.source === "ai"
                              ? "bg-brand-ice text-brand"
                              : "bg-amber-100 text-amber-800"
                          }`}
                        >
                          {m.source === "ai" ? "AI Verified" : "Belum Diverifikasi"}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs font-medium text-slate-500">
                        {m.place} • {m.day} • Awal:{" "}
                        <strong>{m.beforeFinding}</strong> • Akhir:{" "}
                        <strong>{m.afterClean ? "Bersih" : "Perlu ulang"}</strong>
                      </p>
                    </div>
                    <span className="rounded-xl bg-brand-leaf/15 px-3 py-1 text-sm font-extrabold text-brand-leaf">
                      Skor {m.score}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Linimasa events */}
          <div>
            <h3 className="flex items-center gap-1.5 text-sm font-extrabold uppercase tracking-wider text-brand-deep">
              <Sparkles className="h-4 w-4 text-brand" />
              Aktivitas Terbaru
            </h3>
            {loading ? (
              <p className="mt-2 text-xs font-semibold text-slate-500">
                Memuat linimasa...
              </p>
            ) : events.length === 0 ? (
              <p className="mt-2 text-xs font-medium text-slate-500">
                Belum ada catatan aktivitas.
              </p>
            ) : (
              <div className="mt-2.5 space-y-2">
                {events.slice(0, 10).map((ev, i) => (
                  <div
                    key={ev.id ?? i}
                    className="flex items-center justify-between rounded-xl bg-brand-surface/70 px-3.5 py-2.5 text-xs"
                  >
                    <div>
                      <p className="font-bold text-brand-deep">{ev.title}</p>
                      <p className="text-slate-500">{ev.detail}</p>
                    </div>
                    {ev.points ? (
                      <span className="font-extrabold text-brand-leaf">
                        +{ev.points}
                      </span>
                    ) : null}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
