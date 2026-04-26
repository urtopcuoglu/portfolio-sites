"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Mail, Phone, ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { siteConfig } from "@/data/site-config";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
});

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Ambient gradient blob */}
      <div
        className="absolute top-1/4 right-1/4 w-[600px] h-[600px] rounded-full opacity-[0.04] blur-[120px] pointer-events-none"
        style={{ background: "var(--accent)" }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center py-16">
        {/* Left */}
        <div>
          <motion.div {...fadeUp(0.1)}>
            <Badge variant="accent" className="mb-6">
              Grafik Tasarımcı &amp; Video Prodüksiyon
            </Badge>
          </motion.div>

          <motion.h1
            className="font-[var(--font-playfair)] leading-none mb-6"
            {...fadeUp(0.2)}
          >
            <span className="block text-[clamp(4rem,10vw,8rem)] font-bold text-[var(--text-primary)]">
              Elif
            </span>
            <span
              className="block text-[clamp(4rem,10vw,8rem)] font-bold text-outlined"
              style={{ WebkitTextStroke: "1.5px var(--accent)", color: "transparent" }}
            >
              Üzüm
            </span>
          </motion.h1>

          <motion.p
            className="text-[var(--text-muted)] text-lg leading-relaxed mb-10 max-w-md"
            {...fadeUp(0.3)}
          >
            Görsel hikaye anlatımını teknik yetkinlikle birleştiren tasarımcı.
          </motion.p>

          <motion.div
            className="flex flex-wrap gap-4 mb-10"
            {...fadeUp(0.4)}
          >
            <Button variant="solid" size="lg" onClick={() => document.getElementById("calismalari")?.scrollIntoView({ behavior: "smooth" })}>
              Çalışmalarımı Gör
            </Button>
            <Button variant="outlined" size="lg" onClick={() => document.getElementById("iletisim")?.scrollIntoView({ behavior: "smooth" })}>
              İletişime Geç
            </Button>
          </motion.div>

          <motion.div
            className="flex flex-col sm:flex-row gap-4"
            {...fadeUp(0.5)}
          >
            <a
              href={`mailto:${siteConfig.email}`}
              className="flex items-center gap-2 text-[var(--text-muted)] text-sm hover:text-[var(--accent)] transition-colors"
            >
              <Mail size={14} className="text-[var(--accent)]" />
              {siteConfig.email}
            </a>
            <a
              href={`tel:${siteConfig.phone}`}
              className="flex items-center gap-2 text-[var(--text-muted)] text-sm hover:text-[var(--accent)] transition-colors"
            >
              <Phone size={14} className="text-[var(--accent)]" />
              {siteConfig.phone}
            </a>
          </motion.div>
        </div>

        {/* Right — photo placeholder */}
        <motion.div
          className="relative flex justify-center lg:justify-end"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
        >
          <div className="relative">
            {/* Photo placeholder */}
            <div
              className="w-72 h-96 md:w-80 md:h-[420px] overflow-hidden relative"
              style={{ clipPath: "polygon(0 0, 100% 0, 100% 90%, 90% 100%, 0 100%)" }}
            >
              <Image
                src="/images/elif-uzum.jpg"
                alt="Elif Üzüm"
                fill
                className="object-cover object-top"
                priority
              />
            </div>

            {/* Decorative accent border */}
            <div
              className="absolute -top-2 -right-2 w-72 h-96 md:w-80 md:h-[420px] border border-[var(--accent)]/30 -z-10"
              style={{ clipPath: "polygon(0 0, 100% 0, 100% 90%, 90% 100%, 0 100%)" }}
            />

            {/* Floating badges */}
            <motion.div
              className="absolute -left-8 top-8 bg-[var(--surface)] border border-[var(--border)] px-3 py-2 text-xs text-[var(--text-primary)]"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7, duration: 0.5 }}
            >
              <span className="text-[var(--accent)] font-semibold">ESOGÜ</span> Mezunu
            </motion.div>

            <motion.div
              className="absolute -right-6 bottom-24 bg-[var(--surface)] border border-[var(--border)] px-3 py-2 text-xs text-[var(--text-primary)]"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.85, duration: 0.5 }}
            >
              Adobe Suite — <span className="text-[var(--accent)] font-semibold">9+ Araç</span>
            </motion.div>

            <motion.div
              className="absolute -left-4 bottom-8 bg-[var(--accent)] px-3 py-2 text-xs text-[var(--bg)] font-semibold"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.5 }}
            >
              4+ Yıl Deneyim
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[var(--text-muted)]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.5 }}
      >
        <span className="text-xs tracking-widest uppercase">Keşfet</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <ArrowDown size={16} />
        </motion.div>
      </motion.div>
    </section>
  );
}
