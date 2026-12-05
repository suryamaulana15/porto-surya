// DUMMY: ganti sebelum publikasi
import type { ContactLink, Profile, StackGroup } from "./profile.types";

export const profile: Profile = {
  name: "Surya Maulana",
  role: "Tech Lead Full Stack",
  headline:
    "Membangun produk web dari nol sampai berjalan di produksi, dari antarmuka sampai layanan di belakangnya.",
  summary:
    "Memimpin pengembangan aplikasi dengan banyak fitur: merancang arsitektur, membagi pekerjaan tim, dan memastikan setiap fitur sampai ke pengguna.",
  focus: ["Frontend Web", "Backend", "Arsitektur", "Memimpin Tim"],
};

export const stackGroups: readonly StackGroup[] = [
  {
    name: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    name: "Backend",
    items: ["Node.js", "REST", "WebSocket", "PostgreSQL", "Redis"],
  },
  {
    name: "Infrastruktur",
    items: ["Docker", "Nginx", "Cloudflare R2", "CI/CD"],
  },
  {
    name: "Praktik",
    items: ["Desain arsitektur", "Code review", "Mentoring", "Pengujian"],
  },
];

export const contactLinks: readonly ContactLink[] = [
  {
    label: "Email",
    href: "mailto:halo@example.com",
    display: "halo@example.com",
  },
  { label: "GitHub", href: "https://github.com/", display: "github.com" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/",
    display: "linkedin.com",
  },
];
