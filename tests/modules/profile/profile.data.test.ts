import { describe, expect, it } from "vitest";
import {
  contactLinks,
  profile,
  stackGroups,
} from "@/modules/profile/profile.data";

describe("profile.data", () => {
  it("profil terisi", () => {
    for (const value of [profile.name, profile.role, profile.headline]) {
      expect(value.trim()).not.toBe("");
    }
    expect(profile.focus.length).toBeGreaterThan(0);
  });

  it("tautan kontak memakai mailto atau https", () => {
    for (const link of contactLinks) {
      expect(link.href).toMatch(/^(mailto:|https:\/\/)/);
    }
  });

  it("grup stack bernama unik dan tidak kosong", () => {
    const names = stackGroups.map((group) => group.name);
    expect(new Set(names).size).toBe(names.length);
    for (const group of stackGroups)
      expect(group.items.length).toBeGreaterThan(0);
  });
});
