import type { QueryParams } from 'next-sanity';

import { getSanityCdnClient, getSanityClient } from './client';

type Reader = {
	fetch: <T>(
		query: string,
		params: QueryParams,
		options: { next: { revalidate: number; tags: string[] } },
	) => Promise<T>;
};

type Readers = { api: Reader; cdn: Reader; building: boolean };

// The Sanity webhook clears the 'blog' tag on publish. The times are for when
// it doesn't: without one, a read takes the page's own 60 seconds (from the
// catalog cache) and every visited post asks Sanity again each minute.
const heldForADay = { next: { revalidate: 86_400, tags: ['blog'] } };
const heldForAMinute = { next: { revalidate: 60, tags: ['blog'] } };

// `unknown` because that is what a catch gives; anything can be thrown.
function isOverQuota(error: unknown) {
	return error instanceof Error && 'statusCode' in error
		? error.statusCode === 402
		: false;
}

/**
 * Builds read the CDN, which has its own, larger monthly quota. The running
 * site reads the main API, because right after a publish the CDN can still
 * answer with the old post. Over the API quota (402) it uses the CDN, and asks
 * again a minute later in case that answer was old.
 */
export async function readWith<T>(
	{ api, cdn, building }: Readers,
	query: string,
	params: QueryParams = {},
): Promise<T> {
	if (building) return cdn.fetch<T>(query, params, heldForADay);

	try {
		return await api.fetch<T>(query, params, heldForADay);
	} catch (error) {
		if (!isOverQuota(error)) throw error;
		return cdn.fetch<T>(query, params, heldForAMinute);
	}
}

/** A cached blog read, or null when Sanity isn't set up. */
export async function readBlog<T>(
	query: string,
	params?: QueryParams,
): Promise<T | null> {
	const api = getSanityClient();
	const cdn = getSanityCdnClient();
	if (!api || !cdn) return null;

	const building = process.env.NEXT_PHASE === 'phase-production-build';
	return readWith<T>({ api, cdn, building }, query, params);
}
