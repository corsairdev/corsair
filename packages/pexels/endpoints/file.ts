import type { FileOutput } from 'corsair/http';
import { downloadPublicFile, toFileOutput } from 'corsair/http';

/** The largest file downloaded: what Corsair Cloud can hold for one call. */
export const MAX_FILE_BYTES = 25 * 1024 * 1024;

// unknown: whatever a download threw.
/** Whether a download failed for its size, in core's words. */
export const isTooLarge = (error: unknown): boolean =>
	error instanceof Error && /larger than the \d+ MB limit/.test(error.message);

/**
 * Downloads a file from the public link Pexels gives for it. The files sit on
 * Pexels' CDN, take no key and don't count against the API quota.
 */
export async function download(link: string): Promise<FileOutput> {
	let got: Awaited<ReturnType<typeof downloadPublicFile>>;
	try {
		got = await downloadPublicFile(link, { maxBytes: MAX_FILE_BYTES });
	} catch (error) {
		throw new Error(
			`Pexels: ${error instanceof Error ? error.message : 'the download failed.'} Pick a smaller size, or give the link to the app that needs the file: ${link}`,
			{ cause: error },
		);
	}
	const filename = new URL(link).pathname.split('/').pop();
	// Without this, a caller with no host to keep files gets no content above
	// 700 KB. A host still applies its own lower limit.
	return toFileOutput(got.bytes, got.contentType, {
		maxBytes: MAX_FILE_BYTES,
		...(filename ? { filename } : {}),
		sourceUrl: link,
	});
}
