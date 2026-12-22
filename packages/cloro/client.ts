import { ApiError } from 'corsair/http';

export const CLORO_API_BASE = 'https://api.cloro.dev';

// cloro stops starting new attempts after 5 minutes and asks for a client
// timeout of at least 300s: https://cloro.com/docs/guides/error-handling
const CLORO_TIMEOUT_MS = 310_000;

export class CloroAPIError extends Error {
	readonly status?: number;
	readonly code?: string;
	readonly retryAfter?: number;
	// unknown: error bodies follow { success, error } but proxies can answer with text.
	readonly body?: unknown;
	/** Whether error-handlers.ts may send the request again after a 5xx. */
	readonly replayable: boolean;

	constructor(message: string, cause?: Error, replayable = true) {
		super(message, cause ? { cause } : undefined);
		this.name = 'CloroAPIError';
		this.replayable = replayable;
		if (cause instanceof ApiError) {
			this.status = cause.status;
			this.body = cause.body;
			this.retryAfter = cause.retryAfter;
			this.code = readError(cause.body)?.code;
		}
	}
}

// What a validation error says about each field, or the task that already holds
// an idempotency key: the message alone names neither.
// unknown: details is a list, an object or absent, depending on the error.
function readReason(details: unknown): string | undefined {
	if (Array.isArray(details)) {
		const fields = details.flatMap((item) => {
			if (!item || typeof item !== 'object') return [];
			const { field, message } = item as Record<string, unknown>;
			if (typeof message !== 'string') return [];
			return [typeof field === 'string' ? `${field}: ${message}` : message];
		});
		return fields.length ? fields.join(' ') : undefined;
	}
	if (details && typeof details === 'object' && 'taskId' in details) {
		return `Its task id is ${String(details.taskId)}.`;
	}
	return undefined;
}

// unknown: error body shape is not guaranteed.
function readError(
	body: unknown,
): { code?: string; message?: string; reason?: string } | undefined {
	if (!body || typeof body !== 'object' || !('error' in body)) return undefined;
	const error = (body as { error: unknown }).error;
	if (!error || typeof error !== 'object') return undefined;
	const { code, message, details } = error as Record<string, unknown>;
	return {
		reason: readReason(details),
		code: typeof code === 'string' ? code : undefined,
		message: typeof message === 'string' ? message : undefined,
	};
}

function describe(error: ApiError): string {
	const detail = readError(error.body);
	if (detail?.code || detail?.message) {
		const text = [detail.code, detail.message].filter(Boolean).join(': ');
		return `${error.status} ${text}${detail.reason ? `. ${detail.reason}` : ''}`;
	}
	return error.message;
}

type CloroRequestOptions = {
	method?: 'GET' | 'POST' | 'DELETE';
	body?: object;
	query?: Record<string, string | undefined>;
	/** False when a repeat could do more than the first call: queue the same work twice, or clear tasks added since. */
	replayable?: boolean;
};

/** A successful answer: the body and what cloro charged for it. */
export type CloroAnswer = {
	// unknown: callers parse the body with the endpoint's zod output schema.
	body: unknown;
	/**
	 * `X-Credits-Charged` on a sync monitor answer: the exact credits the call
	 * cost (https://cloro.com/docs/guides/providers). Missing on routes that
	 * charge nothing.
	 */
	creditsCharged?: number;
};

// Retry-After in seconds or as an HTTP date, in milliseconds.
function retryAfterMs(value: string | null): number | undefined {
	if (!value) return undefined;
	if (/^\d+$/.test(value.trim())) return Number(value.trim()) * 1000;
	const date = Date.parse(value);
	return Number.isFinite(date) ? Math.max(date - Date.now(), 0) : undefined;
}

function creditsHeader(headers: Headers): number | undefined {
	const raw = headers.get('x-credits-charged');
	if (raw === null || raw.trim() === '') return undefined;
	const credits = Number(raw);
	return Number.isFinite(credits) && credits >= 0 ? credits : undefined;
}

// unknown: a JSON body of any shape, or text from a proxy.
function withoutKey(value: unknown, apiKey: string): unknown {
	if (!apiKey) return value;
	if (typeof value === 'string') return value.replaceAll(apiKey, '[REDACTED]');
	if (Array.isArray(value))
		return value.map((item) => withoutKey(item, apiKey));
	if (typeof value !== 'object' || value === null) return value;
	return Object.fromEntries(
		Object.entries(value).map(([name, item]) => [
			name,
			withoutKey(item, apiKey),
		]),
	);
}

/**
 * One cloro call, one attempt (error-handlers.ts owns retries). Sent with
 * fetch rather than core's request() because the charge for a sync monitor
 * call is only in a response header, which request() can't return alongside
 * the body. A failure is raised as core's ApiError wrapped in CloroAPIError,
 * with the key scrubbed from the body.
 */
export async function sendCloroRequest(
	path: string,
	apiKey: string,
	options: CloroRequestOptions = {},
): Promise<CloroAnswer> {
	const { method = 'GET', body, query, replayable } = options;
	const url = new URL(path.replace(/^\/+/, ''), `${CLORO_API_BASE}/`);
	for (const [name, value] of Object.entries(query ?? {})) {
		if (value !== undefined) url.searchParams.append(name, value);
	}
	const headers: Record<string, string> = {
		Accept: 'application/json',
		Authorization: `Bearer ${apiKey}`,
	};
	if (body) headers['Content-Type'] = 'application/json; charset=utf-8';

	let response: Response;
	try {
		response = await fetch(url.toString(), {
			method,
			headers,
			body: body ? JSON.stringify(body) : undefined,
			signal: AbortSignal.timeout(CLORO_TIMEOUT_MS),
		});
	} catch (error) {
		if (error instanceof Error) throw new CloroAPIError(error.message, error);
		throw new CloroAPIError('Unknown cloro API error');
	}

	// A body that fails mid-read still leaves the status and headers: a
	// failure keeps them (and its retry handler); a success can't be parsed.
	let text: string;
	try {
		text = await response.text();
	} catch (error) {
		if (response.ok) {
			const reason = error instanceof Error ? error.message : String(error);
			throw new CloroAPIError(
				`cloro response body could not be read: ${reason}`,
				error instanceof Error ? error : undefined,
			);
		}
		text = '';
	}
	// unknown: parsed by the caller's zod schema, or read for an error code.
	let parsed: unknown = text;
	if (text) {
		try {
			parsed = JSON.parse(text);
		} catch {
			parsed = text;
		}
	} else {
		parsed = undefined;
	}

	if (!response.ok) {
		const error = new ApiError(
			{ method, url: `/${path.replace(/^\/+/, '')}` },
			{
				url: `${url.origin}${url.pathname}`,
				ok: false,
				status: response.status,
				statusText: response.statusText,
				body: withoutKey(parsed, apiKey),
			},
			`cloro HTTP ${response.status}${response.statusText ? ` ${response.statusText}` : ''}`,
			{ retryAfter: retryAfterMs(response.headers.get('retry-after')) },
		);
		throw new CloroAPIError(describe(error), error, replayable);
	}

	const creditsCharged = creditsHeader(response.headers);
	return {
		body: parsed,
		...(creditsCharged !== undefined ? { creditsCharged } : {}),
	};
}

// unknown: callers parse the body with the endpoint's zod output schema.
export async function makeCloroRequest(
	path: string,
	apiKey: string,
	options: CloroRequestOptions = {},
): Promise<unknown> {
	return (await sendCloroRequest(path, apiKey, options)).body;
}
