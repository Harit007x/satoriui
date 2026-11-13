import type { Metadata } from "next";
import { Geist, Geist_Mono, Hanken_Grotesk, Instrument_Sans, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { ogImage, SITE_DESCRIPTION } from "@/lib/seo";
import { SITE_NAME, SITE_URL } from "@/utils/constants";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/* Design-system fonts. Each system reads its own variable and falls back to
   the system stack, so loading them here costs the docs nothing elsewhere. */
const hankenGrotesk = Hanken_Grotesk({
  variable: "--font-hanken-grotesk",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

/* Skita's heading face. Its body face, Geist Mono, is the docs' own mono. */
const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: "italic",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Satori UI: animated React components and design systems for shadcn/ui",
    template: "%s · Satori UI",
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "react components",
    "animated react components",
    "shadcn/ui",
    "shadcn registry",
    "tailwind css components",
    "framer motion components",
    "motion",
    "text animation",
    "webgl shader",
    "design system",
    "landing page components",
  ],
  alternates: {
    canonical: "/",
    types: { "application/rss+xml": [{ url: "/changelog/rss.xml", title: "Satori UI changelog" }] },
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    url: "/",
    title: "Satori UI: animated React components and design systems",
    description: SITE_DESCRIPTION,
    images: [{ url: ogImage("home"), width: 1200, height: 630, alt: "Satori UI" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Satori UI: animated React components and design systems",
    description: SITE_DESCRIPTION,
    images: [ogImage("home")],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${hankenGrotesk.variable} ${jetbrainsMono.variable} ${instrumentSans.variable} ${instrumentSerif.variable} antialiased`}
      >
        {/* disableTransitionOnChange: without it every transition-colors
            element (hundreds on a page) animates on a theme switch, which
            reads as the whole page re-rendering. */}
        <ThemeProvider attribute="class" defaultTheme="light" disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
