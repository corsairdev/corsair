import { toFileOutput } from 'corsair/http';
import { REDDIT_ADS_API_BASE } from './target';

/**
 * What the plugin changes in a Reddit Ads answer before it is parsed:
 * - product feeds lose `password`, the credential Reddit uses to fetch a
 *   feed URL, and credentials inside the feed `url` are masked; every
 *   operation that returns a feed does this (Y44, Y50);
 * - an answer with `pagination.next_url` on Reddit's API gets
 *   `next_page_token`, that URL's `page.token`, to pass as `page_token`;
 * - `catalogImports.getReport` answers with an expiring report link: the
 *   plugin fetches the report and returns the file, never the link (Y32, Y54).
 */
// `unknown` because the answer is untrusted provider JSON until the output schema parses it.
export async function sanitizeRedditAdsResponse(
	id: string,
	body: unknown,
	_headers: Headers,
): Promise<unknown> {
	if (id === 'catalogImports.getReport') return withReportFile(body);
	let answer = id.startsWith('productFeeds.')
		? withoutFeedPasswords(body)
		: body;
	if (isRecord(answer) && isRecord(answer.pagination)) {
		answer = {
			...answer,
			next_page_token: nextPageToken(answer.pagination.next_url),
		};
	}
	return answer;
}

// `unknown` because the answer is untrusted provider JSON.
function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/** `page.token` of a next-page URL on Reddit's API; null for any other URL or none. */
// `unknown` because the URL comes from the answer.
export function nextPageToken(url: unknown): string | null {
	if (typeof url !== 'string') return null;
	try {
		const parsed = new URL(url);
		const api = new URL(REDDIT_ADS_API_BASE);
		if (parsed.origin !== api.origin) return null;
		return parsed.searchParams.get('page.token');
	} catch {
		return null;
	}
}

/** Query parameters that carry a credential in a feed URL (Y50). */
const SECRET_PARAM =
	/token|key|secret|signature|password|passwd|auth|credential|^sig$|x-amz-/i;

/**
 * A feed URL without the credentials it may carry: `user:pass@` and the
 * values of credential-like query parameters become `***`. The host, path
 * and other parameters stay, so the agent still sees which feed it is.
 */
// `unknown` because the URL comes from the answer.
export function maskedFeedUrl(url: unknown): unknown {
	if (typeof url !== 'string') return url;
	try {
		const parsed = new URL(url);
		if (parsed.username) parsed.username = '***';
		if (parsed.password) parsed.password = '***';
		for (const name of [...parsed.searchParams.keys()]) {
			if (SECRET_PARAM.test(name)) parsed.searchParams.set(name, '***');
		}
		return parsed.toString();
	} catch {
		return url;
	}
}

/** Drops `password` from a product feed (or each feed of a list) and masks credentials in its `url`. */
// `unknown` because the answer is untrusted provider JSON.
function withoutFeedPasswords(body: unknown): unknown {
	if (!isRecord(body)) return body;
	// `unknown` because each feed's fields are copied as they came.
	const strip = (feed: unknown) => {
		if (!isRecord(feed)) return feed;
		const { password: _password, ...rest } = feed;
		return 'url' in rest ? { ...rest, url: maskedFeedUrl(rest.url) } : rest;
	};
	const data = body.data;
	return {
		...body,
		data: Array.isArray(data) ? data.map(strip) : strip(data),
	};
}

/** Core's file limit; the import report has no documented size. */
export const REDDIT_ADS_REPORT_MAX_BYTES = 25 * 1024 * 1024;
const REPORT_TIMEOUT_MS = 60_000;

/** A failed report fetch, with the reason and never the (signed) link. */
export class RedditAdsReportError extends Error {
	constructor(
		message: string,
		readonly status?: number,
	) {
		super(message);
		this.name = 'RedditAdsReportError';
	}
}

/**
 * Fetches the import report from the link Reddit returned. The link carries
 * its own access (it expires at `expires_at`), so no Reddit token goes with
 * it. Each failure keeps its own reason (Y55): an expired or refused link,
 * not found, too large, timed out, or unreachable.
 */
export async function fetchRedditAdsReport(url: string) {
	let parsed: URL;
	try {
		parsed = new URL(url);
	} catch {
		throw new RedditAdsReportError(
			'Reddit Ads returned a report link that is not a URL',
		);
	}
	if (parsed.protocol !== 'https:') {
		throw new RedditAdsReportError(
			'Reddit Ads returned a report link that is not https',
		);
	}
	let response: Response;
	try {
		response = await fetch(parsed, {
			credentials: 'omit',
			signal: AbortSignal.timeout(REPORT_TIMEOUT_MS),
		});
	} catch (error) {
		const name = error instanceof Error ? error.name : '';
		throw new RedditAdsReportError(
			name === 'TimeoutError' || name === 'AbortError'
				? 'The catalog import report did not download within 60 seconds'
				: 'The catalog import report host could not be reached',
		);
	}
	if (
		response.status === 403 ||
		response.status === 401 ||
		response.status === 410
	) {
		throw new RedditAdsReportError(
			`The catalog import report link was refused (HTTP ${response.status}): it has expired or is no longer valid. Call catalogImports.getReport again for a new link.`,
			response.status,
		);
	}
	if (response.status === 404) {
		throw new RedditAdsReportError(
			'The catalog import report was not found (HTTP 404)',
			404,
		);
	}
	if (!response.ok) {
		throw new RedditAdsReportError(
			`The catalog import report download failed (HTTP ${response.status})`,
			response.status,
		);
	}
	const length = Number(response.headers.get('content-length'));
	if (Number.isFinite(length) && length > REDDIT_ADS_REPORT_MAX_BYTES) {
		throw new RedditAdsReportError(
			`The catalog import report is ${length} bytes, over the 25 MiB file limit`,
		);
	}
	const bytes = new Uint8Array(await response.arrayBuffer());
	if (bytes.byteLength > REDDIT_ADS_REPORT_MAX_BYTES) {
		throw new RedditAdsReportError(
			`The catalog import report is ${bytes.byteLength} bytes, over the 25 MiB file limit`,
		);
	}
	const contentType = response.headers.get('content-type');
	const filename = parsed.pathname.split('/').pop() || undefined;
	return toFileOutput(bytes, contentType, {
		...(filename ? { filename: decodeURIComponent(filename) } : {}),
		text: /^(text\/|application\/(json|csv|x-ndjson))/i.test(contentType ?? ''),
	});
}

// `unknown` because the answer is untrusted provider JSON.
async function withReportFile(body: unknown): Promise<unknown> {
	if (!isRecord(body) || !isRecord(body.data)) return body;
	const { url, ...data } = body.data;
	if (typeof url !== 'string' || url.length === 0) return { ...body, data };
	return { ...body, data, report: await fetchRedditAdsReport(url) };
}
