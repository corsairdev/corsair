import type { ApiRequestOptions, OpenAPIConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import { z } from 'zod';

// Not an option on purpose: the key is only ever sent to loopling.ai.
const LOOPLING_API_BASE = 'https://loopling.ai/v1';

// Longer than core's 20 s default: a submit checks the frames it was given
// before it answers.
const REQUEST_TIMEOUT_MS = 60_000;

/**
 * No answer of loopling's arrived: the connection failed or timed out, or the
 * body could not be read. An answer with an error status stays core's ApiError.
 */
export class LooplingAPIError extends Error {
	constructor(message: string) {
		super(message);
		this.name = 'LooplingAPIError';
	}
}

// https://loopling.ai/developers/docs/errors
const ErrorEnvelopeSchema = z.object({
	error: z.object({ type: z.string(), message: z.string() }),
});

/**
 * Whether a failed submit may have started a video all the same.
 *
 * A refusal in loopling's own error envelope is final and nothing was charged,
 * except a 500 and a 409 (another request with the same Idempotency-Key is
 * still being read). Those two, a gateway's error page and a lost connection
 * say nothing about what happened to the request.
 */
// unknown: whatever the transport or the response check threw.
export function isOutcomeUnknown(error: unknown): boolean {
	if (error instanceof LooplingAPIError) return true;
	if (!(error instanceof ApiError)) return false;
	return (
		error.status === 409 ||
		error.status === 500 ||
		!ErrorEnvelopeSchema.safeParse(error.body).success
	);
}

/**
 * A call this plugin refuses before it sends anything. The 400 tells core so,
 * which then gives an approval back instead of counting it as used.
 */
export function refused(reason: string): ApiError {
	const message = `${reason} Nothing was sent.`;
	return new ApiError(
		{ method: 'POST', url: LOOPLING_API_BASE },
		{
			url: LOOPLING_API_BASE,
			ok: false,
			status: 400,
			statusText: 'Refused before sending',
			body: { error: { type: 'invalid_request_error', message } },
		},
		message,
	);
}

/** An operation's input as its schema reads it, or a refusal. */
export function readInput<T extends z.ZodType>(
	schema: T,
	// unknown: the caller's input, before any check.
	input: unknown,
): z.output<T> {
	const read = schema.safeParse(input);
	if (read.success) return read.data;
	const reasons = read.error.issues.map(({ path, message }) =>
		path.length ? `${path.join('.')}: ${message}` : message,
	);
	throw refused(`${reasons.join('. ')}.`);
}

export async function makeLooplingRequest(
	endpoint: string,
	apiKey: string,
	options: Pick<
		ApiRequestOptions,
		'method' | 'headers' | 'body' | 'formData'
	> = { method: 'GET' },
	// unknown: each endpoint parses the body with its own schema.
): Promise<unknown> {
	const config: OpenAPIConfig = {
		BASE: LOOPLING_API_BASE,
		VERSION: '1.0.0',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		TOKEN: apiKey,
		TIMEOUT: REQUEST_TIMEOUT_MS,
	};

	try {
		return await request<unknown>(config, { ...options, url: endpoint });
	} catch (error) {
		if (error instanceof ApiError) throw error;
		throw new LooplingAPIError(
			`No answer from loopling: ${error instanceof Error ? error.message : 'unknown error'}`,
		);
	}
}
