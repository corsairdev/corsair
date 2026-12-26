import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { PLUGIN_ID_PATTERN } from '@/lib/plugin-icons';

// Twice the widest place a logo has on a page. The files are up to 512 pixels.
const widest = 160;

/** A logo at the size the site needs, as WebP. The file itself if that fails. */
export async function webMark(png: Buffer) {
	try {
		const { default: sharp } = await import('sharp');
		const data = await sharp(png)
			.resize(widest, widest, { fit: 'inside', withoutEnlargement: true })
			.webp({ quality: 90, smartSubsample: true })
			.toBuffer();
		return { data, type: 'image/webp' };
	} catch {
		return { data: png, type: 'image/png' };
	}
}

const folder = () => join(process.cwd(), '..', 'explorer', 'icons');
export function readMark(id: string, ending = '.png') {
	if (!PLUGIN_ID_PATTERN.test(id)) return null;
	const path = join(folder(), id + ending);
	return existsSync(path) ? readFileSync(path) : null;
}

// The lightest page or card a logo stands on at night.
const ground = [0x2b, 0x2a, 0x27];
const tile = 96;
const linear = (v: number) =>
	v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
const light = (rgb: number[]) =>
	rgb.reduce(
		(sum, v, i) => sum + linear(v / 255) * [0.2126, 0.7152, 0.0722][i],
		0.05,
	);

// How much of a logo can be seen at night: the share of its ink with the
// contrast that WCAG asks of a picture, 3 to 1. Pixels are RGBA.
export function seenAtNight(pixels: Uint8Array) {
	let ink = 0;
	let seen = 0;
	for (let i = 0; i < pixels.length; i += 4) {
		const alpha = pixels[i + 3] / 255;
		const over = ground.map((v, c) => pixels[i + c] * alpha + v * (1 - alpha));
		const a = light(over);
		const b = light(ground);
		ink += alpha;
		if (Math.max(a, b) / Math.min(a, b) >= 3) seen += alpha;
	}
	return ink ? seen / ink : 1;
}

// The logo for a dark ground. Many apps have their own. A dark logo without one
// stands on a small light tile, so a new app can never disappear.
export async function readNightMark(id: string) {
	const own = readMark(id, '.dark.png');
	if (own) return own;
	const day = readMark(id);
	if (!day) return null;
	try {
		const { default: sharp } = await import('sharp');
		const pixels = await sharp(day)
			.resize(32, 32, { fit: 'inside' })
			.ensureAlpha()
			.raw()
			.toBuffer();
		if (seenAtNight(pixels) >= 0.12) return day;
		const inner = Math.round(tile * 0.72);
		const logo = await sharp(day)
			.resize(inner, inner, {
				fit: 'contain',
				background: { r: 0, g: 0, b: 0, alpha: 0 },
			})
			.png()
			.toBuffer();
		return await sharp(
			Buffer.from(
				`<svg xmlns="http://www.w3.org/2000/svg" width="${tile}" height="${tile}"><rect width="${tile}" height="${tile}" rx="20" fill="#f7f4ec"/></svg>`,
			),
		)
			.composite([{ input: logo }])
			.png()
			.toBuffer();
	} catch {
		return day;
	}
}
