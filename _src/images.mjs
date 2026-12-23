// Optimiza las imágenes de ../_raw y ../_photos y las deja en assets/img como WebP (grande + pequeña).
// Uso: npm run images
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';

const RAW = path.resolve('../_raw');
const PHOTOS = path.resolve('../_photos');
const OUT = path.resolve('assets/img');
await mkdir(OUT, { recursive: true });

// Capturas del sitio en vivo de Nails Care by Paula (1440 px de ancho)
const shots = [
  { src: 'nails-live-desk.png', out: 'nails-home', crop: { left: 0, top: 0, width: 1440, height: 900 } },
  { src: 'nails-live-tall.png', out: 'nails-catalogo', crop: { left: 0, top: 1150, width: 1440, height: 840 } },
  { src: 'nails-live-tall.png', out: 'nails-producto', crop: { left: 0, top: 1995, width: 1440, height: 712 } },
];
for (const s of shots) {
  const base = sharp(path.join(RAW, s.src)).extract(s.crop);
  const big = await base.clone().resize({ width: 1440 }).webp({ quality: 82, effort: 6 }).toFile(path.join(OUT, `${s.out}.webp`));
  await base.clone().resize({ width: 760 }).webp({ quality: 78, effort: 6 }).toFile(path.join(OUT, `${s.out}-sm.webp`));
  console.log(s.out.padEnd(16), `${big.width}x${big.height}`, `${(big.size / 1024).toFixed(0)}KB`);
}

// Foto de Juan (Miami). Se recorta el borde izquierdo (gafas de otra persona) y se deja en 4:5.
const photo = sharp(path.join(PHOTOS, 'juan-miami.jpg')).extract({ left: 70, top: 205, width: 860, height: 1075 });
await photo.clone().resize({ width: 860 }).webp({ quality: 84, effort: 6 }).toFile(path.join(OUT, 'juan.webp'));
await photo.clone().resize({ width: 480 }).webp({ quality: 80, effort: 6 }).toFile(path.join(OUT, 'juan-sm.webp'));


console.log('juan ok');
