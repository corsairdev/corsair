import { ApiError } from 'corsair/http';
export async function storedValue(
	get: () => Promise<string | null | undefined> | undefined,
): Promise<string | undefined> {
	try {
		return (await get()) || undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

function retryAfter(response: Response): number | undefined {
	const value = response.headers.get('Retry-After');
	if (!value) return undefined;
	const seconds = Number(value);
	const ms = Number.isFinite(seconds)
		? seconds * 1000
		: Date.parse(value) - Date.now();
	return Number.isFinite(ms) ? Math.max(0, ms) : undefined;
}

export type RequestSpec = {
	url: string;
	method?: 'GET' | 'POST' | 'DELETE' | 'PUT' | 'PATCH';
	body?: string | FormData;
	public?: boolean;
};
// Decoding only removes the wire encoding. The selected endpoint validates the result.
function decode(text: string): unknown {
	return JSON.parse(text);
}
export async function send(key: string, args: RequestSpec): Promise<unknown> {
	const url = new URL(args.url);
	const headers = new Headers({ Accept: 'application/json' });
	headers.set('Authorization', key);
	if (typeof args.body === 'string')
		headers.set('Content-Type', 'application/json');
	const method = args.method ?? 'GET';
	const path = url.origin;
	// Single verification and syntax checks spend credits even though they use GET.
	const safeRead =
		method === 'GET' &&
		[
			'/v1/account',
			'/v1/verify/single/status',
			'/v1/verify/bulk/status',
			'/v1/verify/bulk/dump',
		].includes(url.pathname);
	let response: Response;
	for (let attempt = 0; ; attempt++) {
		try {
			response = await fetch(url.href, {
				method,
				headers,
				body: args.body,
				credentials: 'omit',
				redirect: 'manual',
				signal: AbortSignal.timeout(195_000),
			});
		} catch {
			throw new Error(
				'BounceBan request failed before a response was received',
			);
		}
		if (response.status !== 429 || !safeRead || attempt > 0) break;
		const wait = retryAfter(response);
		if (!wait || wait > 30000) break;
		void response.body?.cancel().catch(() => undefined);
		await new Promise((resolve) => setTimeout(resolve, wait));
	}
	if (!response.ok) {
		// Vendor errors may echo the full request. Keep the status and retry hint only.
		void response.body?.cancel().catch(() => undefined);
		throw new ApiError(
			{ url: path, method },
			{
				url: path,
				status: response.status,
				statusText: 'Request failed',
				body: {},
				ok: false,
			},
			'BounceBan request failed (HTTP ' + response.status + ')',
			{ retryAfter: retryAfter(response) },
		);
	}
	try {
		const text = await response.text();
		if (text.trim()) return decode(text);
	} catch {
		throw new Error('BounceBan returned an unreadable response');
	}
	throw new Error('BounceBan returned an empty response');
}
