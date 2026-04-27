import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import Link from "next/link";

import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { contactLinks, siteConfig } from "@/lib/data";

export function Contact() {
  return (
    <section id="contact" className="py-24">
      <div className="container">
        <Card className="overflow-hidden p-8 sm:p-10">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <SectionHeading
              eyebrow="Contact"
              title="Let&apos;s build something that feels sharp, useful, and ready for production."
              description="Open to freelance work, collaborations, and conversations around full stack products, AI-driven experiences, and data-informed software."
            />
            <div className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-2">
                {contactLinks.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-5 transition hover:border-white/20 hover:bg-white/[0.05]"
                  >
                    <p className="text-sm uppercase tracking-[0.2em] text-slate-500">{link.label}</p>
                    <div className="mt-3 flex items-center justify-between text-white">
                      <span>{link.label === "Email" ? siteConfig.email : "AkhilSharma11681"}</span>
                      <ArrowUpRight className="h-4 w-4 text-blue-300" />
                    </div>
                  </Link>
                ))}
              </div>
              <div className="rounded-[1.5rem] border border-white/10 bg-slate-950/60 p-6">
                <div className="flex items-center gap-3 text-slate-300">
                  <Mail className="h-5 w-5 text-blue-400" />
                  {siteConfig.email}
                </div>
                <div className="mt-3 flex items-center gap-3 text-slate-400">
                  <MapPin className="h-5 w-5 text-violet-400" />
                  {siteConfig.location}
                </div>
                <div className="mt-6">
                  <Button asChild size="lg">
                    <Link href={`mailto:${siteConfig.email}`}>Start a Conversation</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
