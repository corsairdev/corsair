import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { FullEnrichContext } from '../index';

// FullEnrich webhooks (docs.fullenrich.com/api/v2/general/webhooks):
// - An enrichment or reverse email lookup started with `webhook_url` gets one
//   POST when the whole batch is done, has run out of credits or was
//   cancelled. `webhook_events.contact_finished` gets one POST per contact as
//   soon as that contact is done (status IN_PROGRESS, one record in `data`).
//   The plugin sets both from its webhookUrl / contactWebhookUrl options.
// - The body is what the GET endpoint returns: `{ id, name, status, cost,
//   data }`. Enrichment records hold `input`, `custom`, `contact_info` and
//   `profile`; reverse lookup records hold `input.email`, `custom` and
//   `profile`.
// - `X-Signature-SHA1` is the HMAC-SHA1 of the raw body keyed with the
//   account's API key, in lowercase hex. A delivery that fails is retried
//   every minute, up to 5 times.
// - The body names no account (only the batch id), so a delivery is checked
//   against the API key of the account it is processed for. Every match reads
//   the body: Hub keeps no signature headers for retries.

const SIGNATURE_HEADER = 'x-signature-sha1';
const CONTACT_FINISHED_STATUS = 'IN_PROGRESS';

/** One contact: an enrichment record or a reverse lookup record. */
const FullEnrichRecordSchema = z.looseObject({
	input: z.looseObject({}),
	custom: z.record(z.string(), z.unknown()).nullish(),
	contact_info: z.looseObject({}).nullish(),
	profile: z.looseObject({}).nullish(),
});

/**
 * An enrichment or reverse lookup result, as the GET endpoints return it.
 * Statuses: CREATED, IN_PROGRESS, CANCELED, CREDITS_INSUFFICIENT, FINISHED,
 * RATE_LIMIT, UNKNOWN.
 */
export const FullEnrichResultSchema = z.looseObject({
	id: z.guid(),
	name: z.string().nullish(),
	status: z.string().regex(/^[A-Z][A-Z_]*$/),
	cost: z.looseObject({ credits: z.number().nullish() }).nullish(),
	data: z.array(FullEnrichRecordSchema),
});
export type FullEnrichResult = z.infer<typeof FullEnrichResultSchema>;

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
 * Checks a delivery: `X-Signature-SHA1` is the HMAC-SHA1 of the raw body,
 * keyed with the account's API key, compared in constant time.
 */
export function verifyFullEnrichSignature(
	request: Pick<WebhookRequest, 'headers' | 'rawBody'>,
	apiKey: string,
): boolean {
	const value = header(request.headers, SIGNATURE_HEADER)?.trim();
	if (!apiKey || !value || !/^[0-9a-f]{40}$/i.test(value)) return false;
	if (request.rawBody === undefined) return false;
	const digest = createHmac('sha1', apiKey)
		.update(request.rawBody, 'utf8')
		.digest();
	return timingSafeEqual(digest, Buffer.from(value, 'hex'));
}

// `unknown` because a webhook body is untrusted until parsed.
function resultOf(body: unknown): FullEnrichResult | undefined {
	const parsed = FullEnrichResultSchema.safeParse(parseBody(body));
	return parsed.success ? parsed.data : undefined;
}

function isContactEvent(result: FullEnrichResult): boolean {
	return result.status === CONTACT_FINISHED_STATUS;
}

/** True for a FullEnrich enrichment or reverse lookup delivery (read from the body). */
export function matchFullEnrichWebhook(request: RawWebhookRequest): boolean {
	return resultOf(request.body) !== undefined;
}

const INVALID_SIGNATURE = {
	success: false,
	statusCode: 401,
	error: 'Invalid X-Signature-SHA1',
} as const;

function resultWebhook(
	contactFinished: boolean,
): CorsairWebhook<FullEnrichContext, FullEnrichResult, FullEnrichResult> {
	return {
		match: (request) => {
			const result = resultOf(request.body);
			return result !== undefined && isContactEvent(result) === contactFinished;
		},
		handler: async (ctx, request) => {
			// Hub checked the signature before delivering (rule: hubVerified).
			if (
				request.hubVerified !== true &&
				!verifyFullEnrichSignature(request, ctx.key)
			) {
				return INVALID_SIGNATURE;
			}
			const result = resultOf(request.rawBody ?? request.payload);
			if (!result || isContactEvent(result) !== contactFinished) {
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid FullEnrich enrichment result',
				};
			}
			return { success: true, data: result };
		},
	};
}

export const fullenrichWebhooksNested = {
	enrichments: {
		finished: resultWebhook(false),
		contactFinished: resultWebhook(true),
	},
};

export const fullenrichWebhookSchemas = {
	'enrichments.finished': {
		description:
			'An enrichment or reverse email lookup ended (finished, out of credits or cancelled); the payload is its full result',
		payload: FullEnrichResultSchema,
		response: FullEnrichResultSchema,
	},
	'enrichments.contactFinished': {
		description:
			'One contact of a running enrichment or reverse email lookup is done; the payload holds that contact only',
		payload: FullEnrichResultSchema,
		response: FullEnrichResultSchema,
	},
};
