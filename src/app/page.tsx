import type { Metadata } from "next";
import Link from "next/link";
import APP from "@/config";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

const CATEGORIES = [
  {
    name: "Web Exploitation",
    desc: "Analisis kerentanan aplikasi web seperti SQLi, XSS, IDOR, SSRF, hingga celah logika bisnis modern.",
  },
  {
    name: "Cryptography",
    desc: "Pecahkan cipher klasik, RSA, AES, elliptic curve, dan implementasi protokol kriptografi.",
  },
  {
    name: "Digital Forensics",
    desc: "Investigasi paket jaringan (PCAP), memori dump, steganografi, dan artefak file sistem.",
  },
  {
    name: "Reverse Engineering",
    desc: "Bedah binary ELF/PE, APK Android, hingga WebAssembly untuk memahami alur program tersembunyi.",
  },
  {
    name: "Binary Exploitation (Pwn)",
    desc: "Eksploitasi memori, buffer overflow, ROP chain, dan heap corruption pada layanan biner.",
  },
  {
    name: "OSINT & Bug Bounty",
    desc: "Penelusuran informasi terbuka serta praktik ethical hacking & responsible disclosure.",
  },
];

const STEPS = [
  {
    step: "01",
    title: "Daftar & Pilih Mode",
    desc: "Buat akun peserta secara gratis, lalu main secara solo atau bergabung dengan tim untuk berkompetisi.",
  },
  {
    step: "02",
    title: "Analisis & Pecahkan Soal",
    desc: "Pilih tantangan dari berbagai kategori dan tingkat kesulitan, unduh lampiran atau uji target layanan.",
  },
  {
    step: "03",
    title: "Kirim Flag & Naik Peringkat",
    desc: "Temukan string berformat POLIJE{...}, kirimkan untuk meraih poin dinamis, dan kejar posisi di Hall of Fame.",
  },
];

export default function HomePage() {
  return (
    <div className="relative min-h-[calc(100vh-64px)] bg-slate-950 overflow-hidden">
      {/* Background radial glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(37,99,235,0.18),transparent_70%),radial-gradient(circle_at_80%_70%,rgba(14,165,233,0.15),transparent_70%)]" />
      <div className="pointer-events-none absolute -bottom-40 right-[-10rem] h-[28rem] w-[28rem] rounded-full bg-sky-500/18 blur-3xl" />

      <div className="relative z-10 flex min-h-[calc(100vh-64px)] flex-col">
        <main className="flex-1 px-4">
          {/* Hero Section */}
          <section className="flex min-h-[72vh] flex-col items-center justify-center text-center py-14">
            <div className="max-w-4xl mx-auto space-y-6">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-orange-400 drop-shadow-[0_0_25px_rgba(248,163,88,0.35)]">
                Welcome to POLIJE CTF Platform
                <span className="ml-1 inline-block align-middle">🚩</span>
              </h1>

              <p className="text-sm sm:text-base text-slate-200 max-w-2xl mx-auto leading-relaxed">
                Latih kemampuan{" "}
                <span className="font-semibold text-sky-300">
                  cybersecurity &amp; ethical hacking
                </span>{" "}
                kamu melalui tantangan Jeopardy-style Capture The Flag (CTF) —
                pecahkan soal, kumpulkan flag, dan bersaing di leaderboard.
              </p>

              {/* Flag format pill */}
              <div className="flex justify-center">
                <div className="inline-flex items-center gap-2 rounded-full bg-slate-900/70 px-4 py-2 text-xs sm:text-sm text-sky-200 border border-sky-500/30 shadow-[0_0_25px_rgba(56,189,248,0.4)]">
                  <span className="text-pink-400">🏴‍☠️ Flag format:</span>
                  <code className="font-mono text-[0.78rem] sm:text-xs text-sky-100">
                    {APP.flagFormat}
                  </code>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-4 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
                <Link
                  href="/challenges"
                  className="rounded-xl bg-gradient-to-r from-sky-500 to-blue-500 px-6 py-2.5 text-sm font-semibold text-white shadow-[0_18px_40px_rgba(56,189,248,0.45)] transition hover:scale-[1.03] hover:-translate-y-0.5 active:scale-[0.98]"
                >
                  Start Challenges
                </Link>

                <Link
                  href="/panduan"
                  className="rounded-xl border border-slate-600/70 bg-slate-900/60 px-6 py-2.5 text-sm font-semibold text-slate-100 transition hover:border-sky-500/70 hover:bg-slate-900/90"
                >
                  Panduan CTF
                </Link>

                <Link
                  href="/rules"
                  className="rounded-xl border border-slate-600/70 bg-slate-900/60 px-6 py-2.5 text-sm font-semibold text-slate-100 transition hover:border-sky-500/70 hover:bg-slate-900/90"
                >
                  Rules
                </Link>
              </div>
            </div>
          </section>

          {/* Categories Overview (SEO & Discovery) */}
          <section className="max-w-5xl mx-auto py-12 border-t border-white/10">
            <div className="text-center mb-8">
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                Kategori Tantangan Cybersecurity
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-slate-400 max-w-2xl mx-auto">
                Beragam soal Capture The Flag mulai dari tingkat pemula hingga
                mahir untuk mengasah skill keamanan siber secara legal dan terarah.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {CATEGORIES.map((cat) => (
                <article
                  key={cat.name}
                  className="rounded-2xl border border-slate-800/80 bg-slate-900/60 p-5 text-left transition hover:border-sky-500/40"
                >
                  <h3 className="text-sm font-bold text-sky-300">{cat.name}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                    {cat.desc}
                  </p>
                </article>
              ))}
            </div>
          </section>

          {/* Quickstart Steps */}
          <section className="max-w-5xl mx-auto py-12 border-t border-white/10">
            <div className="text-center mb-8">
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                Cara Mulai Bermain di POLIJE CTF
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {STEPS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-slate-800/80 bg-slate-900/50 p-5 text-left"
                >
                  <span className="font-mono text-xs font-bold text-orange-400">
                    STEP {item.step}
                  </span>
                  <h3 className="mt-1 text-sm font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 text-center">
              <Link
                href="/register"
                className="inline-flex items-center gap-2 rounded-xl border border-sky-500/40 bg-sky-500/10 px-5 py-2.5 text-xs sm:text-sm font-semibold text-sky-300 hover:bg-sky-500/20 transition"
              >
                Daftar Akun Sekarang &rarr;
              </Link>
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="mt-auto border-t border-white/10 py-6 text-center text-xs sm:text-sm text-slate-400 bg-slate-950/80 backdrop-blur-md">
          <div className="max-w-5xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2 font-medium text-slate-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
              <span>POLIJE CTF Platform</span>
              <span className="text-slate-600 hidden sm:inline">•</span>
              <span className="text-xs text-slate-400 hidden sm:inline">
                Competitive Cybersecurity
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-slate-400">
              <Link
                href="/panduan"
                className="hover:text-sky-300 transition-colors"
              >
                Panduan
              </Link>
              <Link
                href="/seasons"
                className="hover:text-sky-300 transition-colors"
              >
                Seasons
              </Link>
              <Link
                href="/challenges"
                className="hover:text-sky-300 transition-colors"
              >
                Challenges
              </Link>
              <Link
                href="/scoreboard"
                className="hover:text-sky-300 transition-colors"
              >
                Scoreboard
              </Link>
              <Link
                href="/rules"
                className="hover:text-sky-300 transition-colors"
              >
                Rules
              </Link>
              <a
                href={APP.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-sky-300 transition-colors"
              >
                GitHub
              </a>
            </div>

            <p className="text-xs text-slate-500">
              &copy; {new Date().getFullYear()} POLIJE CTF. All rights reserved.
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
