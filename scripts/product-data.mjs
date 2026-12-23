import fs from 'node:fs';

// Keep the pre-build checks in sync with every catalogue batch imported by the site.
export function collectProductJsonPaths() {
  const productsSrc = fs.readFileSync('lib/products.ts', 'utf8');
  return [...productsSrc.matchAll(/from\s+['"]\.\/([^'"]+\.json)['"]/g)].map(
    (m) => `lib/${m[1]}`,
  );
}

export function catalogueForImages() {
  return collectProductJsonPaths().flatMap(file => JSON.parse(fs.readFileSync(file, 'utf8')));
}
