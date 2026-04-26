"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Award } from "lucide-react";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { siteConfig } from "@/data/site-config";

const timeline = [...siteConfig.experience, ...siteConfig.education];

export function Experience() {
  return (
    <section className="py-24 md:py-32 bg-[var(--surface)]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
        >
          <SectionTitle label="Geçmiş" title="Deneyim &" highlightedWord=" Eğitim" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Timeline */}
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-4 top-2 bottom-2 w-px bg-gradient-to-b from-[var(--accent)] via-[var(--accent)]/30 to-transparent" />

            <div className="space-y-8">
              {timeline.map((item, i) => (
                <motion.div
                  key={i}
                  className="flex gap-8 pl-12 relative"
                  initial={{ opacity: 0, x: -24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
                >
                  {/* Dot */}
                  <div className="absolute left-0 top-1 w-8 h-8 bg-[var(--bg)] border border-[var(--accent)]/60 flex items-center justify-center">
                    {item.type === "work" ? (
                      <Briefcase size={14} className="text-[var(--accent)]" />
                    ) : (
                      <GraduationCap size={14} className="text-[var(--accent)]" />
                    )}
                  </div>

                  <div className="flex-1 pb-2">
                    <div className="flex items-start justify-between gap-4 mb-1 flex-wrap">
                      <h3 className="font-[var(--font-playfair)] font-semibold text-[var(--text-primary)] text-base leading-snug">
                        {item.title}
                      </h3>
                      <span className="text-xs text-[var(--accent)] whitespace-nowrap font-medium tracking-wide">
                        {item.period}
                      </span>
                    </div>
                    <p className="text-[var(--text-muted)] text-sm mb-2">{item.place}</p>
                    {item.description && (
                      <p className="text-[var(--text-muted)] text-xs leading-relaxed">
                        {item.description}
                      </p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Certificates */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
          >
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[var(--accent)] mb-6">
              Sertifikalar &amp; Sergiler
            </p>

            <div className="space-y-3">
              {siteConfig.certificates.map((cert, i) => (
                <motion.div
                  key={i}
                  className="flex items-start gap-4 p-4 bg-[var(--bg)] border border-[var(--border)] hover:border-[var(--accent)]/50 transition-all duration-300 group"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + i * 0.08 }}
                >
                  <Award
                    size={16}
                    className="text-[var(--accent)] mt-0.5 shrink-0 group-hover:scale-110 transition-transform duration-300"
                  />
                  <p className="text-[var(--text-muted)] text-sm group-hover:text-[var(--text-primary)] transition-colors duration-300">
                    {cert}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
