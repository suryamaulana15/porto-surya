"use server";

import { contactSchema } from "./contact.schema";
import type { ContactResult } from "./contact.types";

/**
 * Menerima pesan dari form kontak. Input dari klien tidak dipercaya: selalu divalidasi ulang.
 * Tujuan pengiriman (layanan email, webhook, dst.) belum dipilih, jadi pesan valid belum
 * diteruskan ke mana pun dan pengunjung diberi tahu terus terang, bukan dibohongi "terkirim".
 */
export async function sendContactMessage(
  input: unknown,
): Promise<ContactResult> {
  const parsed = contactSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      message: parsed.error.issues[0]?.message ?? "Data tidak valid.",
    };
  }

  // jebakan spam terisi: pura-pura berhasil agar bot tidak mencoba lagi
  if (parsed.data.website) return { ok: true };

  return {
    ok: false,
    message:
      "Pengiriman lewat form belum diaktifkan. Silakan hubungi lewat email atau tautan di samping.",
  };
}
