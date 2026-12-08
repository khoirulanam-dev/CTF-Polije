import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Masuk ke Platform',
  description:
    'Login ke akun POLIJE CTF Anda untuk mengakses tantangan cybersecurity, melacak progres kategori, dan mengirim flag.',
  alternates: {
    canonical: '/login',
  },
}

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return children
}

