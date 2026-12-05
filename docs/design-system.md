# Design System Porto Surya

Dibaca sebelum membuat atau mengubah UI di `src/`. Sumber token: `src/app/globals.css`.

> Status: tema gelap terpasang di `globals.css` (dasar hijau-hitam, satu aksen oranye). Tetap pakai token, jangan hex di komponen.

## Tema & Warna

- Hanya tema gelap. Dasar hijau-hitam (`background` #0a0c0b, `card` #121614, `border` #232a27), teks `foreground` #e8ece9 dan `muted-foreground` #98a19c.
- **Aksen tunggal oranye** `primary` #ff8a4c (juga `ring`). Teks di atas oranye memakai `primary-foreground`. Jangan menambah aksen kedua untuk elemen interaktif.
- Warna status: `success` (hijau), `warning` (kuning), `destructive` (pink). Dipakai untuk status saja, bukan dekorasi.
- Pakai token dari `globals.css`: `bg-background`, `text-primary`, `text-muted-foreground`, `border-border`. Jangan hardcode hex di komponen.
- Bila butuh warna baru, tambahkan token di `globals.css` (di `:root` dan `@theme inline`), bukan hex di komponen.
- Teks kecil (di bawah 16px) memakai `muted-foreground` atau lebih terang agar kontras cukup.
- Satu-satunya hex di luar `globals.css`: `themeColor` di `app/layout.tsx` (API Next.js butuh nilai literal); samakan dengan `--background`.

## Layout & Breakpoint

- **Mobile-first.** Rancang dan tulis tampilan mobile dulu; layar besar hanya menambah. Kelas tanpa prefix = mobile. Prefix `md:`/`lg:`/`xl:` hanya untuk menambah atau mengubah di layar lebih besar. Jangan menulis gaya desktop lalu menimpanya dengan `max-md:`.
- `md` = 701px, `lg` = 1101px, `xl` = 1450px (didefinisikan di `globals.css`, menggantikan breakpoint bawaan Tailwind).
- **Satu kolom dulu.** Di mobile isi disusun vertikal satu kolom; kolom ganda dan sidebar baru muncul di `md` atau `lg`.
- **Sentuh dulu.** Area ketuk minimal 44x44px (perbesar lewat padding, bukan ukuran teks). Jangan menggantungkan fungsi pada hover.
- **Uji lebar 360px** sebelum menganggap tampilan selesai; tidak boleh ada gulir horizontal pada halaman (gulir horizontal hanya di dalam komponen yang memang dirancang begitu, seperti daftar `snap-x`).
- Hormati safe area (`env(safe-area-inset-bottom)`) untuk elemen yang menempel di tepi bawah layar.

## Spacing & Utility

- Tailwind utility; gabungkan kelas dengan `cn()` dari `@/lib/utils`.
- Pakai skala spacing Tailwind (`py-2.75`), bukan nilai arbitrer `py-[11px]`.
- Ritme jarak, semua kelipatan 4px:
  - dalam komponen (ikon ke teks, chip): `gap-1.5` sampai `gap-2`
  - antar elemen dalam card: `gap-3` sampai `gap-4`
  - padding card: `p-4` di mobile, `md:p-6`
  - antar card dalam daftar: `gap-4`
  - antar section halaman: `py-12` di mobile, `md:py-20`
- Gutter halaman `px-5` di mobile, `md:px-8`, `lg:px-12`; isi dibatasi `max-w-6xl` dan di tengah (`mx-auto`).
- Teks bacaan dibatasi `max-w-prose` (sekitar 65 karakter) supaya baris tidak terlalu panjang.
- Hindari tampilan templat: jangan susun semuanya sebagai grid tiga kartu sama besar dengan ikon di atas. Pakai daftar bergaris, tabel ringkas, atau satu kartu besar bila isinya memang satu.

## Komponen

- Komponen shadcn ada di `components/ui/`; ubah variannya di sana, jangan menimpa gaya yang sama berulang kali.
- Komponen bersama non-shadcn ada di `components/`. Komponen khusus fitur ada di `modules/<nama>/components/`.
- Pasang komponen shadcn baru lewat CLI (`npx shadcn@latest add <nama>`), lalu sesuaikan ke token dan aturan di dokumen ini.

## Tipografi

- Font lewat `next/font` di `app/layout.tsx`. Saat ini: **Inter Tight** (`--font-sans` untuk isi, `--font-heading` untuk `h1`/`h2`) dan **IBM Plex Mono** (`--font-mono`, kelas `font-mono`) untuk label, metadata, dan teks teknis. Jangan menambah font lain tanpa keputusan desain.
- Teks dasar 14px (`body`). `h1`/`h2` bobot 700; `h2` 17px. `<small>` 12px berwarna `muted-foreground`.
- **Teks minimal 12px**, termasuk label, metadata, dan waktu. Skala: 12, 13, 14, 16, 20, 28, lalu 29-42 untuk angka atau judul besar. Pakai `text-[Npx]` dari skala ini; `text-sm`/`text-lg` hanya di komponen shadcn.
- Bobot: 700 (`font-bold`) untuk judul, 600/500 di komponen shadcn.

## Radius, Border, Shadow

- Radius kecil dan tegas, bukan bulat. `--radius` = 6px: `rounded-lg` (6px) untuk card dan dialog, `rounded-md` (3px) untuk tombol, input, dan chip, `rounded-sm` (2px) untuk elemen kecil. Jangan pakai `rounded-xl` ke atas atau `rounded-full` kecuali avatar dan titik status.
- Border 1px (hairline) sebagai pemisah utama, bukan shadow. Warna lewat `border-border`; `border-input` untuk field.
- Shadow hanya untuk lapisan melayang (dialog, popover), tipis dan gelap. Tanpa glow berwarna.
- **Tanpa gradasi.** Tombol, card, dan latar memakai warna solid dari token. Jangan gradasi ungu-biru, teks gradasi, blob blur, atau grid titik dekoratif. Kedalaman datang dari lapisan (`background` → `card` → `popover`) dan border.

## Ikon dan Gambar

- Ikon dari `lucide-react`. Ukuran lewat prop `size` (16-22). Warna mengikuti teks (`currentColor`) atau `text-muted-foreground`.
- Gambar statis di `public/`. Pakai `next/image` dengan `alt` bermakna; gambar dekoratif diberi `alt=""`.

## Motion

Prinsip: halus dan hemat. Animasi membantu membaca, bukan pamer.

- Komponen shadcn tetap memakai transisi bawaannya (`animate-in`/`animate-out`, `duration-200` pada dialog).
- `button:hover` memakai `filter: brightness(1.15)` global.
- **Boleh dipakai:**
  - Muncul saat discroll: section atau kartu naik sekitar 12px sambil memudar, 300-400ms, **sekali saja** (tidak diulang saat gulir balik).
  - Hover dan fokus: border kartu berubah ke `primary`, panah kecil bergeser; tombol cukup berubah warna.
  - Navbar: garis bawah item aktif berpindah halus.
  - Hero: teks muncul bertahap per baris, sekali saat halaman dibuka.
  - Poster video: perbesaran sangat tipis saat hover.
- **Tidak dipakai:** parallax, partikel, kursor khusus, efek mengetik berulang, teks gradasi berkilau, kartu yang miring mengikuti mouse, animasi yang berjalan terus-menerus.
- **Aturan teknis:**
  - Hanya animasikan `transform` dan `opacity`. Jangan animasikan lebar, tinggi, atau margin.
  - Durasi 150-400ms, easing `ease-out`. Tidak ada animasi di atas 600ms kecuali satu kali di hero.
  - Semua animasi mati bila pengguna memilih mengurangi gerakan: pakai `motion-reduce:` atau `@media (prefers-reduced-motion: reduce)`, dan konten tetap tampil (jangan menyembunyikan elemen yang menunggu animasi).
  - Konten tidak boleh tersembunyi bila JavaScript gagal; keadaan awal "tersembunyi" hanya diberlakukan setelah klien aktif.
  - Cukup CSS, Tailwind, `tw-animate-css` (sudah terpasang), dan `IntersectionObserver` kecil. Pustaka animasi (mis. `motion`) hanya ditambah bila CSS tidak cukup, lalu dicatat di sini.
- Gulir halus pada tautan anchor aktif hanya saat pengguna tidak meminta mengurangi gerakan (sudah di `globals.css`).

## Pola Komponen

Pakai komponen bersama sebelum membuat markup baru. Komponen berikut belum dibuat; buat di `components/` saat pertama dibutuhkan, lalu catat di sini.

- **Panel/card:** kartu datar `bg-card` + `border-border`, radius mengikuti token. Satu pola, tanpa varian berlebih.
- **Halaman:** `h1` satu per halaman, paragraf pengantar `muted-foreground`, lalu isi. Subjudul `h2`.
- **List item:** baris dengan `border`, latar `bg-muted`, padding `p-2`-`p-2.5`, jarak antarbaris `gap-2.5`. Daftar horizontal di mobile memakai `snap-x snap-mandatory`, berubah menjadi tumpukan vertikal di `md`.
- **Form:** label di atas field, `Input` shadcn, pesan galat `text-destructive` 13px.
- **Tombol:** `Button` shadcn. Batasi varian (utama, sekunder, ikon); jangan menambah `size` baru tanpa alasan.
- **Dialog:** `Dialog` dan `AlertDialog` di `components/ui/`. Konfirmasi tindakan merusak memakai `AlertDialog`.
- **Empty state:** kartu terpusat dengan ikon, judul `h2`, penjelasan `muted-foreground`, dan tombol ajakan bila ada.
- **Notifikasi:** `sonner` (`Toaster` sudah ada di `app/layout.tsx`); panggil `toast()` langsung.
- **Galat halaman:** pesan inline `<p role="alert">`, bukan halaman error, untuk kegagalan yang bisa dipulihkan.

## Video dan Kartu Fitur

Pola untuk studi kasus Showcase. Hosting dan format video ada di `architecture.md` bagian 10.

- **Kartu fitur:** satu kartu per fitur. Urutan isi di mobile: poster atau video di atas (rasio 16:9, lebar penuh), judul `h2`, satu baris peran, ringkasan masalah dan hasil, lalu chip stack. Di `md` ke atas video dan teks boleh berdampingan; di mobile tetap satu kolom.
- **Pemutar:** tampil sebagai poster dengan tombol putar di tengah (area ketuk minimal 44px, `aria-label="Putar video <judul>"`). Video baru dimuat saat ditekan. Kontrol bawaan browser (`controls`), tanpa autoplay dan tanpa suara otomatis.
- **Rasio tetap:** wadah memakai `aspect-video` agar tidak ada lompatan layout saat video dimuat.
- **Loading:** poster sudah menjadi placeholder; tambahkan skeleton hanya bila poster belum dimuat. Bila video gagal dimuat, tampilkan pesan inline `<p role="alert">` dan tautan untuk membuka video langsung.
- **Aksesibilitas:** setiap video punya ringkasan teks di kartu yang sama. Sediakan teks alternatif untuk poster (`alt` bermakna). Bila video memuat percakapan atau narasi, tambahkan takarir.
- **Chip stack:** pil kecil bergaris (`rounded-full border px-2 text-[12px]`), warna dari token. Tanpa ikon logo pihak ketiga kecuali tema menetapkan lain.
- **Tidak dipakai:** video latar yang berputar otomatis, carousel otomatis, dan lightbox yang menutup seluruh layar tanpa tombol tutup.

## Loading

- Konten yang menunggu data: **skeleton** (`components/ui/skeleton.tsx`) dengan bentuk dan tinggi meniru isi asli supaya tidak ada lompatan layout. Pakai `loading.tsx` di segmen route.
- Aksi yang dipicu pengguna (kirim, simpan): spinner kecil di dalam tombol (`Loader2` lucide, 16px, `animate-spin motion-reduce:animate-none`, `aria-hidden`), tombol `disabled`, label tetap ditulis.
- Jangan pakai spinner layar penuh, dan jangan skeleton untuk aksi.
- Wadah skeleton diberi `role="status"` dan `aria-busy="true"` dengan satu teks `sr-only` ("Memuat..."); blok skeleton `aria-hidden`.

## Aksesibilitas

- Kontras teks memenuhi WCAG AA terhadap latar; periksa ulang saat tema baru masuk.
- Fokus terlihat (`outline` pakai `--ring`, sudah di `globals.css`). Jangan menghapus outline.
- Kontrol tanpa teks diberi `sr-only` atau `aria-label`. Status tidak hanya dibedakan lewat warna.
- Urutan heading berurutan; satu `h1` per halaman.

## Yang belum terdokumentasi

- Gaya komponen khas tema (mis. panel atau diagram bergaya khusus): belum ditetapkan. Catat di sini saat komponen pertama dibuat.
- Tambahkan di sini bila ada pola baru yang belum tercatat.
