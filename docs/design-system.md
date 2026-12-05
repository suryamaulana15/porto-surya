# Design System Porto Surya

Dibaca sebelum membuat atau mengubah UI di `src/`. Sumber token: `src/app/globals.css`.

> Status: **warna sedang dibangun ulang** mengikuti tema yang akan diberikan. Nilai warna di `globals.css` saat ini masih sisa proyek lama dan bersifat sementara. Jangan menambah komponen yang bergantung pada nilai hex tertentu; pakai token.

## Tema & Warna

- Tema, palet, dan warna aksen: **menunggu tema dari pemilik proyek**. Setelah tema ada, bagian ini diisi: daftar token, nilai terang/gelap bila ada keduanya, dan aturan pemakaian aksen.
- Pakai token dari `globals.css`: `bg-background`, `text-primary`, `text-muted-foreground`, `border-border`. Jangan hardcode hex di komponen.
- Warna status memakai token `success`, `warning`, dan `destructive`.
- Bila butuh warna baru, tambahkan token di `globals.css` (di `:root` dan `@theme inline`), bukan hex di komponen.
- Sisa yang akan dibuang saat tema baru masuk: blok `:root:has(.admin-shell)` (tema admin lama) dan token `--gold`.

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

## Komponen

- Komponen shadcn ada di `components/ui/`; ubah variannya di sana, jangan menimpa gaya yang sama berulang kali.
- Komponen bersama non-shadcn ada di `components/`. Komponen khusus fitur ada di `modules/<nama>/components/`.
- Pasang komponen shadcn baru lewat CLI (`npx shadcn@latest add <nama>`), lalu sesuaikan ke token dan aturan di dokumen ini.

## Tipografi

- Font lewat `next/font` di `app/layout.tsx`. Saat ini: **Bricolage Grotesque** (token `--font-heading`) untuk `h1`/`h2` dan **Inter** (token `--font-sans`) untuk isi. Font final mengikuti tema; jangan menambah font lain tanpa keputusan desain.
- Teks dasar 14px (`body`). `h1`/`h2` bobot 700; `h2` 17px. `<small>` 12px berwarna `muted-foreground`.
- **Teks minimal 12px**, termasuk label, metadata, dan waktu. Skala: 12, 13, 14, 16, 20, 28, lalu 29-42 untuk angka atau judul besar. Pakai `text-[Npx]` dari skala ini; `text-sm`/`text-lg` hanya di komponen shadcn.
- Bobot: 700 (`font-bold`) untuk judul, 600/500 di komponen shadcn.

## Radius, Border, Shadow

- Token `--radius` = 0.5625rem (9px). `rounded-md` ≈ 6px dan `rounded-lg` = 9px mengikuti token itu. Nilai bisa berubah bersama tema.
- Border 1px. Warna lewat `border-border`; `border-input` untuk field.
- Shadow hanya untuk lapisan melayang (dialog, popover). Panel dan card datar, tanpa glow atau gradasi latar, kecuali tema baru menetapkan lain.

## Ikon dan Gambar

- Ikon dari `lucide-react`. Ukuran lewat prop `size` (16-22). Warna mengikuti teks (`currentColor`) atau `text-muted-foreground`.
- Gambar statis di `public/`. Pakai `next/image` dengan `alt` bermakna; gambar dekoratif diberi `alt=""`.

## Motion

- Hanya transisi bawaan komponen shadcn (`animate-in`/`animate-out`, `duration-200` pada dialog) sampai tema menetapkan lain.
- `button:hover` memakai `filter: brightness(1.15)` global.
- `prefers-reduced-motion` mematikan `scroll-behavior` halus. Animasi baru harus menghormati preferensi itu (`motion-reduce:`).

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

- Palet dan token warna final, font final, dan gaya komponen khas tema: menunggu tema.
- Tambahkan di sini bila ada pola baru yang belum tercatat.
