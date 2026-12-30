import type { FileInput } from 'corsair/http';
import { resolveFileInput } from 'corsair/http';
import { GeminiAPIError } from '../client';

/** Gemini takes at most 20 MB of inline data in one request. */
const INLINE_IMAGE_MAX_BYTES = 20 * 1024 * 1024;

const SIGNATURES: [type: string, at: number, bytes: string][] = [
	['image/png', 0, '\x89PNG'],
	['image/jpeg', 0, '\xff\xd8\xff'],
	['image/gif', 0, 'GIF8'],
	['image/webp', 8, 'WEBP'],
	['image/heic', 4, 'ftyphei'],
	['image/heif', 4, 'ftypmif'],
];

/**
 * An image as Google takes it. Base64 given without a type, and links served
 * with a generic one, arrive as application/octet-stream, which Google refuses,
 * so the type is read from the bytes then.
 */
export async function resolveImage(
	image: FileInput,
): Promise<{ mimeType: string; data: string }> {
	const file = await resolveFileInput(image, {
		maxBytes: INLINE_IMAGE_MAX_BYTES,
		fallbackName: 'image',
	});
	const bytes = Buffer.from(file.bytes);
	const mimeType = file.contentType.startsWith('image/')
		? file.contentType
		: SIGNATURES.find(
				([, at, signature]) =>
					bytes.toString('latin1', at, at + signature.length) === signature,
			)?.[0];
	if (!mimeType) {
		throw new GeminiAPIError(
			`This is not an image Gemini can read (${file.contentType}). Use PNG, JPEG, WebP, GIF or HEIC`,
		);
	}
	return { mimeType, data: bytes.toString('base64') };
}
