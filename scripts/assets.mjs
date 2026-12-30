import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';
const source = process.argv[2];
if (!source) throw new Error('Provide the source image directory.');
const mapping = {
  '0412':'volunteer-01','0414':'volunteer-02','0415':'animals-01','0416':'animals-02','0417':'arabella-01','0419':'arabella-02',
  '0420':'year-end','0421':'night-rain','0422':'jazz-for-sleep','0423':'floating-space','0424':'summertime','0425':'we-will-rock-you','0426':'disco-dancer',
  '0428':'promo-14','0430':'top-artist','0431':'music-talk-01','0432':'music-talk-02','0433':'music-talk-03','0434':'music-talk-04','0440':'sale-01','0454':'ecology','0456':'sale-02',
};
await mkdir('public/images', { recursive: true });
const manifest = {};
for (const [suffix, name] of Object.entries(mapping)) {
  const input = `${source}/530795067054982${suffix}.jpg`;
  const info = await sharp(input).metadata();
  manifest[name] = { width: info.width, height: info.height, source: `530795067054982${suffix}.jpg` };
  for (const width of [480, 960, 1600]) {
    await sharp(input).rotate().resize({ width, withoutEnlargement: true }).webp({ quality: 86 }).toFile(`public/images/${name}-${width}.webp`);
  }
}
await writeFile('src/data/images.json', JSON.stringify(manifest, null, 2));
await sharp({ create: { width: 1200, height: 630, channels: 3, background: '#f1efe8' } }).composite([{ input: Buffer.from('<svg width="1200" height="630"><text x="70" y="240" font-family="Arial" font-size="160" font-weight="bold" fill="#171717">KDESI</text><text x="75" y="345" font-family="Arial" font-size="60" fill="#171717">Design with character.</text><circle cx="1030" cy="445" r="110" fill="#c8795e"/></svg>') }]).png().toFile('public/og-image.png');
console.log(`Prepared ${Object.keys(manifest).length} original images in three sizes.`);
