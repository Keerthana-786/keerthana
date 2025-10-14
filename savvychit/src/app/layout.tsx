import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import NavBar from "@/components/NavBar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SavvyChit – Smart Peer‑to‑Peer Lending",
  description: "Fintech demo: KYC, lending, dashboard with neon UI",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#05060a] text-cyan-100`}
      >
        <div className="relative min-h-screen">
          {/* Neon radial glow background */}
          <div
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(600px_300px_at_10%_0%,rgba(34,211,238,0.25),transparent_60%),radial-gradient(800px_400px_at_90%_10%,rgba(56,189,248,0.15),transparent_60%)]"
          />
          <NavBar />
          <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {children}
          </main>
          <footer className="mt-16 py-8 text-center text-cyan-300/60">
            <p className="text-sm">© {new Date().getFullYear()} SavvyChit Demo</p>
          </footer>
        </div>
      </body>
    </html>
  );
}
