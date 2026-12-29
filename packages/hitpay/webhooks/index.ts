import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import { tryGetStoredKey } from '../client';
import type { HitPayContext } from '../index';
import { protectHitPayWebhookOutput } from '../privacy';

const payload = z.looseObject({
	id: z.string().min(1),
	business_id: z.string().min(1).nullish(),
});
type HitPayEvent = z.infer<typeof payload>;

function header(
	headers: RawWebhookRequest['headers'],
	name: string,
): string | undefined {
	const value = Object.entries(headers).find(
		([key]) => key.toLowerCase() === name,
	)?.[1];
	return typeof value === 'string' && value.length > 0 ? value : undefined;
}

function topic(headers: RawWebhookRequest['headers']): string {
	const entity = header(headers, 'hitpay-event-object');
	const action = header(headers, 'hitpay-event-type');
	return entity && action ? `${entity}.${action}` : '';
}

export function hitpayWebhookMatcher(request: RawWebhookRequest): boolean {
	return events.has(topic(request.headers));
}

export function hitpayTenantMatch(request: RawWebhookRequest) {
	if (!hitpayWebhookMatcher(request)) return null;
	const externalId = payload.safeParse(request.body).data?.business_id;
	return externalId ? { linkType: 'webhook_business_id', externalId } : null;
}

function signatureOk(
	raw: string | undefined,
	signature: string | undefined,
	salt: string,
): boolean {
	if (!raw || !salt || !signature || !/^[0-9a-f]{64}$/i.test(signature))
		return false;
	return timingSafeEqual(
		Buffer.from(signature, 'hex'),
		createHmac('sha256', salt).update(raw).digest(),
	);
}

function register(event: string, description: string) {
	const handler: CorsairWebhook<HitPayContext, HitPayEvent, HitPayEvent> = {
		match: ({ headers }) => topic(headers) === event,
		handler: async (ctx, request) => {
			const parsed = payload.safeParse(
				protectHitPayWebhookOutput(request.payload),
			);
			if (!parsed.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid HitPay event payload',
				};
			if (!request.hubVerified) {
				if (
					!signatureOk(
						request.rawBody,
						header(request.headers, 'hitpay-signature'),
						ctx.key,
					)
				) {
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid HitPay event signature',
					};
				}
				const stored = await tryGetStoredKey(() =>
					ctx.keys?.get_webhook_business_id?.(),
				);
				const defaultTenant = (ctx.tenantId ?? 'default') === 'default';
				const expected =
					stored || (defaultTenant ? ctx.options.webhookBusinessId : undefined);
				const business = parsed.data.business_id;
				if (
					(business && expected && business !== expected) ||
					(!defaultTenant &&
						(!expected ||
							(!business && request.query?.tenantId !== ctx.tenantId)))
				) {
					return {
						success: false,
						statusCode: 403,
						error: 'HitPay webhook business does not match this account',
					};
				}
			}
			return { success: true, data: parsed.data };
		},
	};
	return { handler, schema: { description, payload, response: payload } };
}

const events = new Set([
	'charge.created',
	'charge.updated',
	'payout.created',
	'payout.failed',
	'order.created',
	'order.updated',
	'invoice.created',
	'transfer.created',
	'transfer.updated',
	'transfer.processing',
	'transfer.scheduled',
	'transfer.paid',
	'transfer.failed',
	'transfer.canceled',
	'payment_request.completed',
	'payment_request.failed',
	'recurring_billing.method_attached',
	'recurring_billing.method_detached',
	'recurring_billing.subscription_updated',
]);
const chargesCreated = register(
	'charge.created',
	'Once a payment is successfully completed.',
);
const chargesUpdated = register(
	'charge.updated',
	'Once a payment is refunded / partially refunded.',
);
const payoutsCreated = register(
	'payout.created',
	"Once a payout to the business's own bank account is successfully completed.",
);
const payoutsFailed = register(
	'payout.failed',
	"Once a payout to the business's own bank account fails and is reversed.",
);
const ordersCreated = register(
	'order.created',
	'Once an order is created successfully.',
);
const ordersUpdated = register(
	'order.updated',
	'Once an order status is updated.',
);
const invoicesCreated = register(
	'invoice.created',
	'Once the invoice is created.',
);
const transfersCreated = register(
	'transfer.created',
	'Once the transfer is created.',
);
const transfersUpdated = register(
	'transfer.updated',
	'Once the transfer is updated.',
);
const transfersProcessing = register(
	'transfer.processing',
	'Once the transfer is processed.',
);
const transfersScheduled = register(
	'transfer.scheduled',
	'Once the transfer is scheduled.',
);
const transfersPaid = register('transfer.paid', 'Once the transfer is paid.');
const transfersFailed = register(
	'transfer.failed',
	'Once the transfer is failed.',
);
const transfersCanceled = register(
	'transfer.canceled',
	'Once the transfer is canceled.',
);
const paymentRequestsCompleted = register(
	'payment_request.completed',
	'Once the payment request has been paid.',
);
const paymentRequestsFailed = register(
	'payment_request.failed',
	'Once the payment request received an error.',
);
const subscriptionsMethodAttached = register(
	'recurring_billing.method_attached',
	'Once a payment method is attached to a subscription.',
);
const subscriptionsMethodDetached = register(
	'recurring_billing.method_detached',
	'Once a payment method (APMs) is detached from a subscription.',
);
const subscriptionsSubscriptionUpdated = register(
	'recurring_billing.subscription_updated',
	'Once a subscription is updated, including status changes (active, cancelled, paused, expired) and edits made via the dashboard.',
);

export const hitpayWebhooks = {
	charges: { created: chargesCreated.handler, updated: chargesUpdated.handler },
	payouts: { created: payoutsCreated.handler, failed: payoutsFailed.handler },
	orders: { created: ordersCreated.handler, updated: ordersUpdated.handler },
	invoices: { created: invoicesCreated.handler },
	transfers: {
		created: transfersCreated.handler,
		updated: transfersUpdated.handler,
		processing: transfersProcessing.handler,
		scheduled: transfersScheduled.handler,
		paid: transfersPaid.handler,
		failed: transfersFailed.handler,
		canceled: transfersCanceled.handler,
	},
	paymentRequests: {
		completed: paymentRequestsCompleted.handler,
		failed: paymentRequestsFailed.handler,
	},
	subscriptions: {
		methodAttached: subscriptionsMethodAttached.handler,
		methodDetached: subscriptionsMethodDetached.handler,
		subscriptionUpdated: subscriptionsSubscriptionUpdated.handler,
	},
};

export const hitpayWebhookSchemas = {
	'charges.created': chargesCreated.schema,
	'charges.updated': chargesUpdated.schema,
	'payouts.created': payoutsCreated.schema,
	'payouts.failed': payoutsFailed.schema,
	'orders.created': ordersCreated.schema,
	'orders.updated': ordersUpdated.schema,
	'invoices.created': invoicesCreated.schema,
	'transfers.created': transfersCreated.schema,
	'transfers.updated': transfersUpdated.schema,
	'transfers.processing': transfersProcessing.schema,
	'transfers.scheduled': transfersScheduled.schema,
	'transfers.paid': transfersPaid.schema,
	'transfers.failed': transfersFailed.schema,
	'transfers.canceled': transfersCanceled.schema,
	'paymentRequests.completed': paymentRequestsCompleted.schema,
	'paymentRequests.failed': paymentRequestsFailed.schema,
	'subscriptions.methodAttached': subscriptionsMethodAttached.schema,
	'subscriptions.methodDetached': subscriptionsMethodDetached.schema,
	'subscriptions.subscriptionUpdated': subscriptionsSubscriptionUpdated.schema,
};
