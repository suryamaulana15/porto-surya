# Rencana Struktur Situs Porto Surya

Status: langkah 1-7 di bagian 8 selesai dengan konten dummy; tersisa mengganti konten dummy dan mengaktifkan pengiriman form kontak (bagian 9). Dibaca bersama [architecture.md](architecture.md) dan [design-system.md](design-system.md). Bila ada bagian yang bertentangan dengan keduanya, keduanya menang; perbarui dokumen ini.

## 1. Prinsip

- Satu halaman beranda yang discroll ke bawah, dengan navbar menempel berisi tautan anchor ke tiap section.
- Setiap fitur showcase punya halaman detail sendiri agar punya URL dan `metadata` sendiri (aturan `architecture.md` bagian 4) dan bisa dibagikan ke perekrut.
- Halaman tetap bermakna tanpa menonton video: ringkasan teks selalu ada.
- Mobile-first; ikuti aturan layout dan jarak di `design-system.md`.

## 2. Route

| Route              | Isi                             | Metadata            |
| ------------------ | ------------------------------- | ------------------- |
| `/`                | Beranda: semua section di bawah | judul dan deskripsi |
| `/showcase/[slug]` | Detail satu fitur Michan        | per fitur           |

Tidak ada route handler. Tidak ada halaman `/tentang`, `/pengalaman`, dan sejenisnya; isinya section di beranda.

## 3. Section Beranda

Urutan sama dengan menu. Tiap section punya `id` untuk anchor.

| Menu       | `id`         | Isi                                                                                                     |
| ---------- | ------------ | ------------------------------------------------------------------------------------------------------- |
| Beranda    | `beranda`    | Nama, peran (tech lead full stack), satu kalimat dampak, tombol ke Showcase dan Kontak                  |
| Stack      | `stack`      | Teknologi FE, BE, infrastruktur; dikelompokkan, ringkas, font mono                                      |
| Showcase   | `showcase`   | Kartu fitur Michan (lihat bagian 5); tiap kartu menaut ke `/showcase/[slug]`                            |
| Pengalaman | `pengalaman` | Jalur karier, skala tim, peran memimpin; subbagian Proyek Lain (di luar pekerjaan tetap) dan Pendidikan |
| Kontak     | `kontak`     | Email, LinkedIn, dan form kontak (nama, email, pesan)                                                   |

"Tentang" tidak jadi menu: digabung ke hero atau Pengalaman.

Isi konten sementara berupa **data dummy** (bagian 9). Kalimat dampak, angka tim, tahun, dan nama perusahaan asli diganti oleh Surya sebelum publikasi.

## 4. Navbar

- Komponen bersama di `components/` (tidak tahu modul). Dipasang di `app/layout.tsx` (tampil di semua halaman); daftar menu (label dan `id`) ada di `app/nav-items.ts` dan diteruskan sebagai props.
- Menempel di atas (`sticky top-0`), latar `bg-background` dengan border bawah 1px, tanpa blur dan tanpa shadow.
- Tautan memakai anchor (`#showcase`). Gulir halus hanya bila `prefers-reduced-motion` tidak aktif. Beri `scroll-margin-top` pada section agar judul tidak tertutup navbar.
- Item aktif disorot dengan `text-primary` mengikuti section yang terlihat (`IntersectionObserver` di komponen klien kecil). Sorotan tidak hanya lewat warna: tambah garis bawah.
- Di halaman `/showcase/[slug]`, tautan menu menuju `/#<id>` dan ada tautan kembali "Semua showcase".
- Mobile (di bawah `md`): logo atau nama di kiri, tombol menu di kanan (area ketuk 44px, `aria-label`). Menu terbuka sebagai `Sheet` shadcn berisi tautan vertikal. Dari `md` ke atas tautan tampil berjajar.
- Tautan lewati-ke-konten (`sr-only`, muncul saat fokus) di awal halaman.

## 5. Modul dan Data

Mengikuti `architecture.md` bagian 2 dan 8. Modul tidak saling mengimpor.

```
src/modules/
├── showcase/     # showcase.types.ts, showcase.data.ts, components/
├── experience/   # experience.types.ts, experience.data.ts, components/
├── profile/      # profile.types.ts, profile.data.ts (nama, peran, kontak, stack), components/
└── contact/      # contact.schema.ts, actions.ts, components/ContactForm
```

Entri `showcase.data.ts` (field sesuai `architecture.md` bagian 10, ditambah dua untuk menunjukkan peran lead):

- `slug`, `title`, `role`, `stack[]`, `problem`, `result`
- `video`, `poster` (path relatif di bucket R2, bukan URL penuh)
- `decisions[]`: keputusan arsitektur utama beserta alasannya
- `teamScale`: ukuran tim dan peran Surya (teks pendek)

Daftar fitur: Layanan Order, Livestreaming dan Mabar VIP, Gift dan Gift Gacha, Game Gacha, Run Witch Run, Leveling VIP dan SVIP, Event Rutin, Leaderboard, Web Michan, Web Michan Topup.

### Form Kontak

Ada input pengguna, jadi modul `contact` memakai `schema` dan `actions.ts` (`architecture.md` bagian 5 dan 6).

- `contact.schema.ts`: Zod untuk `name`, `email`, `message` (batas panjang), dipakai form **dan** action.
- `actions.ts`: `"use server"`, parameter `unknown`, validasi dengan schema, mengembalikan `{ ok: true } | { ok: false, message }`, tanpa melempar.
- `ContactForm`: komponen klien, react-hook-form + schema yang sama (tiga field). Label di atas field, galat `text-destructive`, spinner di dalam tombol saat kirim, hasil lewat `toast()`.
- Spam: field jebakan tersembunyi (honeypot) dan batas panjang pesan. Pembatasan laju ditambah bila perlu.
- Tujuan pengiriman pesan (layanan email atau lainnya) belum dipilih; lihat bagian 9. Env-nya dibaca hanya lewat `src/config/env.ts`.

## 6. Halaman Detail `/showcase/[slug]`

Urutan isi di mobile, satu kolom:

1. Pemutar video (poster dulu, `aspect-video`; aturan di `design-system.md` bagian Video dan Kartu Fitur)
2. `h1` judul, satu baris peran
3. Masalah, lalu Hasil
4. Keputusan arsitektur
5. Skala tim dan peran
6. Chip stack
7. Tautan ke fitur sebelumnya dan berikutnya

Dari `md` ke atas, video dan teks boleh berdampingan.

## 7. Komponen

| Komponen                  | Lokasi                           | Server/Klien                    |
| ------------------------- | -------------------------------- | ------------------------------- |
| `Navbar`                  | `components/`                    | klien (menu mobile, item aktif) |
| `Section` (judul + wadah) | `components/`                    | server                          |
| `ShowcaseCard`            | `modules/showcase/components/`   | server                          |
| `VideoPlayer`             | `modules/showcase/components/`   | klien                           |
| `ExperienceList`          | `modules/experience/components/` | server                          |
| `StackGroups`             | `modules/profile/components/`    | server                          |
| `ContactForm`             | `modules/contact/components/`    | klien                           |

`mediaUrl(baseUrl, path)` di `lib/media.ts` dan `getMediaBaseUrl()` di `src/config/env.ts` sudah ada (langkah 4). `ShowcasePoster` (server) dipakai kartu, `VideoPlayer` (klien) dipakai halaman detail; tanpa `MEDIA_BASE_URL` keduanya jatuh ke `VideoPlaceholder`.

## 8. Urutan Pengerjaan

1. Kerangka `Section` dan `Navbar` (anchor, item aktif, menu mobile) dengan section kosong. Verifikasi di lebar 360px.
2. Modul `profile` dan hero.
3. Modul `showcase`: tipe, satu entri contoh, `ShowcaseCard`, lalu `/showcase/[slug]`.
4. `VideoPlayer` dan `mediaUrl`.
5. Modul `experience` dan section Stack.
6. Modul `contact`: schema, action (dengan test), `ContactForm`, tautan sosial.
7. Test untuk logika murni (mis. pemetaan data, `mediaUrl`).

Tiap langkah diakhiri `npm run verify`.

## 9. Keputusan dan Konten Dummy

Sudah diputuskan:

- Form kontak: **ada** (modul `contact`, bagian 5).
- Blog atau catatan teknis: **belum perlu**.
- Bahasa konten: **Indonesia saja**; tidak ada i18n.
- Konten awal: **dummy**, ditulis Claude dulu, diganti Surya sebelum publikasi.

Aturan konten dummy:

- Berkas data berisi dummy diberi komentar `// DUMMY: ganti sebelum publikasi` di baris atas.
- Tulis wajar tapi netral; jangan memakai nama pengguna, angka bisnis, atau klaim nyata Michan yang belum dikonfirmasi Surya.
- Video dan poster dummy: path tetap mengikuti aturan R2 (`showcase/<slug>.mp4`, `.jpg`), tetapi berkasnya belum ada. `VideoPlayer` dan `ShowcaseCard` harus tampil benar tanpa media (placeholder poster, tanpa tombol putar yang rusak), dan tidak ada berkas besar di repo.
- Daftar ganti-sebelum-publikasi: `showcase.data.ts` (stack, masalah, video), tautan sosial, metadata beranda.

Masih terbuka:

- Tujuan pengiriman form kontak: layanan email (mis. Resend), webhook, atau lainnya. Dibutuhkan sebelum action bisa mengirim sungguhan; sampai itu, action cukup memvalidasi dan mengembalikan hasil.
- Video demo asli pertama yang siap diunggah ke R2 (bebas data pengguna asli).

## 10. Catatan Implementasi

- Next.js di repo ini berbeda dari yang umum (lihat `AGENTS.md`). Sebelum menulis `generateMetadata`, `generateStaticParams`, atau membaca `params` di route dinamis, baca panduan terkait di `node_modules/next/dist/docs/`.
