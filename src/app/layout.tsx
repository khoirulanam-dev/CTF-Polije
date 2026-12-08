import type { Metadata } from "next";
import { Inter, Snippet } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";

import { Toaster } from "react-hot-toast";
import Navbar from "@/components/Navbar";
import { AuthProvider } from "@/contexts/AuthContext";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { NotificationsProvider } from "@/contexts/NotificationsContext";
import { ReducedMotionProvider } from "@/contexts/ReducedMotionContext";
import PageTransition from "@/components/PageTransition";
import APP from "@/config";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(APP.baseUrl),
  title: {
    default: `${APP.shortName} - Platform Capture The Flag & Cybersecurity Indonesia`,
    template: `%s | ${APP.shortName}`,
  },
  description: APP.description,
  keywords: [
    "CTF",
    "POLIJE CTF",
    "Capture The Flag",
    "Cybersecurity",
    "Hacking Challenge",
    "CSCV",
    "InfoSec",
    "ctftime",
    "ctftime.org",
    "CTF Platform",
    "Cybersecurity Competition",
    "Ethical Hacking",
    "Vulnerability Assessment",
    "Penetration Testing",
    "Digital Forensics",
    "Malware Analysis",
    "Network Security",
    "Web Application Security",
    "Cryptography",
    "Reverse Engineering",
    "Security Training",
    "Cyber Defense",
    "Bug Bounty",
    "Red Teaming",
    "Blue Teaming",
    "Cybersecurity Community",
    "CTF Events",
    "CTF Challenges",
    "Cybersecurity Education",
    "CTF Teams",
    "Cybersecurity Awareness",
    "Capture The Flag Events",
    "CTF Challenges Platform",
    "Cybersecurity Skills",
    "CTF Competitions",
    "Cybersecurity Learning",
    "CTF Resources",
    "Cybersecurity Tools",
    "CTF Tutorials",
    "Cybersecurity Labs",
    "CTF Write-ups",
    "Cybersecurity News",
    "CTF Strategies",
    "Cybersecurity Research",
    "CTF Techniques",
    "Cybersecurity Conferences",
    "CTF Workshops",
    "Cybersecurity Careers",
    "CTF Training",
    "Cybersecurity Certifications",
    "CTF Platforms",
    "Cybersecurity Innovations",
    "CTF Community",
    "Cybersecurity Trends",
    "CTF Development",
    "Cybersecurity Solutions",
    "Politeknik Negeri Jember",
  ],
  authors: [{ name: "Khoirul Anam", url: APP.baseUrl }],
  creator: "Khoirul Anam",
  publisher: APP.fullName,
  applicationName: APP.fullName,
  referrer: "origin-when-cross-origin",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  openGraph: {
    title: `${APP.shortName} - ${APP.fullName}`,
    description: APP.description,
    url: APP.baseUrl,
    siteName: APP.fullName,
    images: [
      {
        url: `${APP.baseUrl}/${APP.image_preview}`,
        width: 1200,
        height: 630,
        alt: `${APP.shortName} - ${APP.fullName}`,
        type: "image/png",
      },
    ],
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${APP.shortName} - Platform Capture The Flag & Cybersecurity Indonesia`,
    description: APP.description,
    images: [`${APP.baseUrl}/${APP.image_preview}`],
  },
  verification: {
    google: "vfE4aUeU-qMBoKX7X8DdQPQPFMSUd7py1p42TOzsavI",
  },
};

import { PresenceProvider } from "@/contexts/PresenceContext";
import { MusicProvider } from "@/contexts/MusicContext";
import { FloatingMusicButton } from "@/components/music/FloatingMusicButton";
import { MusicConfigDialog } from "@/components/music/MusicConfigDialog";
import { HiddenYouTubePlayer } from "@/components/music/HiddenYouTubePlayer";
import TopAlertBanner from "@/components/notifications/TopAlertBanner";
import AntiInspect from "@/components/AntiInspect";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${APP.baseUrl}/#website`,
        url: APP.baseUrl,
        name: `${APP.shortName} - ${APP.fullName}`,
        description: APP.description,
        inLanguage: "id-ID",
      },
      {
        "@type": "EducationalOrganization",
        "@id": `${APP.baseUrl}/#organization`,
        name: APP.fullName,
        url: APP.baseUrl,
        logo: `${APP.baseUrl}/${APP.image_preview}`,
        sameAs: [APP.links.github, APP.links.discord],
      },
    ],
  };

  return (
    <html lang="id">
      <body className={inter.className}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <AntiInspect />
        <ThemeProvider>
          <AuthProvider>
            <PresenceProvider>
              <NotificationsProvider>
                <ReducedMotionProvider>
                  <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
                    <Navbar />
                    <TopAlertBanner />
                    <MusicProvider>
                      <FloatingMusicButton />
                      <MusicConfigDialog />
                      <HiddenYouTubePlayer />
                    </MusicProvider>
                    <div className="pt-14">
                      <PageTransition>{children}</PageTransition>
                    </div>
                    <Toaster position="top-right" reverseOrder={false} />
                    <Analytics />
                  </div>
                </ReducedMotionProvider>
              </NotificationsProvider>
            </PresenceProvider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
