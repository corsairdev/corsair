import type { SnykCallContext, SnykRequest } from './client';
import { SNYK_API_BASE } from './client';
import { sendSnykDirect } from './direct';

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

/**
 * The page numbers a `Link` header names; a link without a `page` is
 * skipped. A relative link (`<?page=2&perPage=10>`) is read against `base`.
 */
export function snykLinkPages(
	header: string | null,
	base: string = SNYK_API_BASE,
): SnykLinkPages {
	const pages: SnykLinkPages = {};
	if (!header) return pages;
	for (const part of header.split(',')) {
		const match = /<([^>]*)>\s*;\s*rel="?(first|prev|next|last)"?/i.exec(part);
		if (match?.[1] === undefined || !match[2]) continue;
		let page: number;
		try {
			page = Number(new URL(match[1], base).searchParams.get('page'));
		} catch {
			continue;
		}
		if (Number.isInteger(page) && page > 0) {
			pages[match[2].toLowerCase() as keyof SnykLinkPages] = page;
		}
	}
	return pages;
}

/**
 * A GET whose paging comes back in the `Link` header. Core's `request()`
 * returns the body or one header, never both, so this goes through
 * `sendSnykDirect`, which keeps the headers and otherwise behaves like
 * `makeSnykRequest` (region host, token, timeout, 429 retries, scrubbed
 * errors).
 */
export async function makeSnykLinkPagedRequest(
	ctx: SnykCallContext,
	options: SnykRequest,
): Promise<{ body: unknown; pages: SnykLinkPages }> {
	if (options.method !== 'GET' || options.body !== undefined) {
		throw new Error('Snyk Link paging is for GET routes only');
	}
	const answer = await sendSnykDirect(ctx, options);
	if (answer.status >= 300) {
		throw new Error(
			`Snyk answered ${answer.status} for a page; the route documents no redirect`,
		);
	}
	// `unknown` because the page body is validated by the operation's output schema.
	let body: unknown;
	try {
		body = JSON.parse(answer.text);
	} catch {
		// The body itself stays out of the message: it can hold tag values.
		throw new Error('Snyk answered with a body that is not JSON');
	}
	return {
		body,
		pages: snykLinkPages(answer.headers.get('link'), answer.base),
	};
}
