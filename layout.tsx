import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const SITE_URL = "https://your-domain.vercel.app"; // TODO: replace with your real Vercel/custom domain
const SITE_NAME = "Jahanzaib — Full-Stack & AI/Cybersecurity Developer"; // TODO: replace with your name

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_NAME,
    template: "%s | " + SITE_NAME,
  },
  description:
    "Portfolio of a full-stack developer specializing in AI and cybersecurity — projects, skills, and experience.", // TODO: personalize
  keywords: [
    "full-stack developer",
    "AI developer",
    "cybersecurity",
    "portfolio",
    "software engineer",
    "Pakistan",
  ],
  authors: [{ name: "Jahanzaib" }], // TODO: replace
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: SITE_NAME,
    description:
      "Full-stack developer specializing in AI and cybersecurity. Explore projects, skills, and experience.",
    siteName: SITE_NAME,
    images: [
      {
        url: "/images/og-image.png", // TODO: create in Canva, 1200x630
        width: 1200,
        height: 630,
        alt: SITE_NAME,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description:
      "Full-stack developer specializing in AI and cybersecurity.",
    images: ["/images/og-image.png"],
  },
  icons: {
    icon: "/favicon.ico",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-surface focus:px-4 focus:py-2 focus:text-mist"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
