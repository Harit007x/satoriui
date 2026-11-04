import type { Metadata } from "next";
import { Geist, Geist_Mono, Hanken_Grotesk, Instrument_Sans, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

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
  title: {
    default: "Satori UI",
    template: "%s · Satori UI",
  },
  description:
    "A comprehensive suite of high-fidelity, interactive, accessible and extensible components to use with shadcn/ui.",
  keywords:
    "component library, satoriui, shadcn, react components, tailwindcss, tailwind components, ui components, accessible components, interactive components, extensible components, design system, frontend development, web development, user interface",
  metadataBase: new URL("https://satoriui.site"),
  openGraph: {
    images: ["/1.png"],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/1.png"],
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
        <ThemeProvider attribute="class" defaultTheme="light">
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
