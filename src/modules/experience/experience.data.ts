// DUMMY: ganti sebelum publikasi
import type { ExperienceEntry } from "./experience.types";

export const experience: readonly ExperienceEntry[] = [
  {
    company: "Michan",
    role: "Tech Lead Full Stack",
    period: "2023 - sekarang",
    summary:
      "Memimpin pengembangan aplikasi dari nol sampai menjadi produk besar dengan banyak fitur.",
    highlights: [
      "Merancang arsitektur dan memilih teknologi untuk web dan layanan di belakangnya.",
      "Membagi pekerjaan tim, meninjau kode, dan membimbing anggota tim.",
      "Mengirim fitur utama: pemesanan layanan, ruang dan hadiah, siaran langsung, topup, tingkat keanggotaan, dan acara berhadiah.",
    ],
  },
  {
    company: "Perusahaan Contoh",
    role: "Software Engineer Full Stack",
    period: "2020 - 2023",
    summary:
      "Mengembangkan fitur frontend dan backend pada produk web yang sudah berjalan.",
    highlights: [
      "Membangun antarmuka web dan API untuk fitur baru.",
      "Memperbaiki performa dan menambah pengujian pada bagian kritis.",
    ],
  },
];
