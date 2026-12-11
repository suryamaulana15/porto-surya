import type { EducationEntry, ExperienceEntry } from "./experience.types";

export const experience: readonly ExperienceEntry[] = [
  {
    company: "Michan",
    role: "Tech Lead",
    period: "November 2023 - Desember 2026",
    summary:
      "Merancang aplikasi dari nol sampai berjalan di produksi dan melayani 12 ribu pengguna terdaftar. Tahun pertama bekerja sendirian, dibantu 2 developer frontend mobile dan 1 UI/UX designer, semuanya freelance, lalu memimpin hingga 3 programmer sambil merangkap PM; aplikasi dihentikan pada 1 Desember 2026.",
    highlights: [
      "Merangkap PM: menentukan arah produk, fitur berikutnya, dan event bersama owner, C-level, dan tim marketing.",
      "Setelah iklan Facebook Ads mulai berjalan di dua bulan terakhir: pengguna naik sekitar 200% di bulan pertama (belum sebulan penuh) dan bertambah ribuan lagi di bulan kedua walau iklan tidak selalu aktif; pendapatan naik 40% lalu 60% dibanding bulan sebelumnya.",
      "Membangun backend dan frontend dengan clean architecture dan test di setiap fitur. Sampai akhir 2025 dikerjakan tanpa AI.",
      "Mengelola room dan semua fiturnya sendiri; layanan pihak ketiga hanya untuk chat dan panggilan suara (menerima pesan, mengaktifkan dan mematikan audio), sehingga biaya hanya untuk layanan itu, tanpa langganan bulanan layanan room.",
      "Membantu developer frontend mobile junior mengintegrasikan API, layanan pihak ketiga, dan upload.",
      "Merilis layanan order, top up lewat Voca, Gift dan Gift Gacha, Game Gacha, leveling VIP/SVIP, leaderboard, dan web admin.",
      "Sejak awal 2026 memakai Claude di seluruh alur kerja: brainstorming, UI/UX dengan bantuan AI, implementasi, dan komunikasi backend-frontend. Saat tim tinggal berdua dengan satu developer mobile junior, kami tetap merilis livestreaming Mabar VIP, event berbasis waktu (login harian, first top up, first order), dan prestige icon untuk user paling berpengaruh, menyelesaikan game Run Witch Run, dan mengoptimalkan room.",
      "Mengelola server dengan Docker Compose, dipantau Grafana, Prometheus, dan Blackbox Exporter, dengan alert saat API lambat atau mati.",
    ],
  },
  {
    company: "EOA Tech",
    role: "Frontend Developer dan Lead Frontend",
    period: "Juli 2020 - September 2022",
    summary:
      "Software house pengembangan aplikasi. Membangun antarmuka web dengan React JS, Next JS, Material UI, Ant Design, dan Redux.",
    highlights: [
      "Mengembangkan tiga aplikasi: POS penjualan emas, registrasi member dan agent penjualan emas, dan manajemen aset.",
      "Mengimplementasikan desain UI/UX, menilai kelayakan teknisnya bersama tim backend, lalu menghubungkannya ke API.",
      "Memperbaiki JavaScript dan CSS agar pengalaman pengguna lebih baik, dan memastikan halaman berjalan di browser, perangkat, dan sistem operasi yang umum dipakai pelanggan.",
      "Menulis unit test dan integration test untuk aplikasi.",
      "Menambah fitur, memperbaiki bug, dan membantu tim mencapai target.",
      "Sebagai lead frontend selama satu tahun terakhir: menerima laporan harian tim, melaporkan perkembangan mingguan ke direksi, dan menentukan teknologi tiap aplikasi.",
    ],
  },
  {
    company: "Ngampooz",
    role: "Backend Developer",
    period: "Oktober 2018 - Juni 2020",
    summary:
      "Aplikasi startup untuk pengadaan event dan seminar beserta sertifikat digital. Backend dengan Laravel dan MySQL.",
    highlights: [
      "Membangun backend dengan Laravel dan MySQL, termasuk cron job.",
      "Menyiapkan API dan bekerja sama dengan developer frontend mobile untuk menghubungkan tampilan dengan logika di sisi server.",
      "Mengerjakan dan menambah fitur sesuai arahan System Analyst dan UI/UX designer.",
      "Memperbaiki bug dan menyelesaikan masalah teknis dari klien lewat debugging dan riset.",
      "Menulis kode yang bersih dan meningkatkan aplikasi lama dengan teknologi yang lebih baru.",
    ],
  },
];

/** Proyek lain di luar pekerjaan tetap; `company` berisi nama proyek, `summary` menyebut mitra bila ada. */
export const otherProjects: readonly ExperienceEntry[] = [
  {
    company: "Logistik AGL",
    role: "Backend Developer dan System Analyst",
    period: "Januari - April 2026",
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
    period: "April - September 2023",
    summary:
      "Aplikasi POS penjualan sparepart sepeda motor, dikerjakan bersama Astra Palembang.",
    highlights: [
      "Membangun frontend web dengan React, Next.js, dan Redux Toolkit.",
      "Mengimplementasikan desain dari UI/UX designer dan menghubungkannya ke API yang ada.",
    ],
  },
  {
    company: "Lincah.id",
    role: "Frontend Developer",
    period: "Desember 2022 - Maret 2023",
    summary:
      "Platform agregator logistik untuk penjual online, UMKM, dan bisnis yang rutin mengirim barang: membandingkan beberapa kurir, memesan penjemputan, dan memantau pengiriman dalam satu tempat. Mengerjakan frontend web versi pertama sampai rilis, lalu dilanjutkan tim internal mereka.",
    highlights: [
      "Membangun frontend web versi pertama sampai rilis dengan Next.js, Redux Toolkit, dan Ant Design.",
    ],
    href: "https://lincah.id",
  },
  {
    company: "Appsell.id",
    role: "Frontend Developer",
    period: "April - Juni 2022",
    summary:
      "Aplikasi penjualan online berbentuk agregator yang menghubungkan pemilik produk, sales, dan pelanggan. Sempat rilis satu bulan sebelum proyek dihentikan oleh pemiliknya.",
    highlights: [
      "Membangun frontend dengan React.js, UmiJS, dan Ant Design Pro.",
    ],
  },
  {
    company: "Peduli LKS",
    role: "Full Stack Developer dan System Analyst",
    period: "September 2019 - Februari 2020",
    summary:
      "Aplikasi pendataan panti (Lembaga Kesejahteraan Sosial), dikerjakan langsung bersama Kementerian Sosial dan Pemerintah DKI Jakarta.",
    highlights: [
      "Membangun backend dengan Laravel dan menyiapkan API untuk frontend mobile.",
      "Menjadi system analyst, lalu menerjemahkan hasil analisis menjadi instruksi untuk UI/UX designer.",
    ],
  },
];

export const education: readonly EducationEntry[] = [
  {
    institution: "Universitas Budi Luhur",
    program: "S1 Teknik Informatika",
    period: "2014 - 2018",
  },
  {
    institution: "Universitas Gadjah Mada",
    program: "Student exchange",
    period: "Agustus - Desember 2016",
  },
  {
    institution: "SMKN 4 Tangerang",
    program: "Rekayasa Perangkat Lunak",
    period: "2011 - 2014",
  },
];
