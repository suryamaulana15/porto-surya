// DUMMY: ganti sebelum publikasi
import type { ContactLink, Profile, StackGroup } from "./profile.types";

export const profile: Profile = {
  name: "Surya Maulana",
  role: "Tech Lead Full Stack",
  headline:
    "Delapan tahun sebagai developer, tiga tahun terakhir merancang aplikasi dari nol sampai berjalan di produksi dan melayani 12 ribu pengguna terdaftar, dengan tim kecil.",
  summary:
    "Full stack developer dengan delapan tahun pengalaman, dari backend Laravel dan frontend React sampai memimpin pengembangan aplikasi dari nol di Michan. Terbiasa mengerjakan seluruh siklus dengan tim kecil: menentukan arah produk bersama owner dan C-level, merancang UI/UX, membangun backend dan frontend dengan clean architecture dan test, membimbing junior dan tim mobile, sampai memantau produksi dengan Grafana dan Prometheus. Memakai Claude setiap hari untuk brainstorming, implementasi, dan test case.",
  focus: [
    "Full Stack",
    "Clean Architecture",
    "Pengujian",
    "Monitoring",
    "Memimpin Tim",
    "Kerja dengan Claude",
  ],
};

export const stackGroups: readonly StackGroup[] = [
  {
    name: "Frontend",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Material UI",
      "Ant Design",
      "Redux Toolkit",
    ],
  },
  {
    name: "Backend",
    items: [
      "Node.js",
      "Laravel",
      "REST",
      "WebSocket",
      "MySQL",
      "Redis",
      "BullMQ",
      "Worker & Cron",
    ],
  },
  {
    name: "Infrastruktur",
    items: [
      "Docker",
      "Caddy",
      "Cloudflare R2",
      "CI/CD",
      "Grafana",
      "Prometheus",
      "MySQL Exporter",
      "Node Exporter",
      "Alerting",
    ],
  },
  {
    name: "Praktik",
    items: [
      "Clean architecture",
      "Pengujian per fitur",
      "Design system",
      "Mentoring",
      "Alur kerja dengan Claude",
    ],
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
