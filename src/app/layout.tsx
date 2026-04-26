import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Elif Üzüm | Grafik Tasarımcı & Video Prodüksiyon",
  description:
    "Görsel hikaye anlatımını teknik yetkinlikle birleştiren grafik tasarımcı. Kurumsal kimlik, ambalaj tasarımı, video prodüksiyon.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={`${playfair.variable} ${inter.variable}`}>
      <body className="min-h-screen antialiased font-[var(--font-inter)]">
        {children}
      </body>
    </html>
  );
}
