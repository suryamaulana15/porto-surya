import { describe, expect, it } from "vitest";

describe("tooling", () => {
  it("alias @ dan server-only terpasang", async () => {
    const { cn } = await import("@/lib/utils");
    expect(cn("a", "b")).toBe("a b");
    await expect(import("server-only")).resolves.toBeDefined();
  });
});
