import type { ApiRequestOptions, OpenAPIConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';

export class L2sAPIError extends Error {
	constructor(
		message: string,
		public readonly field?: string,
	) {
		super(message);
		this.name = 'L2sAPIError';
	}
}

/** Production API. Every call sends the key as a bearer token. */
export const L2S_API_BASE = 'https://api.l2s.is';

const NO_DEK_ERROR_PATTERN = /no dek found/i;

export async function tryGetStoredKey(
	getter: () => Promise<string | null | undefined>,
): Promise<string | undefined> {
	try {
		const value = await getter();
		return value ?? undefined;
	} catch (error) {
		if (error instanceof Error && NO_DEK_ERROR_PATTERN.test(error.message)) {
			return undefined;
		}
		throw error;
	}
}

interface L2sFailureBody {
	ok: false;
	response?: {
		message?: string;
		field?: string;
	};
}

function readFailure(body: unknown): L2sFailureBody | undefined {
	if (typeof body !== 'object' || body === null) return undefined;
	const record = body as { ok?: unknown; response?: unknown };
	if (record.ok !== false) return undefined;
	const response = record.response;
	if (response === undefined) return { ok: false };
	if (typeof response !== 'object' || response === null) return { ok: false };
	const { message, field } = response as {
		message?: unknown;
		field?: unknown;
	};
	return {
		ok: false,
		response: {
			message: typeof message === 'string' ? message : undefined,
			field: typeof field === 'string' ? field : undefined,
		},
	};
}

export async function makeL2sRequest<T>(
	endpoint: string,
	apiKey: string,
	options: {
		method?: 'GET' | 'POST';
		body?: Record<string, unknown>;
		query?: Record<string, string | number | boolean | undefined>;
	} = {},
): Promise<T> {
	const { method = 'GET', body, query } = options;

	const config: OpenAPIConfig = {
		BASE: L2S_API_BASE,
		VERSION: '1.0.0',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		TOKEN: apiKey,
		HEADERS: {
			'Content-Type': 'application/json',
		},
	};

	const requestOptions: ApiRequestOptions = {
		method,
		url: endpoint,
		body: method === 'POST' ? body : undefined,
		mediaType: 'application/json; charset=utf-8',
		query,
	};

	let raw: T;
	try {
		raw = await request<T>(config, requestOptions);
	} catch (error) {
		// Core matches 429 and refreshes a token after 401 from ApiError's
		// status and retryAfter. A wrapper would hide both.
		if (error instanceof ApiError) throw error;
		if (error instanceof Error) throw new L2sAPIError(error.message);
		throw new L2sAPIError('Unknown error');
	}

	const failure = readFailure(raw);
	if (failure) {
		throw new L2sAPIError(
			failure.response?.message ?? 'L2S request failed',
			failure.response?.field,
		);
	}

	return raw;
}
