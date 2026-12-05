import "server-only";

/** Satu-satunya tempat membaca process.env (architecture.md bagian 7). */

/** Alamat publik bucket media; undefined bila belum diatur. Melempar bila bukan URL valid. */
export function getMediaBaseUrl(): string | undefined {
  const raw = process.env.MEDIA_BASE_URL?.trim();
  if (!raw) return undefined;
  new URL(raw); // gagal keras bila salah ketik, daripada menghasilkan tautan rusak
  return raw;
}
