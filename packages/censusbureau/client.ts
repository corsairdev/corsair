import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';

const BASE = 'https://api.census.gov';
const STATUS_REASONS: Readonly<Record<number, string>> = {
	400: 'Invalid request',
	401: 'Invalid API key',
	403: 'Access forbidden',
	404: 'Dataset or metadata not found',
	429: 'Too many requests',
};

export async function tryGetStoredKey(
	getter: () => Promise<string | null | undefined>,
): Promise<string | undefined> {
	try {
		return (await getter()) ?? undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

export async function requestCensusData(
	path: string,
	route: string,
	query: URLSearchParams,
	key?: string,
): Promise<unknown> {
	if (key === '') throw new AuthMissingError('censusbureau', 'api_key');

	const url = new URL(path, BASE);
	const safeUrl = BASE + route;
	if (key !== undefined) query.set('key', key);
	url.search = query.toString();

	const response = await fetch(url, {
		method: 'GET',
		headers: { Accept: 'application/json' },
		redirect: 'manual',
		credentials: 'omit',
		signal: AbortSignal.timeout(60_000),
	});

	if (key !== undefined && response.status === 204) return [];

	const body = await response.text();
	// The Census API sometimes serves an HTML key error rather than JSON.
	const missingKey =
		/<title>\s*(missing|invalid) (?:api )?key\s*<\/title>/i.exec(body)?.[1];
	if (!response.ok || missingKey) {
		const status = missingKey ? 401 : response.status;
		const knownReasons = [
			'unknown/unsupported geography hierarchy',
			'unknown variable',
			'unsupported geography level',
			'missing required predicate',
		];
		const reason = missingKey
			? `${missingKey} API key`
			: (knownReasons.find((message) => body.toLowerCase().includes(message)) ??
				STATUS_REASONS[status] ??
				'Request failed');
		const rawDelay = response.headers.get('Retry-After');
		const retryAfter =
			rawDelay && /^\d+$/.test(rawDelay) ? Number(rawDelay) * 1000 : undefined;
		throw new ApiError(
			{ method: 'GET', url: route },
			{ url: safeUrl, status, ok: false, statusText: reason, body: undefined },
			`US Census Bureau ${status}: ${reason}`,
			{ retryAfter },
		);
	}
	try {
		return JSON.parse(body) as unknown;
	} catch {
		throw new Error('The Census Data API returned invalid JSON');
	}
}
