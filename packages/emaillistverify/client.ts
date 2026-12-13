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
	return /^[\s]*[\[{]/.test(text) ? JSON.parse(text) : text.trim();
}
export async function send(key: string, args: RequestSpec): Promise<unknown> {
	const url = new URL(args.url);
	const headers = new Headers({ Accept: 'application/json' });
	headers.set('x-api-key', key);
	if (typeof args.body === 'string')
		headers.set('Content-Type', 'application/json');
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
			'EmailListVerify request failed before a response was received',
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
			'EmailListVerify request failed (HTTP ' + response.status + ')',
			{ retryAfter: retryAfter(response) },
		);
	}
	if (method === 'DELETE') {
		if (response.status === 204) return { deleted: true };
		throw new Error('Expected HTTP 204 for list deletion');
	}
	try {
		const text = await response.text();
		if (text.trim())
			return url.searchParams.get('format') === 'csv' ? text : decode(text);
	} catch {
		throw new Error('EmailListVerify returned an unreadable response');
	}
	throw new Error('EmailListVerify returned an empty response');
}
