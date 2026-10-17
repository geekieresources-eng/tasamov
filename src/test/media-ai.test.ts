import { describe, expect, it } from "vitest";
import { canGenerateMedia, mediaDraftFields } from "@/lib/media-ai";
import { whatsappLink } from "@/lib/content";

describe("Admin media drafts", () => {
  it("allows admins to generate", () => expect(canGenerateMedia([{ role: "admin" }])).toBe(true));
  it("does not allow editors or visitors to generate", () => {
    expect(canGenerateMedia([{ role: "editor" }])).toBe(false);
    expect(canGenerateMedia([])).toBe(false);
  });
  it("maps reviewed photo text to accessible descriptions and captions", () => {
    expect(mediaDraftFields("image", { title: "Photo", description: "A tree", caption: "Tree outdoors" })).toEqual({ title: "Photo", alt_text: "A tree", caption: "Tree outdoors" });
  });
  it("preserves video description and caption", () => {
    expect(mediaDraftFields("video", { title: "Video", description: "Sampled frames", caption: "Outdoors" })).toEqual({ title: "Video", description: "Sampled frames\n\nOutdoors" });
  });
});
describe("Official WhatsApp numbers", () => {
  it("links the primary number independently", () => expect(whatsappLink("+23407063977656")).toBe("https://wa.me/2347063977656"));
  it("links the secondary number independently", () => expect(whatsappLink("+23409050340147")).toBe("https://wa.me/2349050340147"));
});