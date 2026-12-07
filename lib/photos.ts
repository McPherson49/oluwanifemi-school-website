/**
 * Automatic photo detection (runs at build time on the server).
 *
 *  • Page photos: drop a file named hero / about / principal / admissions / campus
 *    (.jpg .jpeg .png .webp or .avif) into  public/images/  and it replaces the placeholder.
 *
 *  • Gallery: drop any number of photos into  public/images/gallery/
 *    The caption comes from the file name, e.g. "03-inter-house-sports.jpg" → "Inter house sports".
 *    Prefix names with numbers (01-, 02-, …) to control the order.
 *
 * No code changes needed — just add the files and rebuild / redeploy.
 */
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { gallery as placeholderGallery, images as slots, site } from "./site";

const publicDir = path.join(process.cwd(), "public");
const exts = [".jpg", ".jpeg", ".png", ".webp", ".avif"];
const isImage = (f: string) => exts.includes(path.extname(f).toLowerCase());

/**
 * Adds a short fingerprint of the file's contents, e.g. /images/hero.jpg?v=3f9a1c2b.
 * When a photo is replaced under the same name, the address changes too, so browsers
 * and web hosts load the new photo instead of showing a saved copy of the old one.
 */
function versioned(publicPath: string): string {
  const file = path.join(publicDir, decodeURI(publicPath));
  const hash = crypto.createHash("md5").update(fs.readFileSync(file)).digest("hex").slice(0, 8);
  return `${publicPath}?v=${hash}`;
}

function findSlot(name: string): string | null {
  const dir = path.join(publicDir, "images");
  if (!fs.existsSync(dir)) return null;
  const hit = fs.readdirSync(dir).find((f) => isImage(f) && path.parse(f).name.toLowerCase() === name);
  return hit ? versioned(`/images/${encodeURI(hit)}`) : null;
}

type Slot = keyof typeof slots;
export const images = Object.fromEntries(
  (Object.keys(slots) as Slot[]).map((k) => [k, { ...slots[k], src: findSlot(k) ?? slots[k].src }]),
) as Record<Slot, { src: string; alt: string }>;

export type GalleryItem = { src: string; alt: string; caption: string; tall?: boolean };

function caption(file: string) {
  const words = path
    .parse(file)
    .name.replace(/^[\d\s._-]+/, "")
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (!words || /^(img|dsc|image|photo|whatsapp image|fb img)\b/i.test(words)) return "School life";
  return words.charAt(0).toUpperCase() + words.slice(1).toLowerCase();
}

function loadGallery(): GalleryItem[] {
  const dir = path.join(publicDir, "images", "gallery");
  const files = fs.existsSync(dir)
    ? fs
        .readdirSync(dir)
        .filter(isImage)
        .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    : [];
  if (files.length === 0) return [...placeholderGallery];
  return files.map((f, i) => {
    const c = caption(f);
    return {
      src: versioned(`/images/gallery/${encodeURI(f)}`),
      caption: c,
      alt: `${c} at ${site.name}, Ilupeju-Ekiti`,
      tall: i % 3 === 0,
    };
  });
}

export const gallery = loadGallery();
