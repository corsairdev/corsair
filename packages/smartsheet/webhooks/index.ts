import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { z } from 'zod';
import type { SmartsheetContext } from '../index';

// Smartsheet webhooks (developers.smartsheet.com/api/smartsheet/guides/webhooks):
// - enabling a webhook, and every 100 callbacks after that, sends a
//   verification request: a `Smartsheet-Hook-Challenge` header and a body of
//   only `{ challenge, webhookId }`. The answer echoes the value in the
//   `Smartsheet-Hook-Response` header or a `smartsheetHookResponse` field.
// - every callback is signed: `Smartsheet-Hmac-SHA256` is the hex HMAC-SHA256
//   of the body with the webhook's `sharedSecret`.
// - event callbacks carry `scope` (`sheet` or `plan`), `scopeObjectId` and a
//   "skinny" `events` list; status change callbacks carry `newWebhookStatus`.
// Every match reads the body: Hub keeps no signature headers for retries.

const SIGNATURE_HEADER = 'smartsheet-hmac-sha256';
const CHALLENGE_HEADER = 'smartsheet-hook-challenge';

// Smartsheet ids are 64-bit integers sent as JSON numbers; they are read as
// numbers or digit strings.
const id = z.union([z.number(), z.string().regex(/^\d+$/)]);

const callbackCore = {
	webhookId: id,
	scopeObjectId: id.nullish(),
	nonce: z.string().nullish(),
	timestamp: z.string().nullish(),
};

/** One event of a sheet callback: what changed, never the changed data. */
const SheetEventSchema = z.looseObject({
	objectType: z.string(),
	eventType: z.string(),
	id: id.nullish(),
	rowId: id.nullish(),
	columnId: id.nullish(),
	userId: id.nullish(),
	changeAgent: z.string().nullish(),
	timestamp: z.string().nullish(),
});

/** One event of a plan callback (a user's seat type changed). */
const PlanEventSchema = z.looseObject({
	objectType: z.string(),
	eventType: z.string(),
	planId: id.nullish(),
	userId: id.nullish(),
	emailAddress: z.string().nullish(),
	seatType: z.string().nullish(),
	timestamp: z.string().nullish(),
});

export const SmartsheetVerificationSchema = z.looseObject({
	challenge: z.string().min(1),
	webhookId: id,
});

export const SmartsheetStatusChangeSchema = z.looseObject({
	...callbackCore,
	scope: z.string().nullish(),
	newWebhookStatus: z.string().min(1),
});

export const SmartsheetSheetCallbackSchema = z.looseObject({
	...callbackCore,
	scope: z.literal('sheet'),
	newWebhookStatus: z.null().optional(),
	events: z.array(SheetEventSchema),
});

export const SmartsheetPlanCallbackSchema = z.looseObject({
	...callbackCore,
	scope: z.literal('plan'),
	newWebhookStatus: z.null().optional(),
	events: z.array(PlanEventSchema),
});

const VerificationAnswerSchema = z.object({
	smartsheetHookResponse: z.string(),
});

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
 * Checks `Smartsheet-Hmac-SHA256` against the raw body: the hex HMAC-SHA256
 * of the body keyed with the webhook's shared secret.
 */
export function verifySmartsheetSignature(
	request: Pick<WebhookRequest, 'headers' | 'rawBody'>,
	secret: string,
): boolean {
	const signature = header(request.headers, SIGNATURE_HEADER)?.trim();
	if (!secret || !signature || request.rawBody === undefined) return false;
	if (!/^[0-9a-f]{64}$/i.test(signature)) return false;
	const digest = createHmac('sha256', secret).update(request.rawBody).digest();
	return timingSafeEqual(digest, Buffer.from(signature, 'hex'));
}

function signedCallback<T extends z.ZodType>(
	schema: T,
): CorsairWebhook<SmartsheetContext, unknown, z.output<T>> {
	return {
		match: (request) => schema.safeParse(parseBody(request.body)).success,
		handler: async (ctx, request) => {
			// Hub checked the signature before delivering (rule: hubVerified).
			if (
				request.hubVerified !== true &&
				!verifySmartsheetSignature(request, ctx.key)
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Smartsheet-Hmac-SHA256 signature',
				};
			}
			const parsed = schema.safeParse(
				parseBody(request.rawBody ?? request.payload),
			);
			if (!parsed.success) {
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Smartsheet callback',
				};
			}
			return { success: true, data: parsed.data };
		},
	};
}

/**
 * The verification request: answered with the challenge in both the
 * `Smartsheet-Hook-Response` header and the `smartsheetHookResponse` field,
 * as Smartsheet accepts either. It carries no signature of its own.
 */
const verification: CorsairWebhook<
	SmartsheetContext,
	unknown,
	z.output<typeof VerificationAnswerSchema>
> = {
	match: (request) =>
		SmartsheetVerificationSchema.safeParse(parseBody(request.body)).success,
	handler: async (_ctx, request) => {
		const parsed = SmartsheetVerificationSchema.safeParse(
			parseBody(request.rawBody ?? request.payload),
		);
		if (!parsed.success) {
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid Smartsheet verification request',
			};
		}
		const challenge = parsed.data.challenge;
		return {
			success: true,
			responseHeaders: { 'Smartsheet-Hook-Response': challenge },
			returnToSender: { smartsheetHookResponse: challenge },
			data: { smartsheetHookResponse: challenge },
		};
	},
};

export const smartsheetWebhooksNested = {
	webhook: {
		verification,
		statusChanged: signedCallback(SmartsheetStatusChangeSchema),
	},
	sheet: {
		events: signedCallback(SmartsheetSheetCallbackSchema),
	},
	plan: {
		events: signedCallback(SmartsheetPlanCallbackSchema),
	},
};

export const smartsheetWebhookSchemas = {
	'webhook.verification': {
		description:
			'Smartsheet checks the callback URL when a webhook is enabled and every 100 callbacks; the plugin echoes the challenge.',
		payload: SmartsheetVerificationSchema,
		response: VerificationAnswerSchema,
	},
	'webhook.statusChanged': {
		description:
			'Smartsheet disabled or re-enabled a webhook (newWebhookStatus), for example after the owner lost access to the sheet.',
		payload: SmartsheetStatusChangeSchema,
	},
	'sheet.events': {
		description:
			'Rows, cells, columns, comments, discussions or attachments of a watched sheet changed. Each event names the object and the change; read the sheet for the data.',
		payload: SmartsheetSheetCallbackSchema,
	},
	'plan.events': {
		description:
			"A plan-scoped webhook event, such as a user's seat type changing.",
		payload: SmartsheetPlanCallbackSchema,
	},
};

/** A Smartsheet request: its headers, or a body only Smartsheet sends. */
export function matchSmartsheetWebhook(request: RawWebhookRequest): boolean {
	if (
		header(request.headers, SIGNATURE_HEADER) ||
		header(request.headers, CHALLENGE_HEADER)
	) {
		return true;
	}
	const body = parseBody(request.body);
	return (
		SmartsheetVerificationSchema.safeParse(body).success ||
		SmartsheetStatusChangeSchema.safeParse(body).success ||
		SmartsheetSheetCallbackSchema.safeParse(body).success ||
		SmartsheetPlanCallbackSchema.safeParse(body).success
	);
}

/**
 * Each tenant owns its webhooks: deliveries route by `webhookId`. The id is
 * read from the raw text, so a 64-bit id keeps every digit.
 */
export function matchSmartsheetTenantWebhook(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	const raw =
		typeof request.body === 'string'
			? request.body
			: JSON.stringify(request.body ?? null);
	const found = /"webhookId"\s*:\s*"?(\d+)"?/.exec(raw);
	return found?.[1] ? { linkType: 'webhook_id', externalId: found[1] } : null;
}
