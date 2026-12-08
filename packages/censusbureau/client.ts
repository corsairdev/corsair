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

	for (let attempt = 0; ; attempt += 1) {
		const response = await fetch(url, {
			method: 'GET',
			headers: { Accept: 'application/json' },
			redirect: 'manual',
			credentials: 'omit',
			signal: AbortSignal.timeout(60_000),
		});
		if (key !== undefined && response.status === 204) return [];
		const body = await response.text();
		const rawDelay = response.headers.get('Retry-After');
		const parsedDate = rawDelay === null ? NaN : Date.parse(rawDelay);
		const retryAfter =
			rawDelay && /^\d+$/.test(rawDelay)
				? Number(rawDelay) * 1000
				: Number.isFinite(parsedDate)
					? Math.max(0, parsedDate - Date.now())
					: undefined;
		const exhausted =
			/(?:daily|monthly|quota).*(?:exhaust|exceed|reach|limit)|(?:exhaust|exceed|reach).*(?:daily|monthly|quota)/i.test(
				body,
			);
		if (
			response.status === 429 &&
			attempt < 3 &&
			!exhausted &&
			(retryAfter ?? 0) <= 60_000
		) {
			await new Promise<void>((resolve) =>
				setTimeout(resolve, retryAfter ?? 1000 * 2 ** attempt),
			);
			continue;
		}

		// The Census API sometimes serves an HTML key error rather than JSON.
		const missingKey =
			/<title>\s*(missing|invalid) (?:api )?key\s*<\/title>/i.exec(body)?.[1];
		if (!response.ok || missingKey) {
			const status = missingKey ? 401 : response.status;
			const providerMessage =
				/^error:\s*(.+)/i.exec(body.trim())?.[1] ??
				(!body.trimStart().startsWith('<') ? body.trim() : '');
			let reason = missingKey
				? `${missingKey} API key`
				: providerMessage || STATUS_REASONS[status] || `HTTP ${status}`;
			const sent = [...query.values()]
				.filter((value) => value.length > 1)
				.sort((left, right) => right.length - left.length);
			for (const value of sent) {
				reason = reason
					.replaceAll(value, '[REDACTED]')
					.replaceAll(encodeURIComponent(value), '[REDACTED]');
			}
			throw new ApiError(
				{ method: 'GET', url: route },
				{
					url: safeUrl,
					status,
					ok: false,
					statusText: reason,
					body: undefined,
				},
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
}
