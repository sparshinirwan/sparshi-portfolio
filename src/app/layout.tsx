import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { siteConfig } from "@/data/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: "Sparshi Nirwan — AI, Computer Vision & Software Engineering",
    template: "%s — Sparshi Nirwan",
  },
  description:
    "Personal portfolio of Sparshi Nirwan — B.Tech Artificial Intelligence & Data Science undergraduate at VIPS Technical Campus, GGSIPU, New Delhi. Projects across computer vision, NLP, software engineering, and Springer LNNS research.",
  keywords: [
    "Sparshi Nirwan",
    "AI Portfolio",
    "Artificial Intelligence and Data Science",
    "Computer Vision",
    "YOLO",
    "OpenCV",
    "TACTIQ",
    "VIPS Technical Campus",
    "GGSIPU",
    "Springer LNNS",
    "ICIVC 2025",
  ],
  authors: [{ name: "Sparshi Nirwan", url: siteConfig.siteUrl }],
  creator: "Sparshi Nirwan",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteConfig.siteUrl,
    siteName: "Sparshi Nirwan",
    title: "Sparshi Nirwan — AI, Technology & Ideas",
    description:
      "I build things at the intersection of AI, technology and ideas. Selected projects, Springer LNNS research, experience, and academic milestones.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sparshi Nirwan — AI, Technology & Ideas",
    description:
      "Personal portfolio of Sparshi Nirwan — AI/ML, computer vision, software engineering, and research.",
  },
};

export const viewport: Viewport = {
  themeColor: "#212626",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
    >
      <head>
        {/* Optional editorial display serif with local serif fallbacks for offline resilience */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,300..600;1,6..72,300..500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-ivory text-ink antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
