import { REDDIT_ADS_API_BASE } from './target';

/**
 * What the plugin changes in a Reddit Ads answer before it is parsed:
 * - product feeds lose `password`, the credential Reddit uses to fetch a
 *   feed URL, and credentials inside the feed `url` are masked; every
 *   operation that returns a feed does this (Y44, Y50);
 * - an answer with `pagination.next_url` on Reddit's API gets
 *   `next_page_token`, that URL's `page.token`, to pass as `page_token`.
 */
// `unknown` because the answer is untrusted provider JSON until the output schema parses it.
export function sanitizeRedditAdsResponse(
	id: string,
	body: unknown,
	_headers: Headers,
): unknown {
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
