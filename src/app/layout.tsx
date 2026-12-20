import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/hooks/useTheme";
import { Navbar } from "@/components/ui/Navbar";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { siteUrl } from "@/data/portfolio";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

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
    <ThemeProvider>
      <html lang="en" className="dark scroll-smooth">
        <body className={`${inter.variable} antialiased text-white bg-black min-h-screen`}>
          <Navbar />
          <CustomCursor />
          {children}
        </body>
      </html>
    </ThemeProvider>
  );
}
