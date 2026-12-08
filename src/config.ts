export const APP = {
  shortName: 'POLIJE CTF',
  fullName: 'POLIJE CTF Platform',
  description:
    'Platform Capture The Flag (CTF) & latihan cybersecurity Indonesia. Asah skill Web Exploitation, Cryptography, Forensics, Reverse Engineering, Pwn, OSINT & Bug Bounty.',
  flagFormat: 'POLIJE{your_flag_here}',
  year: new Date().getFullYear(),
  challengeCategories: [
    'Intro',
    'Misc',
    'Osint',
    'Crypto',
    'Forensics',
    'Web',
    'Reverse',
    'Network',
    'Blockchain',
    'Binary Exploitation',
    'Boot2-Root',
    'Bug Bounty',
  ],
  links: {
    github: 'https://github.com/khoirulanam-dev/CTF-Polije',
    discord: 'https://discord.gg/bbVU2Ab2',
    nextjs: 'https://nextjs.org/',
    tailwind: 'https://tailwindcss.com/',
    framer: 'https://www.framer.com/motion/',
    supabase: 'https://supabase.com/',
    vercel: 'https://vercel.com/',
  },

  // Difficulty style mapping (use lowercase keys). Only color name, badge will map to classes.
  difficultyStyles: {
    Baby: 'cyan',
    Easy: 'green',
    Medium: 'yellow',
    Hard: 'red',
    Impossible: 'purple',
  },

  // Base URL (otomatis ambil dari env kalau ada, tanpa trailing slash)
  baseUrl: (
    process.env.NEXT_PUBLIC_SITE_URL || 'https://www.ctfpolije.my.id'
  ).replace(/\/+$/, ''),
  image_icon:
    process.env.NEXT_PUBLIC_SITE_ICON || 'favicon.ico',
  image_preview:
    process.env.NEXT_PUBLIC_SITE_PREVIEW || 'og-image.png',
}

export default APP
