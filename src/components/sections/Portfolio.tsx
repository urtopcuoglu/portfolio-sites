"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Eye } from "lucide-react";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Button } from "@/components/ui/Button";
import { ProjectModal } from "@/components/ui/ProjectModal";
import { projects, type Project, type ProjectCategory } from "@/data/portfolio";

const filters: ("Tümü" | ProjectCategory)[] = ["Tümü", "Grafik", "Fotoğraf", "Video", "Ambalaj"];

export function Portfolio() {
  const [active, setActive] = useState<"Tümü" | ProjectCategory>("Tümü");
  const [selected, setSelected] = useState<Project | null>(null);

  const filtered = active === "Tümü" ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="calismalari" className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
        >
          <SectionTitle
            label="Portfolyo"
            title="Seçili"
            highlightedWord=" Çalışmalar"
          />
        </motion.div>

        {/* Filter buttons */}
        <motion.div
          className="flex flex-wrap gap-3 mb-10"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={`px-5 py-2 text-sm transition-all duration-300 border ${
                active === f
                  ? "bg-[var(--accent)] text-[var(--bg)] border-[var(--accent)]"
                  : "border-[var(--border)] text-[var(--text-muted)] hover:border-[var(--accent)]/50 hover:text-[var(--text-primary)]"
              }`}
            >
              {f}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
                className="group relative overflow-hidden border border-[var(--border)] cursor-pointer"
                onClick={() => setSelected(project)}
              >
                {/* Cover image or gradient */}
                <div className={`aspect-[4/3] bg-gradient-to-br ${project.gradient} relative overflow-hidden`}>
                  {project.cover && (
                    <Image
                      src={project.cover}
                      alt={project.title}
                      fill
                      className="object-cover"
                    />
                  )}
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-[var(--bg)]/0 group-hover:bg-[var(--bg)]/70 transition-all duration-400 flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0 flex flex-col items-center gap-3">
                      <div className="w-12 h-12 border border-[var(--accent)] flex items-center justify-center text-[var(--accent)]">
                        <Eye size={18} />
                      </div>
                      <span className="text-xs text-[var(--text-primary)] tracking-widest uppercase">
                        Görüntüle
                      </span>
                    </div>
                  </div>
                </div>

                {/* Info */}
                <div className="p-5 bg-[var(--surface)] border-t border-[var(--border)]">
                  <p className="text-xs text-[var(--accent)] tracking-wider uppercase mb-1">
                    {project.category}
                  </p>
                  <h3 className="text-[var(--text-primary)] font-medium text-sm">
                    {project.title}
                  </h3>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <Button variant="outlined" size="lg">
            Tüm Çalışmaları Gör
          </Button>
        </motion.div>
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
