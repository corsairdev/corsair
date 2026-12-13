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
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	path: string;
	body?: unknown;
	query?: Record<string, string | boolean | number | undefined>;
};

export async function send(
	credential: string,
	route: string,
	spec: RequestSpec,
) {
	const key = credential;
	const url = new URL('https://api.recruitcrm.io' + spec.path);
	for (const [name, value] of Object.entries(spec.query ?? {}))
		if (value !== undefined) url.searchParams.append(name, String(value));
	const headers: Record<string, string> = {
		Authorization: 'Bearer ' + key,
		Accept: 'application/json',
		'Content-Type': 'application/json',
	};

	let response: Response;
	try {
		response = await fetch(url.toString(), {
			method: spec.method,
			headers,
			body: JSON.stringify(spec.body),
			redirect: 'manual',
			credentials: 'omit',
			signal: AbortSignal.timeout(30000),
		});
	} catch {
		throw new Error(
			'Recruit CRM ' +
				route +
				' transport failed. Check the operation before retrying.',
		);
	}
	if (!response.ok) {
		// Discard arbitrary vendor text, request URLs and customer data.
		void response.body?.cancel().catch(() => {});
		const status = response.status;
		const reason: Record<number, string> = {
			400: 'Invalid request',
			401: 'Invalid credentials',
			402: 'Insufficient credits',
			403: 'Access denied',
			404: 'Resource not found',
			409: 'Conflict',
			422: 'Validation failed',
			429: 'Rate limit exceeded',
		};
		const message =
			reason[status] ??
			(status >= 500
				? 'Service unavailable'
				: status >= 300 && status < 400
					? 'Redirect refused'
					: 'Request failed');
		throw new ApiError(
			{ url: route, method: spec.method },
			{
				url: route,
				status,
				statusText: message,
				body: { error: message },
				ok: false,
			},
			'Recruit CRM ' + route + ' (' + status + ') ' + message,
			{ retryAfter: retryAfter(response) },
		);
	}
	try {
		const reader = response.body?.getReader();
		const chunks: Uint8Array[] = [];
		let size = 0;
		if (reader)
			while (true) {
				const chunk = await reader.read();
				if (chunk.done) break;
				size += chunk.value.byteLength;
				if (size > 25 * 1024 * 1024) {
					await reader.cancel();
					throw new Error();
				}
				chunks.push(chunk.value);
			}
		const bytes = Buffer.concat(chunks);

		const result = JSON.parse(bytes.toString('utf8'));
		if (Array.isArray(result?.data)) {
			const { data, current_page, per_page, from, to, next_page_url } = result;
			// Only accept a page number. No provider URL is ever followed.
			const nextPage =
				next_page_url && next_page_url !== 'null'
					? Number(new URL(next_page_url, url).searchParams.get('page'))
					: undefined;
			return { data, current_page, per_page, from, to, nextPage };
		}
		return result;
	} catch {
		throw new Error(
			'Recruit CRM ' +
				route +
				' returned an empty, invalid or oversized response. Verify before retrying.',
		);
	}
}
