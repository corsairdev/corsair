import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import { tryGetStoredKey } from '../client';
import type { SpendeskContext } from '../index';

const envelope = z.looseObject({
	data: z.looseObject({
		companyId: z.string().min(1),
		id: z.string().min(1),
		version: z.number(),
	}),
	event: z.looseObject({
		entity: z.enum(['payables', 'settlements']),
		eventType: z.enum(['created', 'prepared']),
		id: z.uuid(),
		timestamp: z.iso.datetime({ offset: true }),
	}),
});

type Event = z.infer<typeof envelope>;

function eventOf(body: unknown) {
	const parsed = envelope.safeParse(body).data;
	if (
		parsed?.event.entity === 'settlements' &&
		parsed.event.eventType === 'prepared'
	)
		return undefined;
	return parsed;
}

export function spendeskTenantMatch(request: RawWebhookRequest) {
	const company = eventOf(request.body)?.data.companyId;
	return company
		? { linkType: 'webhook_company_id', externalId: company }
		: null;
}

const storedSecrets = z.object({
	primary: z.string().min(32).optional(),
	others: z.string().optional(),
});
const extraSecrets = z.array(z.string().min(32)).max(50);

function secretsOf(key: string): string[] {
	try {
		const { primary, others } = storedSecrets.parse(JSON.parse(key));
		const othersParsed = others
			? (extraSecrets.safeParse(JSON.parse(others)).data ?? [])
			: [];
		return primary ? [primary, ...othersParsed] : othersParsed;
	} catch {
		return [];
	}
}

function validSignature(request: WebhookRequest, secrets: string[]): boolean {
	const signature = Object.entries(request.headers).find(
		([key]) => key.toLowerCase() === 'x-spendesk-webhook-signature',
	)?.[1];
	if (typeof signature !== 'string' || !request.rawBody) return false;
	// Spendesk specifies HMAC-SHA256 over the raw body without specifying an encoding.
	const bytes = /^[a-f\d]{64}$/i.test(signature)
		? Buffer.from(signature, 'hex')
		: /^[A-Za-z0-9+/]{43}=$/.test(signature)
			? Buffer.from(signature, 'base64')
			: undefined;
	if (!bytes) return false;
	const rawBody = request.rawBody;
	return secrets.some((secret) =>
		timingSafeEqual(
			bytes,
			createHmac('sha256', secret).update(rawBody).digest(),
		),
	);
}

function register(
	entity: Event['event']['entity'],
	type: Event['event']['eventType'],
	description: string,
) {
	const payload = envelope.extend({
		event: envelope.shape.event.extend({
			entity: z.literal(entity),
			eventType: z.literal(type),
		}),
	});
	const handler: CorsairWebhook<SpendeskContext, Event, Event> = {
		match: ({ body }) => {
			const event = eventOf(body)?.event;
			return event?.entity === entity && event.eventType === type;
		},
		handler: async (ctx, request) => {
			const parsed = payload.safeParse(request.payload);
			if (!parsed.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Spendesk event',
				};
			if (!request.hubVerified) {
				if (!validSignature(request, secretsOf(ctx.key ?? '')))
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid Spendesk webhook signature',
					};
				const stored = await tryGetStoredKey(() =>
					ctx.keys?.get_webhook_company_id?.(),
				);
				const defaultTenant = (ctx.tenantId ?? 'default') === 'default';
				const company =
					stored || (defaultTenant ? ctx.options.companyId : undefined);
				if (company ? company !== parsed.data.data.companyId : !defaultTenant) {
					return {
						success: false,
						statusCode: 403,
						error: 'Webhook company does not match this Spendesk account',
					};
				}
			}
			return { success: true, data: parsed.data };
		},
	};
	return { handler, schema: { description, payload, response: payload } };
}
const payableCreated = register(
	'payables',
	'created',
	'Spendesk sends this event when a payable is created.',
);
const payablePrepared = register(
	'payables',
	'prepared',
	'Spendesk sends this event when a payable is prepared.',
);
const settlementCreated = register(
	'settlements',
	'created',
	'Spendesk sends this event when a settlement is created.',
);
export const spendeskWebhooks = {
	payables: {
		created: payableCreated.handler,
		prepared: payablePrepared.handler,
	},
	settlements: { created: settlementCreated.handler },
};
export const spendeskWebhookSchemas = {
	'payables.created': payableCreated.schema,
	'payables.prepared': payablePrepared.schema,
	'settlements.created': settlementCreated.schema,
};
