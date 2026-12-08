import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { ScrapflyContext } from '../index';

// Scrapfly webhooks (scrapfly.io/docs/scrape-api/webhook, /docs/crawler-api/webhook,
// /docs/alerting/webhook-payload):
// - Webhooks are created by name in the dashboard, one per project and
//   environment, and each has its own signing secret. A scrape queued with
//   `webhook_name` is delivered as the regular scrape response (`config`,
//   `context` naming the webhook, `result`); a crawl created with
//   `webhook_name` sends `{ event, payload }` for each crawler event; an alert
//   sends `{ event_id, alert_uuid, transition, metric, ... }`.
// - Scrape and crawler deliveries carry `X-Scrapfly-Webhook-Signature`: the
//   HMAC-SHA256 of the raw body with the webhook's secret, uppercase hex
//   (`X-Scrapfly-Webhook-Signature-Lowercase` has it in lowercase). Alert
//   deliveries sign `<X-Scrapfly-Webhook-Timestamp>.<raw body>` with the
//   alert's `hmac_key` instead.
// - Secrets: one secret, or a JSON object of secrets keyed by webhook name or
//   alert uuid (`{"orders": "…", "01HXYZ…": "…"}`). The payload's webhook name
//   (scrapes) or alert uuid (alerts) picks its secret; a crawler event names no
//   webhook, so it is checked against each configured secret.
// - Every match reads the body: Hub keeps no signature headers for retries.
// Screenshot and Extraction API deliveries are not handled: Scrapfly documents
// their queued answer but not the delivered body.

const SIGNATURE_HEADERS = [
	'x-scrapfly-webhook-signature',
	'x-scrapfly-webhook-signature-lowercase',
];
const TIMESTAMP_HEADER = 'x-scrapfly-webhook-timestamp';
/** Alert deliveries older or newer than this are refused (replay protection). */
const ALERT_TOLERANCE_MS = 5 * 60 * 1000;

const crawlerEvents = [
	'crawler_started',
	'crawler_url_visited',
	'crawler_url_failed',
	'crawler_url_skipped',
	'crawler_url_discovered',
	'crawler_finished',
	'crawler_stopped',
	'crawler_cancelled',
	'crawler_search_ready',
	'crawler_search_failed',
	'crawler_updated',
] as const;
type CrawlerEventName = (typeof crawlerEvents)[number];

const CrawlerStateSchema = z.looseObject({
	urls_visited: z.number().nullish(),
	urls_extracted: z.number().nullish(),
	urls_failed: z.number().nullish(),
	urls_skipped: z.number().nullish(),
	urls_to_crawl: z.number().nullish(),
	api_credit_used: z.number().nullish(),
	duration: z.number().nullish(),
	start_time: z.number().nullish(),
	stop_time: z.number().nullish(),
	stop_reason: z.string().nullish(),
});

/** One crawler event: `{ event, payload }`, the payload naming the crawl. */
export const ScrapflyCrawlerEventSchema = z.looseObject({
	event: z.enum(crawlerEvents),
	payload: z.looseObject({
		crawler_uuid: z.string().min(1),
		project: z.string().nullish(),
		env: z.string().nullish(),
		action: z.string().nullish(),
		seed_url: z.string().nullish(),
		url: z.string().nullish(),
		state: CrawlerStateSchema.nullish(),
		links: z.looseObject({}).nullish(),
	}),
});
export type ScrapflyCrawlerEvent = z.infer<typeof ScrapflyCrawlerEventSchema>;

/**
 * A scrape queued with `webhook_name`, delivered as the regular scrape
 * response. `context.webhook.secret` is removed before the handler returns it.
 */
export const ScrapflyScrapeResultSchema = z.looseObject({
	config: z.looseObject({ url: z.string().min(1) }),
	context: z.looseObject({
		webhook: z.looseObject({ name: z.string().nullish() }).nullish(),
	}),
	result: z.looseObject({}),
});
export type ScrapflyScrapeResult = z.infer<typeof ScrapflyScrapeResultSchema>;

/** An alert notification (a state transition, or `test_fire` from alerts.test). */
export const ScrapflyAlertEventSchema = z.looseObject({
	event_id: z.string().min(1),
	alert_uuid: z.string().min(1),
	project_uuid: z.string().nullish(),
	name: z.string().nullish(),
	transition: z.string().min(1),
	fired_at: z.string().nullish(),
	metric: z
		.looseObject({
			id: z.string().nullish(),
			dimensions: z.record(z.string(), z.unknown()).nullish(),
			window_m: z.number().nullish(),
			value: z.number().nullish(),
			threshold: z.number().nullish(),
			comparator: z.string().nullish(),
		})
		.nullish(),
	links: z.looseObject({}).nullish(),
});
export type ScrapflyAlertEvent = z.infer<typeof ScrapflyAlertEventSchema>;

// `unknown` because a webhook body is untrusted text or JSON until parsed.
function parseBody(value: unknown): unknown {
	if (typeof value !== 'string') return value;
	try {
		return JSON.parse(value);
	} catch {
		return undefined;
	}
}

function header(
	headers: RawWebhookRequest['headers'],
	name: string,
): string | undefined {
	for (const [field, value] of Object.entries(headers)) {
		if (field.toLowerCase() !== name) continue;
		if (typeof value === 'string') return value;
		if (Array.isArray(value) && typeof value[0] === 'string') return value[0];
	}
	return undefined;
}

/**
 * The configured secrets: one secret, or a JSON object of secrets keyed by
 * webhook name or alert uuid.
 */
export function scrapflySecrets(value: string): {
	byName: ReadonlyMap<string, string>;
	all: readonly string[];
} {
	const trimmed = value.trim();
	if (trimmed.startsWith('{')) {
		try {
			// `unknown` because the stored value is untrusted until checked.
			const parsed: unknown = JSON.parse(trimmed);
			if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
				const entries = Object.entries(parsed).filter(
					(entry): entry is [string, string] =>
						typeof entry[1] === 'string' && entry[1].length > 0,
				);
				return {
					byName: new Map(entries),
					all: entries.map(([, secret]) => secret),
				};
			}
		} catch {
			// Not JSON: the whole value is one secret.
		}
	}
	return { byName: new Map(), all: trimmed ? [trimmed] : [] };
}

function signatureBytes(
	headers: RawWebhookRequest['headers'],
): Buffer | undefined {
	for (const name of SIGNATURE_HEADERS) {
		const value = header(headers, name)?.trim();
		if (value && /^[0-9a-f]{64}$/i.test(value)) {
			return Buffer.from(value, 'hex');
		}
	}
	return undefined;
}

function signedBy(
	message: string,
	secrets: readonly string[],
	expected: Buffer,
) {
	// Every candidate is checked, so the time taken does not reveal which matched.
	let matched = false;
	for (const secret of secrets) {
		const digest = createHmac('sha256', secret).update(message).digest();
		if (timingSafeEqual(digest, expected)) matched = true;
	}
	return matched;
}

function candidates(secrets: string, name: string | null | undefined) {
	const parsed = scrapflySecrets(secrets);
	// With a map of secrets, a delivery that names a webhook (or alert) the map
	// lacks has no secret: another webhook's secret cannot vouch for it.
	// Deliveries that name none (crawler events) are checked against them all.
	if (name && parsed.byName.size > 0) {
		const named = parsed.byName.get(name);
		return named ? [named] : [];
	}
	return parsed.all;
}

/**
 * Checks a scrape or crawler delivery: `X-Scrapfly-Webhook-Signature` (or its
 * lowercase twin) is the HMAC-SHA256 of the raw body. `name` is the webhook
 * the payload names, when it names one.
 */
export function verifyScrapflySignature(
	request: Pick<WebhookRequest, 'headers' | 'rawBody'>,
	secrets: string,
	name?: string | null,
): boolean {
	const expected = signatureBytes(request.headers);
	if (!expected || request.rawBody === undefined) return false;
	return signedBy(request.rawBody, candidates(secrets, name), expected);
}

/**
 * Checks an alert delivery: the signature is the HMAC-SHA256 of
 * `<X-Scrapfly-Webhook-Timestamp>.<raw body>` with the alert's `hmac_key`, and
 * the timestamp is within five minutes of now.
 */
export function verifyScrapflyAlertSignature(
	request: Pick<WebhookRequest, 'headers' | 'rawBody'>,
	secrets: string,
	alertUuid: string | undefined,
	now = Date.now(),
): boolean {
	const expected = signatureBytes(request.headers);
	const timestamp = header(request.headers, TIMESTAMP_HEADER)?.trim();
	if (!expected || !timestamp || request.rawBody === undefined) return false;
	if (!/^\d{1,12}$/.test(timestamp)) return false;
	if (Math.abs(now - Number(timestamp) * 1000) > ALERT_TOLERANCE_MS) {
		return false;
	}
	return signedBy(
		`${timestamp}.${request.rawBody}`,
		candidates(secrets, alertUuid),
		expected,
	);
}

/** The scrape result without the webhook's signing secret. */
function withoutWebhookSecret(
	result: ScrapflyScrapeResult,
): ScrapflyScrapeResult {
	const webhook = result.context.webhook;
	if (!webhook || !('secret' in webhook)) return result;
	const { secret: _secret, ...rest } = webhook;
	return { ...result, context: { ...result.context, webhook: rest } };
}

function isCrawlerEvent(body: unknown, name?: CrawlerEventName): boolean {
	const parsed = ScrapflyCrawlerEventSchema.safeParse(parseBody(body));
	return parsed.success && (name === undefined || parsed.data.event === name);
}

function isScrapeResult(body: unknown): boolean {
	const parsed = parseBody(body);
	return (
		!isCrawlerEvent(parsed) &&
		ScrapflyScrapeResultSchema.safeParse(parsed).success
	);
}

function isAlertEvent(body: unknown): boolean {
	return ScrapflyAlertEventSchema.safeParse(parseBody(body)).success;
}

/** True for a Scrapfly scrape, crawler or alert delivery (read from the body). */
export function matchScrapflyWebhook(request: RawWebhookRequest): boolean {
	return (
		isCrawlerEvent(request.body) ||
		isScrapeResult(request.body) ||
		isAlertEvent(request.body)
	);
}

const INVALID_SIGNATURE = {
	success: false,
	statusCode: 401,
	error: 'Invalid X-Scrapfly-Webhook-Signature',
} as const;

function crawlerWebhook(
	name: CrawlerEventName,
): CorsairWebhook<ScrapflyContext, ScrapflyCrawlerEvent, ScrapflyCrawlerEvent> {
	return {
		match: (request) => isCrawlerEvent(request.body, name),
		handler: async (ctx, request) => {
			// Hub checked the signature before delivering (rule: hubVerified).
			if (
				request.hubVerified !== true &&
				!verifyScrapflySignature(request, ctx.key)
			) {
				return INVALID_SIGNATURE;
			}
			const parsed = ScrapflyCrawlerEventSchema.safeParse(
				parseBody(request.rawBody ?? request.payload),
			);
			if (!parsed.success || parsed.data.event !== name) {
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Scrapfly crawler event',
				};
			}
			return { success: true, data: parsed.data };
		},
	};
}

const scrapeCompleted: CorsairWebhook<
	ScrapflyContext,
	ScrapflyScrapeResult,
	ScrapflyScrapeResult
> = {
	match: (request) => isScrapeResult(request.body),
	handler: async (ctx, request) => {
		const parsed = ScrapflyScrapeResultSchema.safeParse(
			parseBody(request.rawBody ?? request.payload),
		);
		if (
			request.hubVerified !== true &&
			!verifyScrapflySignature(
				request,
				ctx.key,
				parsed.success ? parsed.data.context.webhook?.name : undefined,
			)
		) {
			return INVALID_SIGNATURE;
		}
		if (!parsed.success) {
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid Scrapfly scrape result',
			};
		}
		return { success: true, data: withoutWebhookSecret(parsed.data) };
	},
};

const alertNotified: CorsairWebhook<
	ScrapflyContext,
	ScrapflyAlertEvent,
	ScrapflyAlertEvent
> = {
	match: (request) => isAlertEvent(request.body),
	handler: async (ctx, request) => {
		const parsed = ScrapflyAlertEventSchema.safeParse(
			parseBody(request.rawBody ?? request.payload),
		);
		if (
			request.hubVerified !== true &&
			!verifyScrapflyAlertSignature(
				request,
				ctx.key,
				parsed.success ? parsed.data.alert_uuid : undefined,
			)
		) {
			return INVALID_SIGNATURE;
		}
		if (!parsed.success) {
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid Scrapfly alert notification',
			};
		}
		return { success: true, data: parsed.data };
	},
};

export const scrapflyWebhooksNested = {
	scrapes: {
		completed: scrapeCompleted,
	},
	crawls: {
		started: crawlerWebhook('crawler_started'),
		urlVisited: crawlerWebhook('crawler_url_visited'),
		urlFailed: crawlerWebhook('crawler_url_failed'),
		urlSkipped: crawlerWebhook('crawler_url_skipped'),
		urlDiscovered: crawlerWebhook('crawler_url_discovered'),
		finished: crawlerWebhook('crawler_finished'),
		stopped: crawlerWebhook('crawler_stopped'),
		cancelled: crawlerWebhook('crawler_cancelled'),
		searchReady: crawlerWebhook('crawler_search_ready'),
		searchFailed: crawlerWebhook('crawler_search_failed'),
		updated: crawlerWebhook('crawler_updated'),
	},
	alerts: {
		notified: alertNotified,
	},
};

function crawlerSchema(name: CrawlerEventName, description: string) {
	const shape = ScrapflyCrawlerEventSchema.extend({ event: z.literal(name) });
	return { description, payload: shape, response: shape };
}

export const scrapflyWebhookSchemas = {
	'scrapes.completed': {
		description:
			'A scrape queued with webhook_name finished; the payload is the scrape result',
		payload: ScrapflyScrapeResultSchema,
		response: ScrapflyScrapeResultSchema,
	},
	'crawls.started': crawlerSchema('crawler_started', 'A crawl started'),
	'crawls.urlVisited': crawlerSchema(
		'crawler_url_visited',
		'A crawl scraped a URL (one event per page)',
	),
	'crawls.urlFailed': crawlerSchema(
		'crawler_url_failed',
		'A crawl failed to scrape a URL',
	),
	'crawls.urlSkipped': crawlerSchema(
		'crawler_url_skipped',
		'A crawl skipped URLs (limits, filters, duplicates)',
	),
	'crawls.urlDiscovered': crawlerSchema(
		'crawler_url_discovered',
		'A crawl discovered new URLs on a page',
	),
	'crawls.finished': crawlerSchema(
		'crawler_finished',
		'A crawl finished with at least one page visited',
	),
	'crawls.stopped': crawlerSchema(
		'crawler_stopped',
		'A crawl stopped without visiting a page or on an error',
	),
	'crawls.cancelled': crawlerSchema(
		'crawler_cancelled',
		'A crawl was cancelled',
	),
	'crawls.searchReady': crawlerSchema(
		'crawler_search_ready',
		"A crawl's search index is ready to query",
	),
	'crawls.searchFailed': crawlerSchema(
		'crawler_search_failed',
		"A crawl's search index could not be built",
	),
	'crawls.updated': crawlerSchema(
		'crawler_updated',
		'A refresh run of a crawl finished',
	),
	'alerts.notified': {
		description:
			'An alert changed state (triggered, resolved, re-notified) or was test-fired',
		payload: ScrapflyAlertEventSchema,
		response: ScrapflyAlertEventSchema,
	},
};
