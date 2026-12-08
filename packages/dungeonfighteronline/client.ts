import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { request } from 'corsair/http';

export const DUNGEON_FIGHTER_ONLINE_API_BASE = 'https://api.dfoneople.com';
export const NEOPLE_MULTI_SKILL_API_BASE = 'https://api.neople.co.kr';
export const NEOPLE_KOREA_API_BASE = 'https://api.neople.co.kr';

const RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 0,
	backoffMultiplier: 1,
	headerNames: { retryAfter: 'retry-after' },
	isRateLimitError: (status, body) =>
		status === 429 || (status === 400 && body?.error?.code === 'API002'),
};

export type DungeonFighterOnlineQuery = Record<
	string,
	string | number | boolean | undefined
>;

export async function makeDungeonFighterOnlineRequest<T>(
	endpoint: string,
	apiKey: string,
	options: {
		query?: DungeonFighterOnlineQuery;
		baseUrl?: string;
	} = {},
): Promise<T> {
	if (apiKey.length === 0) {
		throw new AuthMissingError('dungeonfighteronline', 'api_key');
	}

	const config: OpenAPIConfig = {
		BASE: options.baseUrl ?? DUNGEON_FIGHTER_ONLINE_API_BASE,
		VERSION: '1.0.0',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: { apikey: apiKey },
	};

	const requestOptions: ApiRequestOptions = {
		method: 'GET',
		url: endpoint,
		query: options.query,
	};

	// The application key is sent only in the documented header, not in the URL.
	return request<T>(config, requestOptions, {
		rateLimitConfig: RATE_LIMIT_CONFIG,
	});
}
