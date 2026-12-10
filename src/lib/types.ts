export type UserRole = "student" | "teacher" | "admin";
export type AvatarId = "boy1" | "boy2" | "girl1" | "girl2";
export type Finding = "larvae" | "risky" | "safe";

export interface UserProfile {
  uid: string;
  role: UserRole;
  name: string;
  email?: string;
  username?: string;
  school?: string;
  grade?: string;
  classId?: string;
  classCode?: string;
  gender?: "L" | "P";
  avatar?: AvatarId;
  approved?: boolean;
  createdAt: number;
}

export interface ClassDoc {
  id: string;
  name: string;
  grade: string;
  school: string;
  code: string;
  teacherId: string;
  teacherName: string;
  createdAt: number;
}

export interface MissionResult {
  id: string;
  challengeId: string;
  title: string;
  place: string;
  startedAt: number;
  finishedAt: number;
  day: string;
  limitSec: number;
  usedSec: number;
  onTime: boolean;
  beforeFinding: Finding;
  larvaeSeen: number;
  issues: string[];
  afterClean: boolean;
  attempts: number;
  score: number;
  bonus: number;
  source: "ai" | "local";
}

export interface MissionStats {
  missions: number;
  clean: number;
  larvae: number;
  great: number;
  scoreSum: number;
  best: number;
  bonus: number;
  bestStreak: number;
}

export interface DayStat {
  n: number;
  clean: number;
  high: number;
  claimed: string[];
}

export interface ProgressDoc {
  uid: string;
  classId: string;
  name: string;
  avatar: AvatarId;
  school: string;
  grade: string;
  quiz: { best: number; last: number; attempts: number };
  missions: Record<string, MissionResult>;
  stats: MissionStats;
  daily: Record<string, DayStat>;
  streak: number;
  poin: number;
  xp: number;
  level: number;
  achievements: string[];
  activity: { label: string; at: number };
  updatedAt: number;
  lastActiveAt: number;
}

export interface ActivityEvent {
  id?: string;
  type: "quiz" | "mission" | "bonus" | "login";
  title: string;
  detail: string;
  points: number;
  at: number;
}

export interface LeaderEntry {
  uid: string;
  name: string;
  avatar: AvatarId;
  school: string;
  classId: string;
  poin: number;
  level: number;
  missions: number;
  streak: number;
  updatedAt: number;
}
