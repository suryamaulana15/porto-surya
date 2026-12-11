import type { ContactLink, Profile, StackGroup } from "./profile.types";

export const profile: Profile = {
  name: "Surya Maulana",
  role: "Tech Lead dan Full Stack Developer",
  headline:
    "Delapan tahun sebagai developer, tiga tahun terakhir merancang aplikasi dari nol sampai berjalan di produksi dan melayani 12 ribu pengguna terdaftar, dengan tim kecil.",
  summary:
    "Full stack developer dengan delapan tahun pengalaman, dari backend Express.js dan frontend React sampai memimpin pengembangan aplikasi dari nol di Michan. Terbiasa mengerjakan seluruh siklus dengan tim kecil: menentukan arah produk bersama owner dan C-level, merancang UI/UX, membangun backend dan frontend dengan clean architecture dan test, membantu developer frontend mobile junior mengintegrasikan API, sampai memantau produksi dengan Grafana dan Prometheus.",
  // cvSummary:
  //   "Senior full stack developer dengan delapan tahun pengalaman (Express.js, React, Next.js, TypeScript). Sejak awal 2026 menjalankan seluruh alur kerja bersama Claude: brainstorming, UI/UX dengan design system, implementasi, sampai test case, sehingga tim kecil tetap cepat merilis. Memimpin pengembangan aplikasi dari nol di Michan sampai melayani 12 ribu pengguna terdaftar, dengan clean architecture, pengujian per fitur, dan pemantauan produksi lewat Grafana dan Prometheus. Terbiasa menentukan arah produk bersama owner dan C-level serta membantu developer junior.",
  photo: "/foto-surya.jpg",
  location: "Tangerang Selatan",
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
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui"],
  },
  {
    name: "Backend",
    items: [
      "Node.js",
      "Express.js",
      "Laravel",
      "REST",
      "MySQL",
      "Sequelize",
      "Firebase / Firestore",
      "Redis",
      "BullMQ",
      "Worker & Cron",
    ],
  },
  {
    name: "Infrastruktur",
    items: [
      "Docker",
      "Docker Compose",
      "Caddy",
      "Cloudflare R2",
      "CI/CD",
      "Grafana",
      "Prometheus",
      "MySQL Exporter",
      "Node Exporter",
      "Blackbox Exporter",
      "Alerting",
    ],
  },
  {
    name: "Praktik",
    items: [
      "Clean architecture",
      "Pengujian per fitur",
      "Design system",
      "Alur kerja dengan Claude",
    ],
  },
];

/** Keahlian utama; tampil paling atas di CV. Nama harus sama dengan item di stackGroups. */
export const mainSkills: readonly string[] = [
  "Full Stack",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "shadcn/ui",
  "Express.js",
  "Sequelize",
  "Redis",
  "BullMQ",
];

export const contactLinks: readonly ContactLink[] = [
  {
    label: "Email",
    href: "mailto:suryamaulana1980@gmail.com",
    display: "suryamaulana1980@gmail.com",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/surya-maulana-412188190/",
    display: "linkedin.com/in/surya-maulana-412188190",
  },
];
