import { ApiError } from 'corsair/http';
import { z } from 'zod';

const origin = 'https://api.oneflow.com/v1';
export type Route = {
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	path: string;
	status: readonly number[];
	riskLevel: 'read' | 'write' | 'destructive';
	description: string;
	asUser?: boolean;
};
type QueryValue = string | number | boolean;
const scalar = z.union([z.string(), z.number(), z.boolean()]);
function segment(value: QueryValue) {
	const s = String(value);
	if (!s.trim() || s === '.' || s === '..' || /[\\/?#%\u0000-\u001F]/.test(s))
		throw new Error('Invalid Oneflow path parameter');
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
		throw new Error('Invalid Oneflow destination');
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
	const account = z
		.object({ key: z.string(), email: z.string() })
		.parse(JSON.parse(key));
	headers['X-Oneflow-Api-Token'] = account.key;
	if ('asUser' in route && route.asUser)
		headers['X-Oneflow-User-Email'] = account.email;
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
				'Oneflow transport failed.' +
					(riskLevel === 'read' ? '' : ' Verify the result before retrying.'),
			);
		}
		// Never forward the account token to a file host. Only an explicit
		// download request can surface the provider's short-lived HTTPS URL.
		if (
			response.status === 302 &&
			route.status.includes(302) &&
			Reflect.get(args, 'download') === true
		) {
			await response.body?.cancel().catch(() => undefined);
			const location = response.headers.get('location');
			if (location && URL.canParse(location)) {
				const target = new URL(location);
				if (
					target.protocol === 'https:' &&
					!target.username &&
					!target.password
				)
					return { downloadUrl: target.href };
			}
			throw new Error('Invalid Oneflow download location');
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
				'Oneflow request failed (' +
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
			const result: unknown = JSON.parse(text);

			return result;
		} catch {
			throw new Error(
				'Invalid Oneflow response.' +
					(riskLevel === 'read' ? '' : ' Verify the result before retrying.'),
			);
		}
	}
}
