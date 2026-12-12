import { timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import { tryGetStoredKey } from '../client';
import type { FinmoContext } from '../index';
import { protectFinmoWebhook } from '../privacy';

const events = {
	'checkouts.created': 'CHECKOUT_CREATED',
	'checkouts.completed': 'CHECKOUT_COMPLETED',
	'checkouts.cancelled': 'CHECKOUT_CANCELLED',
	'checkouts.expired': 'CHECKOUT_EXPIRED',
	'payins.created': 'PAYIN_CREATED',
	'payins.completed': 'PAYIN_COMPLETED',
	'payins.cancelled': 'PAYIN_CANCELLED',
	'payins.expired': 'PAYIN_EXPIRED',
	'payins.feesPaid': 'FEES_PAYMENT',
	'payins.toppedUp': 'TOPUP',
	'payins.virtualAccountCompleted': 'VA_PAYIN_COMPLETED',
	'refunds.created': 'REFUND_CREATED',
	'refunds.completed': 'REFUND_COMPLETED',
	'customers.created': 'CUSTOMER_CREATED',
	'customers.updated': 'CUSTOMER_UPDATED',
	'customers.deleted': 'CUSTOMER_DELETED',
	'wallets.created': 'WALLET_CREATED',
	'virtualAccounts.created': 'VIRTUAL_ACCOUNT_CREATED',
	'virtualAccounts.deleted': 'VIRTUAL_ACCOUNT_DELETED',
	'payouts.created': 'PAYOUT_CREATED',
	'payouts.completed': 'PAYOUT_COMPLETED',
	'payouts.failed': 'PAYOUT_FAILED',
	'payouts.returned': 'PAYOUT_RETURNED',
	'walletTransfers.completed': 'WALLET_FUND_TRANSFER',
} as const;
type Event = (typeof events)[keyof typeof events];

const webhookPayload = z.looseObject({
	webhook_notification_id: z.string().min(1),
	org_id: z.string().min(1),
	event_id: z.string().min(1),
	event_type: z.string().min(1),
	event_name: z.string().min(1),
	event_detail: z.record(z.string(), z.unknown()),
	created_at: z.string().optional(),
	updated_at: z.string().optional(),
});
type Payload = z.infer<typeof webhookPayload>;

function readPayload(body: unknown) {
	const parsed = webhookPayload.safeParse(body);
	return parsed.success ? parsed.data : undefined;
}

const supported = new Set<string>(Object.values(events));

export function finmoWebhookMatcher(request: RawWebhookRequest) {
	const payload = readPayload(request.body);
	return payload !== undefined && supported.has(payload.event_name);
}

export function finmoTenantMatcher(request: RawWebhookRequest) {
	const payload = readPayload(request.body);
	return payload && supported.has(payload.event_name)
		? { linkType: 'webhook_org_id', externalId: payload.org_id }
		: null;
}

function sameToken(headers: RawWebhookRequest['headers'], token: string) {
	const supplied = Object.entries(headers).find(
		([key]) => key.toLowerCase() === 'x-security-token',
	)?.[1];
	if (!token || typeof supplied !== 'string') return false;
	const actual = Buffer.from(supplied);
	const expected = Buffer.from(token);
	return actual.length === expected.length && timingSafeEqual(actual, expected);
}

function eventHandler(
	event: Event,
): CorsairWebhook<FinmoContext, Payload, Payload> {
	return {
		match: ({ body }) => readPayload(body)?.event_name === event,
		handler: async (ctx, request) => {
			if (!request.hubVerified && !sameToken(request.headers, ctx.key)) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Finmo webhook token.',
				};
			}
			const event = readPayload(request.payload);
			if (!event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Finmo webhook payload.',
				};
			if (!request.hubVerified) {
				const stored = await tryGetStoredKey(() =>
					ctx.keys?.get_webhook_org_id?.(),
				);
				const org =
					stored ??
					(ctx.tenantId === 'default' ? ctx.options.webhookOrgId : undefined);
				if (event.org_id !== org) {
					return {
						success: false,
						statusCode: 403,
						error: 'Finmo webhook organization does not match this tenant.',
					};
				}
			}
			const safe = webhookPayload.safeParse(protectFinmoWebhook(event));
			if (!safe.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Finmo webhook payload.',
				};
			// Core returns the parsed body separately from handler data.
			const envelope = request.payload as Record<string, unknown>;
			for (const field of Object.keys(envelope)) {
				if (!Object.hasOwn(safe.data, field)) delete envelope[field];
			}
			Object.assign(envelope, safe.data);
			return { success: true, data: safe.data };
		},
	};
}

export const finmoWebhooks = {
	checkouts: {
		created: eventHandler(events['checkouts.created']),
		completed: eventHandler(events['checkouts.completed']),
		cancelled: eventHandler(events['checkouts.cancelled']),
		expired: eventHandler(events['checkouts.expired']),
	},
	payins: {
		created: eventHandler(events['payins.created']),
		completed: eventHandler(events['payins.completed']),
		cancelled: eventHandler(events['payins.cancelled']),
		expired: eventHandler(events['payins.expired']),
		feesPaid: eventHandler(events['payins.feesPaid']),
		toppedUp: eventHandler(events['payins.toppedUp']),
		virtualAccountCompleted: eventHandler(
			events['payins.virtualAccountCompleted'],
		),
	},
	refunds: {
		created: eventHandler(events['refunds.created']),
		completed: eventHandler(events['refunds.completed']),
	},
	customers: {
		created: eventHandler(events['customers.created']),
		updated: eventHandler(events['customers.updated']),
		deleted: eventHandler(events['customers.deleted']),
	},
	wallets: {
		created: eventHandler(events['wallets.created']),
	},
	virtualAccounts: {
		created: eventHandler(events['virtualAccounts.created']),
		deleted: eventHandler(events['virtualAccounts.deleted']),
	},
	payouts: {
		created: eventHandler(events['payouts.created']),
		completed: eventHandler(events['payouts.completed']),
		failed: eventHandler(events['payouts.failed']),
		returned: eventHandler(events['payouts.returned']),
	},
	walletTransfers: {
		completed: eventHandler(events['walletTransfers.completed']),
	},
};

export const finmoWebhookSchemas = Object.fromEntries(
	Object.entries(events).map(([action, event]) => [
		action,
		{
			description: `Finmo ${event.toLowerCase().replaceAll('_', ' ')} event.`,
			payload: webhookPayload,
			response: webhookPayload,
		},
	]),
);
