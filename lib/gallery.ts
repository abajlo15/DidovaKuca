import fs from "node:fs";
import path from "node:path";
import { orderGalleryImages } from "@/lib/gallery-utils";

const IMAGE_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);
const GALLERY_EXCLUDED = new Set(["logo.png"]);

function readImagesInDir(absoluteDir: string, urlPrefix: string): string[] {
  if (!fs.existsSync(absoluteDir)) {
    return [];
  }

  return fs
    .readdirSync(absoluteDir, { withFileTypes: true })
    .filter(
      (entry) =>
        entry.isFile() &&
        IMAGE_EXTENSIONS.has(path.extname(entry.name).toLowerCase()) &&
        !GALLERY_EXCLUDED.has(entry.name.toLowerCase()),
    )
    .map((entry) => (urlPrefix ? `${urlPrefix}/${entry.name}` : `/${entry.name}`))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
}

/** Slike iz public/gallery i izravno iz public/ (root). */
export function getGalleryImagePaths(): string[] {
  const cwd = process.cwd();
  const fromGallery = readImagesInDir(path.join(cwd, "public/gallery"), "/gallery");
  const fromPublicRoot = readImagesInDir(path.join(cwd, "public"), "");

  const sorted = [...fromGallery, ...fromPublicRoot].sort((a, b) =>
    a.localeCompare(b, undefined, { numeric: true }),
  );

  return orderGalleryImages(sorted);
}
