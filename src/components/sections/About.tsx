"use client";

import { motion } from "framer-motion";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { siteConfig } from "@/data/site-config";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
});

export function About() {
  return (
    <section id="hakkimda" className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left — Stats */}
          <div>
            <motion.div {...fadeUp(0)}>
              <SectionTitle
                label="Hakkımda"
                title="Tasarım ve"
                highlightedWord=" Üretim"
              />
            </motion.div>

            <div className="grid grid-cols-2 gap-4">
              {siteConfig.stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  className="bg-[var(--surface)] border border-[var(--border)] p-6 hover:border-[var(--accent)]/50 transition-all duration-300 hover:-translate-y-1"
                  {...fadeUp(0.1 + i * 0.1)}
                >
                  <p
                    className="font-[var(--font-playfair)] text-4xl font-bold"
                    style={{ color: "var(--accent)" }}
                  >
                    {stat.value}
                  </p>
                  <p className="text-[var(--text-muted)] text-sm mt-1 tracking-wide">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right — Bio + Skills */}
          <motion.div className="pt-2 lg:pt-20" {...fadeUp(0.2)}>
            <p className="text-[var(--text-muted)] leading-relaxed text-base mb-8">
              {siteConfig.bio}
            </p>

            <div>
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[var(--accent)] mb-4">
                Araçlar & Yazılımlar
              </p>
              <div className="flex flex-wrap gap-2">
                {siteConfig.skills.map((skill, i) => (
                  <motion.span
                    key={skill}
                    className="px-3 py-1.5 text-xs bg-[var(--surface)] border border-[var(--border)] text-[var(--text-muted)] hover:border-[var(--accent)]/50 hover:text-[var(--accent)] transition-all duration-300 cursor-default"
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.05 }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
