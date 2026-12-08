import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Panduan Bermain CTF',
  description:
    'Panduan lengkap bermain Capture The Flag (CTF) di POLIJE CTF: cara daftar, mencari celah, mengirim flag, sistem poin dinamis, dan etika kompetisi.',
  alternates: {
    canonical: '/panduan',
  },
}

export default function PanduanLayout({ children }: { children: React.ReactNode }) {
  return children
}

