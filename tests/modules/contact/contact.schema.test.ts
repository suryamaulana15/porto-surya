import { describe, expect, it } from "vitest";
import { contactSchema } from "@/modules/contact/contact.schema";

const valid = {
  name: "Budi",
  email: "budi@example.com",
  message: "Halo, saya tertarik berdiskusi.",
};

describe("contactSchema", () => {
  it("menerima input valid dan memangkas spasi", () => {
    const result = contactSchema.safeParse({ ...valid, name: "  Budi  " });
    expect(result.success).toBe(true);
    if (result.success) expect(result.data.name).toBe("Budi");
  });

  it("menolak nama kosong, email salah, dan pesan terlalu pendek", () => {
    expect(contactSchema.safeParse({ ...valid, name: "  " }).success).toBe(
      false,
    );
    expect(
      contactSchema.safeParse({ ...valid, email: "bukan-email" }).success,
    ).toBe(false);
    expect(
      contactSchema.safeParse({ ...valid, message: "pendek" }).success,
    ).toBe(false);
  });

  it("menolak pesan di atas 2000 karakter", () => {
    expect(
      contactSchema.safeParse({ ...valid, message: "a".repeat(2001) }).success,
    ).toBe(false);
  });
});
