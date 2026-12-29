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
	if (/^-/.test(value)) return undefined;
	const seconds = Number(value);
	const ms = Number.isFinite(seconds)
		? seconds * 1000
		: Date.parse(value) - Date.now();
	return Number.isFinite(ms) ? Math.max(0, ms) : undefined;
}

// Inspect a bounded diagnostic only for retry decisions. Never surface vendor text.
async function canRetry(response: Response) {
	const reader = response.body?.getReader();
	if (!reader) return true;
	try {
		const decoder = new TextDecoder();
		let text = '';
		let bytes = 0;
		for (;;) {
			const { value, done } = await reader.read();
			if (done) break;
			bytes += value.byteLength;
			if (bytes > 16384) return false;
			text += decoder.decode(value, { stream: true });
		}
		return !/quota|daily|monthly|per[ _-]?(day|month)/i.test(
			text + decoder.decode(),
		);
	} catch {
		return false;
	} finally {
		void reader.cancel().catch(() => {});
	}
}

export type RequestSpec = {
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	path: string;
	body?: never;
	query?: Record<string, string | boolean | number | undefined>;
	binary?: boolean;
};

// The response shape depends on the operation. Its output schema validates the decoded value.
export async function send(
	credential: string,
	route: string,
	spec: RequestSpec,
) {
	const key = credential;
	if (key.includes(':')) throw new Error('Invalid Formcrafts credential');
	const url = new URL('https://api.formcrafts.com' + spec.path);
	for (const [name, value] of Object.entries(spec.query ?? {}))
		if (value !== undefined) url.searchParams.append(name, String(value));
	const headers: Record<string, string> = {
		Authorization: 'Basic ' + Buffer.from(key + ':').toString('base64'),
	};
	if (spec.body !== undefined) headers['Content-Type'] = 'application/json';
	let response: Response;
	let budget = 30000;
	for (let attempt = 0; ; attempt++) {
		try {
			response = await fetch(url.toString(), {
				method: spec.method,
				headers,
				body: JSON.stringify(spec.body),
				redirect: 'manual',
				credentials: 'omit',
				signal: AbortSignal.timeout(spec.binary ? 180000 : 30000),
			});
		} catch {
			throw new Error(
				'Formcrafts ' +
					route +
					' transport failed. Check the operation before retrying.',
			);
		}
		if (response.status !== 429 || spec.method !== 'GET' || attempt >= 3) break;
		const wait = response.headers.has('Retry-After')
			? retryAfter(response)
			: 1000 * 2 ** attempt;
		if (wait === undefined || wait > budget || !(await canRetry(response)))
			break;
		budget -= wait;
		await new Promise((resolve) => setTimeout(resolve, wait));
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
			'Formcrafts ' + route + ' (' + status + ') ' + message,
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
		if (spec.binary) {
			if (
				!bytes.length ||
				(!response.headers.has('Content-Disposition') &&
					/json|text\/html/i.test(response.headers.get('Content-Type') ?? ''))
			)
				throw new Error();
			return { base64: bytes.toString('base64') };
		}
		return JSON.parse(bytes.toString('utf8')) as unknown;
	} catch {
		throw new Error(
			'Formcrafts ' +
				route +
				' returned an empty, invalid or oversized response. Verify before retrying.',
		);
	}
}
