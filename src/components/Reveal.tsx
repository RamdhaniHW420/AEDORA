"use client";

import React from "react";
import { motion } from "framer-motion";

export function MaskWords({
  text,
  delay = 0,
  className = "",
}: {
  text: string;
  delay?: number;
  className?: string;
}) {
  const words = text.split(" ");
  return (
    <span className={className}>
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom">
          <motion.span
            initial={{ y: "105%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              delay: delay + i * 0.055,
              duration: 0.65,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="inline-block pr-[0.26em]"
          >
            {w}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

export function Orbit({ className = "" }: { className?: string }) {
  return (
    <motion.div
      aria-hidden
      animate={{ rotate: 360 }}
      transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
      className={`pointer-events-none absolute rounded-full border-2 border-dashed border-brand-sky/45 ${className}`}
    />
  );
}

export function FadeUp({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ delay, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
