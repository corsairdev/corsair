import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { z } from 'zod';
import type { BillcomContext } from '../index';
import { maskBillcomBankDetails } from '../mask';
import { billcomKeysFor, parseBillcomSigningKeys } from './keys';

/**
 * BILL event types (https://developer.bill.com/docs/webhooks), by the webhook
 * each one reaches. `test` is what `webhookSubscriptions.sendTest` sends.
 */
export const BILLCOM_EVENTS = {
	vendor: {
		created: 'vendor.created',
		updated: 'vendor.updated',
		archived: 'vendor.archived',
		restored: 'vendor.restored',
	},
	autopay: { failed: 'autopay.failed' },
	bill: {
		created: 'bill.created',
		updated: 'bill.updated',
		archived: 'bill.archived',
		restored: 'bill.restored',
	},
	payment: { updated: 'payment.updated', failed: 'payment.failed' },
	massPayment: { updated: 'mass-payment.updated' },
	bankAccount: {
		created: 'bank-account.created',
		updated: 'bank-account.updated',
	},
	cardAccount: {
		created: 'card-account.created',
		updated: 'card-account.updated',
	},
	invoice: {
		created: 'invoice.created',
		updated: 'invoice.updated',
		archived: 'invoice.archived',
		restored: 'invoice.restored',
	},
	riskVerification: { updated: 'risk-verification.updated' },
	spend: {
		transactionUpdated: 'spend.transaction.updated',
		reimbursementCreated: 'spend.reimbursement.created',
		reimbursementUpdated: 'spend.reimbursement.updated',
		reimbursementDeleted: 'spend.reimbursement.deleted',
		threeDsChallengeCreated: 'spend.three-ds-challenge.created',
	},
	subscription: { test: 'test' },
} as const;

/** The header BILL signs each notification in. */
export const BILLCOM_SIGNATURE_HEADER = 'x-bill-sha-signature';

const metadataSchema = z
	.object({
		eventId: z.string(),
		subscriptionId: z.string(),
		eventType: z.string(),
		version: z.string(),
		/** AP/AR events. */
		organizationId: z.string().optional(),
		/** Spend & Expense events. */
		spendCompanyUuid: z.string().optional(),
	})
	.passthrough();

/** `{ metadata, <resource>: {...} }`: the resource key is the event's object (`bill`, `bank-account`, `transaction`). */
export const billcomEventSchema = z
	.object({ metadata: metadataSchema })
	.catchall(z.unknown());

export type BillcomEvent = z.infer<typeof billcomEventSchema>;

// `unknown` because a delivery body is a string or already-parsed JSON.
function decode(body: unknown): unknown {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body) as unknown;
	} catch {
		return undefined;
	}
}

function eventOf(body: unknown): BillcomEvent | undefined {
	const parsed = billcomEventSchema.safeParse(decode(body));
	return parsed.success ? parsed.data : undefined;
}

function header(
	headers: RawWebhookRequest['headers'],
	name: string,
): string | undefined {
	const matches = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === name,
	);
	const value = matches.length === 1 ? matches[0]?.[1] : undefined;
	return typeof value === 'string' ? value.trim() : undefined;
}

/**
 * True when `signature` is the base64 HMAC-SHA256 of the body with one of
 * the keys. BILL signs the minified JSON; the raw body is tried first, then
 * its minified form (a proxy that reformatted it).
 */
export function billcomSignatureValid(
	rawBody: string,
	signature: string | undefined,
	keys: readonly string[],
): boolean {
	if (!signature || !/^[A-Za-z0-9+/]{43}=$/.test(signature)) return false;
	const given = Buffer.from(signature, 'base64');
	const bodies = [rawBody];
	const parsed = decode(rawBody);
	if (parsed !== undefined) {
		const minified = JSON.stringify(parsed);
		if (minified !== rawBody) bodies.push(minified);
	}
	let valid = false;
	for (const key of keys) {
		for (const body of bodies) {
			const expected = createHmac('sha256', key).update(body).digest();
			// Every pair is checked, so the time taken doesn't tell which key matched.
			if (timingSafeEqual(expected, given)) valid = true;
		}
	}
	return valid;
}

/** Routes a delivery to the account whose BILL organization (or Spend & Expense company) sent it. */
export function matchBillcomTenant(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	const event = eventOf(request.body);
	if (!event) return null;
	const { organizationId, spendCompanyUuid } = event.metadata;
	if (organizationId) {
		return { linkType: 'organization_id', externalId: organizationId };
	}
	if (spendCompanyUuid) {
		return { linkType: 'spend_company_id', externalId: spendCompanyUuid };
	}
	return null;
}

const KNOWN = new Set<string>(
	Object.values(BILLCOM_EVENTS).flatMap((group) => Object.values(group)),
);

/** True for a BILL notification body (read from the body only: Hub retries drop signature headers). */
export function matchBillcomWebhook(request: RawWebhookRequest): boolean {
	const event = eventOf(request.body);
	return event !== undefined && KNOWN.has(event.metadata.eventType);
}

function billcomWebhook(
	eventType: string,
): CorsairWebhook<BillcomContext, unknown, BillcomEvent> {
	return {
		match: (request) => eventOf(request.body)?.metadata.eventType === eventType,
		handler: async (ctx, request) => {
			const raw =
				request.rawBody ??
				(typeof request.payload === 'string' ? request.payload : undefined);
			const event = eventOf(raw ?? request.payload);
			if (!event || event.metadata.eventType !== eventType) {
				return {
					success: false,
					statusCode: 400,
					error: 'Malformed BILL notification',
				};
			}
			if (request.hubVerified !== true) {
				const keys = billcomKeysFor(
					parseBillcomSigningKeys(ctx.key),
					event.metadata.subscriptionId,
				);
				// Y96: BILL retries any answer but a 200 (2, 4, 8 and 16 seconds
				// later), then disables the subscription. No stored key is our gap
				// (the first event can land before webhookSubscriptions.create has
				// saved the securityKey), so answer 503 and let BILL retry; a
				// signature that doesn't match a stored key is a bad delivery: 401.
				if (keys.length === 0) {
					return {
						success: false,
						statusCode: 503,
						error:
							'No BILL signing key is stored for this account yet, so the notification cannot be checked',
					};
				}
				if (
					raw === undefined ||
					!billcomSignatureValid(
						raw,
						header(request.headers, BILLCOM_SIGNATURE_HEADER),
						keys,
					)
				) {
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid BILL notification signature',
					};
				}
			}
			return {
				success: true,
				data: maskBillcomBankDetails(event) as BillcomEvent,
			};
		},
	};
}

type Group = keyof typeof BILLCOM_EVENTS;
type Tree = {
	[G in Group]: {
		[E in keyof (typeof BILLCOM_EVENTS)[G]]: CorsairWebhook<
			BillcomContext,
			unknown,
			BillcomEvent
		>;
	};
};

export const billcomWebhooks = Object.fromEntries(
	Object.entries(BILLCOM_EVENTS).map(([group, events]) => [
		group,
		Object.fromEntries(
			Object.entries(events).map(([name, type]) => [
				name,
				billcomWebhook(type),
			]),
		),
	]),
) as Tree;

export const billcomWebhookSchemas = Object.fromEntries(
	Object.entries(BILLCOM_EVENTS).flatMap(([group, events]) =>
		Object.entries(events).map(([name, type]) => [
			`${group}.${name}`,
			{
				description:
					type === 'test'
						? 'A test notification sent by webhookSubscriptions.sendTest.'
						: `BILL \`${type}\` notification: the event metadata and the ${type.split('.').slice(0, -1).join(' ')} it is about (bank and routing numbers masked).`,
				payload: billcomEventSchema,
			},
		]),
	),
) as Record<
	string,
	{ description: string; payload: typeof billcomEventSchema }
>;
