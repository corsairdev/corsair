const KINDS: readonly [type: string, begins: RegExp][] = [
	['image/png', /^\x89PNG/],
	['image/jpeg', /^\xff\xd8\xff/],
	['image/webp', /^RIFF[^]{4}WEBP/],
	['image/gif', /^GIF8/],
];

/** Jellyfin takes a picture only with its own content type, which a file sent as text may lack. */
export function pictureType(bytes: Uint8Array, given: string) {
	if (given.startsWith('image/')) return given;
	const start = Buffer.from(bytes.subarray(0, 16)).toString('latin1');
	const found = KINDS.find(([, begins]) => begins.test(start))?.[0];
	if (!found)
		throw new Error(
			'Jellyfin images.upload: this is not a JPEG, PNG, WebP or GIF picture. Nothing was changed.',
		);
	return found;
}
