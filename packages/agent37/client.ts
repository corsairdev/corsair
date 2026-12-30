import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

/** Creates, lists and changes sandboxes. Takes the key as a Bearer token. */
export const API_URL = 'https://api.agent37.com';
/** Runs commands. Takes the key in the X-Agent37-Key header. */
export const EXEC_URL = 'https://sandbox.agent37.app';

const READ_TIMEOUT_MS = 30_000;
/** Node's fetch gives up on an answer after 300 seconds, so stay below it. */
export const MAX_REQUEST_MS = 280_000;

// request() repeats a call after a 429 unless told not to.
const SEND_ONCE: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 0,
	backoffMultiplier: 1,
	headerNames: { retryAfter: 'retry-after' },
};

type Failure = {
	status: number;
	code: string;
	message: string;
	/**
	 * What the caller needs to act on, such as the id of a sandbox that exists.
	 * unknown: it goes into the error's JSON body, and nothing here reads it.
	 */
	details?: Record<string, unknown>;
	retryAfter?: number;
};

/**
 * Every error of this plugin. It holds the method and address of the call and
 * never the body: that can carry a command, env values or a file.
 */
export function agent37Error(
	failure: Failure,
	sent: Pick<ApiRequestOptions, 'method' | 'url'> = { method: 'GET', url: '' },
): ApiError {
	return new ApiError(
		{ method: sent.method, url: sent.url },
		{
			url: sent.url,
			ok: false,
			status: failure.status,
			statusText: failure.code,
			// Some callers show the body and not the message.
			body: {
				code: failure.code,
				message: failure.message,
				...failure.details,
			},
		},
		`Agent37: ${failure.message} (${failure.status} ${failure.code})`,
		{ retryAfter: failure.retryAfter },
	);
}

/**
 * `{error: {code}}` from the API, `{error: "code"}` from the exec host.
 * unknown: an error body from outside, so each step is checked before it is used.
 */
function providerCode(body: unknown): string {
	const error = (body as { error?: unknown } | undefined)?.error;
	const code =
		typeof error === 'string'
			? error
			: (error as { code?: unknown } | undefined)?.code;
	return typeof code === 'string' && /^[a-z0-9_]{1,64}$/.test(code)
		? code
		: 'http_error';
}

export type Call = {
	method: 'GET' | 'POST' | 'DELETE';
	path: string;
	/** unknown: each operation sends other fields, and its input schema checked them. */
	body?: Record<string, unknown>;
	timeoutMs?: number;
	/** A write is always sent once. Set it for a read that has its own loop. */
	once?: boolean;
	/**
	 * Set when the body holds a command, env values or a file. Agent37's own
	 * message could quote them, so this text is shown in its place.
	 */
	privateBody?: string;
};

// unknown: the raw answer. The operation's output schema checks it, here and in
// callApi and callExec.
async function send(
	base: string,
	headers: Record<string, string>,
	call: Call,
): Promise<unknown> {
	const isRead = call.method === 'GET';
	const config: OpenAPIConfig = {
		BASE: base,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		TIMEOUT: call.timeoutMs ?? (isRead ? READ_TIMEOUT_MS : MAX_REQUEST_MS),
		HEADERS: headers,
	};
	try {
		return await request<unknown>(
			config,
			{
				method: call.method,
				url: call.path,
				body: call.body,
				requireJsonResponse: true,
			},
			isRead && !call.once ? undefined : { rateLimitConfig: SEND_ONCE },
		);
	} catch (error) {
		const sent = { method: call.method, url: `${base}${call.path}` };
		if (error instanceof ApiError) {
			throw agent37Error(
				{
					status: error.status,
					code: providerCode(error.body),
					message: call.privateBody ?? error.message,
					retryAfter: error.retryAfter,
				},
				sent,
			);
		}
		// The original error is dropped: fetch quotes a header it can't send, and
		// the key is in one.
		const timedOut =
			(error as { name?: string } | undefined)?.name === 'TimeoutError';
		const outcome = isRead
			? ''
			: '. The request may still have been carried out, so check before you send it again';
		throw agent37Error(
			{
				status: timedOut ? 504 : 502,
				code: timedOut ? 'timeout' : 'connection_failed',
				message: `${timedOut ? 'no answer in time' : 'no usable answer'} from ${new URL(base).host}${outcome}`,
			},
			sent,
		);
	}
}

function cleanKey(key: string): string {
	const trimmed = key.trim();
	if (!/^[\x21-\x7e]+$/.test(trimmed)) {
		throw agent37Error({
			status: 401,
			code: 'invalid_api_key',
			message:
				'the API key has characters that a key cannot have. Nothing was sent',
		});
	}
	return trimmed;
}

export async function callApi(key: string, call: Call): Promise<unknown> {
	return send(API_URL, { Authorization: `Bearer ${cleanKey(key)}` }, call);
}

export async function callExec(
	key: string,
	id: string,
	body: { command: string; user?: 'root'; background?: boolean },
	timeoutMs?: number,
): Promise<unknown> {
	try {
		return await send(
			EXEC_URL,
			{ 'X-Agent37-Key': cleanKey(key) },
			{
				method: 'POST',
				path: `/v1/instances/${id}/exec`,
				body,
				timeoutMs,
				privateBody: 'the command gave no result',
			},
		);
	} catch (error) {
		if (!(error instanceof ApiError)) throw error;
		const code: string = error.body.code;
		const hint = execHint(error.status, code);
		if (!hint) throw error;
		throw agent37Error(
			{
				status: error.status,
				code,
				message: hint,
				retryAfter: error.retryAfter,
			},
			error.request,
		);
	}
}

/** What the API reference says these answers mean for exec. */
function execHint(status: number, code: string): string | undefined {
	if (status === 504)
		return 'no answer in time. The command was not stopped and may still be running. For a long job set background to true and send its output to a file';
	if (status === 413) return 'the command is over the 1 MB limit of a request';
	if (code === 'invalid_request')
		return 'the command was refused. A stopped sandbox has to be started first';
	if (code === 'try_again')
		return 'the sandbox is changing state, for example going to sleep. Try again in a few seconds';
	if (code === 'not_found') return 'there is no such sandbox, or it failed';
	if (code === 'instance_suspended')
		return 'the sandbox is suspended because the workspace balance is negative';
	return undefined;
}
