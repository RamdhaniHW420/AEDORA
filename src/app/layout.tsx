import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/lib/auth";

export const metadata: Metadata = {
  title: "AEDORA — Inovasi Digital Pencegahan DBD di Sekolah",
  description:
    "Platform edukasi gamifikasi 3M Plus berbasis AI untuk siswa, dasbor pemantauan guru, dan kontrol admin terpusat.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased selection:bg-brand-sky/30 selection:text-brand-deep">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
