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

// What a refusal may repeat about a person or an account: an email address, a
// phone number (a date is not one) and a long code such as a token.
const PRIVATE = [
	/[^\s@"'<>(),;:]+@[^\s@"'<>(),;:]+/g,
	/(?!\b\d{4}-\d{2}-\d{2})(?<![\w-])\+?\(?\d(?:[\s().-]*\d){6,}(?![\w-])/g,
	/(?=[\w-]*\d)[\w-]{24,}/g,
];

/** Housecall Pro's own words for a refusal, on one line and without private details. */
async function reason(
	response: Response,
	key: string,
): Promise<string | undefined> {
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
		if (typeof said !== 'string') return undefined;
		// The patterns take long on a long text. A word cut in half here goes too,
		// since half of an address would no longer look like one.
		const start =
			said.length > 1000 ? said.slice(0, 1000).replace(/\S+$/, '') : said;
		// Before the last cut, which could leave half of a value behind.
		let shown = start.replaceAll(key.replace(/^\w+ /, ''), '[redacted]');
		for (const pattern of PRIVATE) shown = shown.replace(pattern, '[redacted]');
		return shown.replace(/\s+/g, ' ').trim().slice(0, 160) || undefined;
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

/** What a caller gets when a change went through and its reply says nothing. */
export const UNREAD =
	'Housecall Pro accepted the request, but its reply has no details. Read the record before you send the change again.';

async function decode<T>(
	response: Response,
	method: Method,
	parse: (body: Buffer) => T,
	key: string,
	emptyStatus?: number,
): Promise<T | { status: number; note?: string }> {
	try {
		if (!response.ok) {
			const wait = retryDelay(response);
			const why = REFUSED.has(response.status)
				? await reason(response, key)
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
		const reply = parse(await read(response, 32 * 1024 * 1024));
		if (reply === null) throw new Error('Empty Housecall Pro response');
		return reply;
	} catch (error) {
		if (error instanceof ApiError) throw error;
		// The change is made. An error here would make the caller send it twice.
		if (response.ok && method !== 'GET')
			return { status: response.status, note: UNREAD };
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
export function download(
	auth: RequestAuth,
	path: string,
	accept: string,
): Promise<Buffer> {
	return exchange(auth, path, {}, (body) => body, accept);
}

// Only a request with `emptyStatus` can end in a status instead of a body.
function exchange<T>(
	auth: RequestAuth,
	path: string,
	options: Options & { emptyStatus?: undefined },
	parse: (body: Buffer) => T,
	accept?: string,
): Promise<T>;
function exchange<T>(
	auth: RequestAuth,
	path: string,
	options: Options,
	parse: (body: Buffer) => T,
	accept?: string,
): Promise<T | { status: number }>;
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
	let used = key;
	let response = await submit(used);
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
		used = fresh;
		response = await submit(used);
	}
	return decode(response, method, parse, used, emptyStatus);
}
