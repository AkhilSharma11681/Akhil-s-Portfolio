import type { Metadata } from "next";

import { Navbar } from "@/components/Navbar";
import { ThemeProvider } from "@/components/theme-provider";
import { siteConfig } from "@/lib/data";

import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://akhil-sharma-portfolio.vercel.app"),
  title: `${siteConfig.name} | ${siteConfig.title}`,
  description: siteConfig.description,
  keywords: [
    "Akhil Sharma",
    "Full Stack Developer",
    "Data Science Student",
    "Next.js Portfolio",
    "Delhi Developer"
  ],
  openGraph: {
    title: `${siteConfig.name} | ${siteConfig.title}`,
    description: siteConfig.description,
    url: "https://akhil-sharma-portfolio.vercel.app",
    siteName: siteConfig.name,
    locale: "en_IN",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | ${siteConfig.title}`,
    description: siteConfig.description
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <div className="relative min-h-screen">
            <Navbar />
            {children}
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
