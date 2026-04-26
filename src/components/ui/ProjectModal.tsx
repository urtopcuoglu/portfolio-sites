"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { type Project } from "@/data/portfolio";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (lightboxIndex !== null) setLightboxIndex(null);
        else onClose();
      }
      if (lightboxIndex !== null && project?.gallery) {
        if (e.key === "ArrowRight")
          setLightboxIndex((i) => ((i ?? 0) + 1) % project.gallery!.length);
        if (e.key === "ArrowLeft")
          setLightboxIndex((i) => ((i ?? 0) - 1 + project.gallery!.length) % project.gallery!.length);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, lightboxIndex, project]);

  useEffect(() => {
    if (project) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [project]);

  return (
    <AnimatePresence>
      {project && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/75 z-50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => (lightboxIndex !== null ? setLightboxIndex(null) : onClose())}
          />

          {/* Scroll container */}
          <div className="fixed inset-0 z-50 overflow-y-auto">
            <div className="min-h-full flex items-start justify-center p-4 md:p-10">
              <motion.div
                className="relative w-full max-w-4xl bg-[var(--bg)] border border-[var(--border)] my-8"
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 16 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                onClick={(e) => e.stopPropagation()}
              >
                {/* Close */}
                <button
                  onClick={onClose}
                  aria-label="Kapat"
                  className="absolute top-4 right-4 z-10 w-10 h-10 border border-[var(--border)] bg-[var(--bg)] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition-all duration-200"
                >
                  <X size={18} />
                </button>

                {/* Cover */}
                {project.cover ? (
                  <div className="relative w-full h-64 md:h-96 overflow-hidden">
                    <Image
                      src={project.cover}
                      alt={project.title}
                      fill
                      className="object-cover"
                      priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg)] via-[var(--bg)]/20 to-transparent" />
                  </div>
                ) : (
                  <div className={`w-full h-48 bg-gradient-to-br ${project.gradient}`} />
                )}

                {/* Content */}
                <div className="px-6 md:px-10 pb-10 -mt-2">
                  <p className="text-xs text-[var(--accent)] tracking-[0.2em] uppercase mb-2">
                    {project.category}
                  </p>
                  <h2
                    className="text-2xl md:text-3xl font-bold text-[var(--text-primary)] mb-8"
                    style={{ fontFamily: "var(--font-playfair)" }}
                  >
                    {project.title}
                  </h2>

                  {project.description && project.description.length > 0 && (
                    <div className="space-y-4 mb-10">
                      {project.description.map((para, i) => (
                        <p
                          key={i}
                          className="text-[var(--text-muted)] leading-relaxed text-sm md:text-base"
                        >
                          {para}
                        </p>
                      ))}
                    </div>
                  )}

                  {/* Gallery grid */}
                  {project.gallery && project.gallery.length > 0 && (
                    <div>
                      <p className="text-xs font-medium tracking-[0.2em] uppercase text-[var(--accent)] mb-4">
                        Galeri
                      </p>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 md:gap-3">
                        {project.gallery.map((src, i) => (
                          <button
                            key={i}
                            className="relative aspect-square overflow-hidden border border-[var(--border)] group"
                            onClick={() => setLightboxIndex(i)}
                          >
                            <Image
                              src={src}
                              alt={`${project.title} ${i + 1}`}
                              fill
                              className="object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300" />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            </div>
          </div>

          {/* Lightbox */}
          <AnimatePresence>
            {lightboxIndex !== null && project.gallery && (
              <motion.div
                className="fixed inset-0 z-[60] bg-black/95 flex items-center justify-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setLightboxIndex(null)}
              >
                {/* Prev */}
                <button
                  className="absolute left-3 md:left-6 text-white/50 hover:text-white transition-colors z-10"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIndex(
                      (lightboxIndex - 1 + project.gallery!.length) % project.gallery!.length
                    );
                  }}
                >
                  <ChevronLeft size={40} />
                </button>

                {/* Image */}
                <div
                  className="relative w-full max-w-3xl px-14 md:px-20"
                  style={{ maxHeight: "85vh", aspectRatio: "auto" }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="relative w-full h-[75vh]">
                    <Image
                      src={project.gallery[lightboxIndex]}
                      alt={`${project.title} ${lightboxIndex + 1}`}
                      fill
                      className="object-contain"
                      priority
                    />
                  </div>
                </div>

                {/* Next */}
                <button
                  className="absolute right-3 md:right-6 text-white/50 hover:text-white transition-colors z-10"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIndex((lightboxIndex + 1) % project.gallery!.length);
                  }}
                >
                  <ChevronRight size={40} />
                </button>

                {/* Counter */}
                <span className="absolute bottom-5 text-white/40 text-xs tracking-widest">
                  {lightboxIndex + 1} / {project.gallery.length}
                </span>

                {/* Close lightbox */}
                <button
                  className="absolute top-4 right-4 text-white/50 hover:text-white transition-colors"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIndex(null);
                  }}
                >
                  <X size={22} />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </>
      )}
    </AnimatePresence>
  );
}