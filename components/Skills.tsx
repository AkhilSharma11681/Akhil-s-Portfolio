"use client";

import { motion } from "framer-motion";

import { SectionHeading } from "@/components/section-heading";
import { Card } from "@/components/ui/card";
import { skillHighlights, skills } from "@/lib/data";

const floatingSkills = [
  ...skills.tools,
  ...skills.concepts,
  "Problem Solving",
  "Product Thinking"
];

const marqueeSkills = [...floatingSkills, ...floatingSkills].map((skill, index) => ({
  id: `${skill}-${index}`,
  label: skill
}));

export function Skills() {
  return (
    <section id="skills" className="py-24">
      <div className="container space-y-12">
        <SectionHeading
          eyebrow="Skills"
          title="A balanced profile across frontend polish, backend depth, and analytics."
          description="A premium presentation of strengths, combining visual proficiency bars with floating tags for tools and core concepts."
        />
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <Card className="p-8">
            <div className="space-y-6">
              {skillHighlights.map((item, index) => (
                <div key={item.label} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-200">{item.label}</span>
                    <span className="text-slate-400">{item.value}%</span>
                  </div>
                  <div className="h-3 overflow-hidden rounded-full bg-white/5">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${item.value}%` }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.12, duration: 0.7, ease: "easeOut" }}
                      className="h-full rounded-full bg-gradient-to-r from-blue-500 to-violet-500"
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>
          <Card className="overflow-hidden p-8">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-semibold text-white">Toolbox</h3>
                <p className="mt-2 text-sm text-slate-400">
                  Technologies and concepts I use to move quickly without sacrificing quality.
                </p>
              </div>
            </div>
            <div className="mask-fade overflow-hidden">
              <div className="flex w-[200%] gap-3 animate-marquee">
                {marqueeSkills.map((skill) => (
                  <span
                    key={skill.id}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-slate-200"
                  >
                    {skill.label}
                  </span>
                ))}
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
