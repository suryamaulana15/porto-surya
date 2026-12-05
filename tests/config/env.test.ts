import { afterEach, describe, expect, it, vi } from "vitest";
import { getMediaBaseUrl } from "@/config/env";

describe("getMediaBaseUrl", () => {
  afterEach(() => vi.unstubAllEnvs());

  it("undefined bila kosong atau belum diatur", () => {
    vi.stubEnv("MEDIA_BASE_URL", "");
    expect(getMediaBaseUrl()).toBeUndefined();
    vi.stubEnv("MEDIA_BASE_URL", "   ");
    expect(getMediaBaseUrl()).toBeUndefined();
  });

  it("mengembalikan alamat yang valid", () => {
    vi.stubEnv("MEDIA_BASE_URL", " https://media.example.com ");
    expect(getMediaBaseUrl()).toBe("https://media.example.com");
  });

  it("melempar bila bukan URL", () => {
    vi.stubEnv("MEDIA_BASE_URL", "bukan-url");
    expect(() => getMediaBaseUrl()).toThrow();
  });
});
