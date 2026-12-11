import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Inter_Tight } from "next/font/google";
import { Navbar } from "@/components/navbar";
import { Toaster } from "@/components/ui/sonner";
import { NAV_ITEMS, SITE_NAME } from "./nav-items";
import "./globals.css";

const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
});
const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
});

export const metadata: Metadata = {
  title: {
    default: "Porto Surya",
    template: "%s · Porto Surya",
  },
  description:
    "Portofolio Surya Maulana, Tech Lead dan Full Stack Developer: studi kasus fitur, pengalaman, dan stack.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a0c0b",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={`${interTight.variable} ${plexMono.variable}`}>
      {/* ekstensi browser (mis. ColorZilla) menambah atribut ke <body> sebelum React berjalan */}
      <body suppressHydrationWarning>
        <Navbar siteName={SITE_NAME} items={NAV_ITEMS} />
        {children}
        <Toaster />
      </body>
    </html>
  );
}
