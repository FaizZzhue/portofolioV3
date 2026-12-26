import type { ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import { Montserrat, Press_Start_2P } from "next/font/google";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { PROFILE } from "@/constants/profile";
import { SITE_SEO, SITE_URL } from "@/constants/site";
import { buildPersonJsonLd } from "@/lib/seo";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-montserrat",
  display: "swap",
});

const pressStart2P = Press_Start_2P({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-press-start-2p",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_SEO.title,
    template: `%s | ${SITE_SEO.title}`,
  },
  description: SITE_SEO.description,
  keywords: [...SITE_SEO.keywords],
  authors: [{ name: PROFILE.fullName, url: SITE_URL }],
  creator: PROFILE.handle,
  publisher: PROFILE.fullName,
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [{ url: "/logo.png", type: "image/png" }],
    shortcut: [{ url: "/logo.png", type: "image/png" }],
    apple: [{ url: "/logo.png", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    alternateLocale: ["en_US"],
    url: SITE_URL,
    siteName: SITE_SEO.title,
    title: SITE_SEO.title,
    description: SITE_SEO.description,
    images: [
      {
        url: "/logo.png",
        width: 512,
        height: 512,
        alt: `${PROFILE.handle} — ${PROFILE.fullName}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_SEO.title,
    description: SITE_SEO.description,
    creator: `@${PROFILE.handle}`,
    images: ["/logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

const personJsonLd = buildPersonJsonLd();

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="id" suppressHydrationWarning className={`${montserrat.variable} ${pressStart2P.variable}`}>
      <body className="min-h-screen overflow-x-clip bg-background text-text antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
