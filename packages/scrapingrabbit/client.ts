import type { OpenAPIConfig, RateLimitConfig } from 'corsair/http';
import { request } from 'corsair/http';
import { z } from 'zod';

const SCRAPINGRABBIT_API_BASE = 'https://api.scrapingrabbit.com/v1';

// ScrapingRabbit ends a call itself after 30 or 70 seconds, depending on the
// endpoint, and doesn't charge for it. Waiting a little longer than that lets
// its own answer arrive.
const TIMEOUT_MS = 80_000;

// Core's default waits for Retry-After on every 429. On the daily credit limit
// that header points at midnight UTC, so a call could hang for hours. A 429 is
// returned at once instead, with the wait in `error.retryAfter`.
const NO_TRANSPORT_RETRIES: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: { retryAfter: 'retry-after' },
};

// The errors `new Headers()` and fetch throw for other characters can quote the
// key, and they are TypeErrors, which look like a failed connection.
const PRINTABLE_ASCII = /^[\x20-\x7e]*$/;

const answerSchema = z.object({
	success: z.literal(true),
	// unknown: each endpoint has its own shape, checked by its own schema below.
	data: z.unknown(),
});

/** GETs an endpoint and returns the `data` part of the answer, checked against its schema. */
export async function getScrapingRabbitData<T>(
	path: string,
	apiKey: string,
	dataSchema: z.ZodType<T>,
	query?: Record<string, string | number | undefined>,
): Promise<T> {
	const key = apiKey.trim();
	if (!PRINTABLE_ASCII.test(key)) {
		throw new Error(
			'The ScrapingRabbit API key contains a line break or another character that a key cannot have. Copy it again and save it.',
		);
	}
	const config: OpenAPIConfig = {
		BASE: SCRAPINGRABBIT_API_BASE,
		VERSION: '1.0.0',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		TIMEOUT: TIMEOUT_MS,
		HEADERS: { 'x-api-key': key },
	};
	// unknown: nothing about the answer is certain before the schemas have read it.
	const answer = await request<unknown>(
		config,
		{ method: 'GET', url: path, query, requireJsonResponse: true },
		{ rateLimitConfig: NO_TRANSPORT_RETRIES },
	);
	return dataSchema.parse(answerSchema.parse(answer).data);
}
