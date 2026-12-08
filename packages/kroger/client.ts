import type { ApiRequestOptions, OpenAPIConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';

const root = 'https://api.kroger.com/v1';
const rateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: { retryAfter: 'Retry-After' },
};

function config(authorization: string): OpenAPIConfig {
	return {
		BASE: root,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		ENCODE_PATH: encodeURIComponent,
		TIMEOUT: 30_000,
		HEADERS: { Authorization: authorization, Accept: 'application/json' },
	};
}

function reasonFrom(body: unknown): { code?: string; reason?: string } {
	if (typeof body !== 'object' || body === null) return {};
	const details: unknown = Reflect.get(body, 'errors');
	if (typeof details === 'object' && details !== null) {
		const code: unknown = Reflect.get(details, 'code');
		const reason: unknown = Reflect.get(details, 'reason');
		return {
			code: typeof code === 'string' ? code : undefined,
			reason: typeof reason === 'string' ? reason : undefined,
		};
	}
	const code: unknown = Reflect.get(body, 'error');
	const reason: unknown =
		Reflect.get(body, 'error_description') ?? Reflect.get(body, 'message');
	return {
		code: typeof code === 'string' ? code : undefined,
		reason: typeof reason === 'string' ? reason : undefined,
	};
}

function scrub(
	value: string | undefined,
	request: ApiRequestOptions,
	credentials: readonly string[],
) {
	if (!value) return undefined;
	const requestValues: string[] = [];
	const visit = (field: unknown) => {
		if (typeof field === 'string' || typeof field === 'number') {
			const text = String(field);
			if (text.length >= 2) requestValues.push(text);
		} else if (typeof field === 'object' && field !== null) {
			Object.values(field).forEach(visit);
		}
	};
	visit([request.path, request.query, request.body]);
	const all = [...credentials, ...requestValues]
		.filter(Boolean)
		.sort((a, b) => b.length - a.length);
	return all
		.reduce((text, fragment) => text.replaceAll(fragment, '[REDACTED]'), value)
		.replace(/\s+/g, ' ')
		.slice(0, 400);
}

async function send(
	options: ApiRequestOptions,
	authorization: string,
	credentials: readonly string[],
) {
	try {
		return await request<unknown>(config(authorization), options, {
			// Resource limits reset after 24 hours. Only token acquisition retries transient 429s.
			rateLimitConfig:
				options.url === '/connect/oauth2/token'
					? { ...rateLimitConfig, maxRetries: 3 }
					: rateLimitConfig,
		});
	} catch (error) {
		if (!(error instanceof ApiError)) throw error;
		const provider = reasonFrom(error.body);
		const reason = scrub(provider.reason, options, credentials);
		const code = scrub(
			provider.code,
			{ method: options.method, url: options.url },
			credentials,
		);
		const url = root + options.url;
		throw new ApiError(
			{ method: options.method, url: options.url },
			{
				url,
				ok: false,
				status: error.status,
				statusText: error.statusText,
				body: { code, reason },
			},
			`Kroger ${error.status}: ${reason || code || error.statusText || 'request failed'}`,
			{
				retryAfter: error.retryAfter,
				rateLimitLimit: error.rateLimitLimit,
				rateLimitRemaining: error.rateLimitRemaining,
				rateLimitReset: error.rateLimitReset,
			},
		);
	}
}

export function makeKrogerRequest(
	token: string,
	options: ApiRequestOptions,
): Promise<unknown> {
	return send(options, `Bearer ${token}`, [token]);
}

export function makeKrogerTokenRequest(
	clientId: string,
	clientSecret: string,
	scope: string,
): Promise<unknown> {
	const basic = Buffer.from(`${clientId}:${clientSecret}`, 'utf8').toString(
		'base64',
	);
	const form = new URLSearchParams({ grant_type: 'client_credentials' });
	if (scope) form.set('scope', scope);
	return send(
		{
			method: 'POST',
			url: '/connect/oauth2/token',
			body: form.toString(),
			mediaType: 'application/x-www-form-urlencoded',
		},
		`Basic ${basic}`,
		[clientId, clientSecret, basic],
	);
}
