"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useAuth } from "@/lib/auth";

const LINKS = [
  { id: "beranda", label: "Beranda" },
  { id: "tentang", label: "Tentang" },
  { id: "ekosistem", label: "Ekosistem" },
  { id: "cara-kerja", label: "Cara Kerja" },
  { id: "visi-misi", label: "Visi Misi" },
  { id: "tim", label: "Tim" },
];

export default function Navbar() {
  const [active, setActive] = useState("beranda");
  const [scrolled, setScrolled] = useState(false);
  const { profile } = useAuth();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        }),
      { rootMargin: "-42% 0px -48% 0px" },
    );
    LINKS.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  const dashHref =
    profile?.role === "admin"
      ? "/admin"
      : profile?.role === "teacher"
        ? "/dashboard"
        : "/login";
  const dashLabel = profile ? "Dashboard" : "Masuk";

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.2, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-3 top-3 z-50 lg:inset-x-[3.5%]"
    >
      <nav
        className={`flex items-center justify-between rounded-full px-5 py-2.5 transition-all duration-500 lg:px-8 ${
          scrolled
            ? "bg-white/85 shadow-[0_8px_30px_rgba(14,72,120,0.10)] backdrop-blur-xl ring-1 ring-brand-line/60"
            : "bg-white/60 backdrop-blur-md ring-1 ring-brand-line/35"
        }`}
      >
        <a href="#beranda" aria-label="AEDORA" className="flex items-center gap-2.5">
          <Image
            src="/assets/logo.png"
            alt="AEDORA"
            width={140}
            height={60}
            priority
            className="h-10 w-auto"
          />
        </a>
        <ul className="hidden items-center gap-0.5 lg:flex">
          {LINKS.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                className="relative block px-3.5 py-2 text-[13px] font-extrabold uppercase tracking-wide text-brand-deep"
              >
                {active === l.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-brand-sky/25"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#download"
              className="ml-1 inline-block rounded-full border border-brand-line bg-brand-surface px-4 py-2 text-[13px] font-extrabold uppercase tracking-wide text-brand-hot transition hover:bg-brand-ice"
            >
              Download
            </a>
          </li>
          <li>
            <Link
              href={dashHref}
              className="ml-2 inline-block rounded-full bg-brand px-5 py-2 text-[13px] font-extrabold uppercase tracking-wide text-white shadow-[0_8px_20px_rgba(22,119,200,0.3)] transition hover:bg-brand-hot"
            >
              {dashLabel}
            </Link>
          </li>
        </ul>
        <Link
          href={dashHref}
          className="rounded-full bg-brand px-4 py-2 text-xs font-extrabold uppercase text-white lg:hidden"
        >
          {dashLabel}
        </Link>
      </nav>
    </motion.header>
  );
}
