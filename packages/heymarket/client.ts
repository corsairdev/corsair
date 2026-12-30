import { createHmac } from 'node:crypto';
import { setTimeout as delay } from 'node:timers/promises';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import type { HeymarketContext } from './index';
import { cleanVendorOutput, errorRedactor } from './privacy';

const credentialsSchema = z.object({
	key: z.string().min(1),
	secretId: z.string().min(1).optional(),
});

function encode(value: object) {
	return Buffer.from(JSON.stringify(value)).toString('base64url');
}

function bearer(key: string, secretId: string | undefined) {
	if (!secretId) {
		if (!/^[\x21-\x7e]+$/.test(key))
			throw new Error('Invalid Heymarket API key.');
		return key;
	}
	const message = `${encode({ alg: 'HS256', typ: 'JWT' })}.${encode({
		iss: secretId,
		iat: Math.floor(Date.now() / 1_000),
	})}`;
	// https://developers.heymarket.com/authentication#generate-a-signed-jwt
	const signature = createHmac('sha256', `${secretId}||${key}`)
		.update(message)
		.digest('base64url');
	return `${message}.${signature}`;
}

function record(value: unknown) {
	// Vendor error bodies may be scalar, arrays, or nested objects.
	return value && typeof value === 'object' && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: {};
}

function waitFor(response: Response, attempt: number) {
	const value = response.headers.get('Retry-After');
	if (!value) return 1_000 * 2 ** attempt;
	const seconds = Number(value);
	const wait = Number.isFinite(seconds)
		? seconds * 1_000
		: Date.parse(value) - Date.now();
	return Number.isFinite(wait) ? Math.max(0, wait) : undefined;
}

type HeymarketRequest = {
	method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
	path: string;
	query: URLSearchParams;
	body: unknown;
	sent: Record<string, unknown>;
	read: boolean;
	countText?: true;
};

export async function requestHeymarket(
	ctx: HeymarketContext,
	request: HeymarketRequest,
) {
	const credentials = credentialsSchema.safeParse(JSON.parse(ctx.key));
	if (!credentials.success) throw new Error('Invalid Heymarket credentials.');
	const { key, secretId } = credentials.data;
	const { method, path, query, body, sent, read } = request;
	const url = new URL(path, 'https://api.heymarket.com');
	url.search = query.toString();
	const headers = new Headers({ Accept: 'application/json' });
	if (body !== undefined) headers.set('Content-Type', 'application/json');
	let response: Response;
	let token = '';
	let waited = 0;
	for (let attempt = 0; ; attempt++) {
		token = bearer(key, secretId);
		headers.set('Authorization', `Bearer ${token}`);
		try {
			response = await fetch(url, {
				method,
				headers,
				redirect: 'manual',
				signal: AbortSignal.timeout(30_000),
				body: body === undefined ? undefined : JSON.stringify(body),
			});
		} catch {
			throw new Error('Could not reach the Heymarket API.');
		}
		if (
			attempt >= 3 ||
			(response.status !== 429 && !(read && response.status >= 500))
		)
			break;
		const wait = waitFor(response, attempt);
		if (wait === undefined || waited + wait > 20_000) break;
		await response.body?.cancel().catch(() => undefined);
		await delay(wait);
		waited += wait;
	}

	const raw = await response.text().catch(() => undefined);
	const scrub = errorRedactor(secretId ? [key, secretId, token] : [key], sent);
	let data: unknown;
	if (raw?.trim()) {
		try {
			const text = raw.trim();
			// The count contract returns a string, even when the body contains bare digits.
			data =
				response.ok && request.countText && /^\d+$/.test(text)
					? text
					: JSON.parse(raw);
		} catch {
			data = response.ok ? scrub(raw) : raw;
		}
	}
	if (response.ok) {
		return {
			status: response.status,
			value: cleanVendorOutput(data),
			unreadable: raw === undefined,
		};
	}
	const text = (value: unknown) =>
		typeof value === 'string' ? scrub(value).slice(0, 4_096) : undefined;
	const details = record(data);
	const error = record(details.error);
	const code = text(error.code) ?? text(details.code);
	const message =
		text(error.message) ??
		text(details.error_description) ??
		text(details.message) ??
		text(details.error) ??
		text(data);
	const nested = Array.isArray(details.errors)
		? details.errors.slice(0, 20).map((item: unknown) => {
				const row = record(item);
				return text(row.message) ?? text(row.error) ?? text(item);
			})
		: [];
	const requestId = response.headers.get('X-Request-Id');
	const correlation =
		requestId && z.uuid().safeParse(requestId).success
			? text(requestId)
			: undefined;
	const reason = [
		code,
		message,
		...nested,
		correlation ? `Request ID ${correlation}` : undefined,
	]
		.filter(Boolean)
		.join('. ');
	throw new ApiError(
		{ method, url: 'Heymarket API' },
		{
			status: response.status,
			statusText: '',
			ok: false,
			url: url.origin,
			body: {
				error: { code, message },
				requestId: correlation,
				errors: nested,
			},
		},
		`Heymarket HTTP ${response.status}${reason ? `: ${reason}` : ''}`,
		{
			retryAfter: response.headers.has('Retry-After')
				? (waitFor(response, 0) ?? 0) / 1_000
				: undefined,
		},
	);
}
