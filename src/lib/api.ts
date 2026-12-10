import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from "firebase/firestore";
import { ADMIN_INVITE_CODE, auth, db } from "./firebase";
import type {
  ActivityEvent,
  ClassDoc,
  LeaderEntry,
  ProgressDoc,
  UserProfile,
} from "./types";

function friendlyAuthError(e: unknown): string {
  const code = (e as { code?: string })?.code ?? "";
  if (code.includes("email-already-in-use")) return "Email ini sudah terdaftar.";
  if (code.includes("weak-password")) return "Kata sandi minimal 6 karakter.";
  if (
    code.includes("invalid-credential") ||
    code.includes("wrong-password") ||
    code.includes("user-not-found") ||
    code.includes("invalid-email")
  ) {
    return "Email atau kata sandi tidak sesuai.";
  }
  if (code.includes("permission-denied"))
    return "Akses ditolak oleh aturan Firestore. Pastikan firestore.rules terbaru sudah di-deploy.";
  return (e as Error)?.message || "Terjadi kesalahan. Coba lagi.";
}

export async function loginWebAccount(email: string, password: string): Promise<UserProfile | null> {
  if (!auth || !db) throw new Error("Firebase belum dikonfigurasi.");
  try {
    const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
    const snap = await getDoc(doc(db, "users", cred.user.uid));
    return snap.exists() ? (snap.data() as UserProfile) : null;
  } catch (e) {
    throw new Error(friendlyAuthError(e));
  }
}

export async function registerWebAccount(input: {
  role: "teacher" | "admin";
  name: string;
  email: string;
  password: string;
  school: string;
  adminCode?: string;
}): Promise<UserProfile> {
  if (!auth || !db) throw new Error("Firebase belum dikonfigurasi.");
  if (input.name.trim().length < 2) throw new Error("Nama lengkap wajib diisi.");
  if (input.password.length < 6) throw new Error("Kata sandi minimal 6 karakter.");
  if (input.role === "teacher" && input.school.trim().length < 2) {
    throw new Error("Nama sekolah wajib diisi untuk akun guru.");
  }
  if (input.role === "admin") {
    if ((input.adminCode ?? "").trim() !== ADMIN_INVITE_CODE) {
      throw new Error("Kode akses Admin tidak valid.");
    }
  }

  try {
    const cred = await createUserWithEmailAndPassword(auth, input.email.trim(), input.password);
    const profile: UserProfile = {
      uid: cred.user.uid,
      role: input.role,
      name: input.name.trim(),
      email: input.email.trim().toLowerCase(),
      school: input.school.trim() || "Pusat AEDORA",
      approved: input.role === "admin",
      createdAt: Date.now(),
    };
    await setDoc(doc(db, "users", profile.uid), profile);
    return profile;
  } catch (e) {
    throw new Error(friendlyAuthError(e));
  }
}

function generateClassCode(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let out = "AED";
  for (let i = 0; i < 4; i++) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}

export async function createClass(input: {
  name: string;
  grade: string;
  school: string;
  teacherId: string;
  teacherName: string;
}): Promise<ClassDoc> {
  if (!db) throw new Error("Firebase belum siap.");
  let code = generateClassCode();
  for (let i = 0; i < 5; i++) {
    const existing = await getDoc(doc(db, "classCodes", code));
    if (!existing.exists()) break;
    code = generateClassCode();
  }
  const classRef = doc(collection(db, "classes"));
  const cls: ClassDoc = {
    id: classRef.id,
    name: input.name.trim(),
    grade: input.grade.trim(),
    school: input.school.trim(),
    code,
    teacherId: input.teacherId,
    teacherName: input.teacherName,
    createdAt: Date.now(),
  };
  await setDoc(classRef, cls);
  await setDoc(doc(db, "classCodes", code), {
    classId: cls.id,
    teacherId: input.teacherId,
    school: cls.school,
    name: cls.name,
  });
  return cls;
}

export async function deleteClass(cls: ClassDoc): Promise<void> {
  if (!db) return;
  await deleteDoc(doc(db, "classes", cls.id));
  if (cls.code) {
    try {
      await deleteDoc(doc(db, "classCodes", cls.code));
    } catch {
      /* abaikan jika kode sudah terhapus */
    }
  }
}

export async function fetchTeacherClasses(teacherId: string): Promise<ClassDoc[]> {
  if (!db) return [];
  const snap = await getDocs(
    query(collection(db, "classes"), where("teacherId", "==", teacherId)),
  );
  return snap.docs
    .map((d) => ({ ...(d.data() as ClassDoc), id: d.id }))
    .sort((a, b) => b.createdAt - a.createdAt);
}

export async function fetchClassProgress(classIds: string[]): Promise<ProgressDoc[]> {
  if (!db || classIds.length === 0) return [];
  const out: ProgressDoc[] = [];
  for (let i = 0; i < classIds.length; i += 10) {
    const chunk = classIds.slice(i, i + 10);
    const snap = await getDocs(
      query(collection(db, "progress"), where("classId", "in", chunk)),
    );
    snap.docs.forEach((d) => out.push(d.data() as ProgressDoc));
  }
  return out.sort((a, b) => (b.poin ?? 0) - (a.poin ?? 0));
}

export async function fetchClassStudents(classIds: string[]): Promise<UserProfile[]> {
  if (!db || classIds.length === 0) return [];
  const out: UserProfile[] = [];
  for (let i = 0; i < classIds.length; i += 10) {
    const chunk = classIds.slice(i, i + 10);
    const snap = await getDocs(
      query(collection(db, "users"), where("classId", "in", chunk)),
    );
    snap.docs.forEach((d) => out.push(d.data() as UserProfile));
  }
  return out.sort((a, b) => (b.createdAt ?? 0) - (a.createdAt ?? 0));
}

export async function fetchStudentEvents(uid: string): Promise<ActivityEvent[]> {
  if (!db) return [];
  try {
    const snap = await getDocs(
      query(collection(db, "progress", uid, "events"), orderBy("at", "desc"), limit(40)),
    );
    return snap.docs.map((d) => ({ ...(d.data() as ActivityEvent), id: d.id }));
  } catch {
    return [];
  }
}

// ---------- Admin Full-Access APIs ----------
export async function fetchAllUsers(): Promise<UserProfile[]> {
  if (!db) return [];
  const snap = await getDocs(collection(db, "users"));
  return snap.docs
    .map((d) => d.data() as UserProfile)
    .sort((a, b) => (b.createdAt ?? 0) - (a.createdAt ?? 0));
}

export async function fetchAllClasses(): Promise<ClassDoc[]> {
  if (!db) return [];
  const snap = await getDocs(collection(db, "classes"));
  return snap.docs
    .map((d) => ({ ...(d.data() as ClassDoc), id: d.id }))
    .sort((a, b) => (b.createdAt ?? 0) - (a.createdAt ?? 0));
}

export async function fetchAllProgress(): Promise<ProgressDoc[]> {
  if (!db) return [];
  const snap = await getDocs(collection(db, "progress"));
  return snap.docs
    .map((d) => d.data() as ProgressDoc)
    .sort((a, b) => (b.poin ?? 0) - (a.poin ?? 0));
}

export async function fetchAllLeaderboard(): Promise<LeaderEntry[]> {
  if (!db) return [];
  const snap = await getDocs(collection(db, "leaderboard"));
  return snap.docs
    .map((d) => d.data() as LeaderEntry)
    .sort((a, b) => (b.poin ?? 0) - (a.poin ?? 0));
}

export async function setTeacherApproval(uid: string, approved: boolean): Promise<void> {
  if (!db) return;
  await updateDoc(doc(db, "users", uid), { approved });
}

export async function deleteUserProfile(uid: string): Promise<void> {
  if (!db) return;
  await deleteDoc(doc(db, "users", uid));
}

async function deleteCollectionDocs(colName: string, filterFn?: (data: Record<string, unknown>) => boolean): Promise<number> {
  if (!db) return 0;
  const snap = await getDocs(collection(db, colName));
  const targets = snap.docs.filter((d) => (!filterFn ? true : filterFn(d.data())));
  let count = 0;
  for (let i = 0; i < targets.length; i += 400) {
    const batch = writeBatch(db);
    targets.slice(i, i + 400).forEach((d) => {
      batch.delete(d.ref);
      count++;
    });
    await batch.commit();
  }
  return count;
}

export async function resetProgressAndLeaderboard(): Promise<{ progress: number; leaderboard: number }> {
  if (!db) return { progress: 0, leaderboard: 0 };
  // Hapus subkoleksi events per siswa dulu
  const progSnap = await getDocs(collection(db, "progress"));
  for (const p of progSnap.docs) {
    const evSnap = await getDocs(collection(db, "progress", p.id, "events"));
    if (!evSnap.empty) {
      const batch = writeBatch(db);
      evSnap.docs.forEach((e) => batch.delete(e.ref));
      await batch.commit();
    }
  }
  const progress = await deleteCollectionDocs("progress");
  const leaderboard = await deleteCollectionDocs("leaderboard");
  return { progress, leaderboard };
}

export async function resetAllClasses(): Promise<{ classes: number; classCodes: number }> {
  const classes = await deleteCollectionDocs("classes");
  const classCodes = await deleteCollectionDocs("classCodes");
  return { classes, classCodes };
}

export async function resetAllStudents(): Promise<{ students: number; progress: number; leaderboard: number }> {
  const { progress, leaderboard } = await resetProgressAndLeaderboard();
  const students = await deleteCollectionDocs("users", (d) => d.role === "student");
  return { students, progress, leaderboard };
}

export async function resetEntireDatabase(keepAdminUid: string): Promise<{
  users: number;
  classes: number;
  classCodes: number;
  progress: number;
  leaderboard: number;
}> {
  const { progress, leaderboard } = await resetProgressAndLeaderboard();
  const { classes, classCodes } = await resetAllClasses();
  const users = await deleteCollectionDocs(
    "users",
    (d) => d.uid !== keepAdminUid && d.role !== "admin",
  );
  return { users, classes, classCodes, progress, leaderboard };
}
