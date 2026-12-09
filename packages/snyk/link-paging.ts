import { AuthMissingError } from 'corsair/core';
import type { ApiRequestOptions } from 'corsair/http';
import { ApiError } from 'corsair/http';
import type { SnykCallContext, SnykRequest } from './client';
import {
	baseUrlOf,
	credentialOf,
	encodeSnykPathValue,
	SNYK_DEFAULT_TIMEOUT_MS,
	snykRetryWaitMs,
	statusDescription,
	withoutRequestData,
} from './client';

/**
 * v1 lists whose page count comes only in an RFC 8288 `Link` response header
 * (`<…/tags?page=3&perPage=10>; rel=last, <…?page=2&perPage=10>; rel=next`).
 * The other v1 lists that send `Link` also return `total` in the body, so
 * they go through core like every other call.
 */
export const SNYK_LINK_PAGED = new Set<string>(['groups.tags.list']);

export type SnykLinkPages = {
	first?: number;
	prev?: number;
	next?: number;
	last?: number;
};

/** The page numbers a `Link` header names; a link without a `page` is skipped. */
export function snykLinkPages(header: string | null): SnykLinkPages {
	const pages: SnykLinkPages = {};
	if (!header) return pages;
	for (const part of header.split(',')) {
		const match = /<([^>]*)>\s*;\s*rel="?(first|prev|next|last)"?/i.exec(part);
		if (!match?.[1] || !match[2]) continue;
		let page: number;
		try {
			page = Number(new URL(match[1]).searchParams.get('page'));
		} catch {
			continue;
		}
		if (Number.isInteger(page) && page > 0) {
			pages[match[2].toLowerCase() as keyof SnykLinkPages] = page;
		}
	}
	return pages;
}

function retryAfterMs(value: string | null): number | undefined {
	if (!value) return undefined;
	if (/^\d+$/.test(value.trim())) return Number(value) * 1000;
	const date = Date.parse(value);
	return Number.isNaN(date) ? undefined : Math.max(0, date - Date.now());
}

/**
 * A GET whose paging comes back in the `Link` header. Core's `request()`
 * returns the body or one header, never both, so this sends the call with
 * `fetch` and keeps the header. Everything else matches `makeSnykRequest`:
 * the account's region host, the token header and timeout, a 429 retried as
 * `snykRetryWaitMs` allows, and failures raised as the same scrubbed
 * `ApiError`.
 */
export async function makeSnykLinkPagedRequest(
	ctx: SnykCallContext,
	options: SnykRequest,
): Promise<{ body: unknown; pages: SnykLinkPages }> {
	if (!ctx.key) {
		throw new AuthMissingError('snyk', 'api_key');
	}
	if (options.method !== 'GET' || options.body !== undefined) {
		throw new Error('Snyk Link paging is for GET routes only');
	}
	const credential = credentialOf(ctx);
	const base = baseUrlOf(credential);
	const path = options.path.replace(/\{([^}]+)\}/g, (_, name: string) => {
		const value = options.pathParameters?.[name];
		if (value === undefined) {
			throw new Error(`Snyk ${options.path} needs ${name}`);
		}
		return encodeSnykPathValue(value);
	});
	const url = new URL(`${base}${path}`);
	for (const [name, value] of Object.entries(options.query ?? {})) {
		if (value === undefined || value === null) continue;
		url.searchParams.set(name, String(value));
	}
	const requestOptions: ApiRequestOptions = {
		method: 'GET',
		url: options.path,
		path: options.pathParameters,
		query: options.query,
	};
	for (let attempt = 1; ; attempt++) {
		const response = await fetch(url.toString(), {
			method: 'GET',
			headers: {
				Accept: 'application/json',
				Authorization: `token ${credential.key}`,
			},
			signal: AbortSignal.timeout(SNYK_DEFAULT_TIMEOUT_MS),
		});
		const text = await response.text();
		if (!response.ok) {
			const retryAfter = retryAfterMs(response.headers.get('retry-after'));
			// `unknown` because an error body is untrusted provider JSON or text.
			let errorBody: unknown = text.length === 0 ? undefined : text;
			try {
				errorBody = JSON.parse(text);
			} catch {
				// Not JSON: keep the text.
			}
			const error = new ApiError(
				requestOptions,
				{
					url: url.toString(),
					ok: false,
					status: response.status,
					statusText: statusDescription(response.status),
					body: errorBody,
				},
				statusDescription(response.status),
				retryAfter === undefined ? undefined : { retryAfter },
			);
			const wait = snykRetryWaitMs(error, attempt);
			if (wait !== undefined) {
				await new Promise((done) => setTimeout(done, wait));
				continue;
			}
			throw withoutRequestData(error, credential.key, base, options.sensitive);
		}
		// `unknown` because the page body is validated by the operation's output schema.
		let body: unknown;
		try {
			body = JSON.parse(text);
		} catch {
			// The body itself stays out of the message: it can hold tag values.
			throw new Error('Snyk answered with a body that is not JSON');
		}
		return { body, pages: snykLinkPages(response.headers.get('link')) };
	}
}
