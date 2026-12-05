// DUMMY: ganti sebelum publikasi
import type { ShowcaseEntry } from "./showcase.types";

export const showcase: readonly ShowcaseEntry[] = [
  {
    slug: "layanan-order-player",
    title: "Layanan Order Player",
    role: "Memimpin desain dan pengembangan",
    summary:
      "Alur pemesanan layanan dari pengguna ke player: pilih layanan, bayar, lalu pantau status sampai selesai.",
    stack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL"],
    problem:
      "Pemesanan layanan dikelola manual lewat chat, sehingga status pesanan sulit dilacak dan sering terjadi salah paham.",
    result:
      "Pesanan berjalan dalam satu alur dengan status yang jelas di kedua sisi, dan pencatatan manual tidak lagi dibutuhkan.",
    decisions: [
      {
        decision: "Status pesanan dimodelkan sebagai mesin status",
        reason:
          "Perpindahan status yang tidak sah ditolak di satu tempat, bukan tersebar di banyak layar.",
      },
      {
        decision: "Pembayaran dan pesanan dipisah menjadi dua modul",
        reason: "Perubahan penyedia pembayaran tidak menyentuh logika pesanan.",
      },
    ],
    teamScale:
      "Tim kecil lintas frontend dan backend; memimpin arsitektur dan review kode.",
    video: "showcase/layanan-order-player.mp4",
    poster: "showcase/layanan-order-player.jpg",
  },
  {
    slug: "room-dan-gift",
    title: "Room dan Gift",
    role: "Memimpin desain dan pengembangan",
    summary:
      "Ruang interaksi real-time dengan fitur hadiah virtual antar pengguna.",
    stack: ["React", "TypeScript", "WebSocket", "Redis"],
    problem:
      "Pengguna butuh ruang bersama yang terasa langsung, dengan pengiriman hadiah yang tercatat benar dan tidak ganda.",
    result:
      "Ruang berjalan stabil dengan pembaruan langsung, dan setiap hadiah tercatat tepat satu kali.",
    decisions: [
      {
        decision: "Pembaruan ruang lewat WebSocket, bukan polling",
        reason: "Beban server lebih ringan dan pembaruan tiba lebih cepat.",
      },
      {
        decision: "Transaksi hadiah memakai kunci idempoten",
        reason:
          "Percobaan ulang karena jaringan buruk tidak menggandakan hadiah.",
      },
    ],
    teamScale:
      "Tim kecil lintas frontend dan backend; memimpin arsitektur dan pembagian tugas.",
    video: "showcase/room-dan-gift.mp4",
    poster: "showcase/room-dan-gift.jpg",
  },
  {
    slug: "livestreaming",
    title: "Livestreaming",
    role: "Memimpin integrasi dan pengembangan",
    summary:
      "Siaran langsung di dalam aplikasi, lengkap dengan obrolan dan kontrol untuk penyiar.",
    stack: ["Next.js", "TypeScript", "WebRTC", "Node.js"],
    problem:
      "Siaran langsung perlu rendah jeda dan tetap bisa dipakai di jaringan seluler yang tidak stabil.",
    result:
      "Penonton bisa bergabung dengan cepat, dan siaran tetap berjalan saat kualitas jaringan berubah.",
    decisions: [
      {
        decision:
          "Memakai layanan streaming terkelola, bukan membangun sendiri",
        reason:
          "Waktu rilis lebih singkat dan fokus tim tetap di pengalaman pengguna.",
      },
      {
        decision: "Obrolan dipisah dari jalur video",
        reason: "Gangguan di salah satu tidak menjatuhkan yang lain.",
      },
    ],
    teamScale: "Tim kecil; memimpin pemilihan teknologi dan integrasi.",
    video: "showcase/livestreaming.mp4",
    poster: "showcase/livestreaming.jpg",
  },
  {
    slug: "topup-game",
    title: "Topup Game",
    role: "Memimpin desain dan pengembangan",
    summary:
      "Pembelian kredit game dengan beberapa metode bayar dan konfirmasi otomatis.",
    stack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL"],
    problem:
      "Topup dikonfirmasi manual sehingga lambat, dan kesalahan input ID pengguna sering membuat pesanan gagal.",
    result:
      "Topup terkonfirmasi otomatis setelah pembayaran, dan kesalahan input berkurang berkat validasi di awal.",
    decisions: [
      {
        decision: "Konfirmasi pembayaran lewat webhook yang diverifikasi",
        reason:
          "Status tidak bergantung pada pengguna menutup atau memuat ulang halaman.",
      },
      {
        decision: "Validasi ID pengguna sebelum pembayaran",
        reason: "Kesalahan terdeteksi sebelum uang berpindah.",
      },
    ],
    teamScale: "Tim kecil lintas frontend dan backend; memimpin arsitektur.",
    video: "showcase/topup-game.mp4",
    poster: "showcase/topup-game.jpg",
  },
  {
    slug: "vip-svip-leveling",
    title: "VIP/SVIP Leveling",
    role: "Memimpin desain dan pengembangan",
    summary:
      "Sistem tingkat keanggotaan yang naik berdasarkan aktivitas, dengan keuntungan di tiap tingkat.",
    stack: ["React", "TypeScript", "Node.js", "Redis"],
    problem:
      "Pengguna aktif tidak mendapat pengakuan yang jelas, dan aturan kenaikan tingkat sulit diubah.",
    result:
      "Tingkat naik otomatis dan transparan, dan aturan bisa diubah tanpa merombak kode.",
    decisions: [
      {
        decision: "Aturan tingkat disimpan sebagai data, bukan kode",
        reason: "Penyesuaian aturan tidak butuh rilis ulang.",
      },
      {
        decision: "Poin dihitung dari log kejadian",
        reason: "Hasil bisa dihitung ulang dan diaudit bila ada sengketa.",
      },
    ],
    teamScale: "Tim kecil; memimpin desain aturan dan arsitektur.",
    video: "showcase/vip-svip-leveling.mp4",
    poster: "showcase/vip-svip-leveling.jpg",
  },
  {
    slug: "reward-event",
    title: "Reward Event",
    role: "Memimpin desain dan pengembangan",
    summary:
      "Acara berhadiah berjangka waktu dengan misi, progres, dan klaim hadiah.",
    stack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL"],
    problem:
      "Setiap acara baru butuh pengembangan dari awal, dan klaim hadiah rawan dobel.",
    result:
      "Acara baru bisa disiapkan dari konfigurasi, dan klaim hadiah tercatat tepat satu kali.",
    decisions: [
      {
        decision: "Acara didefinisikan lewat konfigurasi",
        reason: "Acara berikutnya tidak membutuhkan kode baru.",
      },
      {
        decision: "Klaim hadiah di dalam satu transaksi basis data",
        reason: "Mencegah klaim ganda saat banyak permintaan bersamaan.",
      },
    ],
    teamScale: "Tim kecil lintas frontend dan backend; memimpin arsitektur.",
    video: "showcase/reward-event.mp4",
    poster: "showcase/reward-event.jpg",
  },
  {
    slug: "web",
    title: "Web",
    role: "Memimpin pengembangan dari nol",
    summary:
      "Versi web dari produk: pengguna mengakses fitur utama langsung dari browser.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js"],
    problem:
      "Produk hanya tersedia di aplikasi seluler, sehingga calon pengguna di desktop dan mesin pencari tidak terjangkau.",
    result:
      "Fitur utama tersedia di web dengan tampilan yang konsisten dan halaman yang bisa ditemukan mesin pencari.",
    decisions: [
      {
        decision:
          "Server Component sebagai dasar, komponen klien hanya untuk interaksi",
        reason: "Muatan awal lebih ringan dan halaman ramah mesin pencari.",
      },
      {
        decision: "Komponen bersama dipisah dari kode tiap fitur",
        reason: "Fitur baru ditambah tanpa mengubah fitur lain.",
      },
    ],
    teamScale: "Tim kecil; memimpin dari pemilihan teknologi sampai rilis.",
    video: "showcase/web.mp4",
    poster: "showcase/web.jpg",
  },
];

export function getShowcaseBySlug(slug: string): ShowcaseEntry | undefined {
  return showcase.find((entry) => entry.slug === slug);
}

/** Entri sebelum dan sesudah slug; undefined bila di ujung daftar atau slug tak dikenal. */
export function getAdjacentShowcase(slug: string): {
  prev: ShowcaseEntry | undefined;
  next: ShowcaseEntry | undefined;
} {
  const index = showcase.findIndex((entry) => entry.slug === slug);
  if (index === -1) return { prev: undefined, next: undefined };
  return { prev: showcase[index - 1], next: showcase[index + 1] };
}
