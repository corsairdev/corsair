import { downloadPublicFile, toFileOutput } from 'corsair/http';
import { BrowserUseAPIError } from '../client';
import { MAX_FILE_BYTES } from './types';

/** How long the links live, from the v4 spec. Counted from before the request, so never too long. */
export const WORKSPACE_LINK_MS = 60_000;
export const DOWNLOAD_LINK_MS = 15 * 60_000;

type Stored = { path: string; size: number; url?: string | null };

/** Turns a listed file into the file itself, through the short-lived link Browser Use gives. */
export async function fetchStored(
	file: Stored | undefined,
	path: string,
	linkEndsAt: number,
) {
	if (!file?.url) {
		throw new BrowserUseAPIError('No file at this path.', 404);
	}
	if (file.size > MAX_FILE_BYTES) {
		throw new BrowserUseAPIError(
			'The file is over 50 MB. List the files with includeUrls to get a link to it instead.',
		);
	}
	const { bytes, contentType } = await downloadPublicFile(file.url, {
		httpsOnly: true,
		maxBytes: MAX_FILE_BYTES,
	});
	return toFileOutput(bytes, contentType, {
		// A host with a smaller limit keeps the file and gives its id instead.
		maxBytes: MAX_FILE_BYTES,
		filename: path.split('/').pop(),
		sourceUrl: file.url,
		sourceUrlExpiresAt: new Date(linkEndsAt).toISOString(),
	});
}

/** Sends the bytes to the link of an upload grant. The link signs the media type and the exact size. */
export async function putFile(
	url: string,
	bytes: Uint8Array,
	contentType: string,
): Promise<void> {
	if (new URL(url).protocol !== 'https:') {
		throw new BrowserUseAPIError('Browser Use gave an unsafe upload link.');
	}
	let status: number;
	try {
		const res = await fetch(url, {
			method: 'PUT',
			// The file goes to the signed address and nowhere else.
			redirect: 'error',
			headers: { 'Content-Type': contentType },
			body: new Uint8Array(bytes),
			signal: AbortSignal.timeout(120_000),
		});
		if (res.ok) return;
		status = res.status;
	} catch {
		// The original error can hold the signed link, so it stays out of the message.
		throw new BrowserUseAPIError(
			'The upload to Browser Use did not finish. Nothing says it was saved; list the files before trying again.',
		);
	}
	throw new BrowserUseAPIError(
		`Browser Use storage refused the upload (${status}).`,
		status,
	);
}
