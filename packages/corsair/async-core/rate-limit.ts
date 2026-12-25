export interface RateLimitConfig {
	enabled: boolean;
	maxRetries: number;
	initialRetryDelay: number;
	backoffMultiplier: number;
	headerNames: {
		retryAfter?: string;
		resetTime?: string;
		remaining?: string;
		limit?: string;
	};
	isRateLimitError?: (status: number, body: any) => boolean;
}

export interface RateLimitInfo {
	retryAfter?: number;
	rateLimitReset?: number;
	rateLimitRemaining?: number;
	rateLimitLimit?: number;
}

export const DEFAULT_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 3,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: {
		retryAfter: 'retry-after',
		resetTime: 'x-ratelimit-reset',
		remaining: 'x-ratelimit-remaining',
		limit: 'x-ratelimit-limit',
	},
};

// Node's setTimeout ceiling (2^31-1 ms, ~24.8 days). Larger delays fire
// immediately instead of waiting, so they count as unusable and the reset-time
// or backoff fallback applies.
const MAX_TIMER_MS = 2_147_483_647;

export function readRetryAfter(
	response: Response,
	config: RateLimitConfig,
): number | undefined {
	const header = config.headerNames.retryAfter;
	const value = header && response.headers.get(header);
	if (!value) return undefined;
	if (/^\d+$/.test(value)) {
		const delay = Number(value) * 1000;
		return delay <= MAX_TIMER_MS ? delay : undefined;
	}
	// All three HTTP date formats start with a weekday. asctime omits the UTC zone.
	if (!/^(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun)/.test(value)) return undefined;
	const timestamp = Date.parse(value.includes(',') ? value : value + ' GMT');
	if (!Number.isFinite(timestamp)) return undefined;
	const delay = Math.max(0, timestamp - Date.now());
	return delay <= MAX_TIMER_MS ? delay : undefined;
}

export function extractRateLimitInfo(
	response: Response,
	config: RateLimitConfig,
): RateLimitInfo {
	const info: RateLimitInfo = {};

	const retryAfter = readRetryAfter(response, config);
	if (retryAfter !== undefined) info.retryAfter = retryAfter;

	if (config.headerNames.resetTime) {
		const resetTime = response.headers.get(config.headerNames.resetTime);
		if (resetTime) {
			const timestamp = parseInt(resetTime, 10);
			if (!isNaN(timestamp)) {
				const now = Date.now();
				const resetMs =
					timestamp > 1000000000000 ? timestamp : timestamp * 1000;
				info.rateLimitReset = resetMs;
				// retry-after is the server's explicit instruction for this response;
				// the window reset is only a fallback when it is absent (e.g. GitHub
				// secondary limits send a short retry-after and a reset up to an hour out).
				if (
					info.retryAfter === undefined &&
					resetMs > now &&
					resetMs - now <= MAX_TIMER_MS
				) {
					info.retryAfter = resetMs - now;
				}
			}
		}
	}

	if (config.headerNames.remaining) {
		const remaining = response.headers.get(config.headerNames.remaining);
		if (remaining) {
			const value = parseInt(remaining, 10);
			if (!isNaN(value)) {
				info.rateLimitRemaining = value;
			}
		}
	}

	if (config.headerNames.limit) {
		const limit = response.headers.get(config.headerNames.limit);
		if (limit) {
			const value = parseInt(limit, 10);
			if (!isNaN(value)) {
				info.rateLimitLimit = value;
			}
		}
	}

	return info;
}

export function isRateLimitError(
	status: number,
	body: any,
	config: RateLimitConfig,
): boolean {
	if (!config.enabled) {
		return false;
	}

	if (status === 429) {
		return true;
	}

	if (config.isRateLimitError) {
		return config.isRateLimitError(status, body);
	}

	return false;
}

export function calculateRetryDelay(
	attempt: number,
	rateLimitInfo: RateLimitInfo,
	config: RateLimitConfig,
): number {
	if (rateLimitInfo.retryAfter !== undefined) {
		return rateLimitInfo.retryAfter;
	}

	const delay =
		config.initialRetryDelay * Math.pow(config.backoffMultiplier, attempt - 1);

	return Math.min(delay, 60000);
}

export async function sleep(ms: number): Promise<void> {
	return new Promise((resolve) => setTimeout(resolve, ms));
}
