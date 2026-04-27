"use client";

import { motion } from "framer-motion";
import { Braces, BrainCircuit, Database, GraduationCap, MapPin } from "lucide-react";

import { SectionHeading } from "@/components/section-heading";
import { Card } from "@/components/ui/card";
import { about, skills, siteConfig } from "@/lib/data";

const stackGroups = [
  { title: "Languages", items: skills.languages, icon: Braces },
  { title: "Frameworks", items: skills.frameworks, icon: Database },
  { title: "Libraries", items: skills.libraries, icon: BrainCircuit }
];

export function About() {
  return (
    <section id="about" className="py-24">
      <div className="container space-y-12">
        <SectionHeading
          eyebrow="About"
          title="Production-focused, design-aware, and comfortable across the stack."
          description={about.bio}
        />
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <Card className="p-8">
            <div className="space-y-6">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1 text-xs uppercase tracking-[0.3em] text-slate-400">
                  <GraduationCap className="h-4 w-4" />
                  Education Snapshot
                </div>
                <h3 className="text-2xl font-semibold text-white">{about.college}</h3>
                <p className="text-slate-400">{about.degree}</p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-5">
                  <div className="text-sm text-slate-500">Degree</div>
                  <div className="mt-2 text-xl font-semibold text-white">B.Tech CS & DS</div>
                  <div className="mt-1 text-sm text-slate-400">2024-2028</div>
                </div>
                <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-5">
                  <div className="text-sm text-slate-500">Location</div>
                  <div className="mt-2 flex items-center gap-2 text-lg font-medium text-white">
                    <MapPin className="h-5 w-5 text-blue-400" />
                    {siteConfig.location}
                  </div>
                </div>
              </div>
            </div>
          </Card>
          <div className="grid gap-6">
            {stackGroups.map((group, index) => {
              const Icon = group.icon;

              return (
                <motion.div
                  key={group.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                >
                  <Card className="p-6">
                    <div className="mb-5 flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-300">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-white">{group.title}</h3>
                        <p className="text-sm text-slate-400">Core tools I actively build with</p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="animate-float rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-slate-200"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
