import { ApiError } from 'corsair/http';
import { z } from 'zod';

const origin = 'https://api.manychat.com';
export type Route = {
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	path: string;
	status: readonly number[];
	riskLevel: 'read' | 'write' | 'destructive';
	description: string;
};
type QueryValue = string | number | boolean;
const scalar = z.union([z.string(), z.number(), z.boolean()]);
function segment(value: QueryValue) {
	const s = String(value);
	if (!s.trim() || s === '.' || s === '..' || /[\\/?#%\u0000-\u001F]/.test(s))
		throw new Error('Invalid Manychat path parameter');
	return encodeURIComponent(s);
}
function delay(response: Response) {
	const raw = response.headers.get('retry-after')?.trim();
	if (!raw) return undefined;
	const ms = /^\d+$/.test(raw)
		? Number(raw) * 1000
		: Date.parse(raw) - Date.now();
	return Number.isSafeInteger(ms) ? Math.max(0, ms) : undefined;
}
/**
 * An id too large for a JavaScript number is kept as the text Manychat sent.
 * Rounded, a 17-digit Instagram id would be someone else's. Any other number
 * stays one: a custom field's value can be this large too.
 * `unknown`, because JSON.parse hands over every kind of value in a reply.
 */
function exactId(field: string, value: unknown, context?: { source?: string }) {
	const source = context?.source;
	return /(?:^|_)id$/.test(field) &&
		typeof value === 'number' &&
		!Number.isSafeInteger(value) &&
		source !== undefined &&
		/^-?\d+$/.test(source)
		? source
		: value;
}
async function read(response: Response, limit = 16 * 1024 * 1024) {
	const stream = response.body?.getReader();
	if (!stream) return '';
	let text = '',
		size = 0;
	const decoder = new TextDecoder();
	try {
		while (true) {
			const chunk = await stream.read();
			if (chunk.done) return text + decoder.decode();
			size += chunk.value.length;
			if (size > limit) {
				await stream.cancel();
				throw new Error('Oversized response');
			}
			text += decoder.decode(chunk.value, { stream: true });
		}
	} finally {
		stream.releaseLock();
	}
}

/**
 * An error Corsair can act on. Without a status, an agent is told only that
 * something unexpected happened. A 4xx says that nothing ran, a 5xx that it may have.
 */
export function failure(
	{ method, path }: Pick<Route, 'method' | 'path'>,
	status: number,
	message: string,
	retryAfter?: number,
) {
	return new ApiError(
		{ method, url: path },
		{
			status,
			ok: false,
			statusText: 'Request failed',
			url: path,
			body: { error: { message } },
		},
		message,
		{ retryAfter },
	);
}

/** Answers that say what is wrong with the request. An outage or a rate limit doesn't. */
const REFUSED = new Set([400, 401, 403, 404, 409, 422]);

// What a refusal may repeat about a contact or an account: an email address, a
// phone number, also with an extension, and a long code such as a token.
const PRIVATE = [
	/[^\s@"'<>(),;:]+@[^\s@"'<>(),;:]+/g,
	/(?<![\w-])\+?\(?\d(?:[\s().-]*\d){6,}\w*/g,
	/(?=[\w-]*\d)[\w-]{24,}/g,
];
const refusal = z.object({
	message: z.string().optional().catch(undefined),
	// The spec has a list. Some routes send an object by field instead, with one
	// text or several, and say the real reason under `warning`.
	details: z
		.object({
			messages: z.union([
				z.array(z.object({ message: z.string() })),
				z.record(
					z.string(),
					z.object({ message: z.union([z.string(), z.array(z.string())]) }),
				),
			]),
		})
		.optional()
		.catch(undefined),
});

/** Manychat's own words for a refusal, on one line and without private details. */
// `unknown` because a refusal is untrusted JSON: only text at the documented places is used.
function reason(reply: unknown, key: string): string | undefined {
	const parsed = refusal.safeParse(reply);
	if (!parsed.success) return undefined;
	const { message, details } = parsed.data;
	const parts = Object.entries(details?.messages ?? {})
		.sort(([a], [b]) => Number(b === 'warning') - Number(a === 'warning'))
		.flatMap(([, part]) => part.message);
	const said = [...new Set([message, ...parts])]
		.filter((text) => text?.trim())
		.join(' ');
	// The patterns take long on a long text. A word cut in half here goes too,
	// since half of an address would no longer look like one.
	let shown =
		said.length > 1000 ? said.slice(0, 1000).replace(/\S+$/, '') : said;
	shown = shown.replaceAll(key, '[redacted]');
	for (const pattern of PRIVATE) shown = shown.replace(pattern, '[redacted]');
	return shown.replace(/\s+/g, ' ').trim().slice(0, 140) || undefined;
}

// Request schemas validate each operation before serialization. Only named
// path tokens are substituted. Remaining inputs are query fields or the body.
// The transport cannot know which response schema applies. Keep the result
// unknown until the endpoint selected by the caller validates it.
export async function send(
	key: string,
	route: Route,
	args: object,
): Promise<unknown> {
	const { method, path, riskLevel } = route;
	const headers: Record<string, string> = {
		Accept: 'application/json',
		'User-Agent': 'Corsair SDK (https://corsair.dev)',
	};
	const used = new Set<string>();
	const url = new URL(
		origin +
			path.replace(/\{([A-Za-z0-9_-]+)\}/g, (_, field: string) => {
				used.add(field);
				return segment(scalar.parse(Reflect.get(args, field)));
			}),
	);
	if (url.origin !== new URL(origin).origin || url.href.includes('{'))
		throw new Error('Invalid Manychat destination');
	for (const [field, val] of Object.entries(args)) {
		if (used.has(field) || val === undefined || field === 'body') continue;
		const items = Array.isArray(val) ? val : [val];
		for (const item of items)
			url.searchParams.append(field, String(scalar.parse(item)));
	}
	const payload = 'body' in args ? args.body : undefined;
	let body: string | undefined;
	if (payload !== undefined) {
		headers['Content-Type'] = 'application/json';
		body = JSON.stringify(payload);
	}
	headers.Authorization = 'Bearer ' + key;
	// A failed mutation can already have taken effect. Retry only short read throttles.
	for (let attempt = 0; ; attempt++) {
		let response: Response;
		try {
			response = await fetch(url.toString(), {
				method,
				headers,
				body,
				credentials: 'omit',
				redirect: 'manual',
				signal: AbortSignal.timeout(30000),
			});
		} catch {
			throw failure(
				route,
				504,
				'Manychat did not answer.' +
					(riskLevel === 'read' ? '' : ' Verify the result before retrying.'),
			);
		}
		const retryAfter = delay(response);
		if (!response.ok || !route.status.includes(response.status)) {
			if (
				response.status === 429 &&
				riskLevel === 'read' &&
				attempt === 0 &&
				retryAfter !== undefined &&
				retryAfter <= 2000
			) {
				await response.body?.cancel().catch(() => undefined);
				await new Promise((resolve) => setTimeout(resolve, retryAfter));
				continue;
			}
			const why = REFUSED.has(response.status)
				? await read(response, 64 * 1024)
						.then((text) => reason(JSON.parse(text), key))
						.catch(() => undefined)
				: undefined;
			if (!response.bodyUsed)
				await response.body?.cancel().catch(() => undefined);
			throw failure(
				route,
				response.status,
				`Manychat request failed (${response.status})` +
					(why ? `: ${why}` : '.') +
					// A refused change did not happen. Any other failure may hide one that did.
					(riskLevel === 'read' || REFUSED.has(response.status)
						? ''
						: ' Verify the result before retrying.'),
				retryAfter,
			);
		}
		let result: unknown;
		try {
			// JSON is untrusted until validated by the operation's response schema.
			// An empty body ends here too: it doesn't confirm anything.
			result = JSON.parse(await read(response), exactId);
		} catch {
			result = undefined;
		}
		const { data: envelope } = z
			.object({ status: z.enum(['success', 'error']) })
			.safeParse(result);
		if (envelope?.status === 'success') return result;
		// Manychat can refuse a request in a 200.
		if (envelope)
			throw failure(
				route,
				422,
				`Manychat refused the request: ${reason(result, key) ?? 'it gave no reason.'}`,
			);
		throw failure(
			route,
			502,
			'Invalid Manychat response.' +
				(riskLevel === 'read' ? '' : ' Verify the result before retrying.'),
		);
	}
}
