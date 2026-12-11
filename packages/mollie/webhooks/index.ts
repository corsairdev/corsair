import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import type { MollieContext } from '../index';
import { maskMollie } from '../mask';

/**
 * Mollie next-gen webhook event types (docs.mollie.com/reference/webhooks-new,
 * "Event types"), grouped by resource. Each value is the event's `type`.
 */
export const MOLLIE_EVENTS = {
	payment: {
		authorized: 'payment.authorized',
		canceled: 'payment.canceled',
		expired: 'payment.expired',
		failed: 'payment.failed',
		paid: 'payment.paid',
		pending: 'payment.pending',
	},
	paymentLink: { paid: 'payment-link.paid' },
	refund: {
		canceled: 'refund.canceled',
		failed: 'refund.failed',
		pending: 'refund.pending',
		processing: 'refund.processing',
		queued: 'refund.queued',
		refunded: 'refund.refunded',
	},
	capture: { failed: 'capture.failed', succeeded: 'capture.succeeded' },
	chargeback: {
		received: 'chargeback.received',
		reversed: 'chargeback.reversed',
	},
	balanceTransaction: { created: 'balance-transaction.created' },
	connectBalanceTransfer: {
		failed: 'connect-balance-transfer.failed',
		succeeded: 'connect-balance-transfer.succeeded',
	},
	dispute: {
		created: 'dispute.created',
		resolved: 'dispute.resolved',
		updated: 'dispute.updated',
	},
	file: {
		accepted: 'file.accepted',
		failed: 'file.failed',
		rejected: 'file.rejected',
	},
	payout: {
		canceled: 'payout.canceled',
		completed: 'payout.completed',
		failed: 'payout.failed',
		initiated: 'payout.initiated',
		processingAtBank: 'payout.processing-at-bank',
	},
	salesInvoice: {
		canceled: 'sales-invoice.canceled',
		created: 'sales-invoice.created',
		issued: 'sales-invoice.issued',
		paid: 'sales-invoice.paid',
	},
	unmatchedCreditTransfer: {
		expired: 'unmatched-credit-transfer.expired',
		matched: 'unmatched-credit-transfer.matched',
		received: 'unmatched-credit-transfer.received',
		returned: 'unmatched-credit-transfer.returned',
	},
	businessAccountTransfer: {
		blocked: 'business-account-transfer.blocked',
		failed: 'business-account-transfer.failed',
		initiated: 'business-account-transfer.initiated',
		pendingReview: 'business-account-transfer.pending-review',
		processed: 'business-account-transfer.processed',
		requested: 'business-account-transfer.requested',
		returned: 'business-account-transfer.returned',
	},
} as const;

/** The header Mollie signs each event in: `sha256=<hex HMAC-SHA256 of the body>`. */
export const MOLLIE_SIGNATURE_HEADER = 'x-mollie-signature';

/**
 * The event object every delivery carries ("Example event"); `_embedded.entity`
 * is the full resource snapshot when the subscription sends full payloads.
 */
export const mollieEventSchema = z
	.object({
		resource: z.literal('event'),
		id: z.string(),
		type: z.string(),
		entityId: z.string().optional(),
		createdAt: z.string(),
		_embedded: z.record(z.string(), z.unknown()).nullable().optional(),
		_links: z.record(z.string(), z.unknown()).optional(),
	})
	.passthrough();

export type MollieEvent = z.infer<typeof mollieEventSchema>;

// `unknown` because a delivery body is a string or already-parsed JSON.
function decode(body: unknown): unknown {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body) as unknown;
	} catch {
		return undefined;
	}
}

function eventOf(body: unknown): MollieEvent | undefined {
	const parsed = mollieEventSchema.safeParse(decode(body));
	return parsed.success ? parsed.data : undefined;
}

/** Every value of the header, however the server joined repeated headers. */
function headerValues(
	headers: RawWebhookRequest['headers'],
	name: string,
): string[] {
	const values: string[] = [];
	for (const [key, value] of Object.entries(headers)) {
		if (key.toLowerCase() !== name) continue;
		const list = Array.isArray(value) ? value : [value];
		for (const item of list) {
			if (typeof item !== 'string') continue;
			for (const part of item.split(',')) {
				if (part.trim()) values.push(part.trim());
			}
		}
	}
	return values;
}

/**
 * The secrets stored on the account (`webhook_signature`). webhooks.create
 * stores a JSON object of subscription id -> secret; a secret stored by hand
 * (a webhook made in the dashboard) is used whole (Y90): a space or a comma
 * in it is part of the secret, never a separator.
 */
export function parseMollieSecrets(
	stored: string | null | undefined,
): string[] {
	const text = (stored ?? '').trim();
	if (!text) return [];
	if (text.startsWith('{')) {
		try {
			const parsed = JSON.parse(text) as unknown;
			if (typeof parsed === 'object' && parsed !== null) {
				return Object.values(parsed).filter(
					(value): value is string =>
						typeof value === 'string' && value.length > 0,
				);
			}
		} catch {
			// Not JSON: the whole text is one secret.
		}
	}
	return [text];
}

/**
 * True when one of the `X-Mollie-Signature` values is `sha256=` plus the hex
 * HMAC-SHA256 of the unaltered body with one of the secrets. Every pair is
 * compared, so the time taken doesn't tell which one matched.
 */
export function mollieSignatureValid(
	rawBody: string,
	signatures: readonly string[],
	secrets: readonly string[],
): boolean {
	if (signatures.length === 0 || secrets.length === 0) return false;
	const given = signatures
		.map((value) => value.replace(/^sha256=/i, '').toLowerCase())
		.filter((hex) => /^[0-9a-f]{64}$/.test(hex))
		.map((hex) => Buffer.from(hex, 'hex'));
	let valid = false;
	for (const secret of secrets) {
		const expected = createHmac('sha256', secret).update(rawBody).digest();
		for (const signature of given) {
			if (timingSafeEqual(expected, signature)) valid = true;
		}
	}
	return valid;
}

const KNOWN = new Set<string>(
	Object.values(MOLLIE_EVENTS).flatMap((group) => Object.values(group)),
);

/**
 * True for any Mollie next-gen event body (read from the body only: Hub
 * retries drop signature headers), a type this plugin knows or not, so a type
 * added later is still checked and answered (other.event). A classic payment
 * webhook (`id=tr_...`, form-encoded, unsigned) never matches.
 */
export function matchMollieWebhook(request: RawWebhookRequest): boolean {
	const event = eventOf(request.body);
	return event !== undefined && event.id.startsWith('event_');
}

/**
 * What other.event hands over for a type this plugin has no schema for: the
 * envelope only, since its embedded entity could hold fields mask.ts doesn't know.
 */
export const mollieOtherEventSchema = z
	.object({
		unhandled: z
			.string()
			.describe("The event's type, which this plugin has no schema for."),
		id: z.string(),
		entityId: z.string().optional(),
		createdAt: z.string(),
	})
	.strict();

export type MollieOtherEvent = z.infer<typeof mollieOtherEventSchema>;

function mollieWebhook<T>(
	accepts: (type: string) => boolean,
	result: (event: MollieEvent) => T,
): CorsairWebhook<MollieContext, unknown, T> {
	return {
		match: (request) => {
			const type = eventOf(request.body)?.type;
			return type !== undefined && accepts(type);
		},
		handler: async (ctx, request) => {
			const raw =
				request.rawBody ??
				(typeof request.payload === 'string' ? request.payload : undefined);
			const event = eventOf(raw ?? request.payload);
			if (!event || !accepts(event.type)) {
				return {
					success: false,
					statusCode: 400,
					error: 'Malformed Mollie event',
				};
			}
			if (request.hubVerified !== true) {
				if (
					raw === undefined ||
					!mollieSignatureValid(
						raw,
						headerValues(request.headers, MOLLIE_SIGNATURE_HEADER),
						parseMollieSecrets(ctx.key),
					)
				) {
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid Mollie event signature',
					};
				}
			}
			return { success: true, data: result(event) };
		},
	};
}

const masked = (event: MollieEvent) => maskMollie(event) as MollieEvent;

type Group = keyof typeof MOLLIE_EVENTS;
type Tree = {
	[G in Group]: {
		[E in keyof (typeof MOLLIE_EVENTS)[G]]: CorsairWebhook<
			MollieContext,
			unknown,
			MollieEvent
		>;
	};
} & {
	other: {
		event: CorsairWebhook<MollieContext, unknown, MollieOtherEvent>;
	};
};

export const mollieWebhooks = {
	...Object.fromEntries(
		Object.entries(MOLLIE_EVENTS).map(([group, events]) => [
			group,
			Object.fromEntries(
				Object.entries(events).map(([name, type]) => [
					name,
					mollieWebhook((given) => given === type, masked),
				]),
			),
		]),
	),
	other: {
		event: mollieWebhook(
			(given) => !KNOWN.has(given),
			(event): MollieOtherEvent => ({
				unhandled: event.type,
				id: event.id,
				...(event.entityId ? { entityId: event.entityId } : {}),
				createdAt: event.createdAt,
			}),
		),
	},
} as Tree;

const RESOURCE: Record<Group, string> = {
	payment: 'A payment',
	paymentLink: 'A payment link',
	refund: 'A refund',
	capture: 'A capture',
	chargeback: 'A chargeback',
	balanceTransaction: 'A balance transaction',
	connectBalanceTransfer: 'A Connect balance transfer',
	dispute: 'A dispute',
	file: 'An uploaded file',
	payout: 'A payout',
	salesInvoice: 'A sales invoice',
	unmatchedCreditTransfer: 'An unmatched credit transfer',
	businessAccountTransfer: 'A business account transfer (beta)',
};

export const mollieWebhookSchemas = {
	...Object.fromEntries(
		Object.entries(MOLLIE_EVENTS).flatMap(([group, events]) =>
			Object.entries(events).map(([name, type]) => [
				`${group}.${name}`,
				{
					description: `Mollie \`${type}\` event: ${RESOURCE[group as Group]} is now ${type.split('.')[1]?.replaceAll('-', ' ')}. The resource snapshot sits in \`_embedded.entity\` (IBANs, bank account and VAT numbers masked to the last 4).`,
					payload: mollieEventSchema,
				},
			]),
		),
	),
	'other.event': {
		description:
			'Any other Mollie event type (one added after this plugin was built, or a test event): checked like the others and answered 200, handing over the type, id, entity id and date only, since its embedded entity could hold fields this plugin does not mask.',
		payload: mollieOtherEventSchema,
	},
} as Record<
	string,
	{
		description: string;
		payload: typeof mollieEventSchema | typeof mollieOtherEventSchema;
	}
>;

/** The stored secrets as subscription id -> secret (a hand-stored secret keeps the key `dashboard`). */
function secretMap(stored: string | null | undefined): Record<string, string> {
	const text = (stored ?? '').trim();
	if (!text) return {};
	if (text.startsWith('{')) {
		try {
			const parsed = JSON.parse(text) as unknown;
			if (typeof parsed === 'object' && parsed !== null) {
				return Object.fromEntries(
					Object.entries(parsed).filter(
						(entry): entry is [string, string] =>
							typeof entry[1] === 'string' && entry[1].length > 0,
					),
				);
			}
		} catch {
			// Not JSON: the whole text is one secret.
		}
	}
	return { dashboard: text };
}

/** `webhook_signature` with `secret` stored for subscription `id` (webhooks.create). */
export function withMollieSecret(
	stored: string | null | undefined,
	id: string,
	secret: string,
): string {
	return JSON.stringify({ ...secretMap(stored), [id]: secret });
}

/**
 * `webhook_signature` without subscription `id`'s secret (webhooks.delete), or
 * undefined when nothing changes.
 */
export function withoutMollieSecret(
	stored: string | null | undefined,
	id: string,
): string | undefined {
	const map = secretMap(stored);
	if (!Object.hasOwn(map, id)) return undefined;
	delete map[id];
	return JSON.stringify(map);
}
