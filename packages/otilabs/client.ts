import type { ApiRequestOptions, OpenAPIConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import type { ZodType } from 'zod';
import { z } from 'zod';

export const OTILABS_API_BASE = 'https://oti-labs.com';

/**
 * Core gives up after 20 seconds by default. A subdomain search with `wait`
 * can take about 25, and the call is charged once it answers.
 */
export const OTILABS_TIMEOUT_MS = 45_000;

/** fetch refuses other characters in a header, with an error that can quote the key. */
const PRINTABLE_ASCII = /^[\x21-\x7e]+$/;

export class OtiLabsAPIError extends Error {
	constructor(message: string) {
		super(message);
		this.name = 'OtiLabsAPIError';
	}
}

/**
 * Check a call's arguments before it can use a lookup. The error names each
 * argument that is wrong. It doesn't repeat values, and an unknown argument is
 * repeated only when it looks like a name.
 */
export function checkInput<T>(
	operation: string,
	schema: ZodType<T>,
	input: unknown,
): T {
	const parsed = schema.safeParse(input);
	if (parsed.success) return parsed.data;
	const problems = parsed.error.issues.map((issue) => {
		if (issue.code === 'unrecognized_keys') {
			const names = issue.keys.filter((name) => /^[a-z_]\w{0,39}$/i.test(name));
			return names.length
				? `there is no argument ${names.map((name) => `\`${name}\``).join(', ')}`
				: 'an argument has an unknown name';
		}
		return `\`${issue.path.join('.') || 'input'}\`: ${issue.message.replace(/\.$/, '')}`;
	});
	throw new OtiLabsAPIError(
		`Invalid ${operation} input. ${problems.join('; ')}.`,
	);
}

const Refusal = z.object({ detail: z.string().trim().min(1) });

/** The length core allows a provider's reason. */
const MAX_REASON_LENGTH = 300;

/** The API never repeats the key. This keeps it out of the error if that ever changes. */
function withoutKey(part: unknown, key: string): unknown {
	if (typeof part === 'string') return part.replaceAll(key, '[redacted]');
	if (Array.isArray(part)) return part.map((item) => withoutKey(item, key));
	if (part === null || typeof part !== 'object') return part;
	return Object.fromEntries(
		Object.entries(part).map(([name, value]) => [
			name.replaceAll(key, '[redacted]'),
			withoutKey(value, key),
		]),
	);
}

/**
 * The API refuses a call with `{ error: "Unauthorized", detail: "Unknown OTI
 * Labs key. …" }`. Core puts `error` in the message, which repeats the status,
 * so this puts the reason there instead. The status and `retryAfter` stay the
 * same: the error handlers and core read them.
 */
function withReason(error: ApiError, key: string): ApiError {
	const body = withoutKey(error.body, key);
	const refusal = Refusal.safeParse(body);
	const [status] = error.message.split(':');
	const reason = refusal.data?.detail
		.replace(/\s+/g, ' ')
		.slice(0, MAX_REASON_LENGTH);
	return new ApiError(
		error.request,
		{
			url: error.url,
			ok: false,
			status: error.status,
			statusText: error.statusText,
			body,
		},
		reason
			? `${status}: ${reason}`
			: error.message.replaceAll(key, '[redacted]'),
		error,
	);
}

/** GET one OTI Labs route and check the answer against its schema. */
export async function makeOtiLabsRequest<T>(
	path: string,
	apiKey: string,
	schema: ZodType<T>,
	query?: Record<string, number | undefined>,
): Promise<T> {
	const key = apiKey.trim();
	if (!PRINTABLE_ASCII.test(key)) {
		throw new OtiLabsAPIError(
			'The OTI Labs key has a space, a line break or another character that a key cannot have. Copy it again and save it.',
		);
	}
	const config: OpenAPIConfig = {
		BASE: OTILABS_API_BASE,
		VERSION: '0.10.0',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		TIMEOUT: OTILABS_TIMEOUT_MS,
		TOKEN: key,
	};
	const options: ApiRequestOptions = {
		method: 'GET',
		url: path,
		query,
	};

	// unknown: nothing about the answer is certain until the schema has read it.
	const answer = await request<unknown>(config, options).catch(
		(error: unknown) => {
			throw error instanceof ApiError ? withReason(error, key) : error;
		},
	);
	const parsed = schema.safeParse(answer);
	if (!parsed.success) {
		// Field names only: some keys in an answer are IP addresses.
		const fields = parsed.error.issues.map(
			(issue) =>
				issue.path
					.map((part) => (/^[a-z_]+$/i.test(String(part)) ? part : '*'))
					.join('.') || 'the whole answer',
		);
		throw new OtiLabsAPIError(
			`OTI Labs returned an unexpected answer (${fields.join(', ')})`,
		);
	}
	return parsed.data;
}
