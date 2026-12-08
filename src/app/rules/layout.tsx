import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Peraturan & Etika Kompetisi',
  description:
    'Aturan resmi dan kode etik bermain di platform POLIJE CTF. Pahami batasan scope, larangan serangan destruktif, dan sistem penilaian.',
  alternates: {
    canonical: '/rules',
  },
}

export default function RulesLayout({ children }: { children: React.ReactNode }) {
  return children
}

