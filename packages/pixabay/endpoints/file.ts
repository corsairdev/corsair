import type { FileOutput } from 'corsair/http';
import { downloadPublicFile, toFileOutput } from 'corsair/http';

/** The largest file downloaded: what Corsair Cloud can hold for one call. */
export const MAX_FILE_BYTES = 25 * 1024 * 1024;

// unknown: whatever a download threw.
const messageOf = (error: unknown): string =>
	error instanceof Error ? error.message : 'the download failed.';

// unknown: whatever a download threw.
/** Whether a download failed for its size, in core's words. */
const isTooLarge = (error: unknown): boolean =>
	/larger than the \d+ MB limit/.test(messageOf(error));

// unknown: whatever a download threw.
/**
 * Why Pixabay turned a download away, if it did. Its files sit behind
 * Cloudflare, which on some networks asks for a browser check (403) or limits
 * an address for a while (429). Both were seen on 2026-12-23 while the API kept
 * answering, and another server downloaded the same kind of link without either.
 */
function refusal(error: unknown): string | undefined {
	const status = /\((403|429)\)/.exec(messageOf(error))?.[1];
	if (status === '403')
		return 'its website asked for a browser check, so this file cannot be downloaded from this network';
	if (status === '429')
		return 'its website is limiting downloads from this network for now. Try again in a few minutes';
	return undefined;
}

/**
 * Downloads the first link that fits the limit and says which it was. Only a
 * file that turns out too large moves on to the next: its size is known before
 * it is read, where a timeout would cost another 30 seconds each time.
 */
export async function downloadFirst<Pick extends { link: string }>(
	picks: readonly Pick[],
	pageUrl: string,
): Promise<{ pick: Pick; output: FileOutput }> {
	// unknown: a rejected download can be any value; it is only reported.
	let failed: unknown;
	let link = '';
	for (const pick of picks) {
		link = pick.link;
		try {
			// The links take no key, and none is sent.
			const got = await downloadPublicFile(link, { maxBytes: MAX_FILE_BYTES });
			const filename = new URL(link).pathname.split('/').pop();
			return {
				pick,
				// Without maxBytes, a caller with no host to keep files gets no
				// content above 700 KB. A host still applies its own lower limit.
				output: toFileOutput(got.bytes, got.contentType, {
					maxBytes: MAX_FILE_BYTES,
					...(filename ? { filename } : {}),
					sourceUrl: link,
				}),
			};
		} catch (error) {
			failed = error;
			if (!isTooLarge(error)) break;
		}
	}
	const refused = refusal(failed);
	throw new Error(
		refused
			? `Pixabay: ${refused}. Give the user this page, where they can download it: ${pageUrl}`
			: `Pixabay: ${messageOf(failed)} Pick a smaller size, or use the link: ${link}`,
		{ cause: failed },
	);
}
