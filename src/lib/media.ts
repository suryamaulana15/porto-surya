/** Menempelkan path relatif bucket ke alamat dasar media. Data hanya menyimpan path. */
export function mediaUrl(baseUrl: string, path: string): string {
  if (/^[a-z][a-z0-9+.-]*:/i.test(path) || path.startsWith("//")) {
    throw new Error(`mediaUrl: path harus relatif, bukan URL penuh: ${path}`);
  }
  return `${baseUrl.replace(/\/+$/, "")}/${path.replace(/^\/+/, "")}`;
}
