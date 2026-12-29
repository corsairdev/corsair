import type { ApiRequestOptions, OpenAPIConfig } from 'corsair/http';
import { request } from 'corsair/http';

export const RIZAMO_API_BASE = 'https://api.rizamo.com/v1';

/** Importing a file takes up to 30 seconds, and so can taking a live post off its networks: more than core's 20. */
const TIMEOUT_MS = 60_000;

export type RizamoRequest = {
	method: 'GET' | 'POST' | 'PATCH' | 'DELETE';
	/** Relative to `/v1`, with its ids as `{id}`: they are encoded when filled in from `path`. */
	url: string;
	path?: Record<string, string>;
	// unknown: `fields` is an object, sent as `fields[key]=value`; core writes every kind of value.
	query?: Record<string, unknown>;
	// unknown: each operation has its own body, typed by its input schema.
	body?: Record<string, unknown>;
	/** Sent as the Idempotency-Key header. */
	idempotencyKey?: string;
	/** A POST that changes nothing, such as checking a post. */
	readOnly?: boolean;
};

/**
 * Errors of a request that can run again without doing its work twice: a read,
 * or a write sent with an Idempotency-Key. error-handlers.ts retries a 5xx or a
 * network failure only for these.
 * https://docs.rizamo.com/errors#retries
 */
const replayable = new WeakSet<Error>();

export function isReplayable(error: Error): boolean {
	return replayable.has(error);
}

const canReplay = (req: RizamoRequest) =>
	req.method === 'GET' ||
	req.readOnly === true ||
	req.idempotencyKey !== undefined;

/**
 * One call to Rizamo's API. Core's request() waits out a 429 (Rizamo sends
 * Retry-After), and its ApiError goes up unchanged, with Rizamo's
 * `{ error: { code, message }, requestId }` in `body`.
 */
export async function makeRizamoRequest<T>(
	apiKey: string,
	req: RizamoRequest,
): Promise<T> {
	const config: OpenAPIConfig = {
		BASE: RIZAMO_API_BASE,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		TOKEN: apiKey,
		ENCODE_PATH: encodeURIComponent,
		TIMEOUT: TIMEOUT_MS,
	};
	const options: ApiRequestOptions = {
		method: req.method,
		url: req.url,
		path: req.path,
		query: req.query,
		body: req.body,
		mediaType: req.body ? 'application/json' : undefined,
		headers: req.idempotencyKey
			? { 'Idempotency-Key': req.idempotencyKey }
			: undefined,
		requireJsonResponse: true,
	};
	try {
		return await request<T>(config, options);
	} catch (error) {
		if (error instanceof Error && canReplay(req)) replayable.add(error);
		throw error;
	}
}
