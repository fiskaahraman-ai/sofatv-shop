// Build-time image pipeline: responsive WebP widths (static export does not optimise images) and one 1200x630 OG image per page.
// Run by `npm run build` before `next build`. Output: public/img, public/og, src/data/image-manifest.json
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { images } from '../src/data/images.js';
import { meta, guideMeta } from '../src/data/meta.js';
import { posts } from '../src/data/posts.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const srcDir = path.join(root, 'assets', 'source');
const imgDir = path.join(root, 'public', 'img');
const ogDir = path.join(root, 'public', 'og');
fs.mkdirSync(imgDir, { recursive: true });
fs.mkdirSync(ogDir, { recursive: true });

const manifest = {};
// Hero images: AVIF + WebP, desktop canvas (cut + mirrored left extension) and a separate phone crop.
async function heroSet(im) {
  const input = path.join(srcDir, im.source);
  const entry = { hero: true };
  const encode = async (buf, base, w, h) => {
    const r = sharp(buf).resize({ width: w, height: h, kernel: 'lanczos3' }).sharpen({ sigma: 0.5 });
    await r.clone().avif({ quality: im.avifQuality || 52, effort: 6 }).toFile(path.join(imgDir, `${base}-${w}.avif`));
    await r.clone().webp({ quality: im.quality || 72 }).toFile(path.join(imgDir, `${base}-${w}.webp`));
  };
  const d = im.desktop;
  let desk = await sharp(input).extract(d.cut).toBuffer();
  if (d.extendLeft) {
    const left = await sharp(input).extract({ left: d.cut.left, top: d.cut.top, width: d.extendLeft, height: d.cut.height }).flop().toBuffer();
    desk = await sharp({ create: { width: d.cut.width + d.extendLeft, height: d.cut.height, channels: 3, background: '#2A1A12' } })
      .composite([{ input: left, left: 0, top: 0 }, { input: desk, left: d.extendLeft, top: 0 }]).png().toBuffer();
  }
  const dm = await sharp(desk).metadata();
  entry.widths = d.widths.filter((w) => w <= dm.width);
  for (const w of entry.widths) await encode(desk, im.name, w, Math.round((w * dm.height) / dm.width));
  entry.width = Math.max(...entry.widths);
  entry.height = Math.round((entry.width * dm.height) / dm.width);
  const p = im.phone;
  const ph = await sharp(input).extract(p.cut).toBuffer();
  const pm = await sharp(ph).metadata();
  entry.phone = { widths: p.widths.filter((w) => w <= pm.width) };
  for (const w of entry.phone.widths) await encode(ph, `${im.name}-m`, w, Math.round((w * pm.height) / pm.width));
  entry.phone.width = Math.max(...entry.phone.widths);
  entry.phone.height = Math.round((entry.phone.width * pm.height) / pm.width);
  return entry;
}
for (const im of images) {
  if (im.hero) { manifest[im.name] = await heroSet(im); continue; }
  const input = path.join(srcDir, im.source);
  const meta0 = await sharp(input).metadata();
  const [rw, rh] = im.ratio;
  // crop box with the requested ratio from the largest possible area
  let cw = meta0.width, ch = Math.round((cw * rh) / rw);
  if (ch > meta0.height) { ch = meta0.height; cw = Math.round((ch * rw) / rh); }
  const entry = { widths: [], ratio: im.ratio };
  for (const w of im.widths) {
    if (w > cw) continue;
    const h = Math.round((w * rh) / rw);
    const out = path.join(imgDir, `${im.name}-${w}.webp`);
    await sharp(input)
      .resize({ width: cw, height: ch, fit: 'cover', position: im.position === 'centre' ? 'centre' : sharp.strategy.attention })
      .resize({ width: w, height: h, kernel: 'lanczos3' })
      .sharpen({ sigma: 0.6 })
      .webp({ quality: im.quality || 90 })
      .toFile(out);
    entry.widths.push(w);
  }
  entry.width = Math.max(...entry.widths);
  entry.height = Math.round((entry.width * rh) / rw);
  manifest[im.name] = entry;
}
fs.writeFileSync(path.join(root, 'src', 'data', 'image-manifest.json'), JSON.stringify(manifest, null, 1));

// ---------- OG images ----------
const pages = [
  ...Object.values(meta),
  ...Object.entries(guideMeta).map(([k, v]) => ({ path: `/setup/iptv-${k}/`, ...v })),
  ...posts.map((p) => ({ path: `/blog/${p.slug}/`, title: p.title })),
];
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const wrap = (text, max) => {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const w of words) {
    if ((line + ' ' + w).trim().length > max) { lines.push(line.trim()); line = w; } else line += ' ' + w;
  }
  if (line.trim()) lines.push(line.trim());
  return lines.slice(0, 4);
};
const hero = path.join(srcDir, 'hall.jpg');
let n = 0;
for (const p of pages) {
  const slug = p.path === '/' ? 'home' : p.path.replace(/^\/|\/$/g, '').replace(/\//g, '-');
  const title = p.title.replace(/^Sofa TV[:,]?\s*/, '').replace(/^\|\s*/, '') || p.title;
  const lines = wrap(title, 24);
  const offset = (n++ * 137) % 600;
  const bg = await sharp(hero)
    .extract({ left: offset, top: 0, width: 1800, height: 945 })
    .resize(1200, 630)
    .modulate({ brightness: 0.6, saturation: 0.9 })
    .toBuffer();
  const tspans = lines.map((l, i) => `<tspan x="70" dy="${i === 0 ? 0 : 78}">${esc(l)}</tspan>`).join('');
  const svg = `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
<defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#2A1A12" stop-opacity="0.92"/><stop offset="0.75" stop-color="#2A1A12" stop-opacity="0.35"/></linearGradient></defs>
<rect width="1200" height="630" fill="url(#g)"/>
<rect x="70" y="70" width="64" height="8" fill="#D9825A"/>
<text x="70" y="130" font-family="Georgia, serif" font-size="34" fill="#F7E9DC">Sofa TV</text>
<text x="70" y="270" font-family="Georgia, serif" font-size="68" font-weight="bold" fill="#FFFFFF">${tspans}</text>
<text x="70" y="574" font-family="Arial, sans-serif" font-size="28" fill="#F3D9C6">sofatv.shop  |  IPTV for every screen at home</text>
</svg>`;
  await sharp(bg).composite([{ input: Buffer.from(svg) }]).png({ compressionLevel: 9, palette: true }).toFile(path.join(ogDir, `${slug}.png`));
}
// apple touch icon from the logo mark
const icon = `<svg width="180" height="180" xmlns="http://www.w3.org/2000/svg"><rect width="180" height="180" rx="36" fill="#B5542C"/><path d="M40 112v-30a18 18 0 0 1 18-18h64a18 18 0 0 1 18 18v30" fill="none" stroke="#FBF7F2" stroke-width="10" stroke-linecap="round"/><rect x="30" y="100" width="120" height="30" rx="12" fill="#FBF7F2"/><rect x="42" y="130" width="8" height="14" rx="3" fill="#FBF7F2"/><rect x="130" y="130" width="8" height="14" rx="3" fill="#FBF7F2"/></svg>`;
await sharp(Buffer.from(icon)).png().toFile(path.join(root, 'src', 'app', 'apple-icon.png'));
console.log(`images: ${images.length} sources, og: ${pages.length}`);
