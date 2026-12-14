import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';

const API_BASE = 'https://api.opencagedata.com';
const TIMEOUT_MS = 60_000;

export async function tryGetStoredKey(
	getter: () => Promise<string | null | undefined>,
): Promise<string | undefined> {
	try {
		return (await getter()) ?? undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message)) {
			return undefined;
		}
		throw error;
	}
}

const STATUS_REASONS: Readonly<Record<number, string>> = {
	400: 'Invalid request',
	401: 'Unable to authenticate',
	402: 'Quota exceeded',
	403: 'Forbidden',
	404: 'Invalid API endpoint',
	405: 'Method not allowed',
	408: 'Request timeout',
	410: 'Request too long',
	426: 'Upgrade required',
	429: 'Too many requests',
	503: 'Internal server error',
};

function providerReason(
	rawBody: string,
	status: number,
	query: URLSearchParams,
	headers: Headers,
): string {
	let message: unknown;
	try {
		const body = JSON.parse(rawBody) as {
			status?: { message?: unknown };
		} | null;
		message = body?.status?.message;
	} catch {
		message = /<message>([^<]+)<\/message>/i.exec(rawBody)?.[1];
	}
	if (typeof message !== 'string' || !message.trim()) {
		return STATUS_REASONS[status] ?? `HTTP ${status}`;
	}
	let reason = message.trim();
	const sent = [
		...query.values(),
		...(headers.get('accept-language')?.split(',') ?? []),
	]
		.filter((value) => value.length > 1)
		.sort((left, right) => right.length - left.length);
	for (const value of sent) {
		reason = reason
			.replaceAll(value, '[REDACTED]')
			.replaceAll(encodeURIComponent(value), '[REDACTED]');
	}
	return reason;
}

function numericHeader(headers: Headers, name: string): number | undefined {
	const value = headers.get(name);
	return value !== null && /^\d+$/.test(value) ? Number(value) : undefined;
}

function retryDelay(headers: Headers): number | undefined {
	const value = headers.get('Retry-After');
	if (value === null) return undefined;
	if (/^\d+$/.test(value)) return Number(value) * 1000;
	const time = Date.parse(value);
	return Number.isFinite(time) ? Math.max(time - Date.now(), 0) : undefined;
}

export async function requestOpenCage(
	key: string,
	path: string,
	query: URLSearchParams,
	headers: Headers,
	format: 'json' | 'text',
	baseUrl?: string,
): Promise<unknown> {
	const ping = path === '/ping';
	if (!ping && !key) throw new AuthMissingError('opencage', 'api_key');

	const base = new URL(baseUrl?.trim() || API_BASE);
	const loopback = ['localhost', '127.0.0.1', '[::1]'].includes(base.hostname);
	if (
		(base.protocol !== 'https:' && !(base.protocol === 'http:' && loopback)) ||
		base.username ||
		base.password ||
		base.search ||
		base.hash
	) {
		throw new Error(
			'Use an HTTPS base URL without credentials, query parameters, or a fragment. Local HTTP is allowed.',
		);
	}
	const url = new URL(base.href);
	url.pathname = base.pathname.replace(/\/+$/, '') + path;
	if (!ping) query.set('key', key);
	url.search = query.toString();
	headers.set(
		'Accept',
		format === 'json'
			? 'application/json'
			: path.endsWith('/xml')
				? 'text/xml'
				: 'text/plain',
	);

	for (let attempt = 0; ; attempt += 1) {
		const response = await fetch(url, {
			method: 'GET',
			headers,
			credentials: 'omit',
			redirect: 'manual',
			signal: AbortSignal.timeout(TIMEOUT_MS),
		});
		const retryAfter = retryDelay(response.headers);
		// OpenCage uses 402 for an exhausted quota. On a per-second 429,
		// the daily X-RateLimit-Reset header is only quota metadata.
		if (
			response.status === 429 &&
			attempt < 3 &&
			(retryAfter ?? 0) <= TIMEOUT_MS
		) {
			await response.body?.cancel();
			await new Promise<void>((resolve) =>
				setTimeout(resolve, retryAfter ?? 1000 * 2 ** attempt),
			);
			continue;
		}
		const body = await response.text();
		if (!response.ok) {
			const reason = providerReason(body, response.status, query, headers);
			const reset = numericHeader(response.headers, 'X-RateLimit-Reset');
			throw new ApiError(
				{ method: 'GET', url: path },
				{
					url: base.origin + path,
					ok: false,
					status: response.status,
					statusText: reason,
					body: undefined,
				},
				`OpenCage ${response.status}: ${reason}`,
				{
					retryAfter,
					rateLimitReset: reset === undefined ? undefined : reset * 1000,
					rateLimitRemaining: numericHeader(
						response.headers,
						'X-RateLimit-Remaining',
					),
					rateLimitLimit: numericHeader(response.headers, 'X-RateLimit-Limit'),
				},
			);
		}

		if (format === 'json') {
			try {
				return JSON.parse(body) as unknown;
			} catch {
				throw new Error('OpenCage response was not valid JSON');
			}
		}
		const contentType = response.headers.get('Content-Type');
		const mediaType = contentType?.split(';', 1)[0]?.trim().toLowerCase();
		if (
			ping
				? body.trim() !== 'pong'
				: mediaType !== 'text/xml' && mediaType !== 'application/xml'
		) {
			throw new Error('OpenCage returned an unexpected text response');
		}
		return { text: body, contentType };
	}
}
