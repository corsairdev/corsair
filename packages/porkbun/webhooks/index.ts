import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { PorkbunContext } from '../index';
export const events = {
	'webhook.test': 'webhook.test',
	'domain.registered': 'domain.registered',
	'domain.renewed': 'domain.renewed',
	'domain.transfer.completed': 'domain.transferCompleted',
	'domain.transfer.failed': 'domain.transferFailed',
	'domain.expiring': 'domain.expiring',
	'dns.record.created': 'dns.recordCreated',
	'dns.record.updated': 'dns.recordUpdated',
	'dns.record.deleted': 'dns.recordDeleted',
	'account.verification.code_sent': 'account.verificationCodeSent',
	'account.verification.completed': 'account.verificationCompleted',
	'cloudflare.connect.completed': 'cloudflare.connectCompleted',
	'cloudflare.connect.failed': 'cloudflare.connectFailed',
} as const;
type Event = keyof typeof events;
// Delivery and resource identifiers may be numbers or opaque strings.
// Ignore an unusable identifier without discarding the signed event.
const identifier = z
	.union([z.string().min(1), z.number()])
	.optional()
	.catch(undefined);
const eventSchema = z.object({
	event: z.enum(Object.keys(events) as Event[]),
	id: identifier,
	data: z
		.object({
			domain: identifier,
			zoneId: identifier.nullable(),
			recordId: identifier,
			domainId: identifier,
			orderId: identifier,
			accountId: identifier,
			transferId: identifier,
			endpointId: identifier,
			id: identifier,
		})
		.optional(),
});
// Webhook bodies are untrusted until the event parser has checked their shape.
function parse(body: unknown) {
	try {
		const parsed = eventSchema.safeParse(
			typeof body === 'string' ? JSON.parse(body) : body,
		);
		return parsed.success ? parsed.data : undefined;
	} catch {
		return undefined;
	}
}
function header(headers: RawWebhookRequest['headers'], key: string) {
	const matches = Object.entries(headers).filter(
		([name]) => name.toLowerCase() === key,
	);
	const val = matches[0]?.[1];
	return matches.length === 1 && typeof val === 'string' ? val : undefined;
}
export function match(request: RawWebhookRequest) {
	return Boolean(
		header(request.headers, 'x-porkbun-signature') && parse(request.body),
	);
}
function verify(
	request: { headers: RawWebhookRequest['headers']; rawBody?: string },
	secret: string,
) {
	const { rawBody, headers } = request;
	const supplied = header(headers, 'x-porkbun-signature');
	if (!secret?.trim() || !supplied || !rawBody || !parse(rawBody)) return false;
	const timestamp = header(headers, 'x-porkbun-webhook-timestamp');
	if (
		!timestamp ||
		!/^\d{10}$/.test(timestamp) ||
		Math.abs(Date.now() / 1000 - Number(timestamp)) > 300 ||
		!/^sha256=[a-f0-9]{64}$/.test(supplied)
	)
		return false;
	return timingSafeEqual(
		Buffer.from(supplied.slice(7), 'hex'),
		createHmac('sha256', secret)
			.update(timestamp + '.' + rawBody)
			.digest(),
	);
}
export const webhookContract: PluginWebhookContract = {
	verify,
	eventName(req) {
		const payload = parse(req.rawBody);
		return payload ? events[payload.event] : null;
	},
};
function receive(
	event: Event,
	// The webhook receives an untrusted body and returns a validated event.
): CorsairWebhook<PorkbunContext, unknown, z.output<typeof eventSchema>> {
	return {
		match: (request) => parse(request.body)?.event === event,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !verify(request, ctx.key))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Porkbun signature',
				};
			const data = parse(request.rawBody ?? request.payload);
			if (!data || data.event !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Porkbun event',
				};
			return { success: true, data };
		},
	};
}
export const webhooks = {
	webhook: { test: receive('webhook.test') },
	domain: {
		registered: receive('domain.registered'),
		renewed: receive('domain.renewed'),
		transferCompleted: receive('domain.transfer.completed'),
		transferFailed: receive('domain.transfer.failed'),
		expiring: receive('domain.expiring'),
	},
	dns: {
		recordCreated: receive('dns.record.created'),
		recordUpdated: receive('dns.record.updated'),
		recordDeleted: receive('dns.record.deleted'),
	},
	account: {
		verificationCodeSent: receive('account.verification.code_sent'),
		verificationCompleted: receive('account.verification.completed'),
	},
	cloudflare: {
		connectCompleted: receive('cloudflare.connect.completed'),
		connectFailed: receive('cloudflare.connect.failed'),
	},
};
export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([event, path]) => [
		path,
		{
			payload: eventSchema,
			response: eventSchema,
			description:
				'Porkbun ' + event + ' notification with sensitive fields omitted.',
		},
	]),
);

import type { WebhookRequest, WebhookResponse } from 'corsair/core';
import type { PorkbunPlugin, PorkbunPluginOptions } from '../index';

type Delivery = z.output<typeof eventSchema>;
export type DeliveryHooks = {
	[G in keyof typeof webhooks]?: {
		[A in keyof (typeof webhooks)[G]]?: {
			before?: (
				ctx: PorkbunContext,
				request: WebhookRequest<Delivery>,
			) => void | Promise<void>;
			after?: (
				ctx: PorkbunContext,
				response: WebhookResponse<Delivery>,
			) => void | Promise<void>;
		};
	};
};
type Hooks = PorkbunPlugin<PorkbunPluginOptions>['webhookHooks'];
export function protectHooks(hooks: DeliveryHooks | undefined): Hooks {
	if (!hooks) return;
	return Object.fromEntries(
		Object.entries(hooks).map(([group, actions]) => [
			group,
			Object.fromEntries(
				Object.entries(actions ?? {}).map(([action, hook]) => [
					action,
					{
						async before(ctx: PorkbunContext, request: WebhookRequest) {
							if (request.hubVerified === true || verify(request, ctx.key)) {
								const payload = parse(request.rawBody ?? request.payload);
								if (payload && events[payload.event] === group + '.' + action)
									await hook?.before?.(ctx, {
										headers: { ...request.headers },
										query: request.query,
										payload,
									});
							}
							return { ctx, args: request, continue: true };
						},
						async after(
							ctx: PorkbunContext,
							response: WebhookResponse<Delivery>,
						) {
							if (response.success) await hook?.after?.(ctx, response);
						},
					},
				]),
			),
		]),
	) as Hooks;
}
