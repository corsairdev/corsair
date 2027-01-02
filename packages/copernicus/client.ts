import { createHash } from 'node:crypto';
import { AuthMissingError } from 'corsair/core';
import type { ApiRequestOptions } from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import { z } from 'zod';

const hosts = {
	stac: 'https://stac.dataspace.copernicus.eu/v1',
	odata: 'https://catalogue.dataspace.copernicus.eu/odata/v1',
	files: 'https://download.dataspace.copernicus.eu/odata/v1',
	traces: 'https://trace.dataspace.copernicus.eu/api/v1',
	sentinelHub: 'https://sh.dataspace.copernicus.eu',
	openeo: 'https://openeo.dataspace.copernicus.eu/openeo/1.2',
} as const;
const identity =
	'https://identity.dataspace.copernicus.eu/auth/realms/CDSE/protocol/openid-connect';

export const credentials = z.object({
	clientId: z.string().trim().min(1),
	clientSecret: z.string().trim().min(1),
});
type Credentials = z.infer<typeof credentials>;

/**
 * What the key builder hands over: a dashboard client, the token of a person who
 * signed in, or which sign-in is missing. Searches run with any of them.
 */
const keySchema = z.union([
	credentials,
	z.object({ accessToken: z.string().min(1) }),
	z.object({ signIn: z.enum(['missing', 'revoked']) }),
]);
export type CopernicusKey = z.infer<typeof keySchema> | Record<string, never>;

type QueryValue = string | number | boolean | string[] | undefined;
export type Request = {
	host: keyof typeof hosts;
	path: string;
	method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	query?: Record<string, QueryValue>;
	body?: object;
	/** Exact JSON to send for `body`, when number formatting matters. Secrets are still read from `body`. */
	json?: string;
	/** Runs without an account. */
	public?: true;
	/** Returns the bytes and media type instead of JSON. */
	binary?: { accept?: string };
	/** Returns this response header instead of the body. */
	header?: string;
	timeout?: number;
};

const secretFields = new Set([
	'accessKey',
	'secretAccessKey',
	'NotificationEpPassword',
]);

/**
 * Batch tasks repeat the request they were created with, storage keys included.
 * Takes `unknown` because it walks a provider reply before a schema has checked it.
 */
export function withoutSecrets(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(withoutSecrets);
	if (value && typeof value === 'object')
		return Object.fromEntries(
			Object.entries(value)
				.filter(([key]) => !secretFields.has(key))
				.map(([key, item]) => [key, withoutSecrets(item)]),
		);
	return value;
}

// `unknown` because it recurses through every value of a request body, whatever its type.
function secretsIn(value: unknown): string[] {
	if (!value || typeof value !== 'object') return [];
	return Object.entries(value).flatMap(([key, item]) =>
		secretFields.has(key) && typeof item === 'string'
			? [item]
			: secretsIn(item),
	);
}

const text = z.string().min(1);
// Each service has its own error shape. `invalidValue` and similar echoes are left out on purpose.
const failureSchema = z.union([
	z
		.object({
			error: z.object({
				code: text.optional(),
				message: text.optional(),
				errors: z
					.array(
						z.object({
							parameter: text.optional(),
							violation: text.optional(),
						}),
					)
					.optional(),
			}),
		})
		.transform(({ error }) => ({
			code: error.code,
			reason: [
				error.message,
				...(error.errors ?? []).map((item) =>
					[item.parameter, item.violation].filter(Boolean).join(' '),
				),
			]
				.filter(Boolean)
				.join('. '),
		})),
	z
		.object({ error: text, error_description: text.optional() })
		.transform((body) => ({
			code: body.error,
			reason: body.error_description,
		})),
	z
		.object({ detail: z.object({ message: text }) })
		.transform((body) => ({ code: undefined, reason: body.detail.message })),
	z
		.object({
			detail: z.array(
				z.object({
					loc: z.array(z.union([z.string(), z.number()])).optional(),
					msg: text,
				}),
			),
		})
		.transform((body) => ({
			code: undefined,
			reason: body.detail
				.map((item) => `${item.loc?.join('.') ?? ''} ${item.msg}`.trim())
				.join('. '),
		})),
	z
		.object({ detail: text })
		.transform((body) => ({ code: undefined, reason: body.detail })),
	z
		.object({
			code: z.union([z.string(), z.number()]).optional(),
			message: text.optional(),
			description: text.optional(),
		})
		.transform((body) => ({
			code: body.code === undefined ? undefined : String(body.code),
			reason: body.message ?? body.description,
		})),
]);

function describe(
	error: ApiError,
	options: ApiRequestOptions,
	origin: string,
	secrets: string[],
	retryAfter: number | undefined,
) {
	const parsed = failureSchema.safeParse(error.body);
	const { code, reason } = parsed.success
		? parsed.data
		: { code: undefined, reason: undefined };
	const clean = secrets
		.filter(Boolean)
		.reduce((all, secret) => all.replaceAll(secret, '[REDACTED]'), reason ?? '')
		.slice(0, 600);
	const hint =
		code === 'COMMON_INSUFFICIENT_PERMISSIONS'
			? ' The Copernicus account type may not include this API.'
			: '';
	// Rebuilt because the original carries the request, which can hold storage keys.
	return new ApiError(
		{ method: options.method, url: options.url },
		{
			url: origin + options.url,
			ok: false,
			status: error.status,
			statusText: error.statusText,
			body: { code, reason: clean },
		},
		`Copernicus ${error.status}: ${clean || error.statusText || 'request failed'}${hint}`,
		{ retryAfter },
	);
}

const longestWait = 10_000;
const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));

// Returns `unknown`: a reply is untrusted until the operation's output schema has parsed it.
async function call(
	origin: string,
	options: ApiRequestOptions,
	headers: Record<string, string>,
	secrets: string[],
	timeout = 30_000,
): Promise<unknown> {
	// Sentinel Hub states Retry-After in milliseconds. Core reads seconds and would wait 1,000 times too long.
	const milliseconds = origin === hosts.sentinelHub;
	for (let attempt = 0; ; attempt++) {
		try {
			return await request<unknown>(
				{
					BASE: origin,
					VERSION: '1',
					WITH_CREDENTIALS: false,
					CREDENTIALS: 'omit',
					TIMEOUT: timeout,
					HEADERS: headers,
				},
				options,
				milliseconds
					? {
							rateLimitConfig: {
								enabled: true,
								maxRetries: 0,
								initialRetryDelay: 1000,
								backoffMultiplier: 2,
								headerNames: { retryAfter: 'Retry-After' },
							},
						}
					: undefined,
			);
		} catch (error) {
			if (!(error instanceof ApiError)) throw error;
			const retryAfter =
				milliseconds && error.retryAfter !== undefined
					? error.retryAfter / 1000
					: error.retryAfter;
			if (
				milliseconds &&
				error.status === 429 &&
				attempt < 2 &&
				retryAfter !== undefined &&
				retryAfter <= longestWait
			) {
				await wait(retryAfter);
				continue;
			}
			throw describe(error, options, origin, secrets, retryAfter);
		}
	}
}

const tokenSchema = z.object({
	access_token: z.string().min(1),
	expires_in: z.number().positive(),
});
type Token = { value: string; expires: number };
const tokens = new Map<string, Promise<Token>>();

async function exchange(app: Credentials): Promise<Token> {
	const started = Date.now();
	const answer = await call(
		identity,
		{
			method: 'POST',
			url: '/token',
			mediaType: 'application/x-www-form-urlencoded',
			// openEO refuses a token without the openid scope.
			body: new URLSearchParams({
				grant_type: 'client_credentials',
				client_id: app.clientId,
				client_secret: app.clientSecret,
				scope: 'openid',
			}).toString(),
		},
		{ Accept: 'application/json' },
		[app.clientSecret, app.clientId],
	);
	const parsed = tokenSchema.safeParse(answer);
	if (!parsed.success)
		throw new Error('Copernicus sent an unexpected token response.');
	return {
		value: parsed.data.access_token,
		expires: started + parsed.data.expires_in * 1000 - 60_000,
	};
}

// Token requests are rate limited, so concurrent calls for one client share an exchange.
async function accessToken(app: Credentials, refused?: string) {
	const id = createHash('sha256')
		.update(JSON.stringify([app.clientId, app.clientSecret]))
		.digest('hex');
	const current = tokens.get(id);
	if (current) {
		const token = await current;
		if (token.expires > Date.now() && token.value !== refused)
			return token.value;
		if (tokens.get(id) === current) tokens.delete(id);
	}
	let pending = tokens.get(id);
	if (!pending) {
		const oldest = tokens.keys().next().value;
		if (tokens.size >= 128 && oldest) tokens.delete(oldest);
		pending = exchange(app);
		tokens.set(id, pending);
	}
	try {
		return (await pending).value;
	} catch (error) {
		if (tokens.get(id) === pending) tokens.delete(id);
		throw error;
	}
}

function readKey(key: string) {
	let parsed: z.infer<typeof keySchema> | undefined;
	try {
		parsed = keySchema.parse(JSON.parse(key));
	} catch {
		throw new AuthMissingError('copernicus', 'api_key');
	}
	if ('signIn' in parsed)
		throw new AuthMissingError(
			'copernicus',
			'managed',
			undefined,
			parsed.signIn === 'revoked'
				? { connectUrl: null, tenantId: null, reason: 'revoked' }
				: undefined,
		);
	return parsed;
}

// Core hands back geo+json and schema+json bodies as text. `unknown` in and out, as nothing has checked them yet.
function decode(wire: Request, answer: unknown): unknown {
	if (typeof answer !== 'string' || wire.binary || wire.header) return answer;
	try {
		return JSON.parse(answer);
	} catch {
		return answer;
	}
}

// `unknown` is what a catch clause gives.
const refusedToken = (error: unknown) =>
	error instanceof ApiError &&
	(error.status === 401 ||
		(error.status === 403 && error.body?.code === 'TokenInvalid'));

/**
 * `renew` gets a new token for a person who signed in. The operation's schema
 * parses the reply, so its type stays open here.
 */
export async function send(
	key: string,
	wire: Request,
	renew?: () => Promise<string>,
): Promise<unknown> {
	const method = wire.method ?? 'GET';
	const options: ApiRequestOptions = {
		method,
		url: wire.path,
		query: wire.query,
		// A Blob goes out as it is. Core would run a string through JSON.stringify again.
		body: wire.json
			? new Blob([wire.json], { type: 'application/json' })
			: wire.body,
		...(wire.body && !wire.json ? { mediaType: 'application/json' } : {}),
		...(wire.binary ? { responseType: 'binary' as const } : {}),
		...(wire.header ? { responseHeader: wire.header } : {}),
	};
	// Searches answer in application/geo+json and Sentinel Hub refuses a request that only accepts plain JSON.
	const headers = {
		Accept:
			wire.binary?.accept ??
			(wire.binary ? '*/*' : 'application/json, */*;q=0.5'),
	};
	const origin = hosts[wire.host];
	const secrets = secretsIn(wire.body);
	if (wire.public)
		return decode(
			wire,
			await call(origin, options, headers, secrets, wire.timeout),
		);

	const access = readKey(key);
	const app = 'accessToken' in access ? undefined : access;
	const run = (token: string) =>
		call(
			origin,
			options,
			{
				...headers,
				Authorization: `Bearer ${wire.host === 'openeo' ? 'oidc/CDSE/' : ''}${token}`,
			},
			[...secrets, token, ...(app ? [app.clientSecret] : [])],
			wire.timeout,
		);
	const token =
		'accessToken' in access ? access.accessToken : await accessToken(access);
	try {
		return decode(wire, await run(token));
	} catch (error) {
		// Copernicus refused the token before running anything, so a write is safe to send again.
		if (!refusedToken(error)) throw error;
		if (app) return decode(wire, await run(await accessToken(app, token)));
		if (!renew) throw error;
		return decode(wire, await run(await renew()));
	}
}
