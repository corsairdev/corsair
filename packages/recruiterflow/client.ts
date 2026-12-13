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

async function readBody(response: Response, limit: number) {
	const reader = response.body?.getReader();
	const chunks: Uint8Array[] = [];
	let size = 0;
	if (reader)
		while (true) {
			const chunk = await reader.read();
			if (chunk.done) break;
			size += chunk.value.byteLength;
			if (size > limit) {
				await reader.cancel();
				throw new Error();
			}
			chunks.push(chunk.value);
		}
	return Buffer.concat(chunks).toString('utf8');
}

async function temporaryLimit(response: Response) {
	// Recruiterflow does not specify a quota error schema. Only inspect a
	// bounded diagnostic and never expose vendor text in the thrown error.
	try {
		const detail = await readBody(response, 16384);
		return !/quota|daily|monthly|per[ _-]?(day|month)/i.test(detail);
	} catch {
		return false;
	}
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
	const key = credential;
	const url = new URL('https://api.recruiterflow.com' + spec.path);
	for (const [name, value] of Object.entries(spec.query ?? {}))
		if (value !== undefined) url.searchParams.append(name, String(value));
	const headers: Record<string, string> = { 'RF-Api-Key': key };
	if (spec.body !== undefined) headers['Content-Type'] = 'application/json';
	let response: Response;
	for (let attempt = 0; ; attempt++) {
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
				'Recruiterflow ' +
					route +
					' transport failed. Check the operation before retrying.',
			);
		}
		if (response.status !== 429 || spec.method !== 'GET' || attempt > 0) break;
		const wait = retryAfter(response);
		if (!wait || wait > 30000 || !(await temporaryLimit(response))) break;
		await new Promise((resolve) => setTimeout(resolve, wait));
	}
	if (!response.ok) {
		// Discard arbitrary vendor text, request URLs and customer data.
		if (!response.bodyUsed) void response.body?.cancel().catch(() => {});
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
			'Recruiterflow ' + route + ' (' + status + ') ' + message,
			{ retryAfter: retryAfter(response) },
		);
	}
	try {
		const text = await readBody(response, 25 * 1024 * 1024);
		return JSON.parse(text) as unknown;
	} catch {
		throw new Error(
			'Recruiterflow ' +
				route +
				' returned an empty, invalid or oversized response. Verify before retrying.',
		);
	}
}
