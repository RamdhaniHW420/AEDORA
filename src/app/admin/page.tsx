"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  CheckCircle2,
  Database,
  Eye,
  GraduationCap,
  LogOut,
  RefreshCw,
  RotateCcw,
  Shield,
  ShieldAlert,
  Trash2,
  Trophy,
  UserCheck,
  Users,
  XCircle,
} from "lucide-react";
import { useAuth } from "@/lib/auth";
import {
  deleteClass,
  deleteUserProfile,
  fetchAllClasses,
  fetchAllLeaderboard,
  fetchAllProgress,
  fetchAllUsers,
  resetAllClasses,
  resetAllStudents,
  resetEntireDatabase,
  resetProgressAndLeaderboard,
  setTeacherApproval,
} from "@/lib/api";
import type { ClassDoc, LeaderEntry, ProgressDoc, UserProfile } from "@/lib/types";
import { StudentDetailModal } from "@/components/StudentDetailModal";

type AdminTab = "overview" | "teachers" | "monitor" | "reset";

export default function AdminDashboardPage() {
  const router = useRouter();
  const { profile, loading, signOut } = useAuth();
  const [tab, setTab] = useState<AdminTab>("overview");
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [classes, setClasses] = useState<ClassDoc[]>([]);
  const [progressList, setProgressList] = useState<ProgressDoc[]>([]);
  const [leaderboard, setLeaderboard] = useState<LeaderEntry[]>([]);
  const [busy, setBusy] = useState(true);
  const [actionMsg, setActionMsg] = useState("");
  const [detailStudent, setDetailStudent] = useState<ProgressDoc | null>(null);
  const [resetConfirmText, setResetConfirmText] = useState("");
  const [resetting, setResetting] = useState(false);

  useEffect(() => {
    if (loading) return;
    if (!profile) {
      router.replace("/login");
      return;
    }
    if (profile.role !== "admin") {
      router.replace(profile.role === "teacher" && profile.approved ? "/dashboard" : "/login");
    }
  }, [loading, profile, router]);

  const loadAll = useCallback(async () => {
    setBusy(true);
    try {
      const [u, c, p, lb] = await Promise.all([
        fetchAllUsers(),
        fetchAllClasses(),
        fetchAllProgress(),
        fetchAllLeaderboard(),
      ]);
      setUsers(u);
      setClasses(c);
      setProgressList(p);
      setLeaderboard(lb);
    } finally {
      setBusy(false);
    }
  }, []);

  useEffect(() => {
    if (profile?.role === "admin") {
      void loadAll();
    }
  }, [profile, loadAll]);

  const teachers = users.filter((u) => u.role === "teacher");
  const pendingTeachers = teachers.filter((t) => !t.approved);
  const approvedTeachers = teachers.filter((t) => t.approved);
  const students = users.filter((u) => u.role === "student");
  const totalMissions = progressList.reduce((acc, p) => acc + (p.stats?.missions ?? 0), 0);
  const totalLarvae = progressList.reduce((acc, p) => acc + (p.stats?.larvae ?? 0), 0);

  const handleApproval = async (uid: string, approved: boolean, name: string) => {
    await setTeacherApproval(uid, approved);
    setActionMsg(
      approved
        ? `Akun guru "${name}" berhasil di-ACC.`
        : `Akses akun guru "${name}" dinonaktifkan.`,
    );
    await loadAll();
  };

  const handleDeleteUser = async (u: UserProfile) => {
    if (!window.confirm(`Hapus profil "${u.name}" (${u.role}) dari Firestore?`)) return;
    await deleteUserProfile(u.uid);
    setActionMsg(`Profil "${u.name}" telah dihapus.`);
    await loadAll();
  };

  const runReset = async (kind: "progress" | "classes" | "students" | "all") => {
    if (!profile) return;
    if (kind === "all" && resetConfirmText.trim().toUpperCase() !== "RESET") {
      setActionMsg('Ketik "RESET" terlebih dahulu untuk konfirmasi reset total.');
      return;
    }
    if (
      kind !== "all" &&
      !window.confirm("Tindakan ini akan menghapus data di Firebase dan tidak bisa dibatalkan. Lanjutkan?")
    ) {
      return;
    }
    setResetting(true);
    setActionMsg("");
    try {
      if (kind === "progress") {
        const res = await resetProgressAndLeaderboard();
        setActionMsg(`Reset selesai: ${res.progress} progres & ${res.leaderboard} leaderboard dihapus.`);
      } else if (kind === "classes") {
        const res = await resetAllClasses();
        setActionMsg(`Reset selesai: ${res.classes} kelas & ${res.classCodes} kode kelas dihapus.`);
      } else if (kind === "students") {
        const res = await resetAllStudents();
        setActionMsg(`Reset selesai: ${res.students} siswa, ${res.progress} progres & ${res.leaderboard} leaderboard dihapus.`);
      } else {
        const res = await resetEntireDatabase(profile.uid);
        setResetConfirmText("");
        setActionMsg(
          `RESET TOTAL selesai: ${res.users} akun non-admin, ${res.classes} kelas, ${res.progress} progres & ${res.leaderboard} leaderboard dihapus.`,
        );
      }
      await loadAll();
    } catch (ex) {
      setActionMsg((ex as Error).message);
    } finally {
      setResetting(false);
    }
  };

  if (loading || !profile) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-brand-surface text-sm font-bold text-brand-deep">
        Memuat Panel Admin...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-surface">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-brand-line bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5">
          <div className="flex items-center gap-3">
            <Link href="/">
              <Image
                src="/assets/logo.png"
                alt="AEDORA"
                width={120}
                height={48}
                className="h-9 w-auto"
              />
            </Link>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-deep px-3 py-1 text-xs font-extrabold uppercase text-white">
              <Shield className="h-3.5 w-3.5 text-brand-lemon" />
              Admin Full Access
            </span>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => void loadAll()}
              className="rounded-xl border border-brand-line bg-white p-2.5 text-brand transition hover:bg-brand-ice"
              title="Muat ulang semua data"
            >
              <RefreshCw className={`h-4 w-4 ${busy ? "animate-spin" : ""}`} />
            </button>
            <button
              type="button"
              onClick={() => void signOut().then(() => router.replace("/login"))}
              className="inline-flex items-center gap-1.5 rounded-xl bg-brand-red/10 px-3.5 py-2 text-xs font-extrabold text-brand-red transition hover:bg-brand-red hover:text-white"
            >
              <LogOut className="h-4 w-4" />
              Keluar
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-6 px-5 py-8">
        {/* Tabs */}
        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: "overview", label: "Ringkasan Global", icon: Trophy },
              {
                id: "teachers",
                label: `ACC Akun Guru (${pendingTeachers.length} Pending)`,
                icon: UserCheck,
              },
              { id: "monitor", label: "Pantau Kelas & Siswa", icon: Users },
              { id: "reset", label: "Reset & Kontrol Data", icon: Database },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-extrabold transition ${
                tab === item.id
                  ? "bg-brand text-white shadow-md"
                  : "border border-brand-line bg-white text-brand-deep hover:bg-brand-ice"
              }`}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </button>
          ))}
        </div>

        {actionMsg ? (
          <div className="rounded-2xl border border-brand-line bg-brand-ice px-4 py-3 text-sm font-bold text-brand-hot">
            {actionMsg}
          </div>
        ) : null}

        {/* TAB 1: OVERVIEW */}
        {tab === "overview" ? (
          <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {[
                { label: "Guru Pending ACC", value: pendingTeachers.length, icon: UserCheck, tone: "bg-brand-lemon/30 text-amber-700" },
                { label: "Guru Aktif", value: approvedTeachers.length, icon: GraduationCap, tone: "bg-brand-ice text-brand" },
                { label: "Total Kelas", value: classes.length, icon: Database, tone: "bg-brand-grape/15 text-brand-grape" },
                { label: "Total Siswa", value: students.length, icon: Users, tone: "bg-brand-leaf/15 text-brand-leaf" },
                { label: "Misi / Jentik", value: `${totalMissions} / ${totalLarvae}`, icon: ShieldAlert, tone: "bg-brand-red/15 text-brand-red" },
              ].map((k) => (
                <div
                  key={k.label}
                  className="rounded-3xl border border-brand-line bg-white p-5 shadow-sm"
                >
                  <div className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${k.tone}`}>
                    <k.icon className="h-5 w-5" />
                  </div>
                  <p className="mt-3 text-xs font-bold uppercase tracking-wider text-slate-500">
                    {k.label}
                  </p>
                  <p className="mt-0.5 text-2xl font-extrabold text-brand-deep">
                    {k.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="rounded-3xl border border-brand-line bg-white p-6 shadow-sm">
              <h2 className="text-lg font-extrabold text-brand-deep">
                Papan Peringkat Global Lintas Sekolah (Top 10)
              </h2>
              <div className="mt-4 space-y-2.5">
                {leaderboard.length === 0 ? (
                  <p className="text-sm font-medium text-slate-500">
                    Belum ada data peringkat.
                  </p>
                ) : (
                  leaderboard.slice(0, 10).map((row, idx) => (
                    <div
                      key={row.uid}
                      className="flex items-center justify-between rounded-2xl border border-brand-line/70 bg-brand-surface/50 px-4 py-3"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand text-xs font-extrabold text-white">
                          #{idx + 1}
                        </span>
                        <Image
                          src={`/assets/${row.avatar || "boy1"}.png`}
                          alt={row.name}
                          width={36}
                          height={36}
                          className="h-9 w-9 rounded-full border border-brand-sky"
                        />
                        <div>
                          <p className="text-sm font-extrabold text-brand-deep">
                            {row.name}
                          </p>
                          <p className="text-xs font-medium text-slate-500">
                            {row.school} • LV {row.level} • {row.missions} misi
                          </p>
                        </div>
                      </div>
                      <span className="rounded-xl bg-brand-lemon/40 px-3 py-1 text-sm font-extrabold text-brand-deep">
                        {row.poin} poin
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        ) : null}

        {/* TAB 2: ACC GURU */}
        {tab === "teachers" ? (
          <div className="space-y-6">
            <div className="rounded-3xl border-2 border-brand-lemon bg-white p-6 shadow-sm">
              <h2 className="text-lg font-extrabold text-brand-deep">
                Menunggu Persetujuan Admin ({pendingTeachers.length})
              </h2>
              {pendingTeachers.length === 0 ? (
                <p className="mt-3 text-sm font-medium text-slate-500">
                  Tidak ada pengajuan akun guru yang menunggu ACC saat ini.
                </p>
              ) : (
                <div className="mt-4 space-y-3">
                  {pendingTeachers.map((t) => (
                    <div
                      key={t.uid}
                      className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-brand-line bg-brand-surface/60 p-4"
                    >
                      <div>
                        <p className="text-base font-extrabold text-brand-deep">{t.name}</p>
                        <p className="text-xs font-semibold text-slate-600">
                          {t.school} • {t.email}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => void handleApproval(t.uid, true, t.name)}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-brand-leaf px-4 py-2 text-xs font-extrabold text-white transition hover:brightness-95"
                        >
                          <CheckCircle2 className="h-4 w-4" />
                          ACC / Setujui
                        </button>
                        <button
                          type="button"
                          onClick={() => void handleDeleteUser(t)}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-brand-red/10 px-3.5 py-2 text-xs font-extrabold text-brand-red transition hover:bg-brand-red hover:text-white"
                        >
                          <Trash2 className="h-4 w-4" />
                          Tolak
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="rounded-3xl border border-brand-line bg-white p-6 shadow-sm">
              <h2 className="text-lg font-extrabold text-brand-deep">
                Guru Sudah Disetujui ({approvedTeachers.length})
              </h2>
              {approvedTeachers.length === 0 ? (
                <p className="mt-3 text-sm font-medium text-slate-500">
                  Belum ada guru aktif.
                </p>
              ) : (
                <div className="mt-4 space-y-2.5">
                  {approvedTeachers.map((t) => (
                    <div
                      key={t.uid}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-brand-line/70 bg-white p-4"
                    >
                      <div>
                        <p className="font-extrabold text-brand-deep">{t.name}</p>
                        <p className="text-xs font-medium text-slate-500">
                          {t.school} • {t.email}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => void handleApproval(t.uid, false, t.name)}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2 text-xs font-extrabold text-amber-800 hover:bg-amber-100"
                        >
                          <XCircle className="h-4 w-4" />
                          Cabut ACC
                        </button>
                        <button
                          type="button"
                          onClick={() => void handleDeleteUser(t)}
                          className="rounded-xl p-2 text-slate-400 hover:bg-red-50 hover:text-brand-red"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ) : null}

        {/* TAB 3: MONITOR ALL CLASSES & STUDENTS */}
        {tab === "monitor" ? (
          <div className="space-y-6">
            <div className="rounded-3xl border border-brand-line bg-white p-6 shadow-sm">
              <h2 className="text-lg font-extrabold text-brand-deep">
                Semua Kelas Terdaftar ({classes.length})
              </h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {classes.map((c) => (
                  <div
                    key={c.id}
                    className="flex items-center justify-between rounded-2xl border border-brand-line bg-brand-surface/50 p-4"
                  >
                    <div>
                      <p className="font-extrabold text-brand-deep">
                        {c.name} ({c.grade})
                      </p>
                      <p className="text-xs text-slate-500">
                        {c.school} • Guru: {c.teacherName}
                      </p>
                      <p className="mt-1 font-mono text-xs font-extrabold text-brand">
                        Kode: {c.code}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={async () => {
                        if (!window.confirm(`Hapus kelas ${c.name}?`)) return;
                        await deleteClass(c);
                        await loadAll();
                      }}
                      className="rounded-xl p-2 text-slate-400 hover:bg-red-50 hover:text-brand-red"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-brand-line bg-white p-6 shadow-sm">
              <h2 className="text-lg font-extrabold text-brand-deep">
                Semua Progres Siswa ({progressList.length})
              </h2>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[680px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-brand-line text-xs font-extrabold uppercase text-slate-500">
                      <th className="pb-3 pr-4">Siswa</th>
                      <th className="pb-3 pr-4">Sekolah</th>
                      <th className="pb-3 pr-4">Poin</th>
                      <th className="pb-3 pr-4">Misi</th>
                      <th className="pb-3 pr-4">Jentik</th>
                      <th className="pb-3 text-right">Detail</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-brand-line/40">
                    {progressList.map((s) => (
                      <tr key={s.uid} className="hover:bg-brand-surface/50">
                        <td className="py-3 pr-4 font-extrabold text-brand-deep">
                          {s.name} (Kls {s.grade})
                        </td>
                        <td className="py-3 pr-4 text-slate-600">{s.school}</td>
                        <td className="py-3 pr-4 font-extrabold text-brand">{s.poin}</td>
                        <td className="py-3 pr-4 font-bold">{s.stats?.missions ?? 0}</td>
                        <td className="py-3 pr-4 font-bold text-brand-red">
                          {s.stats?.larvae ?? 0}
                        </td>
                        <td className="py-3 text-right">
                          <button
                            type="button"
                            onClick={() => setDetailStudent(s)}
                            className="inline-flex items-center gap-1 rounded-xl bg-brand-ice px-3 py-1.5 text-xs font-extrabold text-brand-hot hover:bg-brand hover:text-white"
                          >
                            <Eye className="h-3.5 w-3.5" />
                            Lihat
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        ) : null}

        {/* TAB 4: RESET & FULL CONTROL */}
        {tab === "reset" ? (
          <div className="space-y-6">
            <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-3xl border border-brand-line bg-white p-6 shadow-sm">
                <h3 className="text-base font-extrabold text-brand-deep">
                  Reset Progres &amp; Leaderboard
                </h3>
                <p className="mt-2 text-xs font-medium leading-relaxed text-slate-500">
                  Menghapus seluruh poin, misi, linimasa aktivitas, dan papan peringkat siswa tanpa menghapus akun atau kelas.
                </p>
                <button
                  type="button"
                  disabled={resetting}
                  onClick={() => void runReset("progress")}
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 px-4 py-2.5 text-xs font-extrabold uppercase text-white transition hover:bg-amber-600 disabled:opacity-50"
                >
                  <RotateCcw className="h-4 w-4" />
                  Reset Progres
                </button>
              </div>

              <div className="rounded-3xl border border-brand-line bg-white p-6 shadow-sm">
                <h3 className="text-base font-extrabold text-brand-deep">
                  Reset Semua Kelas &amp; Kode
                </h3>
                <p className="mt-2 text-xs font-medium leading-relaxed text-slate-500">
                  Menghapus semua kelas dan kode kelas (`classes` &amp; `classCodes`) untuk persiapan tahun ajaran baru.
                </p>
                <button
                  type="button"
                  disabled={resetting}
                  onClick={() => void runReset("classes")}
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-amber-600 px-4 py-2.5 text-xs font-extrabold uppercase text-white transition hover:bg-amber-700 disabled:opacity-50"
                >
                  <RotateCcw className="h-4 w-4" />
                  Reset Kelas
                </button>
              </div>

              <div className="rounded-3xl border border-brand-line bg-white p-6 shadow-sm">
                <h3 className="text-base font-extrabold text-brand-deep">
                  Reset Semua Data Siswa
                </h3>
                <p className="mt-2 text-xs font-medium leading-relaxed text-slate-500">
                  Menghapus profil seluruh siswa, progres, dan leaderboard. Akun guru &amp; admin tetap aman.
                </p>
                <button
                  type="button"
                  disabled={resetting}
                  onClick={() => void runReset("students")}
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-red px-4 py-2.5 text-xs font-extrabold uppercase text-white transition hover:brightness-90 disabled:opacity-50"
                >
                  <Trash2 className="h-4 w-4" />
                  Reset Data Siswa
                </button>
              </div>
            </div>

            {/* Danger zone: Reset Total */}
            <div className="rounded-3xl border-2 border-brand-red/40 bg-red-50/70 p-6">
              <div className="flex items-start gap-3">
                <AlertTriangle className="mt-0.5 h-6 w-6 shrink-0 text-brand-red" />
                <div className="flex-1">
                  <h3 className="text-lg font-extrabold text-brand-red">
                    Reset Total Semua Data Firestore
                  </h3>
                  <p className="mt-1 text-sm font-medium text-red-900/80">
                    Menghapus seluruh data siswa, guru, kelas, kode kelas,
                    progres misi, riwayat, dan leaderboard. Hanya akun Admin
                    yang dipertahankan.
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <input
                      type="text"
                      value={resetConfirmText}
                      onChange={(e) => setResetConfirmText(e.target.value)}
                      placeholder='Ketik "RESET" untuk konfirmasi'
                      className="w-64 rounded-xl border border-red-300 bg-white px-4 py-2.5 text-sm font-bold text-brand-deep outline-none focus:border-brand-red"
                    />
                    <button
                      type="button"
                      disabled={resetting || resetConfirmText.trim().toUpperCase() !== "RESET"}
                      onClick={() => void runReset("all")}
                      className="inline-flex items-center gap-2 rounded-xl bg-brand-red px-5 py-2.5 text-sm font-extrabold uppercase text-white transition hover:brightness-90 disabled:opacity-40"
                    >
                      <Trash2 className="h-4 w-4" />
                      {resetting ? "Mereset..." : "Reset Total Database"}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </main>

      <StudentDetailModal
        student={detailStudent}
        onClose={() => setDetailStudent(null)}
      />
    </div>
  );
}
