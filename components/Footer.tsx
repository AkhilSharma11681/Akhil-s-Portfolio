import Link from "next/link";

import { siteConfig } from "@/lib/data";

export function Footer() {
  return (
    <footer className="border-t border-white/10 py-8">
      <div className="container flex flex-col gap-4 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © 2026 {siteConfig.name}. Designed to feel premium, built for fast deployment on
          Vercel.
        </p>
        <div className="flex items-center gap-4">
          <Link href={siteConfig.github} className="transition hover:text-white">
            GitHub
          </Link>
          <Link href={`mailto:${siteConfig.email}`} className="transition hover:text-white">
            Email
          </Link>
        </div>
      </div>
    </footer>
  );
}
