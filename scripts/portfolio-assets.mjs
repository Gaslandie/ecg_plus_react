import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { gunzipSync, gzipSync } from 'node:zlib';
import { Buffer } from 'node:buffer';
import process from 'node:process';

const root = fileURLToPath(new URL('../', import.meta.url));
const packsDirectory = join(root, 'assets', 'portfolio');
const imagesDirectory = join(root, 'public', 'images', 'portfolio');
const packPattern = /^portfolio-\d+\.json\.gz$/;
const imagePattern = /^[a-z0-9][a-z0-9-]*\.webp$/;
const digest = bytes => createHash('sha256').update(bytes).digest('hex');

// Les images sont regroupées pour leur transport Git, puis livrées séparément par Vite.
if (process.argv.includes('--pack')) {
  const names = readdirSync(imagesDirectory).filter(name => imagePattern.test(name)).sort();
  if (!names.length) throw new Error('Aucune image WebP à regrouper.');
  const packs = [];
  let images = [];
  let bytes = 0;
  for (const name of names) {
    const content = readFileSync(join(imagesDirectory, name));
    if (bytes + content.length > 500000 && images.length) {
      packs.push(images);
      images = [];
      bytes = 0;
    }
    images.push({ name, sha256: digest(content), data: content.toString('base64') });
    bytes += content.length;
  }
  if (images.length) packs.push(images);
  mkdirSync(packsDirectory, { recursive: true });
  for (let index = 0; index < packs.length; index++) {
    const name = `portfolio-${String(index + 1).padStart(2, '0')}.json.gz`;
    const payload = JSON.stringify({ version: 1, images: packs[index] });
    writeFileSync(join(packsDirectory, name), gzipSync(payload, { level: 6 }));
  }
  // Enlever uniquement les anciens paquets générés en surplus.
  for (const name of readdirSync(packsDirectory).filter(name => packPattern.test(name))) {
    if (Number(name.match(/\d+/)[0]) > packs.length) rmSync(join(packsDirectory, name));
  }
  console.log(`${names.length} images regroupées dans ${packs.length} paquets.`);
} else {
  if (!existsSync(packsDirectory)) throw new Error('Les paquets des images de la galerie sont absents.');
  const names = readdirSync(packsDirectory).filter(name => packPattern.test(name)).sort();
  if (!names.length) throw new Error('Aucun paquet des images de la galerie.');
  const prepared = [];
  const seen = new Set();
  for (const name of names) {
    const pack = JSON.parse(gunzipSync(readFileSync(join(packsDirectory, name))).toString('utf8'));
    if (pack.version !== 1 || !Array.isArray(pack.images)) throw new Error(`Paquet invalide : ${name}`);
    for (const image of pack.images) {
      if (!imagePattern.test(image.name) || seen.has(image.name)) throw new Error(`Nom d’image invalide ou dupliqué : ${image.name}`);
      if (typeof image.data !== 'string' || !/^[a-f0-9]{64}$/.test(image.sha256)) throw new Error(`Image invalide : ${image.name}`);
      const content = Buffer.from(image.data, 'base64');
      if (digest(content) !== image.sha256) throw new Error(`Intégrité de l’image invalide : ${image.name}`);
      seen.add(image.name);
      prepared.push({ name: image.name, content });
    }
  }
  if (!prepared.length) throw new Error('Les paquets ne contiennent aucune image.');
  mkdirSync(imagesDirectory, { recursive: true });
  for (const image of prepared) writeFileSync(join(imagesDirectory, image.name), image.content);
  console.log(`${prepared.length} images de galerie préparées et vérifiées.`);
}
