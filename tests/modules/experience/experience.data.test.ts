import { describe, expect, it } from "vitest";
import { experience } from "@/modules/experience/experience.data";

describe("experience.data", () => {
  it("tiap entri terisi", () => {
    expect(experience.length).toBeGreaterThan(0);
    for (const entry of experience) {
      for (const value of [
        entry.company,
        entry.role,
        entry.period,
        entry.summary,
      ]) {
        expect(value.trim()).not.toBe("");
      }
    }
  });
});
