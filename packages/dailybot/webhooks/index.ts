import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { DailybotContext } from '../index';

// Dailybot button callbacks (dailybot.com/developers/api/messaging, "Interactive
// callback URLs" and "Modal buttons"):
// - A `messages.send` button with `callback_url` makes Dailybot POST to that URL
//   when someone clicks it (`event: "button_click"`), and, for a button with a
//   `modal_body`, when the modal is submitted (`event: "modal_submit"`, with the
//   inputs in `modal_fields`).
// - Headers: `X-Dailybot-Event`, `X-Dailybot-Delivery` (unique per click; a
//   retry repeats it), `X-Dailybot-Timestamp`, and `X-Dailybot-Signature:
//   t=<unix>, v1=<hex>`: the hex HMAC-SHA256 of `<t>.<raw body>`, keyed with the
//   organization's callback signing secret decoded from base64url. A timestamp
//   more than 5 minutes off is refused (the docs' replay window).
// - Dailybot retries once, after 500 ms, on a 5xx, a 429 or a network error;
//   any other 4xx is final.
// - The signing secret is one per organization, made the first time a message
//   with a callback_url is sent; the API never returns it (an admin hands it out).

/** The longest gap between the signed timestamp and now, either way. */
const MAX_SKEW_SECONDS = 5 * 60;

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

function parseBody(value: unknown): unknown {
	if (typeof value !== 'string') return value;
	try {
		return JSON.parse(value);
	} catch {
		return undefined;
	}
}

/** `t` and `v1` from `X-Dailybot-Signature: t=<unix>, v1=<hex>`. */
function signatureParts(
	value: string | undefined,
): { t: string; v1: string } | undefined {
	if (!value) return undefined;
	const parts: Record<string, string> = {};
	for (const piece of value.split(',')) {
		const at = piece.indexOf('=');
		if (at > 0) parts[piece.slice(0, at).trim()] = piece.slice(at + 1).trim();
	}
	const { t, v1 } = parts;
	return t && v1 ? { t, v1 } : undefined;
}

/**
 * Checks `X-Dailybot-Signature` with the organization's callback signing
 * secret (base64url, as Dailybot hands it out): true when `v1` is the
 * HMAC-SHA256 of `<t>.<raw body>` and `t` is within five minutes of now.
 */
export function verifyDailybotSignature(
	request: Pick<WebhookRequest, 'headers' | 'rawBody'>,
	secret: string,
): boolean {
	const parts = signatureParts(header(request.headers, 'x-dailybot-signature'));
	const key = Buffer.from((secret ?? '').trim(), 'base64url');
	if (!parts || !key.length || request.rawBody === undefined) return false;
	if (!/^\d{1,12}$/.test(parts.t) || !/^[0-9a-f]{64}$/i.test(parts.v1)) {
		return false;
	}
	const age = Math.floor(Date.now() / 1000) - Number(parts.t);
	if (Math.abs(age) > MAX_SKEW_SECONDS) return false;
	const expected = createHmac('sha256', key)
		.update(`${parts.t}.`)
		.update(request.rawBody)
		.digest();
	return timingSafeEqual(expected, Buffer.from(parts.v1, 'hex'));
}

const person = z
	.object({
		id: z.string().optional(),
		email: z.string().nullish(),
		display_name: z.string().nullish(),
		external_id: z.string().nullish(),
	})
	.passthrough();

/** The body of a button callback; `event` says which kind. */
const callback = z
	.object({
		event: z.string(),
		bot_message_id: z.string().optional(),
		button: z
			.object({ id: z.string().optional(), value: z.string().nullish() })
			.passthrough()
			.optional(),
		user: person.nullish(),
		organization: z
			.object({ id: z.string().optional(), name: z.string().nullish() })
			.passthrough()
			.nullish(),
		platform: z.string().nullish(),
		channel: z
			.object({ id: z.string().optional(), type: z.string().nullish() })
			.passthrough()
			.nullish(),
		modal_fields: z.record(z.string(), z.unknown()).nullish(),
		metadata: z.record(z.string(), z.unknown()).nullish(),
		sent_at: z.string().nullish(),
		clicked_at: z.string().nullish(),
	})
	.passthrough();

export type DailybotCallback = z.output<typeof callback>;

const clickPayload = callback.extend({ event: z.literal('button_click') });
const submitPayload = callback.extend({ event: z.literal('modal_submit') });

function eventOf(request: RawWebhookRequest): string | undefined {
	const body = parseBody(request.body) as { event?: unknown } | undefined;
	const named = header(request.headers, 'x-dailybot-event');
	const inBody = typeof body?.event === 'string' ? body.event : undefined;
	// Both must agree when both are present, so a body can't relabel a delivery.
	if (named && inBody && named !== inBody) return undefined;
	return inBody ?? named;
}

function callbackWebhook<S extends typeof clickPayload | typeof submitPayload>(
	event: 'button_click' | 'modal_submit',
	schema: S,
): CorsairWebhook<DailybotContext, unknown, z.output<S>> {
	return {
		// The event's own match never needs the signature header, which Hub does
		// not store, so a Hub retry (plugin named, no signature) still matches;
		// the handler refuses it unless Hub verified it.
		match: (request) => eventOf(request) === event,
		handler: async (ctx, request) => {
			if (
				request.hubVerified !== true &&
				!verifyDailybotSignature(request, ctx.key)
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Dailybot signature',
				};
			}
			const parsed = schema.safeParse(
				parseBody(request.rawBody ?? request.payload),
			);
			if (!parsed.success) {
				return {
					success: false,
					statusCode: 400,
					error: `Dailybot ${event} body is not a callback event`,
				};
			}
			// safeParse widens the output to the union of both schemas.
			return { success: true, data: parsed.data as z.output<S> };
		},
	};
}

export const dailybotWebhooksNested = {
	buttons: { clicked: callbackWebhook('button_click', clickPayload) },
	modals: { submitted: callbackWebhook('modal_submit', submitPayload) },
};

/**
 * The plugin-level matcher, used only when no plugin is named: a request
 * Dailybot signed carries `X-Dailybot-Signature` and names a callback event.
 */
export function matchDailybotWebhook(request: RawWebhookRequest): boolean {
	const event = eventOf(request);
	return (
		header(request.headers, 'x-dailybot-signature') !== undefined &&
		(event === 'button_click' || event === 'modal_submit')
	);
}

/**
 * Routes a callback to the tenant whose stored `organization_id` is the
 * Dailybot organization the body names (used when the URL names no tenant).
 */
export function matchDailybotTenantWebhook(
	request: RawWebhookRequest,
): { linkType: 'organization_id'; externalId: string } | null {
	const event = eventOf(request);
	if (event !== 'button_click' && event !== 'modal_submit') return null;
	const body = parseBody(request.body) as
		| { organization?: { id?: unknown } | null }
		| undefined;
	const id = body?.organization?.id;
	return typeof id === 'string' && id.trim()
		? { linkType: 'organization_id', externalId: id.trim() }
		: null;
}

export const dailybotWebhookSchemas = {
	'buttons.clicked': {
		description:
			'Someone clicked a messages.send button that has a callback_url. Carries the button id and value, who clicked (user), the organization, platform (slack, msteams, discord or hangouts for Google Chat), channel, the message metadata, sent_at and clicked_at.',
		payload: clickPayload,
	},
	'modals.submitted': {
		description:
			"Someone submitted the modal of a messages.send button that has a callback_url. Same fields as buttons.clicked, plus modal_fields: each input block's value by its name.",
		payload: submitPayload,
	},
} as const;
