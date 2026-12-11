# Arsitektur & Aturan Coding Porto Surya

Next.js 16 (App Router) untuk portofolio Surya. Wajib diikuti saat menulis atau mengubah kode di repo ini.

Stack: TypeScript, Tailwind CSS v4, shadcn/ui (Radix), Vitest, npm (jangan pakai yarn/pnpm).

Arsitektur server-first: halaman adalah Server Component dan membaca data dari berkas data di modulnya. Tidak ada backend terpisah; browser tidak memanggil API apa pun. Komponen klien (`"use client"`) hanya untuk interaksi.

> Status: kerangka kosong. Belum ada modul, route, maupun tema warna. Dokumen ini menetapkan aturan yang dipakai saat modul pertama dibuat.

## 1. Struktur

```
src/
├── app/            # page dan layout (Server Component); metadata per halaman
├── hooks/          # hook klien global (saat ini: use-mobile)
├── lib/            # utils (cn)
├── components/     # komponen bersama; ui/ = shadcn
└── modules/        # satu folder per fitur (kebab-case); saat ini kosong
tests/              # cermin src/ (lib, hooks, modules/<nama>), stubs/server-only.ts
```

UI fitur ada **di dalam modulnya** (`modules/<nama>/components/`). Tidak ada folder `sections/` atau `features/` terpisah.

## 2. Isi Modul

| Berkas             | Isi                                                               | Berjalan di |
| ------------------ | ----------------------------------------------------------------- | ----------- |
| `<nama>.types.ts`  | tipe data                                                         | keduanya    |
| `<nama>.data.ts`   | data konten (proyek, pengalaman, kontak, dst.)                    | server      |
| `<nama>.schema.ts` | (opsional) Zod, dipakai form **dan** Server Action bila ada       | keduanya    |
| `actions.ts`       | (opsional) Server Action tipis (`"use server"`), mis. form kontak | server      |
| `components/`      | komponen fitur; `"use client"` bila memakai hook atau event       | –           |
| `use-<nama>.ts`    | (opsional) hook klien untuk state UI modul                        | browser     |

Mulai dari `types` dan `data`. Tambahkan `schema` dan `actions` hanya bila ada input dari pengguna. Jangan membuat lapis `domain/`, `infra/`, atau use case sebelum ada backend sungguhan yang membutuhkannya.

## 3. Aturan Lapis

Belum ditegakkan ESLint (`eslint.config.mjs` hanya konfigurasi dasar); dijaga lewat review. Bila pelanggaran mulai sering, tambahkan `no-restricted-imports`.

| Lapis                               | Tidak boleh mengimpor                           |
| ----------------------------------- | ----------------------------------------------- |
| `lib/`, `*.types.ts`, `*.schema.ts` | `next`, `next/*`, komponen React, `server-only` |
| `components/`, `hooks/`             | `modules/*` (komponen bersama tidak tahu fitur) |
| `modules/<a>/`                      | `modules/<b>/` (modul tidak saling mengimpor)   |
| `modules/**/actions.ts`             | `components`                                    |

Berkas yang hanya boleh jalan di server memakai `import "server-only"`.

## 4. Alur Data

Baca:

```
Server Component → import data dari modules/<nama>/<nama>.data.ts → props ke komponen
```

Ubah (bila ada form):

```
komponen klien → Server Action → parse input dengan Zod → hasil → revalidatePath bila perlu
```

- Server Component membaca data dan meneruskannya sebagai props ke komponen klien.
- Setiap halaman punya URL sendiri di `app/` dengan `metadata` sendiri untuk SEO. Navigasi memakai `<Link>` dan `usePathname()`.

## 5. Server Action

- Berkas `actions.ts` diawali `"use server"`; **hanya export async function** (tipe boleh, konstanta dan fungsi sinkron tidak).
- Parameter bertipe `unknown` (input dari klien tidak dipercaya); validasi selalu lewat schema Zod. Upload memakai `FormData`.
- Action mengembalikan hasil bertipe (`{ ok: true, data } | { ok: false, message }`), bukan melempar. Jangan menaruh logika bisnis di action.
- Batas ukuran body dan `allowedOrigins` diatur di `next.config.ts` (`experimental.serverActions`) bila dibutuhkan.

## 6. Sisi Klien

- Data awal datang sebagai props dari Server Component; jangan fetch ulang dari browser.
- State lokal komponen (input, toggle): `useState`.
- State UI yang dipakai komponen berjauhan: hook atau store di `use-<nama>.ts` modul terkait. Tambahkan pustaka state (mis. Zustand) hanya bila `useState` dan props sudah tidak cukup.
- Form: react-hook-form + schema Zod bila formnya lebih dari satu dua field.

## 7. Env

- Satu-satunya tempat membaca `process.env` adalah `src/config/env.ts` (server-only). Berisi satu fungsi per variabel (saat ini `getMediaBaseUrl()`); variabel baru ditambah di sana dan di `.env.example`.
- Salin `.env.example` ke `.env.local` untuk lokal. Jangan commit `.env.local`.
- `CV_PHONE` (opsional): nomor telepon di halaman `/cv`, lewat `getCvPhone()`. Sengaja tidak ada di repo; isi di `.env.local` lalu build lokal untuk mencetak PDF. Di Vercel dibiarkan kosong, jadi nomor tidak tampil di situs publik.
- Variabel yang direncanakan: `MEDIA_BASE_URL` (alamat publik bucket R2, lihat bagian 10). Dibaca di server dan diteruskan lewat props.

## 8. Menambah Modul

1. Buat `modules/<nama>/` dengan `<nama>.types.ts` dan `<nama>.data.ts`.
2. Buat komponen di `components/`. `"use client"` hanya bila perlu.
3. Pasang di `app/<route>/page.tsx` (Server Component) dengan `metadata`.
4. Bila ada input pengguna: tambahkan `<nama>.schema.ts` dan `actions.ts` (aturan bagian 5).
5. Tulis test (bagian 9).

## 9. Testing

- Vitest (`npm test`), berkas di `tests/` mengikuti struktur `src/`. Alias `server-only` di-stub (`tests/stubs/server-only.ts`).
- Uji logika murni (helper, schema, action) tanpa jaringan. Action: mock `next/cache` bila memanggil `revalidatePath`.
- Komponen tampilan statis tidak wajib punya test.
- `npm run verify`: `typecheck` + `lint` + `test` + `build` + `prettier --check src`. Jalankan sebelum selesai.

## 10. Konten dan Media

Konten utama adalah studi kasus fitur yang dibuat di Michan (Layanan Order, Livestreaming dan Mabar VIP, Gift dan Gift Gacha, Game Gacha, Run Witch Run, Leveling VIP dan SVIP, Event Rutin, Leaderboard, Web Michan, Web Michan Topup). Tiap fitur berupa satu entri di `modules/showcase/showcase.data.ts`: judul, peran, stack, masalah, hasil, `video` dan `poster` (path relatif di bucket, bukan URL penuh).

**Hosting video: Cloudflare R2.**

- Berkas video dan poster ada di bucket R2, **bukan di repo**. Jangan commit mp4 atau gambar besar ke git.
- Akses lewat custom domain bucket (mis. `media.<domain>`), bukan `r2.dev` yang dibatasi lajunya dan tidak untuk produksi. Alamatnya disimpan di `MEDIA_BASE_URL`.
- URL penuh dibuat satu fungsi murni `mediaUrl(baseUrl, path)` di `lib/media.ts`. `lib/` tidak boleh mengimpor `server-only`, jadi alamat dasar dibaca di server lewat `getMediaBaseUrl()` dan diteruskan sebagai argumen atau props. Data hanya menyimpan path, jadi pindah domain cukup mengganti env. Bila `MEDIA_BASE_URL` kosong, situs menampilkan placeholder (tanpa video).
- Nama berkas stabil dan kebab-case, mis. `showcase/livestreaming.mp4` dan `showcase/livestreaming.jpg`. Untuk mengganti isi, unggah nama baru; jangan menimpa nama lama, supaya cache tidak menyajikan versi usang.
- Beri header `Cache-Control: public, max-age=31536000, immutable` pada berkas video dan poster.

**Format video (durasi 1-6 menit).**

- MP4, H.264 + AAC, `faststart` (`ffmpeg ... -movflags +faststart`) agar bisa diputar sebelum selesai diunduh. R2 mendukung Range request, jadi seek berjalan.
- Maksimal 1080p; 720p sudah cukup untuk rekaman layar. Bitrate sekitar 1-2 Mbps (perkiraan: 6 menit ≈ 45-90 MB). Bila terasa berat di mobile, buat versi 720p kedua.
- Poster wajib (`.jpg` atau `.webp`, lebar 1280px).
- Rekaman tidak boleh memuat data pengguna asli (nama, foto, ID, saldo). Blur atau ganti dengan data demo sebelum diunggah.

**Pemutaran.**

- Elemen `<video controls playsInline preload="none" poster=...>`. Tanpa autoplay dan tanpa suara otomatis. Video baru dimuat saat pengguna menekan putar.
- Komponen pemutar adalah komponen klien kecil di `modules/showcase/components/`; data dan URL dihitung di Server Component dan diteruskan sebagai props.
- Tiap video disertai ringkasan teks (masalah, peran, hasil) supaya halaman tetap bermakna tanpa menonton.
- Streaming adaptif (HLS) tidak dipakai. Bila nanti ukuran jadi masalah, pindah ke Cloudflare Stream dan catat di sini.

## 11. Catatan

- Tidak ada route handler. Bila kelak dibutuhkan, catat di bagian ini beserta alasannya; selain itu gunakan Server Component atau Server Action.
