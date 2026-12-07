import fs from "node:fs";
import path from "node:path";

/**
 * Returns the public URL of /public/images/<name>.(webp|jpg|jpeg|png) if the file exists,
 * otherwise null (the site then falls back to its built-in illustration).
 * Names: hero, business-solutions, it-software, ai-automation,
 *        data-analytics, engineering-energy, professional-services
 */
export function findPhoto(name: string): string | null {
  const dir = path.join(process.cwd(), "public", "images");
  for (const ext of ["webp", "jpg", "jpeg", "png"]) {
    if (fs.existsSync(path.join(dir, `${name}.${ext}`))) return `/images/${name}.${ext}`;
  }
  return null;
}
