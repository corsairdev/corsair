import type { BinaryResponse } from 'corsair/http';
import { toFileOutput } from 'corsair/http';

/**
 * Pipedream's proxy (`/v1/connect/{project_id}/proxy/{url_64}`) sends a
 * request to an app's API with the external user's connected account:
 * Pipedream adds the account's credentials. As in Pipedream's SDK, the target
 * URL with its query goes base64-encoded in the path (`url_64`), and each of
 * the caller's headers goes with an `x-pd-proxy-` prefix. Pipedream checks
 * the URL's host against the domains the app allows.
 */

export const PIPEDREAM_PROXY_OPERATIONS: ReadonlySet<string> = new Set([
	'proxy.get',
	'proxy.post',
	'proxy.put',
	'proxy.patch',
	'proxy.delete',
]);

/** An HTTP header name (RFC 9110 token). */
const HEADER_NAME = /^[!#$%&'*+.^_`|~0-9A-Za-z-]+$/;

/**
 * The target URL with `params` added, base64-encoded for the path
 * (Pipedream's SDK: `base64Encode(createRequestUrl(url, params))`). The URL
 * must be an absolute http(s) URL without a user or password: Pipedream adds
 * the account's own credentials.
 */
export function pipedreamProxyUrl64(
	url: string,
	params: Record<string, string> | undefined,
): string {
	let target: URL;
	try {
		target = new URL(url);
	} catch {
		throw new Error(
			'Invalid input for pipedream proxy: url must be an absolute URL, like https://slack.com/api/users.list',
		);
	}
	if (target.protocol !== 'https:' && target.protocol !== 'http:') {
		throw new Error(
			'Invalid input for pipedream proxy: url must be http or https',
		);
	}
	if (target.username || target.password) {
		throw new Error(
			'Invalid input for pipedream proxy: url cannot hold a user or password; Pipedream adds the account credentials',
		);
	}
	// Encoded like the SDK's query builder: `%20` for a space, not `+`.
	const query = Object.entries(params ?? {})
		.map(
			([name, value]) =>
				`${encodeURIComponent(name)}=${encodeURIComponent(value)}`,
		)
		.join('&');
	const full = query ? `${url}${url.includes('?') ? '&' : '?'}${query}` : url;
	return Buffer.from(full, 'utf8').toString('base64');
}

/**
 * The caller's headers for the app, each named `x-pd-proxy-<name>`. A name
 * that isn't a header token, or a value with a line break, is refused before
 * anything is sent.
 */
export function pipedreamProxyHeaders(
	headers: Record<string, string> | undefined,
): Record<string, string> {
	const out: Record<string, string> = {};
	for (const [name, value] of Object.entries(headers ?? {})) {
		if (!HEADER_NAME.test(name)) {
			throw new Error(
				'Invalid input for pipedream proxy: headers has a name that is not a header name',
			);
		}
		if (/[\r\n\0]/.test(value)) {
			throw new Error(
				'Invalid input for pipedream proxy: a header value cannot hold a line break',
			);
		}
		out[`x-pd-proxy-${name.toLowerCase()}`] = value;
	}
	return out;
}

/**
 * Every value a proxy call sends outside the JSON body (the URL, its query
 * values and the header values), so an error that quotes them back is
 * scrubbed like the values sent.
 */
export function pipedreamProxySensitive(
	url: string,
	params: Record<string, string> | undefined,
	headers: Record<string, string> | undefined,
): string[] {
	return [
		url,
		...Object.values(params ?? {}),
		...Object.values(headers ?? {}),
	].filter((value) => value.length > 0);
}

/** A JSON content type (`application/json`, `application/vnd.api+json`). */
const JSON_TYPE = /^application\/(?:[\w.+-]+\+)?json\b/i;

/**
 * The app's answer, read as bytes so nothing is lost: JSON comes back
 * parsed, text as `{ text, contentType }`, an empty body as
 * `{ success: true }`, and anything else (an image, a PDF) as a file. A 2xx
 * never becomes an error here (Y90): JSON that doesn't parse comes back as
 * text.
 */
export function pipedreamProxyAnswer(
	id: string,
	binary: BinaryResponse,
): unknown {
	const type =
		(binary.contentType ?? '').split(';')[0]?.trim().toLowerCase() ?? '';
	const text = () => new TextDecoder().decode(binary.bytes);
	if (binary.bytes.byteLength === 0 || text().trim() === '') {
		return { success: true };
	}
	// No type, or `*/*` (Y113), is read as JSON when it parses.
	if (JSON_TYPE.test(type) || type === '' || type === '*/*') {
		try {
			return JSON.parse(text());
		} catch {
			if (type === '') {
				return toFileOutput(binary.bytes, binary.contentType, {
					filename: `pipedream-${id.replace('.', '-')}`,
				});
			}
			return { text: text(), contentType: binary.contentType ?? null };
		}
	}
	if (
		type.startsWith('text/') ||
		/^application\/(?:xml|javascript|x-www-form-urlencoded)\b/.test(type) ||
		type.endsWith('+xml')
	) {
		return { text: text(), contentType: binary.contentType ?? null };
	}
	return toFileOutput(binary.bytes, binary.contentType, {
		filename: `pipedream-${id.replace('.', '-')}`,
	});
}
