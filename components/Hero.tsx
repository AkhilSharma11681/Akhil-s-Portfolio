"use client";

import { motion } from "framer-motion";
import { ArrowRight, Github, Mail, Sparkles } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/data";

function useTypingWords(words: string[]) {
  const [wordIndex, setWordIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex];
    const step = deleting ? 45 : 90;
    let deleteDelay: number | undefined;

    const timeout = window.setTimeout(() => {
      if (!deleting) {
        const next = current.slice(0, displayed.length + 1);
        setDisplayed(next);
        if (next === current) {
          deleteDelay = window.setTimeout(() => setDeleting(true), 1000);
        }
      } else {
        const next = current.slice(0, Math.max(displayed.length - 1, 0));
        setDisplayed(next);
        if (next.length === 0) {
          setDeleting(false);
          setWordIndex((value) => (value + 1) % words.length);
        }
      }
    }, step);

    return () => {
      window.clearTimeout(timeout);
      if (deleteDelay) {
        window.clearTimeout(deleteDelay);
      }
    };
  }, [deleting, displayed, wordIndex, words]);

  return displayed;
}

const metrics = [
  { label: "Client-facing builds", value: "2+" },
  { label: "Core stack focus", value: "Next.js + AI" },
  { label: "Based in", value: "Delhi, India" }
];

export function Hero() {
  const typed = useTypingWords(siteConfig.roles);

  return (
    <section id="home" className="relative overflow-hidden pb-24 pt-16 sm:pb-32 sm:pt-24">
      <div className="hero-grid absolute inset-0 opacity-40" />
      <div className="absolute inset-x-0 top-12 mx-auto h-64 max-w-3xl rounded-full bg-blue-500/10 blur-3xl" />
      <div className="container relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200 backdrop-blur"
            >
              <Sparkles className="h-4 w-4 text-blue-400" />
              Building polished software for real users
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.7 }}
              className="space-y-6"
            >
              <h1 className="max-w-4xl text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
                Akhil Sharma crafts
                <span className="text-gradient block">modern full stack experiences</span>
              </h1>
              <div className="flex min-h-9 items-center text-lg text-slate-300 sm:text-xl">
                <span className="mr-3 text-slate-500">I&apos;m a</span>
                <span className="accent-gradient font-medium">{typed}</span>
                <span className="ml-1 h-6 w-px animate-pulse bg-blue-400" />
              </div>
              <p className="max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
                Full Stack Developer and Data Science student at Newton School of Technology,
                building premium products across SaaS, AI workflows, and analytics with a sharp
                eye for execution.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.7 }}
              className="flex flex-col gap-4 sm:flex-row"
            >
              <Button asChild size="lg">
                <Link href={siteConfig.github} target="_blank" rel="noreferrer">
                  <Github className="h-4 w-4" />
                  View GitHub
                </Link>
              </Button>
              <Button asChild size="lg" variant="ghost">
                <Link href={`mailto:${siteConfig.email}`}>
                  <Mail className="h-4 w-4" />
                  Contact Me
                </Link>
              </Button>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="grid gap-4 sm:grid-cols-3"
            >
              {metrics.map((metric) => (
                <div key={metric.label} className="glass-panel rounded-3xl p-5">
                  <div className="text-xl font-semibold text-white">{metric.value}</div>
                  <div className="mt-1 text-sm text-slate-400">{metric.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.25, duration: 0.8 }}
            className="relative"
          >
            <div className="glass-panel relative overflow-hidden rounded-[2rem] p-6">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-violet-500/10" />
              <div className="relative space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Currently</p>
                    <h2 className="mt-2 text-2xl font-semibold text-white">{siteConfig.title}</h2>
                  </div>
                  <div className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs text-emerald-300">
                    Available for select freelance work
                  </div>
                </div>
                <div className="rounded-[1.5rem] border border-white/10 bg-slate-950/70 p-5">
                  <div className="flex items-center justify-between text-sm text-slate-400">
                    <span>Featured project</span>
                    <span className="inline-flex items-center gap-1 text-blue-300">
                      Real client build <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                  <div className="mt-4 space-y-3">
                    <h3 className="text-2xl font-semibold text-white">The Pause</h3>
                    <p className="text-sm leading-7 text-slate-400">
                      Operations platform for a clinic, combining scheduling, payment tracking,
                      secure access, and AI-assisted utility in one workflow-focused dashboard.
                    </p>
                    <div className="flex flex-wrap gap-2 pt-2">
                      {["Next.js", "TypeScript", "Prisma", "SQL", "Tailwind CSS"].map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-200"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-5">
                    <div className="text-sm text-slate-500">Education</div>
                    <div className="mt-2 text-lg font-medium text-white">B.Tech CS & DS</div>
                    <div className="mt-1 text-sm text-slate-400">
                      Newton School of Technology
                    </div>
                  </div>
                  <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-5">
                    <div className="text-sm text-slate-500">Location</div>
                    <div className="mt-2 text-lg font-medium text-white">Delhi, India</div>
                    <div className="mt-1 text-sm text-slate-400">Open to impactful builds</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
