"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";

import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { projects } from "@/lib/data";
import { cn } from "@/lib/utils";

const filters = ["All", "Full Stack", "AI", "Data Science", "Backend", "Frontend"];

export function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") {
      return projects;
    }

    return projects.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  return (
    <section id="projects" className="py-24">
      <div className="container space-y-10">
        <SectionHeading
          eyebrow="Projects"
          title="Case studies that balance shipping speed with production ambition."
          description="A mix of real client work, live AI products, backend systems, and data analysis projects presented in a premium bento-style layout."
        />
        <div className="flex flex-wrap gap-3">
          {filters.map((filter) => (
            <button
              key={filter}
              className={cn(
                "rounded-full border px-4 py-2 text-sm transition",
                activeFilter === filter
                  ? "border-blue-400/40 bg-blue-500/10 text-white"
                  : "border-white/10 bg-white/[0.03] text-slate-400 hover:text-white"
              )}
              onClick={() => setActiveFilter(filter)}
              type="button"
            >
              {filter}
            </button>
          ))}
        </div>
        <div className="grid auto-rows-[minmax(280px,auto)] gap-6 lg:grid-cols-12">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: index * 0.08, duration: 0.5 }}
              className={cn(
                "lg:col-span-6",
                project.featured && index === 0 && "lg:col-span-7 lg:row-span-2",
                project.featured && index === 1 && "lg:col-span-5"
              )}
            >
              <Card className="group relative h-full overflow-hidden p-6">
                <div className={cn("absolute inset-0 bg-gradient-to-br opacity-80", project.accent)} />
                <div className="absolute -right-24 top-8 h-48 w-48 rounded-full bg-white/10 blur-3xl transition duration-500 group-hover:scale-110" />
                <div className="relative flex h-full flex-col">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="inline-flex rounded-full border border-white/10 bg-black/20 px-3 py-1 text-xs uppercase tracking-[0.25em] text-slate-200">
                        {project.tag}
                      </div>
                      <h3 className="mt-4 text-2xl font-semibold text-white">{project.title}</h3>
                      <p className="mt-1 text-sm text-slate-300">{project.subtitle}</p>
                    </div>
                    <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-300">
                      {project.category}
                    </span>
                  </div>
                  <p className="mt-6 max-w-xl text-sm leading-7 text-slate-300">
                    {project.description}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.tech.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-white/10 bg-black/20 px-3 py-1 text-xs text-slate-100"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                  <div className="mt-6 space-y-2 text-sm text-slate-300">
                    {project.features.map((feature) => (
                      <div key={feature}>• {feature}</div>
                    ))}
                  </div>
                  <div className="mt-auto flex flex-wrap gap-3 pt-8">
                    {project.github ? (
                      <Button asChild variant="ghost">
                        <Link href={project.github} target="_blank" rel="noreferrer">
                          <Github className="h-4 w-4" />
                          GitHub
                        </Link>
                      </Button>
                    ) : null}
                    {project.live ? (
                      <Button asChild>
                        <Link href={project.live} target="_blank" rel="noreferrer">
                          <ExternalLink className="h-4 w-4" />
                          Live Demo
                        </Link>
                      </Button>
                    ) : null}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
