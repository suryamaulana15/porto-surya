import { describe, expect, it } from "vitest";
import { sendContactMessage } from "@/modules/contact/actions";

const valid = {
  name: "Budi",
  email: "budi@example.com",
  message: "Halo, saya tertarik berdiskusi.",
};

describe("sendContactMessage", () => {
  it("menolak input yang bukan objek tanpa melempar", async () => {
    for (const input of [null, undefined, "teks", 42]) {
      const result = await sendContactMessage(input);
      expect(result.ok).toBe(false);
    }
  });

  it("mengembalikan pesan galat dari schema", async () => {
    const result = await sendContactMessage({ ...valid, email: "salah" });
    expect(result).toEqual({ ok: false, message: "Format email tidak valid." });
  });

  it("jebakan spam terisi: pura-pura berhasil", async () => {
    expect(
      await sendContactMessage({ ...valid, website: "http://spam" }),
    ).toEqual({
      ok: true,
    });
  });

  it("input valid: jujur bahwa pengiriman belum aktif", async () => {
    const result = await sendContactMessage(valid);
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.message).toMatch(/belum diaktifkan/);
  });
});
