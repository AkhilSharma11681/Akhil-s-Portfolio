import Image from "next/image";

import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <About />
      <Projects />
      <Experience />
      <Skills />
      <section className="py-8">
        <div className="container">
          <div className="glass-panel overflow-hidden rounded-[2rem] p-4 sm:p-6">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.25em] text-slate-500">GitHub</p>
                <h2 className="mt-2 text-2xl font-semibold text-white">Contribution Snapshot</h2>
              </div>
              <p className="text-sm text-slate-400">Live GitHub stats widget</p>
            </div>
            <div className="overflow-hidden rounded-[1.5rem] border border-white/10">
              <Image
                src="https://github-readme-stats.vercel.app/api?username=AkhilSharma11681&show_icons=true&theme=transparent&title_color=ffffff&text_color=cbd5e1&icon_color=60a5fa&hide_border=true&rank_icon=github"
                alt="GitHub statistics for Akhil Sharma"
                width={1200}
                height={420}
                className="h-auto w-full"
                priority
                unoptimized
              />
            </div>
          </div>
        </div>
      </section>
      <Contact />
      <Footer />
    </main>
  );
}
