import { ApiError } from 'corsair/http';

type Method = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
export type Options = {
	method?: Method;
	// Endpoint schemas determine the field types. The shared serializer handles several request shapes.
	query?: Record<string, unknown>;
	body?: unknown;
	/** A file to upload. Goes in place of `body`. */
	form?: FormData;
	emptyStatus?: number;
};
function retryDelay(response: Response) {
	const after = response.headers.get('retry-after')?.trim();
	if (!after) return;
	const wait = Number.isFinite(Number(after))
		? Number(after) * 1000
		: Date.parse(after) - Date.now();
	if (Number.isFinite(wait)) return Math.max(0, wait);
}
async function read(response: Response, limit: number): Promise<Buffer> {
	const reader = response.body?.getReader();
	if (!reader) throw new Error('Missing Housecall Pro response');
	const chunks: Uint8Array[] = [];
	let size = 0;
	for (;;) {
		const { done, value } = await reader.read();
		if (done) break;
		size += value.length;
		if (size > limit) {
			await reader.cancel();
			throw new Error('Housecall Pro response too large');
		}
		chunks.push(value);
	}
	return Buffer.concat(chunks);
}

/** Answers that say what is wrong with the request. An outage or a rate limit doesn't. */
const REFUSED = new Set([400, 403, 404, 409, 422]);

/** Housecall Pro's own words for a refusal, on one line. */
async function reason(response: Response): Promise<string | undefined> {
	try {
		// Untrusted JSON: only text at the documented places is used.
		const { error, message } = JSON.parse(
			(await read(response, 64 * 1024)).toString('utf8'),
		) as { error?: unknown; message?: unknown };
		const said = [
			(error as { message?: unknown } | undefined)?.message,
			error,
			message,
		].find((value) => typeof value === 'string' && value.trim());
		return typeof said === 'string'
			? said.replace(/\s+/g, ' ').trim().slice(0, 160)
			: undefined;
	} catch {
		return undefined;
	}
}

async function send(
	url: URL,
	method: Method,
	headers: Record<string, string>,
	body?: string | FormData,
): Promise<Response> {
	try {
		return await fetch(url.toString(), {
			method,
			headers: { Accept: 'application/json', ...headers },
			redirect: 'manual',
			credentials: 'omit',
			signal: AbortSignal.timeout(30000),
			body,
		});
	} catch (error) {
		if (error instanceof ApiError) throw error;
		throw new Error(
			'Housecall Pro did not return a valid response. Check the account before resubmitting a change.',
		);
	}
}

async function decode<T>(
	response: Response,
	method: Method,
	parse: (body: Buffer) => T,
	emptyStatus?: number,
): Promise<T | { status: number }> {
	try {
		if (!response.ok) {
			const wait = retryDelay(response);
			const why = REFUSED.has(response.status)
				? await reason(response)
				: undefined;
			if (!response.bodyUsed) await response.body?.cancel().catch(() => {});
			const message =
				`Housecall Pro request failed (${response.status})` +
				(why ? `: ${why}` : '.');
			// Avoid carrying query strings, echoed request bodies and status text into logs.
			throw new ApiError(
				{ url: '/', method },
				{
					url: '/',
					status: response.status,
					statusText: 'Request failed',
					ok: false,
					body: why ? { error: { message } } : undefined,
				},
				message,
				{ retryAfter: wait },
			);
		}

		if (emptyStatus !== undefined && response.status === emptyStatus) {
			await response.body?.cancel().catch(() => {});
			return { status: response.status };
		}
		return parse(await read(response, 32 * 1024 * 1024));
	} catch (error) {
		if (error instanceof ApiError) throw error;
		throw new Error(
			'Housecall Pro did not return a valid response. Check the account before resubmitting a change.',
		);
	}
}

export type RequestAuth = {
	key: string;
	_refreshAuth?: () => Promise<string>;
};

// The transport decodes untrusted data. Only the endpoint parser knows the expected response shape.
export function call(
	auth: RequestAuth,
	path: string,
	options: Options = {},
): Promise<unknown> {
	return exchange(auth, path, options, (body) =>
		JSON.parse(body.toString('utf8')),
	);
}

/** Reads something other than JSON, such as a page. */
export async function download(
	auth: RequestAuth,
	path: string,
	accept: string,
): Promise<Buffer> {
	return (await exchange(auth, path, {}, (body) => body, accept)) as Buffer;
}

async function exchange<T>(
	{ key, _refreshAuth }: RequestAuth,
	path: string,
	options: Options,
	parse: (body: Buffer) => T,
	accept?: string,
): Promise<T | { status: number }> {
	const { method = 'GET', query, body, form, emptyStatus } = options;

	if (!/^(Token|Bearer) [!-~]+$/.test(key))
		throw new Error('Invalid Housecall Pro credentials');
	const url = new URL('https://api.housecallpro.com' + path);

	for (const [name, value] of Object.entries(query ?? {})) {
		if (value === undefined) continue;
		if (Array.isArray(value)) {
			for (const entry of value)
				url.searchParams.append(name + '[]', String(entry));
		} else url.searchParams.set(name, String(value));
	}
	const payload =
		form ?? (body === undefined ? undefined : JSON.stringify(body));
	const submit = (authorization: string) =>
		send(
			url,
			method,
			{
				Authorization: authorization,
				...(accept ? { Accept: accept } : {}),
				// fetch sets the type of a form itself, with its boundary.
				...(typeof payload === 'string'
					? { 'Content-Type': 'application/json' }
					: {}),
			},
			payload,
		);
	let response = await submit(key);
	// Core refreshes reads. Only a refused HTTP request can be resubmitted
	// here, never an exception, timeout or malformed success response.
	if (
		method !== 'GET' &&
		response.status === 401 &&
		key.startsWith('Bearer ') &&
		_refreshAuth
	) {
		await response.body?.cancel().catch(() => {});
		const fresh = await _refreshAuth();
		if (!/^Bearer [!-~]+$/.test(fresh))
			throw new Error('Invalid Housecall Pro credentials');
		response = await submit(fresh);
	}
	return decode(response, method, parse, emptyStatus);
}
