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

export type RequestSpec = { method: 'POST'; path: string; fields: object };
// The response shape depends on the operation. Its output schema validates the decoded value.
export async function send(
	key: string,
	{ method, path, fields }: RequestSpec,
): Promise<unknown> {
	const url = new URL('https://api.unkey.com' + path);
	let response: Response;
	try {
		response = await fetch(url, {
			method,
			headers: {
				Authorization: 'Bearer ' + key,
				'Content-Type': 'application/json',
				Accept: 'application/json',
			},
			redirect: 'error',
			signal: AbortSignal.timeout(30000),
			body: JSON.stringify(fields),
		});
	} catch {
		throw new Error('Unkey request failed. Check the result before retrying.');
	}
	if (!response.ok) {
		// Never include provider text, query values or customer identifiers in an error.
		const route = 'https://api.unkey.com';
		void response.body?.cancel().catch(() => undefined);
		throw new ApiError(
			{ url: route, method },
			{
				url: route,
				status: response.status,
				statusText: 'Request failed',
				body: undefined,
				ok: false,
			},
			'Unkey request failed (' + response.status + ')',
			{ retryAfter: retryAfter(response) },
		);
	}
	try {
		return await response.json();
	} catch {
		return undefined;
	}
}
