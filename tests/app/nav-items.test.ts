import { describe, expect, it } from "vitest";
import { NAV_ITEMS } from "@/app/nav-items";

describe("NAV_ITEMS", () => {
  it("id unik dan aman dipakai sebagai anchor", () => {
    const ids = NAV_ITEMS.map((item) => item.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id).toMatch(/^[a-z]+(-[a-z]+)*$/);
  });

  it("urutan sesuai section di beranda", () => {
    expect(NAV_ITEMS.map((item) => item.id)).toEqual([
      "beranda",
      "showcase",
      "pengalaman",
      "stack",
      "kontak",
    ]);
  });
});
