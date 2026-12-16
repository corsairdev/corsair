import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { RevolutBusinessContext } from '../index';
import { protectRevolutBusinessOutput } from '../privacy';

const routeSchema = z.string().regex(/^[a-zA-Z0-9_-]{1,120}$/);
const subscriptionSchema = z.string().regex(/^[a-zA-Z0-9_-]{1,120}$/);
const secretsSchema = z.record(
	subscriptionSchema,
	z.array(z.string().min(1)).min(1),
);
export const webhookCredentialsSchema = z.strictObject({
	route: routeSchema,
	secrets: secretsSchema,
});

const eventSchema = z.looseObject({
	event: z.string(),
	timestamp: z.iso.datetime({ offset: true }),
	data: z.looseObject({ id: z.guid() }),
});
type Event = z.infer<typeof eventSchema>;

export function matchRevolutBusinessTenant(request: RawWebhookRequest) {
	const externalId = routeSchema.safeParse(request.query?.revolutRoute).data;
	return externalId ? { linkType: 'webhook_route', externalId } : null;
}

function header(request: WebhookRequest, key: string) {
	const value = Object.entries(request.headers).find(
		([name]) => name.toLowerCase() === key,
	)?.[1];
	return typeof value === 'string' ? value : undefined;
}

function verified(
	ctx: RevolutBusinessContext,
	request: WebhookRequest,
): boolean {
	if (request.hubVerified === true) return true;
	const timestamp = header(request, 'revolut-request-timestamp');
	const signature = header(request, 'revolut-signature');
	const subscription = subscriptionSchema.safeParse(
		request.query?.revolutSubscription,
	).data;
	if (
		!ctx.key ||
		!timestamp ||
		!/^\d{13}$/.test(timestamp) ||
		Math.abs(Date.now() - Number(timestamp)) > 300_000 ||
		!signature ||
		!request.rawBody ||
		!subscription
	) {
		return false;
	}
	const credentials = webhookCredentialsSchema.parse(JSON.parse(ctx.key));
	if (credentials.route !== request.query?.revolutRoute) return false;
	const secrets = Object.hasOwn(credentials.secrets, subscription)
		? credentials.secrets[subscription]
		: undefined;
	if (!secrets) return false;
	const signatures = signature
		.split(',')
		.map((part) => part.trim())
		.filter((part) => /^v1=[a-f0-9]{64}$/i.test(part))
		.map((part) => Buffer.from(part.slice(3), 'hex'));
	const message = `v1.${timestamp}.${request.rawBody}`;
	return secrets.some((secret) => {
		const expected = createHmac('sha256', secret).update(message).digest();
		return signatures.some((received) => timingSafeEqual(received, expected));
	});
}

function webhook<const Name extends string>(event: Name, description: string) {
	const payload = eventSchema.extend({ event: z.literal(event) });
	const handler: CorsairWebhook<RevolutBusinessContext, Event, Event> = {
		match: (request) =>
			typeof request.body === 'object' &&
			request.body !== null &&
			'event' in request.body &&
			request.body.event === event,
		handler: async (ctx, request) => {
			if (!verified(ctx, request))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Revolut webhook signature',
				};
			const parsed = payload.safeParse(
				protectRevolutBusinessOutput(request.payload, 'webhooks.event'),
			);
			return parsed.success
				? { success: true, data: parsed.data }
				: {
						success: false,
						statusCode: 400,
						error: 'Invalid Revolut webhook payload',
					};
		},
	};
	return { handler, schema: { description, payload, response: payload } };
}

const transactionCreated = webhook(
	'TransactionCreated',
	'A transaction was created.',
);
const transactionStateChanged = webhook(
	'TransactionStateChanged',
	'A transaction changed state.',
);
const payoutLinkCreated = webhook(
	'PayoutLinkCreated',
	'A payout link was created.',
);
const payoutLinkStateChanged = webhook(
	'PayoutLinkStateChanged',
	'A payout link changed state.',
);

export const revolutbusinessWebhooks = {
	transactions: {
		created: transactionCreated.handler,
		stateChanged: transactionStateChanged.handler,
	},
	payoutLinks: {
		created: payoutLinkCreated.handler,
		stateChanged: payoutLinkStateChanged.handler,
	},
};

export const revolutbusinessWebhookSchemas = {
	'transactions.created': transactionCreated.schema,
	'transactions.stateChanged': transactionStateChanged.schema,
	'payoutLinks.created': payoutLinkCreated.schema,
	'payoutLinks.stateChanged': payoutLinkStateChanged.schema,
};
