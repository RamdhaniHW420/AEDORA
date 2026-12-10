"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Check,
  Copy,
  Eye,
  GraduationCap,
  LogOut,
  Plus,
  RefreshCw,
  Search,
  ShieldAlert,
  Trash2,
  Trophy,
  Users,
} from "lucide-react";
import { useAuth } from "@/lib/auth";
import {
  createClass,
  deleteClass,
  fetchClassProgress,
  fetchClassStudents,
  fetchTeacherClasses,
} from "@/lib/api";
import type { ClassDoc, ProgressDoc, UserProfile } from "@/lib/types";
import { StudentDetailModal } from "@/components/StudentDetailModal";

export default function TeacherDashboardPage() {
  const router = useRouter();
  const { profile, loading, signOut } = useAuth();
  const [classes, setClasses] = useState<ClassDoc[]>([]);
  const [progressList, setProgressList] = useState<ProgressDoc[]>([]);
  const [students, setStudents] = useState<UserProfile[]>([]);
  const [busy, setBusy] = useState(true);
  const [creating, setCreating] = useState(false);

  const [className, setClassName] = useState("");
  const [grade, setGrade] = useState("VII");
  const [school, setSchool] = useState("");
  const [selectedClassId, setSelectedClassId] = useState<string>("ALL");
  const [search, setSearch] = useState("");
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [detailStudent, setDetailStudent] = useState<ProgressDoc | null>(null);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    if (loading) return;
    if (!profile) {
      router.replace("/login");
      return;
    }
    if (profile.role === "admin") {
      router.replace("/admin");
      return;
    }
    if (profile.role !== "teacher" || !profile.approved) {
      router.replace("/login");
      return;
    }
    setSchool(profile.school || "");
  }, [loading, profile, router]);

  const loadData = useCallback(async () => {
    if (!profile?.uid) return;
    setBusy(true);
    try {
      const cls = await fetchTeacherClasses(profile.uid);
      setClasses(cls);
      const ids = cls.map((c) => c.id);
      const [prog, studs] = await Promise.all([
        fetchClassProgress(ids),
        fetchClassStudents(ids),
      ]);
      setProgressList(prog);
      setStudents(studs);
    } finally {
      setBusy(false);
    }
  }, [profile?.uid]);

  useEffect(() => {
    if (profile?.role === "teacher" && profile.approved) {
      void loadData();
    }
  }, [profile, loadData]);

  const onCreateClass = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile || !className.trim()) return;
    setCreating(true);
    setNotice("");
    try {
      const created = await createClass({
        name: className,
        grade,
        school: school || profile.school || "Sekolah AEDORA",
        teacherId: profile.uid,
        teacherName: profile.name,
      });
      setClassName("");
      setNotice(`Kelas "${created.name}" berhasil dibuat dengan kode ${created.code}`);
      await loadData();
    } catch (ex) {
      setNotice((ex as Error).message);
    } finally {
      setCreating(false);
    }
  };

  const onDeleteClass = async (cls: ClassDoc) => {
    if (!window.confirm(`Hapus kelas "${cls.name}" (kode ${cls.code})?`)) return;
    await deleteClass(cls);
    await loadData();
  };

  const copyCode = (code: string) => {
    void navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 1800);
  };

  const classMap = useMemo(
    () => Object.fromEntries(classes.map((c) => [c.id, c])),
    [classes],
  );

  // Gabungkan siswa yang sudah punya progress + siswa baru yang belum main misi
  const combinedStudents = useMemo(() => {
    const byUid = new Map<string, ProgressDoc>();
    progressList.forEach((p) => byUid.set(p.uid, p));
    students.forEach((s) => {
      if (!byUid.has(s.uid)) {
        byUid.set(s.uid, {
          uid: s.uid,
          classId: s.classId ?? "",
          name: s.name,
          avatar: s.avatar ?? "boy1",
          school: s.school ?? "",
          grade: s.grade ?? "",
          quiz: { best: 0, last: 0, attempts: 0 },
          missions: {},
          stats: {
            missions: 0,
            clean: 0,
            larvae: 0,
            great: 0,
            scoreSum: 0,
            best: 0,
            bonus: 0,
            bestStreak: 0,
          },
          daily: {},
          streak: 0,
          poin: 0,
          xp: 0,
          level: 1,
          achievements: [],
          activity: { label: "Baru bergabung", at: s.createdAt },
          updatedAt: s.createdAt,
          lastActiveAt: s.createdAt,
        });
      }
    });
    return Array.from(byUid.values())
      .filter((p) => (selectedClassId === "ALL" ? true : p.classId === selectedClassId))
      .filter((p) => p.name.toLowerCase().includes(search.trim().toLowerCase()))
      .sort((a, b) => (b.poin ?? 0) - (a.poin ?? 0));
  }, [progressList, students, selectedClassId, search]);

  const totalMissions = progressList.reduce((acc, p) => acc + (p.stats?.missions ?? 0), 0);
  const totalLarvae = progressList.reduce((acc, p) => acc + (p.stats?.larvae ?? 0), 0);

  if (loading || !profile) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-brand-surface text-sm font-bold text-brand-deep">
        Memuat Dasbor Guru...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-surface">
      {/* Top Navbar */}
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
            <span className="hidden rounded-full bg-brand-ice px-3 py-1 text-xs font-extrabold uppercase text-brand-hot sm:inline-block">
              Dasbor Guru
            </span>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-extrabold text-brand-deep">{profile.name}</p>
              <p className="text-xs font-semibold text-slate-500">{profile.school}</p>
            </div>
            <button
              type="button"
              onClick={() => void loadData()}
              className="rounded-xl border border-brand-line bg-white p-2.5 text-brand transition hover:bg-brand-ice"
              title="Muat ulang data"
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

      <main className="mx-auto max-w-7xl space-y-8 px-5 py-8">
        {/* KPI Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: GraduationCap, label: "Kelas Aktif", value: classes.length, tone: "bg-brand-ice text-brand" },
            { icon: Users, label: "Total Siswa", value: combinedStudents.length, tone: "bg-brand-grape/15 text-brand-grape" },
            { icon: Trophy, label: "Misi 3M Selesai", value: totalMissions, tone: "bg-brand-leaf/15 text-brand-leaf" },
            { icon: ShieldAlert, label: "Temuan Jentik", value: totalLarvae, tone: "bg-brand-red/15 text-brand-red" },
          ].map((k) => (
            <div
              key={k.label}
              className="flex items-center gap-4 rounded-3xl border border-brand-line bg-white p-5 shadow-sm"
            >
              <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${k.tone}`}>
                <k.icon className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  {k.label}
                </p>
                <p className="text-2xl font-extrabold text-brand-deep">{k.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Form Buat Kelas + Daftar Kelas */}
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="rounded-3xl border border-brand-line bg-white p-6 shadow-sm lg:col-span-4">
            <h2 className="text-lg font-extrabold text-brand-deep">
              Buat Kelas Baru
            </h2>
            <p className="mt-1 text-xs font-medium text-slate-500">
              Kode kelas otomatis dibuat agar siswa bisa bergabung lewat aplikasi mobile.
            </p>
            <form onSubmit={onCreateClass} className="mt-5 space-y-3.5">
              <div>
                <label className="mb-1 block text-xs font-extrabold uppercase text-brand-deep">
                  Nama Kelas
                </label>
                <input
                  type="text"
                  required
                  value={className}
                  onChange={(e) => setClassName(e.target.value)}
                  placeholder="Contoh: VIII-A"
                  className="w-full rounded-xl border border-brand-line bg-brand-surface/50 px-3.5 py-2.5 text-sm font-semibold text-brand-deep outline-none focus:border-brand focus:bg-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-extrabold uppercase text-brand-deep">
                  Tingkat
                </label>
                <select
                  value={grade}
                  onChange={(e) => setGrade(e.target.value)}
                  className="w-full rounded-xl border border-brand-line bg-brand-surface/50 px-3.5 py-2.5 text-sm font-semibold text-brand-deep outline-none focus:border-brand focus:bg-white"
                >
                  <option value="VII">Kelas VII</option>
                  <option value="VIII">Kelas VIII</option>
                  <option value="IX">Kelas IX</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-extrabold uppercase text-brand-deep">
                  Sekolah
                </label>
                <input
                  type="text"
                  required
                  value={school}
                  onChange={(e) => setSchool(e.target.value)}
                  placeholder="Nama sekolah"
                  className="w-full rounded-xl border border-brand-line bg-brand-surface/50 px-3.5 py-2.5 text-sm font-semibold text-brand-deep outline-none focus:border-brand focus:bg-white"
                />
              </div>
              <button
                type="submit"
                disabled={creating}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-4 py-3 text-sm font-extrabold text-white transition hover:bg-brand-hot disabled:opacity-60"
              >
                <Plus className="h-4 w-4" />
                {creating ? "Membuat..." : "Buat Kelas & Kode"}
              </button>
              {notice ? (
                <p className="rounded-xl bg-brand-ice p-3 text-xs font-bold text-brand-hot">
                  {notice}
                </p>
              ) : null}
            </form>
          </div>

          <div className="rounded-3xl border border-brand-line bg-white p-6 shadow-sm lg:col-span-8">
            <h2 className="text-lg font-extrabold text-brand-deep">
              Daftar Kelas &amp; Kode Gabung ({classes.length})
            </h2>
            {classes.length === 0 ? (
              <p className="mt-4 rounded-2xl bg-brand-surface p-6 text-center text-sm font-semibold text-slate-500">
                Belum ada kelas. Buat kelas pertamamu di sebelah kiri untuk mendapatkan kode kelas.
              </p>
            ) : (
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {classes.map((cls) => (
                  <div
                    key={cls.id}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-brand-line bg-brand-surface/60 p-4"
                  >
                    <div>
                      <p className="text-base font-extrabold text-brand-deep">
                        {cls.name} <span className="text-xs text-brand">({cls.grade})</span>
                      </p>
                      <p className="text-xs font-medium text-slate-500">{cls.school}</p>
                      <div className="mt-2 inline-flex items-center gap-2 rounded-lg bg-white px-2.5 py-1 ring-1 ring-brand-line">
                        <span className="font-mono text-sm font-extrabold tracking-widest text-brand-hot">
                          {cls.code}
                        </span>
                        <button
                          type="button"
                          onClick={() => copyCode(cls.code)}
                          className="text-brand hover:text-brand-hot"
                          title="Salin kode kelas"
                        >
                          {copiedCode === cls.code ? (
                            <Check className="h-4 w-4 text-brand-leaf" />
                          ) : (
                            <Copy className="h-4 w-4" />
                          )}
                        </button>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => void onDeleteClass(cls)}
                      className="rounded-xl p-2 text-slate-400 transition hover:bg-red-50 hover:text-brand-red"
                      title="Hapus kelas"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Tabel Monitoring Siswa */}
        <div className="rounded-3xl border border-brand-line bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-extrabold text-brand-deep">
                Pemantauan Progres Siswa
              </h2>
              <p className="text-xs font-medium text-slate-500">
                Klik Detail untuk melihat riwayat foto misi 3M Plus dan aktivitas harian siswa.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Cari nama siswa..."
                  className="rounded-xl border border-brand-line bg-brand-surface/50 py-2 pl-9 pr-3 text-sm font-semibold text-brand-deep outline-none focus:border-brand focus:bg-white"
                />
              </div>
              <select
                value={selectedClassId}
                onChange={(e) => setSelectedClassId(e.target.value)}
                className="rounded-xl border border-brand-line bg-brand-surface/50 px-3.5 py-2 text-sm font-bold text-brand-deep outline-none focus:border-brand focus:bg-white"
              >
                <option value="ALL">Semua Kelas</option>
                {classes.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} ({c.code})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[700px] text-left text-sm">
              <thead>
                <tr className="border-b border-brand-line text-xs font-extrabold uppercase tracking-wider text-slate-500">
                  <th className="pb-3 pr-4">Siswa</th>
                  <th className="pb-3 pr-4">Kelas</th>
                  <th className="pb-3 pr-4">Poin / LV</th>
                  <th className="pb-3 pr-4">Misi</th>
                  <th className="pb-3 pr-4">Jentik</th>
                  <th className="pb-3 pr-4">Kuis</th>
                  <th className="pb-3 pr-4">Streak</th>
                  <th className="pb-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-line/40">
                {combinedStudents.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="py-10 text-center text-sm font-semibold text-slate-500">
                      Belum ada siswa pada filter ini.
                    </td>
                  </tr>
                ) : (
                  combinedStudents.map((s) => (
                    <tr key={s.uid} className="hover:bg-brand-surface/60">
                      <td className="py-3.5 pr-4">
                        <div className="flex items-center gap-3">
                          <Image
                            src={`/assets/${s.avatar || "boy1"}.png`}
                            alt={s.name}
                            width={38}
                            height={38}
                            className="h-9 w-9 rounded-full border border-brand-sky"
                          />
                          <div>
                            <p className="font-extrabold text-brand-deep">{s.name}</p>
                            <p className="text-xs text-slate-500">{s.activity?.label}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5 pr-4 font-bold text-slate-600">
                        {classMap[s.classId]?.name ?? s.grade}
                      </td>
                      <td className="py-3.5 pr-4">
                        <span className="font-extrabold text-brand">{s.poin ?? 0}</span>
                        <span className="ml-1.5 rounded-full bg-brand-lemon/40 px-2 py-0.5 text-[11px] font-extrabold text-brand-deep">
                          LV {s.level ?? 1}
                        </span>
                      </td>
                      <td className="py-3.5 pr-4 font-bold text-brand-deep">
                        {s.stats?.missions ?? 0}
                      </td>
                      <td className="py-3.5 pr-4 font-bold text-brand-red">
                        {s.stats?.larvae ?? 0}
                      </td>
                      <td className="py-3.5 pr-4 font-bold text-brand-deep">
                        {s.quiz?.best ?? 0}/10
                      </td>
                      <td className="py-3.5 pr-4 font-bold text-brand-sun">
                        {s.streak ?? 0} hr
                      </td>
                      <td className="py-3.5 text-right">
                        <button
                          type="button"
                          onClick={() => setDetailStudent(s)}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-brand-ice px-3 py-1.5 text-xs font-extrabold text-brand-hot transition hover:bg-brand hover:text-white"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          Detail
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      <StudentDetailModal
        student={detailStudent}
        onClose={() => setDetailStudent(null)}
      />
    </div>
  );
}
