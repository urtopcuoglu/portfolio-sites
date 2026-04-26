"use client";

import { motion } from "framer-motion";
import { Mail, Phone, Globe } from "lucide-react";
import { siteConfig } from "@/data/site-config";

const contactCards = [
  {
    icon: <Mail size={20} />,
    label: "E-posta",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
  },
  {
    icon: <Phone size={20} />,
    label: "Telefon",
    value: siteConfig.phone,
    href: `tel:${siteConfig.phone}`,
  },
  {
    icon: <Globe size={20} />,
    label: "Portfolyo",
    value: siteConfig.portfolio,
    href: `https://${siteConfig.portfolio}`,
  },
];

export function Contact() {
  return (
    <section id="iletisim" className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
          >
            <p className="text-[var(--accent)] text-xs font-medium tracking-[0.2em] uppercase mb-4">
              İletişim
            </p>
            <h2 className="font-[var(--font-playfair)] text-4xl md:text-5xl lg:text-6xl font-bold text-[var(--text-primary)] leading-tight mb-6">
              Birlikte
              <br />
              <span
                style={{ WebkitTextStroke: "1.5px var(--accent)", color: "transparent" }}
              >
                çalışalım
              </span>
            </h2>
            <p className="text-[var(--text-muted)] leading-relaxed max-w-sm">
              Yeni projeler, iş birlikleri veya sadece merhaba demek için bana ulaşabilirsiniz.
            </p>
          </motion.div>

          {/* Right — contact cards */}
          <div className="space-y-4">
            {contactCards.map((card, i) => (
              <motion.a
                key={card.label}
                href={card.href}
                target={card.label === "Portfolyo" ? "_blank" : undefined}
                rel={card.label === "Portfolyo" ? "noopener noreferrer" : undefined}
                className="flex items-center gap-5 p-6 bg-[var(--surface)] border border-[var(--border)] group hover:border-[var(--accent)]/60 hover:bg-[var(--accent)]/5 transition-all duration-300 block"
                initial={{ opacity: 0, x: 32 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 + i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
              >
                <div className="w-10 h-10 border border-[var(--border)] group-hover:border-[var(--accent)] group-hover:text-[var(--accent)] text-[var(--text-muted)] flex items-center justify-center transition-all duration-300 shrink-0">
                  {card.icon}
                </div>
                <div>
                  <p className="text-xs text-[var(--text-muted)] uppercase tracking-wider mb-0.5">
                    {card.label}
                  </p>
                  <p className="text-[var(--text-primary)] text-sm group-hover:text-[var(--accent)] transition-colors duration-300">
                    {card.value}
                  </p>
                </div>
                <div className="ml-auto text-[var(--border)] group-hover:text-[var(--accent)] transition-colors duration-300">
                  →
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
