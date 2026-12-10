import type { ExperienceEntry } from "./experience.types";

export const experience: readonly ExperienceEntry[] = [
  {
    company: "Michan",
    role: "Tech Lead",
    period: "2023 - sekarang",
    summary:
      "Merancang aplikasi dari nol sampai berjalan di produksi dan melayani 12 ribu pengguna terdaftar, dengan tim developer yang kecil.",
    highlights: [
      "Merencanakan fitur bersama owner, C-level, dan tim marketing untuk menentukan arah produk, fitur berikutnya, dan event.",
      "Merancang UI/UX dengan Claude Design berdasarkan design system tertulis, lalu mengimplementasikan backend dan frontend web dengan clean architecture dan pengujian di setiap fitur.",
      "Membimbing developer junior dan mengarahkan tim frontend mobile soal integrasi API, layanan pihak ketiga, dan proses upload.",
      "Membantu pengujian sampai rilis ke produksi untuk layanan Order Player, Room Fun, Room Mabar Order, dan Order Kilat: permintaan dikirim ke semua user yang sesuai, lalu player menawarkan layanannya.",
      "Merilis fitur transaksi: top up koin Michan dan top up layanan lewat Voca (API dan web), serta kirim Gift dan Gift Gacha lewat chat personal, room, dan livestreaming.",
      "Merilis livestreaming dengan embed YouTube, layanan Mabar VIP langsung di livestreaming, dan Game Gacha di room dan livestreaming.",
      "Melanjutkan pengembangan solo game Run Witch Run dengan menghubungkan game HTML5 (hasil Construct) ke API, dan mengerjakan web admin.",
      "Memasang pemantauan dengan Grafana, Prometheus, dan exporter untuk server, MySQL, Redis, serta worker dan cron, lengkap dengan alert saat API lambat atau server bermasalah.",
    ],
  },
  {
    company: "EOA Tech",
    role: "Frontend Developer",
    period: "2020 - 2022",
    summary:
      "Software house pengembangan aplikasi. Membangun antarmuka web dengan React JS, Next JS, Material UI, Ant Design, dan Redux.",
    highlights: [
      "Mengembangkan aplikasi POS untuk penjualan emas.",
      "Mengembangkan aplikasi registrasi member dan agent penjualan emas.",
      "Mengembangkan aplikasi manajemen aset.",
      "Mengimplementasikan desain dari UI/UX designer dan menghubungkannya ke API.",
    ],
  },
  {
    company: "Ngampooz",
    role: "Backend Developer",
    period: "2018 - 2020",
    summary:
      "Aplikasi startup untuk pengadaan event dan seminar beserta sertifikat digital. Backend dengan Laravel dan MySQL.",
    highlights: [
      "Membangun backend dengan Laravel dan MySQL, termasuk cron job.",
      "Menyiapkan API untuk dipakai tim frontend mobile.",
      "Mengerjakan fitur sesuai arahan System Analyst dan UI/UX designer.",
    ],
  },
];

/** Proyek pribadi; `company` berisi nama proyek, `summary` menyebut mitra bila ada. */
export const personalProjects: readonly ExperienceEntry[] = [
  {
    company: "Logistik AGL",
    role: "Backend Developer dan System Analyst",
    period: "2026",
    summary:
      "Aplikasi operasional pengiriman logistik: pembuatan order, penjemputan, pemantauan sampai diterima, dan penagihan order yang sudah selesai.",
    highlights: [
      "Membangun backend dengan Express.js, MySQL, dan cron job.",
      "Menjadi system analyst, lalu menerjemahkan hasil analisis menjadi instruksi untuk UI/UX designer dan frontend mobile.",
    ],
  },
  {
    company: "DIMITRY (Astra Palembang)",
    role: "Frontend Developer",
    period: "2022",
    summary:
      "Aplikasi POS penjualan sparepart sepeda motor, dikerjakan bersama Astra Palembang.",
    highlights: [
      "Membangun frontend web dengan React, Next.js, dan Redux Toolkit.",
      "Mengimplementasikan desain dari UI/UX designer dan menghubungkannya ke API yang ada.",
    ],
  },
  {
    company: "Peduli LSM",
    role: "Full Stack Developer dan System Analyst",
    period: "2020",
    summary:
      "Aplikasi yang dikerjakan langsung bersama Kementerian Sosial dan Pemerintah DKI Jakarta.",
    highlights: [
      "Membangun backend dengan Laravel dan menyiapkan API untuk frontend mobile.",
      "Menjadi system analyst, lalu menerjemahkan hasil analisis menjadi instruksi untuk UI/UX designer.",
    ],
  },
];
