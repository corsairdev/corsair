import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { request } from 'corsair/http';

export class OutlookAPIError extends Error {
	constructor(
		message: string,
		public readonly code?: string,
	) {
		super(message);
		this.name = 'OutlookAPIError';
	}
}

/** A draft was made, its files failed and it could not be deleted. Never retried: that would leave a second one. */
export class UnfinishedDraftError extends OutlookAPIError {
	constructor(public readonly draftId: string) {
		super(
			`An attachment could not be uploaded, and the unfinished draft could not be deleted. It is still in Drafts, id ${draftId}`,
			'unfinished_draft',
		);
		this.name = 'UnfinishedDraftError';
	}
}

/**
 * A piece of a file Outlook would not take, after its own retries. Not replayed: the whole call would make another draft
 * and send every file again. `status` and `retryAfter` (ms) are for the caller.
 */
export class UploadPieceError extends OutlookAPIError {
	constructor(
		message: string,
		public readonly status: number,
		public readonly retryAfter?: number,
	) {
		super(message, String(status));
		this.name = 'UploadPieceError';
	}
}

const OUTLOOK_API_BASE = 'https://graph.microsoft.com/v1.0';

const OUTLOOK_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 3,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: {
		retryAfter: 'Retry-After',
	},
};

export async function makeOutlookRequest<T>(
	endpoint: string,
	accessToken: string,
	options: {
		method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
		// Graph API request bodies vary widely per endpoint; typed at call sites via the input schemas
		body?: Record<string, unknown>;
		query?: Record<string, string | number | boolean | undefined>;
		headers?: Record<string, string>;
	} = {},
): Promise<T> {
	const { method = 'GET', body, query, headers } = options;

	const config: OpenAPIConfig = {
		BASE: OUTLOOK_API_BASE,
		VERSION: '1.0.0',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		TOKEN: accessToken,
		HEADERS: {
			'Content-Type': 'application/json',
		},
	};

	const requestOptions: ApiRequestOptions = {
		method,
		url: endpoint,
		body:
			method === 'POST' || method === 'PUT' || method === 'PATCH'
				? body
				: undefined,
		mediaType: 'application/json; charset=utf-8',
		headers,
		query: method === 'GET' ? query : undefined,
	};

	try {
		const response = await request<T>(config, requestOptions, {
			rateLimitConfig: OUTLOOK_RATE_LIMIT_CONFIG,
		});
		return response;
	} catch (error) {
		if (error instanceof Error) {
			throw new OutlookAPIError(error.message);
		}
		throw new OutlookAPIError('Unknown error');
	}
}
