"use client";

import { motion } from "framer-motion";

import { SectionHeading } from "@/components/section-heading";
import { Card } from "@/components/ui/card";
import { education, experience } from "@/lib/data";

export function Experience() {
  return (
    <section id="experience" className="py-24">
      <div className="container space-y-12">
        <SectionHeading
          eyebrow="Experience"
          title="Real-world product work backed by academic momentum."
          description="A compact timeline of hands-on product work and education milestones that support the portfolio narrative."
        />
        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="p-8">
            <h3 className="text-2xl font-semibold text-white">Professional Experience</h3>
            <div className="mt-8 space-y-8 border-l border-white/10 pl-6">
              {experience.map((item, index) => (
                <motion.div
                  key={item.role}
                  initial={{ opacity: 0, x: -18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.12, duration: 0.45 }}
                  className="relative"
                >
                  <div className="absolute -left-[31px] top-1 h-4 w-4 rounded-full border border-blue-300/40 bg-blue-500/30" />
                  <h4 className="text-xl font-semibold text-white">{item.role}</h4>
                  <p className="mt-1 text-blue-300">{item.company}</p>
                  <p className="mt-3 text-sm leading-7 text-slate-400">{item.summary}</p>
                </motion.div>
              ))}
            </div>
          </Card>
          <Card className="p-8">
            <h3 className="text-2xl font-semibold text-white">Education</h3>
            <div className="mt-8 space-y-4">
              {education.map((item) => (
                <div
                  key={item.title}
                  className="rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-5"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h4 className="text-lg font-semibold text-white">{item.title}</h4>
                      <p className="mt-1 text-sm text-slate-400">{item.institution}</p>
                    </div>
                    <p className="text-sm text-slate-500">{item.period}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
