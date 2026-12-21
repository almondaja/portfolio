import type { Metadata } from "next";
import { IBM_Plex_Mono, Newsreader } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { Navbar } from "@/components/ui/Navbar";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { BitProvider } from "@/components/bit/BitProvider";
import { BitSlot } from "@/components/bit/BitSlot";
import { siteUrl } from "@/data/portfolio";

const newsreader = Newsreader({ subsets: ["latin"], variable: "--font-newsreader" });
const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Audrey Raymond | Informatics Student / Software Developer",
  description: "Still learning, still building, always exploring. Portfolio website of Audrey Raymond, an Informatics student interested in software development, AI, automation, and IoT.",
  keywords: ["Audrey Raymond", "portfolio", "informatics", "software developer", "AI", "IoT", "automation"],
  authors: [{ name: "Audrey Raymond" }],
  alternates: { canonical: "/" },
  openGraph: {
    title: "Audrey Raymond | Portfolio",
    description: "Still learning, still building, always exploring.",
    type: "website",
    locale: "en_ID",
    siteName: "Audrey Raymond",
    url: siteUrl,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${newsreader.variable} ${plexMono.variable} min-h-screen bg-bench font-serif text-paper antialiased`}>
        <Link
          href="#main-content"
          className="fixed left-4 top-4 z-[60] -translate-y-24 rounded-md bg-copper px-4 py-3 font-mono text-sm text-bench transition-transform focus:translate-y-0"
        >
          Skip to content
        </Link>
        <BitProvider>
          <Navbar />
          <CustomCursor />
          {children}
          <BitSlot />
        </BitProvider>
      </body>
    </html>
  );
}
