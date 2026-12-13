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
	body?: object;
	query?: Record<string, string | boolean | number | undefined>;
};

// The response shape depends on the operation. Its output schema validates the decoded value.
export async function send(
	credential: string,
	route: string,
	spec: RequestSpec,
) {
	const [portal, key] = credential.split('\n');
	if (!portal || !key || !/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(portal))
		throw new Error('Invalid TalentLMS portal or key');
	const url = new URL('https://' + portal + '.talentlms.com' + spec.path);
	for (const [name, value] of Object.entries(spec.query ?? {}))
		if (value !== undefined) url.searchParams.append(name, String(value));
	const headers: Record<string, string> = {
		'X-API-Key': key,
		'X-API-Version': '2025-01-01',
		Accept: 'application/json',
	};
	if (spec.body !== undefined) headers['Content-Type'] = 'application/json';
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
			'TalentLMS ' +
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
			'TalentLMS ' + route + ' (' + status + ') ' + message,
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

		return JSON.parse(bytes.toString('utf8')) as unknown;
	} catch {
		throw new Error(
			'TalentLMS ' +
				route +
				' returned an empty, invalid or oversized response. Verify before retrying.',
		);
	}
}
