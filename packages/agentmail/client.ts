import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

/** An account lives in one region, and only that region's API knows its keys. */
export function agentMailBase(key: string): string {
	return key.startsWith('am_eu_')
		? 'https://api.agentmail.eu/v0'
		: 'https://api.agentmail.to/v0';
}

const READ_RETRIES: RateLimitConfig = {
	enabled: true,
	maxRetries: 3,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: { retryAfter: 'Retry-After' },
};
// AgentMail answers a spent daily send limit with the same 429 as a burst, so
// repeating a write by itself only makes the caller wait.
const SEND_ONCE: RateLimitConfig = { ...READ_RETRIES, maxRetries: 0 };

/** Hub shows an agent the first 200 characters of a refusal. */
const MAX_REASON = 200;

/** `unknown`: an error body is untrusted JSON, read field by field. */
function text(value: unknown): string {
	return typeof value === 'string' ? value.replace(/\s+/g, ' ').trim() : '';
}

const firstSentence = (value: string) =>
	/^.*?[.!?](?=\s|$)/.exec(value)?.[0] ?? value;

/**
 * What AgentMail says is wrong. Its `message` is often only "Forbidden" or
 * "Request validation failed": the cause is in `errors` and `fix`. Email
 * addresses and the key are left out.
 */
export function agentMailReason(
	status: number,
	// `unknown`: an error body is untrusted JSON.
	body: unknown,
	key: string,
): string {
	const { message, code, fix, errors } = (
		typeof body === 'object' && body !== null ? body : {}
	) as Record<string, unknown>;
	if ((status === 403 || status === 401) && !code) {
		return 'AgentMail does not accept this API key. It may be mistyped, revoked or expired.';
	}
	const fields = (Array.isArray(errors) ? errors : [])
		.slice(0, 3)
		.map((issue: { path?: unknown; message?: unknown } | null) => {
			const where = Array.isArray(issue?.path) ? issue.path.join('.') : '';
			const said = text(issue?.message);
			return where && said ? `${where}: ${said}` : said;
		})
		.filter(Boolean);
	const said = text(message).replace(/\.$/, '');
	const parts = fields.length
		? [fields.join('; ')]
		: [
				said && said !== 'Forbidden' ? `${said}.` : '',
				firstSentence(text(fix)),
			];
	const reason = parts.filter(Boolean).join(' ') || `AgentMail ${status}`;
	const clean = reason
		.replaceAll(key, '[key]')
		.replace(/\bam_(?:us|eu)_\w+/g, '[key]')
		.replace(/[^\s@"'<>(),;:/]+@[^\s@"'<>(),;:/]+\w/g, '[address]');
	return clean.length > MAX_REASON
		? `${clean.slice(0, MAX_REASON - 1)}…`
		: clean;
}

/** AgentMail's own name for a refusal. The bare 403 for a bad key has none. */
// `unknown`: an error body is untrusted JSON.
function refusalCode(body: unknown): string | undefined {
	const code = (body as { code?: unknown } | null | undefined)?.code;
	return typeof code === 'string' ? code : undefined;
}

/** A refusal before anything is sent. A 4xx tells core that nothing ran. */
export function notSent(operation: string, message: string): ApiError {
	return new ApiError(
		{ method: 'GET', url: operation },
		{
			url: operation,
			ok: false,
			status: 400,
			statusText: 'Bad Request',
			body: { error: { message } },
		},
		message,
	);
}

export async function sendAgentMailRequest<T>(
	key: string,
	options: ApiRequestOptions,
): Promise<T> {
	const config: OpenAPIConfig = {
		BASE: agentMailBase(key),
		VERSION: 'v0',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		TOKEN: key,
	};
	try {
		return await request<T>(config, options, {
			rateLimitConfig: options.method === 'GET' ? READ_RETRIES : SEND_ONCE,
		});
	} catch (error) {
		if (!(error instanceof ApiError)) throw error;
		// Rebuilt, since the answer can quote addresses and the request holds the
		// email. Status and Retry-After stay for core's handlers.
		const message = agentMailReason(error.status, error.body, key);
		throw new ApiError(
			{ method: options.method, url: '/' },
			{
				url: '/',
				ok: false,
				status: error.status,
				statusText: error.statusText,
				body: { error: { message, code: refusalCode(error.body) } },
			},
			message,
			{ retryAfter: error.retryAfter },
		);
	}
}
