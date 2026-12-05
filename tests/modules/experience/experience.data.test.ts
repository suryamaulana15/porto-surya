import { describe, expect, it } from "vitest";
import { experience } from "@/modules/experience/experience.data";

describe("experience.data", () => {
  it("tiap entri terisi dan punya minimal satu poin", () => {
    expect(experience.length).toBeGreaterThan(0);
    for (const entry of experience) {
      for (const value of [entry.company, entry.role, entry.period]) {
        expect(value.trim()).not.toBe("");
      }
      expect(entry.highlights.length).toBeGreaterThan(0);
    }
  });
});
