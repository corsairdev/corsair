import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type {
	RevenueCatContext,
	RevenueCatPlugin,
	RevenueCatPluginOptions,
} from './index.js';

// https://www.revenuecat.com/docs/integrations/webhooks/event-types-and-fields
const events = {
	test: 'TEST',
	initialPurchase: 'INITIAL_PURCHASE',
	renewal: 'RENEWAL',
	cancellation: 'CANCELLATION',
	uncancellation: 'UNCANCELLATION',
	nonRenewingPurchase: 'NON_RENEWING_PURCHASE',
	subscriptionPaused: 'SUBSCRIPTION_PAUSED',
	expiration: 'EXPIRATION',
	billingIssue: 'BILLING_ISSUE',
	productChange: 'PRODUCT_CHANGE',
	subscriptionExtended: 'SUBSCRIPTION_EXTENDED',
	refundReversed: 'REFUND_REVERSED',
	invoiceIssuance: 'INVOICE_ISSUANCE',
	transfer: 'TRANSFER',
	temporaryEntitlementGrant: 'TEMPORARY_ENTITLEMENT_GRANT',
	virtualCurrencyTransaction: 'VIRTUAL_CURRENCY_TRANSACTION',
	experimentEnrollment: 'EXPERIMENT_ENROLLMENT',
	experimentExposure: 'EXPERIMENT_EXPOSURE',
	purchaseRedeemed: 'PURCHASE_REDEEMED',
	subscriberAlias: 'SUBSCRIBER_ALIAS',
	priceIncreaseConsentRequired: 'PRICE_INCREASE_CONSENT_REQUIRED',
	priceIncreaseConsentApproved: 'PRICE_INCREASE_CONSENT_APPROVED',
} as const;
type Name = keyof typeof events;
const id = z.union([z.string(), z.number()]);
const list = z.array(id).nullish();
const fields = {
	type: z.string(),
	id: id,
	app_id: id.nullish(),
	app_user_id: id.nullish(),
	original_app_user_id: id.nullish(),
	aliases: list,
	transferred_from: list,
	transferred_to: list,
	product_id: id.nullish(),
	new_product_id: id.nullish(),
	transaction_id: id.nullish(),
	original_transaction_id: id.nullish(),
	entitlement_ids: list,
	entitlement_id: id.nullish(),
	presented_offering_id: id.nullish(),
	experiment_id: id.nullish(),
	invoice_id: id.nullish(),
};
const payload = z.looseObject({
	api_version: z.string(),
	event: z.looseObject({ type: z.string(), id }),
});
const result = z.object(fields);
const key = 'x-revenuecat-webhook-signature';
function header(headers: RawWebhookRequest['headers']) {
	const found = Object.entries(headers).filter(
		([k]) => k.toLowerCase() === key,
	);
	const value = found[0]?.[1];
	return found.length === 1 && typeof value === 'string' ? value : '';
}
function verify(
	headers: RawWebhookRequest['headers'],
	raw: string | undefined,
	secret: string,
) {
	const parts = /^t=(\d{1,12}),\s*v1=([a-f0-9]{64})$/i.exec(header(headers));
	if (
		!secret ||
		!raw ||
		!parts ||
		Math.abs(Date.now() / 1000 - Number(parts[1])) > 300
	)
		return false;
	const expected = createHmac('sha256', secret)
		.update(parts[1] + '.' + raw)
		.digest();
	return timingSafeEqual(expected, Buffer.from(parts[2]!, 'hex'));
}
// Raw deliveries arrive as strings, while the SDK may already have decoded them.
function parse(body: unknown) {
	try {
		return payload.safeParse(typeof body === 'string' ? JSON.parse(body) : body)
			.data?.event;
	} catch {
		return undefined;
	}
}
const names = Object.keys(events) as Name[];
function eventName(raw: string) {
	const type = parse(raw)?.type;
	const name = names.find((n) => events[n] === type);
	return name ? 'events.' + name : null;
}
// The public create endpoint cannot enable HMAC or return its signing secret.
// Provision signing in the dashboard. Never accept an unsigned Authorization-only delivery.
export const webhookContract = {
	verify: ({ headers, rawBody }, secret) => verify(headers, rawBody, secret),
	eventName: ({ rawBody }) => eventName(rawBody),
} satisfies PluginWebhookContract;
export function match(request: RawWebhookRequest) {
	const event = parse(request.body);
	return (
		!!event &&
		names.some((n) => events[n] === event.type) &&
		!!header(request.headers)
	);
}
function webhook(
	name: Name,
): CorsairWebhook<
	RevenueCatContext,
	z.infer<typeof payload>,
	z.infer<typeof result>
> {
	return {
		match: (request) => parse(request.body)?.type === events[name],
		handler: async (ctx, request) => {
			if (
				!request.hubVerified &&
				!verify(request.headers, request.rawBody, ctx.key)
			)
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid RevenueCat signature',
				};
			const data = result.safeParse(parse(request.payload));
			if (!data.success || data.data.type !== events[name])
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid RevenueCat event',
				};
			return { success: true, data: data.data };
		},
	};
}
export const webhooks = {
	events: Object.fromEntries(
		names.map((name) => [name, webhook(name)]),
	) as Record<Name, ReturnType<typeof webhook>>,
};
export const webhookSchemas = Object.fromEntries(
	names.map((name) => [
		'events.' + name,
		{
			description: 'RevenueCat ' + events[name] + '. Deduplicate by event ID.',
			payload,
			response: result,
		},
	]),
);

type Hooks = RevenueCatPlugin<RevenueCatPluginOptions>['webhookHooks'];
// User hooks may transform the decoded payload, but must never see an
// unauthenticated delivery or replace the bytes used for verification.
export function protect(hooks: Hooks): Hooks {
	if (!hooks?.events) return hooks;
	const events = { ...hooks.events };
	for (const name of names) {
		const hook = events[name];
		const before = hook?.before;
		if (!before) continue;
		events[name] = {
			...hook,
			before: async (ctx, request) => {
				if (
					!request.hubVerified &&
					!verify(request.headers, request.rawBody, ctx.key)
				)
					return { ctx, args: request, continue: true };
				const next = await before(ctx, request);
				return { ...next, args: { ...request, payload: next.args.payload } };
			},
		};
	}
	return { events };
}
