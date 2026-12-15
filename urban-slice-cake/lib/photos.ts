import { readdirSync } from "node:fs";
import path from "node:path";

const extensions = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);

/** Every image in public/cakes, in filename order. The filename becomes the alt text. */
export function getCakePhotos() {
  return readdirSync(path.join(process.cwd(), "public", "cakes"))
    .filter((file) => extensions.has(path.extname(file).toLowerCase()))
    .sort((a, b) => a.localeCompare(b, "en", { numeric: true }))
    .map((file) => {
      const words = path.parse(file).name.replace(/^\d+[-_ ]*/, "").replace(/[-_]+/g, " ").trim();
      return {
        src: `/cakes/${encodeURIComponent(file)}`,
        alt: words ? words[0].toUpperCase() + words.slice(1) : "Cake by Urban Slice Cakes",
      };
    });
}
