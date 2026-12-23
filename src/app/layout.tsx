import type { Metadata } from "next";
import {
  Hind_Siliguri,
  Inter,
  JetBrains_Mono,
  Noto_Sans_Bengali,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { Providers } from "@/components/providers";
import { SITE } from "@/data/site";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

const hindSiliguri = Hind_Siliguri({
  variable: "--font-hind",
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const notoBengali = Noto_Sans_Bengali({
  variable: "--font-noto-bengali",
  subsets: ["bengali", "latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.displayName} — ${SITE.tagline}`,
    template: `%s | ${SITE.displayName}`,
  },
  description: SITE.description,
  keywords: [
    "Arun",
    "অরুণ",
    "Bengali typing Windows",
    "Bangla keyboard Windows 11",
    "Avro compatible phonetic",
    "Rust GPUI Bangla IME",
    "Unicode to Bijoy 2000",
    "Bengali voice typing",
    "Offline Bangla prediction",
  ],
  authors: [{ name: SITE.developer, url: SITE.githubProfile }],
  creator: SITE.developer,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE.url,
    siteName: SITE.displayName,
    title: `${SITE.displayName} — ${SITE.tagline}`,
    description: SITE.description,
    images: [
      {
        url: "/images/arun-logo.png",
        width: 512,
        height: 512,
        alt: "Arun (অরুণ) Logo",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: `${SITE.displayName} — ${SITE.tagline}`,
    description: SITE.description,
    images: ["/images/arun-logo.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${inter.variable} ${jetbrainsMono.variable} ${hindSiliguri.variable} ${notoBengali.variable} h-full antialiased`}
    >
      <body className="relative flex min-h-full flex-col bg-background text-foreground selection:bg-orange-500/25 selection:text-foreground">
        <Providers>
          {/* Ambient Dawn Aura */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 -z-20 overflow-hidden"
          >
            <div className="bg-grid-pattern absolute inset-0 opacity-60" />
            <div className="absolute -top-48 left-1/2 h-[520px] w-[860px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-orange-500/14 via-sky-500/10 to-violet-500/12 blur-[120px] dark:from-orange-500/18 dark:via-sky-500/12 dark:to-violet-500/14" />
          </div>

          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-xl focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
          >
            Skip to main content
          </a>

          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
