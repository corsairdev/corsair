import { createHash, createHmac, randomBytes } from 'node:crypto';
import { AuthMissingError } from 'corsair/core';
import type { ApiRequestOptions, OpenAPIConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import { z } from 'zod';

export const SMUGMUG_API_BASE = 'https://api.smugmug.com';
export const SMUGMUG_UPLOAD_BASE = 'https://upload.smugmug.com';

export const SmugMugCredentialsSchema = z
	.object({
		consumerKey: z.string().min(1),
		consumerSecret: z.string().min(1),
		accessToken: z.string().min(1),
		accessTokenSecret: z.string().min(1),
	})
	.strict();

export type SmugMugCredentials = z.infer<typeof SmugMugCredentialsSchema>;

/** The API key alone reads what is public. The other three sign for the person's own account. */
const StoredCredentialsSchema = z.union([
	SmugMugCredentialsSchema,
	z.object({ consumerKey: z.string().min(1) }).strict(),
]);
export type StoredSmugMugCredentials = z.infer<typeof StoredCredentialsSchema>;

const signsIn = (
	credentials: StoredSmugMugCredentials,
): credentials is SmugMugCredentials => 'accessToken' in credentials;
export type SmugMugMethod = 'GET' | 'POST' | 'PATCH' | 'DELETE';
export type SmugMugQueryValue =
	| string
	| number
	| boolean
	| (string | number | boolean)[];

export type SmugMugRequestOptions = {
	method: SmugMugMethod;
	path: string;
	query?: Record<string, SmugMugQueryValue>;
	body?: Record<string, string | number | boolean | string[]>;
	base?: string;
	headers?: Record<string, string>;
	contentType?: string;
	timeoutMs?: number;
	/** The read is about the signed-in person, so an API key alone can't answer it. */
	account?: boolean;
};

/** RFC 3986 encoding is required for OAuth 1.0a's normalized parameter string. */
export function oauthEncode(value: string): string {
	return encodeURIComponent(value).replace(
		/[!'()*]/g,
		(char) => `%${char.charCodeAt(0).toString(16).toUpperCase()}`,
	);
}

export function createOAuthAuthorization(
	method: SmugMugMethod,
	url: string,
	query: Record<string, SmugMugQueryValue>,
	credentials: SmugMugCredentials,
	now = Date.now(),
	nonce = randomBytes(16).toString('hex'),
): string {
	const oauth: Record<string, string> = {
		oauth_consumer_key: credentials.consumerKey,
		oauth_nonce: nonce,
		oauth_signature_method: 'HMAC-SHA1',
		oauth_timestamp: String(Math.floor(now / 1000)),
		oauth_token: credentials.accessToken,
		oauth_version: '1.0',
	};
	const queryParams = Object.entries(query).flatMap(([key, value]) =>
		Array.isArray(value)
			? value.map((item) => [key, String(item)] as const)
			: [[key, String(value)] as const],
	);
	const baseUrl = new URL(url);
	const params = [
		...baseUrl.searchParams,
		...queryParams,
		...Object.entries(oauth),
	]
		.map(
			([key, value]) => [oauthEncode(key), oauthEncode(String(value))] as const,
		)
		.sort(([keyA, valueA], [keyB, valueB]) =>
			keyA === keyB
				? valueA < valueB
					? -1
					: valueA > valueB
						? 1
						: 0
				: keyA < keyB
					? -1
					: 1,
		)
		.map(([key, value]) => `${key}=${value}`)
		.join('&');
	const normalizedUrl = `${baseUrl.protocol}//${baseUrl.host}${baseUrl.pathname}`;
	const signatureBase = [
		method,
		oauthEncode(normalizedUrl),
		oauthEncode(params),
	].join('&');
	const signingKey = `${oauthEncode(credentials.consumerSecret)}&${oauthEncode(credentials.accessTokenSecret)}`;
	oauth.oauth_signature = createHmac('sha1', signingKey)
		.update(signatureBase)
		.digest('base64');
	return `OAuth ${Object.entries(oauth)
		.map(([key, value]) => `${oauthEncode(key)}="${oauthEncode(value)}"`)
		.join(', ')}`;
}

export function parseSmugMugCredentials(
	value: string,
): StoredSmugMugCredentials {
	if (!value) throw new AuthMissingError('smugmug', 'api_key');
	try {
		return StoredCredentialsSchema.parse(JSON.parse(value));
	} catch {
		throw new AuthMissingError(
			'smugmug',
			'api_key',
			'Enter the SmugMug API key. For your own galleries, add the API secret, the access token and the access token secret.',
		);
	}
}

function accountCredentials(value: string): SmugMugCredentials {
	const credentials = parseSmugMugCredentials(value);
	if (signsIn(credentials)) return credentials;
	throw new AuthMissingError(
		'smugmug',
		'access_token',
		'An API key alone only reads public galleries. Add the API secret, the access token and the access token secret from SmugMug.',
	);
}

const OAUTH_PROBLEMS: Record<string, string> = {
	token_rejected: 'the access token is wrong or was revoked',
	token_revoked: 'the access token was revoked',
	signature_invalid: 'the API secret or the access token secret is wrong',
	consumer_key_unknown: 'the API key is wrong',
	consumer_key_rejected: 'the API key is wrong or not approved yet',
	permission_denied: "the access token doesn't allow this",
};

/** Which of the four values SmugMug refused. Nothing else of its reply is repeated, as that can hold the person's data. */
function refusedValue(error: ApiError): string | undefined {
	// `unknown` because the reply comes from outside; it is used only as a string.
	const message: unknown =
		error.body && typeof error.body === 'object' && 'Message' in error.body
			? error.body.Message
			: undefined;
	if (typeof message !== 'string') return undefined;
	if (message === 'Invalid API key') return OAUTH_PROBLEMS.consumer_key_unknown;
	const code = /oauth_problem=([a-z_]+)/.exec(message)?.[1];
	return code ? OAUTH_PROBLEMS[code] : undefined;
}

/** A private gallery can be the reason, when the connection is an API key alone. */
const nothingThere = (signed: boolean) =>
	signed
		? 'SmugMug found nothing there. Check the id, name or address.'
		: 'SmugMug found nothing there. Check the id, name or address. This connection has only an API key, which sees public galleries. For private ones, add the API secret, the access token and its secret.';

/** For a read that SmugMug answers with 200 and no record, such as a lookup of a wrong address. */
export function nothingFound(credentialValue: string): ApiError {
	const said = nothingThere(signsIn(parseSmugMugCredentials(credentialValue)));
	return new ApiError(
		{ method: 'GET', url: '/' },
		{
			url: '/',
			ok: false,
			status: 404,
			statusText: '',
			body: { message: said },
		},
		said,
	);
}

function safeError(error: ApiError, signed: boolean): ApiError {
	const refused = refusedValue(error);
	const said =
		error.status === 404
			? nothingThere(signed)
			: `SmugMug request failed with HTTP ${error.status}${refused ? `: ${refused}` : ''}`;
	return new ApiError(
		{ method: error.request.method, url: '/' },
		{
			url: '/',
			ok: false,
			status: error.status,
			statusText: '',
			body: { message: said },
		},
		said,
		{
			retryAfter: error.retryAfter,
			rateLimitReset: error.rateLimitReset,
			rateLimitRemaining: error.rateLimitRemaining,
			rateLimitLimit: error.rateLimitLimit,
		},
	);
}

/**
 * Sends one API v2 request. Provider JSON is self-describing and varies by
 * resource, so callers validate its envelope and dynamic JSON data with Zod.
 */
/** Returns `unknown` because each resource has a different documented payload. */
export async function makeSmugMugRequest(
	credentialValue: string,
	options: SmugMugRequestOptions,
): Promise<unknown> {
	const credentials =
		options.method === 'GET' && !options.account
			? parseSmugMugCredentials(credentialValue)
			: accountCredentials(credentialValue);
	const base = options.base ?? SMUGMUG_API_BASE;
	const path = options.path;
	const url = `${base}${path}`;
	const signed = signsIn(credentials);
	const query = signed
		? (options.query ?? {})
		: { ...options.query, APIKey: credentials.consumerKey };
	const headers = async (): Promise<Record<string, string>> => ({
		Accept: 'application/json',
		...(signed
			? {
					Authorization: createOAuthAuthorization(
						options.method,
						url,
						query,
						credentials,
					),
				}
			: {}),
		...options.headers,
	});
	const config = {
		BASE: base,
		VERSION: 'v2',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		ENCODE_PATH: (value: string) => value,
		TIMEOUT: Math.ceil(options.timeoutMs ?? 20_000),
		HEADERS: headers,
	} satisfies OpenAPIConfig;
	const requestOptions: ApiRequestOptions = {
		method: options.method,
		url: path,
		...(options.method === 'DELETE' ? { requireJsonResponse: true } : {}),
		query,
		body: options.body,
		mediaType: options.body
			? (options.contentType ?? 'application/json')
			: undefined,
	};
	try {
		// `unknown` because SmugMug responses vary by endpoint and are untrusted
		// until each endpoint validates its documented envelope with Zod.
		return await request<unknown>(config, requestOptions);
	} catch (error: unknown) {
		// `unknown` because a thrown JavaScript value has no guaranteed shape.
		if (error instanceof ApiError) throw safeError(error, signed);
		throw error;
	}
}

/** Returns `unknown` because the provider's separate upload response is parsed by Zod. */
export async function makeSmugMugUpload(
	credentialValue: string,
	input: {
		fileBase64: string;
		contentType: string;
		fileName: string;
		albumUri: string;
		title?: string;
		caption?: string;
		keywords?: string[];
		hidden?: boolean;
	},
): Promise<unknown> {
	const bytes = Buffer.from(input.fileBase64, 'base64');
	const md5 = createHash('md5').update(bytes).digest('base64');
	const headers: Record<string, string> = {
		'Content-Length': String(bytes.byteLength),
		'Content-MD5': md5,
		'Content-Type': input.contentType,
		'X-Smug-AlbumUri': input.albumUri,
		'X-Smug-FileName': input.fileName,
		'X-Smug-ResponseType': 'JSON',
		'X-Smug-Version': 'v2',
	};
	if (input.title !== undefined) headers['X-Smug-Title'] = input.title;
	if (input.caption !== undefined) headers['X-Smug-Caption'] = input.caption;
	if (input.keywords !== undefined)
		headers['X-Smug-Keywords'] = input.keywords.join(';');
	if (input.hidden !== undefined)
		headers['X-Smug-Hidden'] = String(input.hidden);
	const credentials = accountCredentials(credentialValue);
	const url = `${SMUGMUG_UPLOAD_BASE}/`;
	const authorization = () =>
		createOAuthAuthorization('POST', url, {}, credentials);
	try {
		// `unknown` because the upload endpoint returns a separate documented JSON
		// shape that the upload output schema validates in its endpoint handler.
		return await request<unknown>(
			{
				BASE: SMUGMUG_UPLOAD_BASE,
				VERSION: 'v2',
				WITH_CREDENTIALS: false,
				CREDENTIALS: 'omit',
				TIMEOUT: 180_000,
				HEADERS: async () => ({
					Accept: 'application/json',
					Authorization: authorization(),
				}),
			},
			{
				method: 'POST',
				url: '/',
				body: new Blob([bytes], { type: input.contentType }),
				headers,
				mediaType: input.contentType,
			},
		);
	} catch (error: unknown) {
		// `unknown` because a thrown JavaScript value has no guaranteed shape.
		if (error instanceof ApiError) throw safeError(error, true);
		throw error;
	}
}
