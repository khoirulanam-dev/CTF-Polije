import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Daftar Akun Peserta',
  description:
    'Buat akun gratis di POLIJE CTF Platform untuk mulai memecahkan tantangan cybersecurity, mengumpulkan flag, dan bersaing di scoreboard.',
  alternates: {
    canonical: '/register',
  },
}

export default function RegisterLayout({ children }: { children: React.ReactNode }) {
  return children
}

