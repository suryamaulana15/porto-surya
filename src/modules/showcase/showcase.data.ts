// DUMMY: ganti sebelum publikasi
import type { ShowcaseEntry } from "./showcase.types";

export const showcase: readonly ShowcaseEntry[] = [
  {
    slug: "layanan-order",
    title: "Layanan Order",
    role: "Memimpin desain, pengembangan, dan pengujian sampai rilis",
    summary:
      "Order Player, Room Fun, Room Mabar Order, dan Order Kilat: permintaan dikirim ke semua user yang sesuai, lalu player menawarkan layanannya.",
    stack: ["Next.js", "TypeScript", "Node.js", "MySQL", "Redis"],
    problem:
      "Pengguna yang butuh player harus mencari satu per satu, sementara player tidak tahu ada permintaan yang cocok dengannya.",
    result:
      "Satu permintaan langsung sampai ke semua user yang sesuai, dan player menawarkan layanan dari permintaan itu. Empat varian layanan berjalan di produksi.",
    decisions: [
      {
        decision: "Permintaan dikirim ke semua user yang sesuai sekaligus",
        reason:
          "Pengguna tidak perlu mencari player satu per satu, dan penawaran datang lebih cepat.",
      },
    ],
    teamScale:
      "Tim developer kecil; memimpin perancangan, pengembangan, dan pengujian sampai rilis.",
    video: "showcase/layanan-order-720p.mp4",
    poster: "showcase/layanan-order.jpg",
  },
  // {
  //   slug: "topup",
  //   title: "Top Up Koin dan Layanan",
  //   role: "Memimpin desain, pengembangan, dan pengujian sampai rilis",
  //   summary:
  //     "Top up koin Michan dan top up layanan lewat Voca, tersedia di API untuk aplikasi dan di web.",
  //   stack: ["Next.js", "TypeScript", "Node.js", "MySQL"],
  //   problem:
  //     "Pengguna perlu mengisi koin dan membayar layanan dari aplikasi maupun web, dengan saldo yang bisa dipercaya.",
  //   result:
  //     "Top up koin Michan dan top up layanan lewat Voca berjalan di API dan web.",
  //   decisions: [
  //     {
  //       decision: "Satu logika top up dipakai bersama oleh API dan web",
  //       reason:
  //         "Aplikasi dan web memberi hasil yang sama untuk transaksi yang sama.",
  //     },
  //   ],
  //   teamScale:
  //     "Tim developer kecil; memimpin perancangan, integrasi pihak ketiga (Voca), dan pengujian sampai rilis.",
  //   video: "showcase/topup.mp4",
  //   poster: "showcase/topup.jpg",
  // },
  {
    slug: "livestreaming-mabar-vip",
    title: "Livestreaming dan Mabar VIP",
    role: "Memimpin desain, pengembangan, dan pengujian sampai rilis",
    summary:
      "Siaran langsung dengan embed YouTube, lengkap dengan layanan Mabar VIP langsung di dalam livestreaming.",
    stack: ["Next.js", "TypeScript", "Node.js", "YouTube Embed"],
    problem:
      "Michan butuh siaran langsung di dalam aplikasi, tanpa membangun dan mengelola infrastruktur video sendiri.",
    result:
      "Penonton menonton siaran YouTube di dalam aplikasi, dan layanan Mabar VIP bisa dipesan langsung dari livestreaming.",
    decisions: [
      {
        decision: "Memakai embed YouTube, bukan membangun streaming sendiri",
        reason:
          "Waktu rilis lebih singkat dan infrastruktur video tidak perlu dikelola sendiri.",
      },
    ],
    teamScale:
      "Tim developer kecil; memimpin pemilihan pendekatan, integrasi, dan pengujian sampai rilis.",
    video: "showcase/livestreaming-mabar-vip-720p.mp4",
    poster: "showcase/livestreaming-mabar-vip.jpg",
  },
  {
    slug: "gift-dan-gacha",
    title: "Gift dan Gift Gacha",
    role: "Memimpin desain, pengembangan, dan pengujian sampai rilis",
    summary:
      "Kirim Gift dan Gift Gacha lewat chat personal, room, dan livestreaming.",
    stack: ["Next.js", "TypeScript", "Node.js", "MySQL", "Redis"],
    problem:
      "Pengguna ingin memberi hadiah di tiga tempat berbeda, yaitu chat, room, dan livestreaming, dengan perilaku yang konsisten.",
    result:
      "Gift dan Gift Gacha bisa dikirim lewat chat personal, room, dan livestreaming.",
    decisions: [],
    teamScale:
      "Tim developer kecil; memimpin perancangan, pengembangan, dan pengujian sampai rilis.",
    video: "showcase/gift-720p.mp4",
    poster: "showcase/gift.jpg",
  },
  {
    slug: "game-gacha",
    title: "Game Gacha",
    role: "Memimpin desain, pengembangan, dan pengujian sampai rilis",
    summary: "Game Gacha yang bisa dimainkan di room dan livestreaming.",
    stack: ["Next.js", "TypeScript", "Node.js", "MySQL", "Redis"],
    problem:
      "Michan butuh permainan yang membuat room dan livestreaming lebih hidup.",
    result: "Game Gacha berjalan di room dan livestreaming.",
    decisions: [],
    teamScale:
      "Tim developer kecil; memimpin perancangan, pengembangan, dan pengujian sampai rilis.",
    video: "showcase/gacha-720p.mp4",
    poster: "showcase/game-gacha.jpg",
  },
  {
    slug: "run-witch-run",
    title: "Run Witch Run",
    role: "Melanjutkan pengembangan solo game",
    summary:
      "Game HTML5 hasil Construct yang dihubungkan ke API Michan, dengan pembelian nyawa di dalam game dan leaderboard harian dan mingguan berhadiah.",
    stack: ["HTML5", "Construct", "Node.js", "REST"],
    problem:
      "Game dibuat dengan Construct dan berjalan sendiri, tanpa terhubung ke data dan akun pengguna.",
    result:
      "Game terhubung ke API Michan. Saat nyawa habis, pemain bisa membeli nyawa di dalam game, dan ada leaderboard harian dan mingguan dengan berbagai macam reward.",
    decisions: [],
    teamScale:
      "Melanjutkan pengembangan game yang awalnya dikerjakan solo; mengerjakan penghubung ke API, pembelian nyawa, dan leaderboard.",
    video: "showcase/run-witch-run-720p.mp4",
    poster: "showcase/run-witch-run.jpg",
  },
  //   {
  //     slug: "leveling-vip-svip",
  //     title: "Leveling Sultan VIP dan SVIP",
  //     role: "Memimpin desain, pengembangan, dan pengujian sampai rilis",
  //     summary:
  //       "Dua jalur level untuk user: VIP dari koin yang dihabiskan, SVIP dari top up koin. Semakin tinggi level, semakin banyak item yang didapat.",
  //     stack: ["Node.js", "Express.js", "MySQL", "Redis"],
  //     problem:
  //       "User yang rajin memakai koin dan rutin top up belum mendapat pengakuan dan keuntungan yang jelas dari aktivitasnya.",
  //     result:
  //       "VIP naik dari poin pengalaman (EXP) koin yang sudah dihabiskan dan tidak pernah reset. SVIP naik dari EXP koin yang di-top up, dan di-reset tiap bulan bila bulan berikutnya tidak memenuhi minimal top up. Semakin besar levelnya, semakin banyak item yang didapat.",
  //     decisions: [
  //       {
  //         decision:
  //           "VIP dari koin yang dihabiskan tanpa reset, SVIP dari top up dengan reset bulanan",
  //         reason:
  //           "VIP menghargai aktivitas sepanjang waktu, sedangkan SVIP menjaga top up tetap berjalan setiap bulan.",
  //       },
  //     ],
  //     teamScale:
  //       "Tim developer kecil; memimpin perancangan, pengembangan, dan pengujian sampai rilis.",
  //     video: "showcase/leveling-vip-svip.mp4",
  //     poster: "showcase/leveling-vip-svip.jpg",
  //   },
  //   {
  //     slug: "event-rutin",
  //     title: "Event Berbasis Waktu dan Rutin",
  //     role: "Memimpin desain, pengembangan, dan pengujian sampai rilis",
  //     summary:
  //       "Event rutin berbasis waktu: login harian dalam satu minggu, diskon first order, dan diskon first top up.",
  //     stack: ["Node.js", "Express.js", "MySQL", "Redis"],
  //     problem:
  //       "Michan butuh cara rutin mendorong user kembali login, melakukan order pertama, dan top up pertama.",
  //     result:
  //       "Tiga event berjalan: login harian dalam satu minggu, diskon first order, dan diskon first top up. Reward yang didapat user menyesuaikan apa saja yang sudah diselesaikan.",
  //     decisions: [],
  //     teamScale:
  //       "Tim developer kecil; memimpin perancangan, pengembangan, dan pengujian sampai rilis.",
  //     video: "showcase/event-rutin.mp4",
  //     poster: "showcase/event-rutin.jpg",
  //   },
  //   {
  //     slug: "leaderboard",
  //     title: "Leaderboard Hero, Favorite, dan Sultan",
  //     role: "Memimpin desain, pengembangan, dan pengujian sampai rilis",
  //     summary:
  //       "Tiga leaderboard: Hero untuk player, Favorite untuk penerima gift, dan Sultan untuk user yang paling banyak menghabiskan koin.",
  //     stack: ["Node.js", "Express.js", "MySQL", "Redis"],
  //     problem:
  //       "Player aktif, penerima gift, dan user dengan pengeluaran besar belum punya tempat untuk dikenali.",
  //     result:
  //       "Hero menghitung banyaknya player melayani order game. Favorite menghitung banyaknya koin yang user terima dari gift. Sultan menghitung banyaknya koin yang user habiskan untuk order layanan game, kirim gift, dan memainkan game gacha.",
  //     decisions: [],
  //     teamScale:
  //       "Tim developer kecil; memimpin perancangan, pengembangan, dan pengujian sampai rilis.",
  //     video: "showcase/leaderboard.mp4",
  //     poster: "showcase/leaderboard.jpg",
  //   },
  {
    slug: "web-michan",
    title: "Web Michan",
    role: "Memimpin desain, pengembangan, dan pengujian sampai rilis",
    summary: "Web Michan untuk mengelola operasional produk Michan.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui"],
    problem: "Operasional produk butuh satu tempat untuk dikelola oleh tim.",
    result: "Web Michan tersedia untuk mengelola operasional produk.",
    decisions: [],
    teamScale:
      "Tim developer kecil; memimpin perancangan, pengembangan, dan pengujian sampai rilis.",
    video: "showcase/web-720p.mp4",
    poster: "showcase/web.jpg",
  },
  {
    slug: "web-michan-topup",
    title: "Web Michan Topup Coin dan Topup Layanan Game",
    role: "Memimpin desain, pengembangan, dan pengujian sampai rilis",
    summary: "Web Michan untuk mengelola topup koin dan topup layanan game.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui"],
    problem:
      "Di iOS biaya topup koin lebih tinggi karna harus menggunakan IAP Apple. dan Topup layanan game juga tidak diizinkan oleh Apple. sehingga perlu ada web untuk mengelola topup koin dan topup layanan game.",
    result:
      "Web Michan Topup tersedia untuk mengelola topup koin dan topup layanan game.",
    decisions: [],
    teamScale:
      "Tim developer kecil; memimpin perancangan, pengembangan, dan pengujian sampai rilis.",
    video: "showcase/web-topup-720p.mp4",
    poster: "showcase/web-topup.jpg",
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
