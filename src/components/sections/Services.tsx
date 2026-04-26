"use client";

import { motion } from "framer-motion";
import { Pen, Package, Layers, Video, Music, Camera } from "lucide-react";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { siteConfig } from "@/data/site-config";

const iconMap: Record<string, React.ReactNode> = {
  Pen: <Pen size={24} />,
  Package: <Package size={24} />,
  Layers: <Layers size={24} />,
  Video: <Video size={24} />,
  Music: <Music size={24} />,
  Camera: <Camera size={24} />,
};

export function Services() {
  return (
    <section className="py-24 md:py-32 bg-[var(--surface)]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
        >
          <SectionTitle
            label="Uzmanlık"
            title="Hizmetler"
            align="center"
            description="Görsel iletişimden video prodüksiyona, geniş bir alanda yaratıcı çözümler sunuyorum."
          />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {siteConfig.services.map((service, i) => (
            <motion.div
              key={service.title}
              className="group bg-[var(--bg)] border border-[var(--border)] p-8 transition-all duration-300 hover:border-[var(--accent)]/60 hover:-translate-y-1 cursor-default"
              style={{
                boxShadow: "0 0 0 0 rgba(232,165,152,0)",
              }}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
              whileHover={{
                boxShadow: "0 0 40px rgba(232,165,152,0.08)",
              }}
            >
              <div className="text-[var(--accent)] mb-5 group-hover:scale-110 transition-transform duration-300 inline-block">
                {iconMap[service.icon]}
              </div>
              <h3 className="font-[var(--font-playfair)] text-lg font-semibold text-[var(--text-primary)] mb-3">
                {service.title}
              </h3>
              <p className="text-[var(--text-muted)] text-sm leading-relaxed">
                {service.description}
              </p>

              {/* Bottom accent line on hover */}
              <div className="mt-6 h-px bg-[var(--border)] relative overflow-hidden">
                <div className="absolute inset-0 bg-[var(--accent)] -translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
