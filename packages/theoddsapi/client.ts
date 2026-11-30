import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import { OddsEventEntity } from './schema/database';

export const ODDS_API_BASE = 'https://api.the-odds-api.com';

const NO_TRANSPORT_RETRIES: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 0,
	backoffMultiplier: 1,
	headerNames: { retryAfter: 'retry-after' },
};

function config(): OpenAPIConfig {
	return {
		BASE: ODDS_API_BASE,
		VERSION: '4',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: { Accept: 'application/json' },
	};
}

export function segment(value: string): string {
	if (!value || value.includes('/') || value === '.' || value === '..') {
		throw new Error('Invalid path segment');
	}
	return encodeURIComponent(value);
}

export async function oddsRequest(
	apiKey: string | undefined,
	url: string,
): Promise<unknown> {
	const joiner = url.includes('?') ? '&' : '?';
	const requestOptions: ApiRequestOptions = {
		method: 'GET',
		url: `${url}${joiner}apiKey=${encodeURIComponent(apiKey ?? '')}`,
	};
	try {
		return await request(config(), requestOptions, {
			rateLimitConfig: NO_TRANSPORT_RETRIES,
		});
	} catch (error) {
		if (error instanceof ApiError) {
			throw Object.assign(error, {
				body: undefined,
				request: undefined,
				url: '',
				statusText: '',
				stack: '',
			});
		}
		throw error;
	}
}

function text(value: unknown): string | undefined {
	return typeof value === 'string' && value.length > 0 ? value : undefined;
}

function recordOf(value: Record<string, unknown>) {
	const id = text(value.id) ?? text(value.key);
	if (!id) return undefined;
	const row = {
		id,
		sportKey: text(value.sport_key) ?? text(value.key),
		homeTeam: text(value.home_team),
		awayTeam: text(value.away_team),
	};
	const parsed = OddsEventEntity.safeParse(row);
	return parsed.success ? parsed.data : undefined;
}

export function toPublicResult(body: unknown): {
	events: {
		id: string;
		sportKey?: string;
		homeTeam?: string;
		awayTeam?: string;
	}[];
} {
	const list = Array.isArray(body)
		? body
		: body &&
				typeof body === 'object' &&
				Array.isArray((body as { data?: unknown }).data)
			? (body as { data: unknown[] }).data
			: body && typeof body === 'object'
				? [body]
				: [];
	const events = list
		.filter((item) => item && typeof item === 'object')
		.map((item) => recordOf(item as Record<string, unknown>))
		.filter((item): item is NonNullable<typeof item> => item !== undefined);
	return { events };
}
