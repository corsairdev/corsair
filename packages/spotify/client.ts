import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

/**
 * An error in the plugin's own words: an input it can't send (400), or an
 * answer of Spotify's that needs explaining, with that answer's status.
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

const QUOTA_USED =
	"This Spotify app used up its request quota. Don't repeat the call now.";

/** Spotify's code for a refusal, like QUOTA_EXCEEDED or NO_ACTIVE_DEVICE. */
export function reasonOf(error: ApiError): string | undefined {
	const reason = error.body?.error?.reason;
	return typeof reason === 'string' && /^[A-Z_]{1,40}$/.test(reason)
		? reason
		: undefined;
}

/**
 * Core's error as it is, with Spotify's own words. One that says too little to
 * act on is rebuilt with an explanation, and nothing of Spotify's text.
 */
function explained(error: ApiError, business: boolean): ApiError {
	const reason = reasonOf(error);
	if (reason === 'QUOTA_EXCEEDED') {
		return new SpotifyAPIError(QUOTA_USED, reason, error.status, error);
	}
	// Core's message is "Forbidden" when Spotify gave no words of its own.
	const silent = /^forbidden$|not be registered/i.test(error.message);
	if (error.status === 403 && silent) {
		const message = business ? BUSINESS_ONLY : NOT_ALLOWED;
		return new SpotifyAPIError(message, reason, error.status, error);
	}
	return error;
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
		throw error instanceof ApiError ? explained(error, business) : error;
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
		if (error instanceof ApiError && error.status === 401 && ctx._refreshAuth) {
			const freshToken = await ctx._refreshAuth();
			return await makeSpotifyRequest<T>(endpoint, freshToken, options);
		}
		throw error;
	}
}

// A whole `spotify:` URI or share link. An old playlist link names its owner
// first (`spotify:user:ana:playlist:<id>`) and still means the playlist. One
// that goes on in another way, like `spotify:user:ana:collection`, isn't read
// as the part in front.
const LINK =
	/^(?:spotify:|https?:\/\/open\.spotify\.com\/(?:intl-[a-z-]+\/)?(?:embed\/)?)(?:user[:/][^:/?#]+[:/](?=playlist[:/]))?(track|album|artist|playlist|show|episode|audiobook|chapter|user)[:/]([^:/?#]+)(?:[?#].*)?$/;

/** A Spotify ID for a URL path. Takes the ID, a `spotify:` URI or a share link. */
export const idOf = (value: string) =>
	encodeURIComponent(LINK.exec(value.trim())?.[2] ?? value.trim());

/** IDs for an `ids` query parameter. */
export const idsOf = (values: string[]) => values.map(idOf).join(',');

/** A `spotify:` URI. Takes the URI or a share link, and leaves anything else as it is. */
export function uriOf(value: string) {
	const link = LINK.exec(value.trim());
	return link ? `spotify:${link[1]}:${link[2]}` : value.trim();
}
