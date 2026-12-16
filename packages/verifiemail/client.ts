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
	if (!value) {
		const reset = Number(response.headers.get('X-RateLimit-Reset'));
		return response.status === 429 && Number.isFinite(reset) && reset > 0
			? Math.max(0, reset * 1000 - Date.now())
			: undefined;
	}
	const seconds = Number(value);
	const ms = Number.isFinite(seconds)
		? seconds * 1000
		: Date.parse(value) - Date.now();
	return Number.isFinite(ms) ? Math.max(0, ms) : undefined;
}

export type RequestSpec = {
	url: string;
	method?: 'GET' | 'POST' | 'DELETE' | 'PUT' | 'PATCH';
	body?: string;
	contentType?: string;
	public?: boolean;
};
// Decoding only removes the wire encoding. The selected endpoint validates the result.
function decode(text: string): unknown {
	return JSON.parse(text);
}
export async function send(key: string, args: RequestSpec): Promise<unknown> {
	const url = new URL(args.url);
	const headers = new Headers({ Accept: 'application/json' });
	url.searchParams.set('token', key);
	if (args.body) headers.set('Content-Type', 'application/json');
	const method = args.method ?? 'GET';
	const path = url.origin;
	let response: Response;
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
			'VerifiEmail request failed before a response was received',
		);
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
			'VerifiEmail request failed (HTTP ' + response.status + ')',
			{ retryAfter: retryAfter(response) },
		);
	}
	try {
		const text = await response.text();
		if (text.trim()) return decode(text);
	} catch {
		throw new Error('VerifiEmail returned an unreadable response');
	}
	throw new Error('VerifiEmail returned an empty response');
}
