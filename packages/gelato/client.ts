import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';

export async function storedValue(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return (await get()) || undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

export type Request = {
	method: 'GET' | 'POST' | 'DELETE' | 'PUT' | 'PATCH';
	path: string;
	query?: object;
	body?: object;
};
const productApi = 'https://product.gelatoapis.com/v3';
function headersFor(key: string) {
	if (!key || /[^\x21-\x7e]/.test(key))
		throw new AuthMissingError('gelato', 'api_key');
	return new Headers({ Accept: 'application/json', 'X-API-KEY': '' + key });
}

function retryAfter(response: Response) {
	const value = response.headers.get('Retry-After');
	if (!value) return undefined;
	const ms = Number.isFinite(Number(value))
		? Number(value) * 1000
		: Date.parse(value) - Date.now();
	return Number.isFinite(ms) ? Math.max(0, ms) : undefined;
}

// Decoding only removes the wire encoding. The selected endpoint validates the result.
async function decode(response: Response): Promise<unknown> {
	if (!response.body) return;
	const reader = response.body.getReader();
	const parts: Uint8Array[] = [];
	let size = 0;
	try {
		while (true) {
			const { value, done } = await reader.read();
			if (done) break;
			size += value.length;
			if (size > 25 * 1024 * 1024) {
				await reader.cancel();
				throw new Error('Response too large');
			}
			parts.push(value);
		}
		const text = Buffer.concat(parts).toString('utf8');
		return text.trim() ? JSON.parse(text) : undefined;
	} finally {
		reader.releaseLock();
	}
}

// Only expose recognized reasons. Provider text can include customer records
// and request credentials, even when the server reports a validation error.
// Errors need not match the success schema. Narrow the body before reading vendor fields.
export function reason(body: unknown, key: string, status: number) {
	const envelope = z
		.object({
			message: z.string().optional(),
			error: z.string().optional(),
			title: z.string().optional(),
			meta: z.object({ message: z.string().optional() }).optional(),
		})
		.safeParse(body);
	const data = envelope.data;
	const message =
		data?.meta?.message ?? data?.message ?? data?.title ?? data?.error ?? '';
	const known = [
		'Unauthorized',
		'Forbidden',
		'Not Found',
		'Too Many Requests',
		'Invalid API key',
		'Invalid request',
		'Bad Request',
		'Validation failed',
		'Rate limit exceeded',
		'Internal Server Error',
	];
	if (
		message.length <= 128 &&
		known.includes(message) &&
		(!key || !message.includes(key))
	)
		return message;
	return (
		(
			{
				400: 'Invalid request',
				401: 'Authentication failed',
				403: 'Access denied',
				404: 'Resource not found',
				409: 'Conflict',
				422: 'Validation failed',
				429: 'Rate limit exceeded',
			} as Record<number, string>
		)[status] ?? 'Request failed'
	);
}

export async function send(
	key: string,
	id: string,
	request: Request,
): Promise<unknown> {
	const { path, method, query, body } = request;
	const origin = /^\/(orders|artwork-checks)/.test(path)
		? 'https://order.gelatoapis.com/v4'
		: path === '/shipment-methods'
			? 'https://shipment.gelatoapis.com/v1'
			: /^\/(stores|templates)\//.test(path + '/')
				? 'https://ecommerce.gelatoapis.com/v1'
				: productApi;
	const url = new URL(origin + path);
	if (url.origin !== new URL(origin).origin || !path.startsWith('/'))
		throw new Error('Invalid Gelato path');
	for (const [name, value] of Object.entries(query ?? {}))
		if (value !== undefined) url.searchParams.set(name, String(value));
	const headers = headersFor(key);
	if (body !== undefined) headers.set('Content-Type', 'application/json');
	let waited = 0;
	for (let attempt = 0; ; attempt++) {
		let response: Response;
		try {
			response = await fetch(url.toString(), {
				method,
				headers,
				body: body === undefined ? undefined : JSON.stringify(body),
				redirect: 'manual',
				credentials: 'omit',
				signal: AbortSignal.timeout(30000),
			});
		} catch {
			throw new Error(
				'Gelato connection failed or timed out' +
					(method === 'GET' ? '' : '. Check the outcome before retrying.'),
			);
		}
		const wait = retryAfter(response);
		const delay = wait ?? 1000 * 2 ** attempt;
		if (
			method === 'GET' &&
			response.status === 429 &&
			attempt < 3 &&
			waited + delay <= 60000
		) {
			await response.body?.cancel().catch(() => undefined);
			waited += delay;
			await new Promise((resolve) => setTimeout(resolve, delay));
			continue;
		}
		const payload = await decode(response).catch(() => undefined);
		if (response.ok) return payload;
		const status = response.status;
		const safe = reason(payload, key, status);
		throw new ApiError(
			{ url: id, method },
			{ url: id, status, statusText: safe, body: { error: safe }, ok: false },
			`Gelato ${id} (${status}): ${safe}`,
			{ retryAfter: wait },
		);
	}
}
