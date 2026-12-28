import { describe, expect, it } from "vitest";
import { experiments, personalInfo, projects, siteUrl, skills } from "./portfolio";
import { products } from "./products";

describe("portfolio data", () => {
  it("every project has a unique slug", () => {
    const slugs = projects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("every project has a non-empty name and description", () => {
    for (const p of projects) {
      expect(p.name.trim().length).toBeGreaterThan(0);
      expect(p.description.trim().length).toBeGreaterThan(0);
    }
  });

  it("every featured project has a valid github or demo URL", () => {
    for (const p of projects.filter((x) => x.featured)) {
      const links = [p.github, p.demo].filter((u): u is string => Boolean(u));
      expect(links.length).toBeGreaterThan(0);
      for (const url of links) expect(() => new URL(url)).not.toThrow();
    }
  });

  it("every skill category has at least one skill", () => {
    for (const [category, items] of Object.entries(skills)) {
      expect(items.length, category).toBeGreaterThan(0);
    }
  });

  it("site identity is non-empty", () => {
    expect(personalInfo.name.trim().length).toBeGreaterThan(0);
    expect(() => new URL(siteUrl)).not.toThrow();
  });

  it("every experiment has a unique slug", () => {
    const slugs = experiments.map((e) => e.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("every product has a unique id and valid links", () => {
    const ids = products.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const p of products) {
      expect(p.name.trim().length).toBeGreaterThan(0);
      expect(p.description.trim().length).toBeGreaterThan(0);
      for (const url of [p.demo, p.github].filter((u): u is string => Boolean(u))) {
        expect(() => new URL(url)).not.toThrow();
      }
      if (p.image) expect(p.image.startsWith("/")).toBe(true);
      if (p.video) {
        expect(p.video.src.startsWith("/") || URL.canParse(p.video.src)).toBe(true);
        if (p.video.poster) {
          expect(p.video.poster.startsWith("/") || URL.canParse(p.video.poster)).toBe(true);
        }
      }
    }
  });
});
