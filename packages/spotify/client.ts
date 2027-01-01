import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

/**
 * A refusal from Spotify, with everything core's ApiError holds. The words an
 * agent should read are in `message` and in `body.error.message`.
 */
export class SpotifyAPIError extends ApiError {
	constructor(
		message: string,
		public readonly code?: string,
		status = 400,
		/** Core's error for the answer Spotify sent. */
		answer?: ApiError,
	) {
		super(
			answer?.request ?? { method: 'GET', url: 'spotify' },
			{
				url: answer?.url ?? 'spotify',
				ok: false,
				status,
				statusText: answer?.statusText ?? '',
				body: { error: { status, message, ...(code && { reason: code }) } },
			},
			message,
			answer,
		);
		this.name = 'SpotifyAPIError';
	}
}

const SPOTIFY_API_BASE = 'https://api.spotify.com/v1';

// Spotify can ask for a wait of hours, and core would sleep through all of it.
// So nothing is sent twice here: error-handlers.ts repeats after a short wait.
const SPOTIFY_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: {
		retryAfter: 'Retry-After',
	},
};

export type SpotifyRequestOptions = {
	method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
	// Using 'unknown' because request body structure varies by endpoint and is validated by the Spotify API
	body?: Record<string, unknown>;
	/** A JPEG as base64 text, sent in place of a JSON body. */
	jpeg?: string;
	query?: Record<string, string | number | boolean | undefined>;
	/** Spotify keeps this address for apps with Business access. */
	business?: boolean;
};

// What a 403 means is in Spotify's docs, seldom in its answer.
const NOT_ALLOWED =
	"Spotify refused this. The Spotify app's owner needs Premium, and anyone else must be on its User Management list (5 people).";

const BUSINESS_ONLY =
	"Spotify refused this. It gives this only to apps with Business access, and a person's own app has none.";

function wordsOf(body: unknown): { text?: string; reason?: string } {
	if (typeof body === 'string') return { text: body.trim() || undefined };
	if (!body || typeof body !== 'object') return {};
	const { error } = body as {
		error?: string | { message?: unknown; reason?: unknown };
	};
	if (typeof error === 'string') return { text: error };
	return {
		text: typeof error?.message === 'string' ? error.message : undefined,
		reason: typeof error?.reason === 'string' ? error.reason : undefined,
	};
}

function refusal(error: ApiError, business: boolean): SpotifyAPIError {
	const { text, reason } = wordsOf(error.body);
	let message = text && text.length <= 200 ? text : error.message;
	if (reason === 'QUOTA_EXCEEDED') {
		message =
			"This Spotify app used up its request quota. Don't repeat the call now.";
	} else if (
		error.status === 403 &&
		(!text || /^forbidden$/i.test(text) || /not be registered/i.test(text))
	) {
		message = business ? BUSINESS_ONLY : NOT_ALLOWED;
	}
	return new SpotifyAPIError(message, reason, error.status, error);
}

export async function makeSpotifyRequest<T>(
	endpoint: string,
	accessToken: string,
	options: SpotifyRequestOptions = {},
): Promise<T> {
	const { method = 'GET', body, jpeg, query, business = false } = options;

	const config: OpenAPIConfig = {
		BASE: SPOTIFY_API_BASE,
		VERSION: '1.0.0',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		TOKEN: accessToken,
		HEADERS: {
			'Content-Type': 'application/json',
			Authorization: `Bearer ${accessToken}`,
		},
	};

	const requestOptions: ApiRequestOptions = {
		method,
		url: endpoint,
		body: method === 'GET' ? undefined : (jpeg ?? body),
		mediaType: jpeg ? 'image/jpeg' : 'application/json; charset=utf-8',
		query,
	};

	try {
		return await request<T>(config, requestOptions, {
			rateLimitConfig: SPOTIFY_RATE_LIMIT_CONFIG,
		});
	} catch (error) {
		// No answer from Spotify: a change may have been made, so the error
		// keeps no status, and core doesn't count it as refused.
		throw error instanceof ApiError ? refusal(error, business) : error;
	}
}

export async function makeAuthenticatedSpotifyRequest<T>(
	endpoint: string,
	ctx: { key: string; _refreshAuth?: () => Promise<string> },
	options: SpotifyRequestOptions = {},
): Promise<T> {
	try {
		return await makeSpotifyRequest<T>(endpoint, ctx.key, options);
	} catch (error) {
		if (
			error instanceof SpotifyAPIError &&
			error.status === 401 &&
			ctx._refreshAuth
		) {
			const freshToken = await ctx._refreshAuth();
			return await makeSpotifyRequest<T>(endpoint, freshToken, options);
		}
		throw error;
	}
}

const LINK =
	/^(?:spotify:|https?:\/\/open\.spotify\.com\/(?:intl-[a-z-]+\/)?)([a-z]+)[:/]([A-Za-z0-9._-]+)/;

/** A Spotify ID for a URL path. Takes the ID, a `spotify:` URI or a share link. */
export const idOf = (value: string) =>
	encodeURIComponent(LINK.exec(value.trim())?.[2] ?? value.trim());

/** IDs for an `ids` query parameter. */
export const idsOf = (values: string[]) => values.map(idOf).join(',');

/** A `spotify:` URI. Takes the URI or a share link. */
export function uriOf(value: string) {
	const link = LINK.exec(value.trim());
	return link ? `spotify:${link[1]}:${link[2]}` : value.trim();
}
