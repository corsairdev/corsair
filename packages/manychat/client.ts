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
async function read(response: Response) {
	const limit = 16 * 1024 * 1024;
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
			throw new Error(
				'Manychat transport failed.' +
					(riskLevel === 'read' ? '' : ' Verify the result before retrying.'),
			);
		}
		const retryAfter = delay(response);
		if (!response.ok || !route.status.includes(response.status)) {
			await response.body?.cancel().catch(() => undefined);
			if (
				response.status === 429 &&
				riskLevel === 'read' &&
				attempt === 0 &&
				retryAfter !== undefined &&
				retryAfter <= 2000
			) {
				await new Promise((resolve) => setTimeout(resolve, retryAfter));
				continue;
			}
			throw new ApiError(
				{ method, url: path },
				{
					status: response.status,
					ok: false,
					statusText: 'Request failed',
					url: path,
					body: undefined,
				},
				'Manychat request failed (' +
					response.status +
					').' +
					(riskLevel === 'read' ? '' : ' Verify the result before retrying.'),
				{ retryAfter },
			);
		}
		try {
			const text = await read(response);
			if (!text.trim()) return { status: response.status };
			// JSON is untrusted until validated by the operation's response schema.
			const result: unknown = JSON.parse(text, exactId);
			if (!z.object({ status: z.literal('success') }).safeParse(result).success)
				throw new Error();
			return result;
		} catch {
			throw new Error(
				'Invalid Manychat response.' +
					(riskLevel === 'read' ? '' : ' Verify the result before retrying.'),
			);
		}
	}
}
