import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Seasons & Hall of Fame',
  description:
    'Daftar musim kompetisi POLIJE CTF, Hall of Fame pemenang tiap season, arsip soal lampau, dan statistik peserta terbaik.',
  alternates: {
    canonical: '/seasons',
  },
}

export default function SeasonsLayout({ children }: { children: React.ReactNode }) {
  return children
}

