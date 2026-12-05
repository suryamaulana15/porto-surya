import { describe, expect, it } from "vitest";
import { mediaUrl } from "@/lib/media";

describe("mediaUrl", () => {
  it("menempelkan path ke alamat dasar dengan satu garis miring", () => {
    expect(mediaUrl("https://media.example.com", "showcase/web.mp4")).toBe(
      "https://media.example.com/showcase/web.mp4",
    );
    expect(mediaUrl("https://media.example.com/", "/showcase/web.jpg")).toBe(
      "https://media.example.com/showcase/web.jpg",
    );
  });

  it("menolak URL penuh sebagai path", () => {
    expect(() => mediaUrl("https://a.com", "https://b.com/x.mp4")).toThrow();
    expect(() => mediaUrl("https://a.com", "//b.com/x.mp4")).toThrow();
  });
});
