import type { Deck } from './deck';
import { REL } from './package';
import type { Rect } from './shapes';
import { EMU, nextShapeId } from './shapes';
import type { Element } from './xml';
import { make, ownerDoc, PptxFormatError } from './xml';

/** The largest picture one call puts on a slide. */
export const MAX_IMAGE_BYTES = 10 * 1024 * 1024;

export type Picture = {
	bytes: Uint8Array;
	extension: 'png' | 'jpeg' | 'gif';
	/** In pixels, the way the picture is meant to be seen. */
	width: number;
	height: number;
	/** Degrees a photo has to be turned: a phone saves it as the sensor saw it. */
	rotate: 0 | 90 | 180 | 270;
};

/** Reads a picture's kind and size from its first bytes. */
export function readPicture(bytes: Uint8Array): Picture {
	const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
	const text = (from: number, to: number) =>
		String.fromCharCode(...bytes.subarray(from, to));
	let size: Omit<Picture, 'bytes'> | null = null;
	try {
		if (view.getUint32(0) === 0x89504e47) {
			size = {
				extension: 'png',
				width: view.getUint32(16),
				height: view.getUint32(20),
				rotate: 0,
			};
		} else if (text(0, 4) === 'GIF8') {
			size = {
				extension: 'gif',
				width: view.getUint16(6, true),
				height: view.getUint16(8, true),
				rotate: 0,
			};
		} else if (view.getUint16(0) === 0xffd8) size = readJpeg(view);
	} catch (error) {
		// A read past the end: the file stops before its size.
		if (!(error instanceof RangeError)) throw error;
	}
	if (!size || size.width === 0 || size.height === 0) {
		throw new PptxFormatError(
			'The picture is not a PNG, JPEG or GIF file, the kinds every version of PowerPoint shows. Convert it to PNG first.',
		);
	}
	return { bytes, ...size };
}

function readJpeg(view: DataView): Omit<Picture, 'bytes'> | null {
	let rotate: Picture['rotate'] = 0;
	let at = 2;
	while (view.getUint8(at) === 0xff) {
		const marker = view.getUint8(at + 1);
		// Fill bytes may come before a marker.
		if (marker === 0xff) {
			at += 1;
			continue;
		}
		const length = view.getUint16(at + 2);
		if (marker === 0xe1) rotate = orientation(view, at + 4) ?? rotate;
		// A start-of-frame marker; C4, C8 and CC are other tables in the same range.
		if (
			marker >= 0xc0 &&
			marker <= 0xcf &&
			![0xc4, 0xc8, 0xcc].includes(marker)
		) {
			const [height, width] = [view.getUint16(at + 5), view.getUint16(at + 7)];
			const turned = rotate === 90 || rotate === 270;
			return {
				extension: 'jpeg',
				width: turned ? height : width,
				height: turned ? width : height,
				rotate,
			};
		}
		at += 2 + length;
	}
	return null;
}

/** How a photo has to be turned, from its Exif data at `at`. */
function orientation(view: DataView, at: number): Picture['rotate'] | null {
	if (view.getUint32(at) !== 0x45786966) return null;
	const tiff = at + 6;
	const little = view.getUint16(tiff) === 0x4949;
	const directory = tiff + view.getUint32(tiff + 4, little);
	const count = view.getUint16(directory, little);
	for (let i = 0; i < count; i += 1) {
		const entry = directory + 2 + i * 12;
		if (view.getUint16(entry, little) !== 0x0112) continue;
		const value = view.getUint16(entry + 8, little);
		return value === 3 ? 180 : value === 6 ? 90 : value === 8 ? 270 : 0;
	}
	return null;
}

/** The largest rectangle of the picture's shape inside `area`, centred. */
export function containIn(picture: Picture, area: Rect): Rect {
	const scale = Math.min(area.w / picture.width, area.h / picture.height);
	const [w, h] = [picture.width * scale, picture.height * scale];
	return {
		x: Math.round(area.x + (area.w - w) / 2),
		y: Math.round(area.y + (area.h - h) / 2),
		w: Math.round(w),
		h: Math.round(h),
	};
}

/** The picture at its own size (96 pixels an inch), no wider or taller than `max`. */
export function naturalSize(
	picture: Picture,
	max: { w: number; h: number },
): { w: number; h: number } {
	const emu = EMU / 96;
	const scale = Math.min(
		1,
		max.w / (picture.width * emu),
		max.h / (picture.height * emu),
	);
	return {
		w: Math.round(picture.width * emu * scale),
		h: Math.round(picture.height * emu * scale),
	};
}

/** Puts a picture on a slide and returns its shape id. */
export function addPicture(
	deck: Deck,
	part: string,
	tree: Element,
	picture: Picture,
	rect: Rect,
	altText?: string,
): number {
	const doc = ownerDoc(tree);
	const id = nextShapeId(deck, part);
	const media = deck.mediaPart(picture.bytes, picture.extension);
	// A turned picture's frame is given as it was before turning, around the same centre.
	const turned = picture.rotate === 90 || picture.rotate === 270;
	const frame = turned
		? {
				x: Math.round(rect.x + (rect.w - rect.h) / 2),
				y: Math.round(rect.y + (rect.h - rect.w) / 2),
				w: rect.h,
				h: rect.w,
			}
		: rect;
	tree.appendChild(
		make(doc, 'p:pic', {}, [
			make(doc, 'p:nvPicPr', {}, [
				make(doc, 'p:cNvPr', { id, name: `Picture ${id}`, descr: altText }),
				make(doc, 'p:cNvPicPr', {}, [
					make(doc, 'a:picLocks', { noChangeAspect: 1 }),
				]),
				make(doc, 'p:nvPr'),
			]),
			make(doc, 'p:blipFill', {}, [
				make(doc, 'a:blip', {
					'r:embed': deck.pkg.relate(part, REL.image, media),
				}),
				make(doc, 'a:stretch', {}, [make(doc, 'a:fillRect')]),
			]),
			make(doc, 'p:spPr', {}, [
				make(
					doc,
					'a:xfrm',
					picture.rotate ? { rot: picture.rotate * 60_000 } : {},
					[
						make(doc, 'a:off', { x: frame.x, y: frame.y }),
						make(doc, 'a:ext', { cx: frame.w, cy: frame.h }),
					],
				),
				make(doc, 'a:prstGeom', { prst: 'rect' }, [make(doc, 'a:avLst')]),
			]),
		]),
	);
	deck.pkg.touch(part);
	return id;
}
