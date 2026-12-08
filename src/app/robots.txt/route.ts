import APP from '@/config'

export function GET() {
  const baseUrl = APP.baseUrl.replace(/\/+$/, '')

  return new Response(
    `User-agent: *
Allow: /
Disallow: /api/
Disallow: /admin/
Disallow: /profile
Disallow: /forgot-password
Disallow: /notification

Sitemap: ${baseUrl}/sitemap.xml

# POLIJE CTF
# Hint: Tidak semua rahasia disimpan lewat HTTP...
# secret.ctfpolije.my.id
`,
    {
      status: 200,
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'public, max-age=3600, s-maxage=3600',
      },
    }
  )
}
