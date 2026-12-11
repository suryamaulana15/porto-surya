import { describe, expect, it } from "vitest";
import {
  getAdjacentShowcase,
  getShowcaseBySlug,
  showcase,
} from "@/modules/showcase/showcase.data";

describe("showcase.data", () => {
  it("slug unik dan kebab-case", () => {
    const slugs = showcase.map((entry) => entry.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it("video dan poster berupa path relatif, bukan URL penuh", () => {
    for (const entry of showcase) {
      expect(entry.video).toMatch(/^showcase\/[a-z0-9-]+\.(mp4|mov)$/i);
      expect(entry.poster).toMatch(/^showcase\/[a-z0-9-]+\.(jpg|png|webp)$/);
    }
  });

  it("getShowcaseBySlug", () => {
    expect(getShowcaseBySlug(showcase[0].slug)).toBe(showcase[0]);
    expect(getShowcaseBySlug("tidak-ada")).toBeUndefined();
  });

  it("getAdjacentShowcase: ujung daftar dan slug tak dikenal", () => {
    const first = showcase[0];
    const last = showcase[showcase.length - 1];
    expect(getAdjacentShowcase(first.slug)).toEqual({
      prev: undefined,
      next: showcase[1],
    });
    expect(getAdjacentShowcase(last.slug).next).toBeUndefined();
    expect(getAdjacentShowcase(last.slug).prev).toBe(
      showcase[showcase.length - 2],
    );
    expect(getAdjacentShowcase("tidak-ada")).toEqual({
      prev: undefined,
      next: undefined,
    });
  });
});
