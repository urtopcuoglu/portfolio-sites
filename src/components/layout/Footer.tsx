import { siteConfig } from "@/data/site-config";
import { Mail, Phone } from "lucide-react";

const navLinks = [
  { href: "#hakkimda", label: "Hakkında" },
  { href: "#calismalari", label: "Çalışmalar" },
  { href: "#iletisim", label: "İletişim" },
];

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surface)]">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-[var(--border)]">
          {/* Brand */}
          <div>
            <p className="font-[var(--font-playfair)] text-xl font-bold text-[var(--text-primary)]">
              {siteConfig.name}
            </p>
            <p className="text-[var(--text-muted)] text-sm mt-1">
              {siteConfig.title}
            </p>
          </div>

          {/* Nav */}
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[var(--text-muted)] text-sm hover:text-[var(--accent)] transition-colors w-fit"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-3">
            <a
              href={`mailto:${siteConfig.email}`}
              className="flex items-center gap-2 text-[var(--text-muted)] text-sm hover:text-[var(--accent)] transition-colors"
            >
              <Mail size={14} />
              {siteConfig.email}
            </a>
            <a
              href={`tel:${siteConfig.phone}`}
              className="flex items-center gap-2 text-[var(--text-muted)] text-sm hover:text-[var(--accent)] transition-colors"
            >
              <Phone size={14} />
              {siteConfig.phone}
            </a>
          </div>
        </div>

        <p className="pt-6 text-center text-xs text-[var(--text-muted)]">
          © {new Date().getFullYear()} {siteConfig.name}. Tüm hakları saklıdır.
        </p>
      </div>
    </footer>
  );
}
