import { createPublicKey, verify as verifySignature } from 'node:crypto';
import type {
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { BolcomContext, BolcomPluginOptions } from '../index';
import { subscribe, unsubscribe } from './subscribe';

const events = {
	'ORDER.ORDER_CREATED': 'orders.created',
	'ORDER.ORDER_ITEM_CANCELLATION_REQUEST': 'orders.cancellationRequested',
	'SHIPMENT.UPDATE_TRANSPORT_EVENT': 'shipments.transportUpdated',
	'PROCESS_STATUS.SUCCESS': 'processes.succeeded',
	'PROCESS_STATUS.FAILURE': 'processes.failed',
	'PROCESS_STATUS.TIMEOUT': 'processes.timedOut',
	'TEST.NEW': 'subscriptions.test',
} as const;
type Event = keyof typeof events;
const id = z.union([z.number(), z.string().min(1)]);
const eventSchema = z.object({
	retailerId: id,
	timestamp: z.string(),
	event: z.object({ resource: z.string(), type: z.string(), resourceId: id }),
});
const publicKeys = z.object({
	retailerId: id,
	signatureKeys: z.array(
		z.object({ id, type: z.literal('RSA'), publicKey: z.string() }),
	),
});
// Raw webhook content must be checked before dispatch or invoking hooks.
function parse(body: unknown) {
	try {
		const parsed = eventSchema.safeParse(
			typeof body === 'string' ? JSON.parse(body) : body,
		);
		if (!parsed.success) return;
		const { event } = parsed.data;
		const name = event.resource + '.' + event.type;
		if (Object.hasOwn(events, name))
			return { data: parsed.data, action: events[name as Event] };
	} catch {
		return;
	}
}
function signature(headers: RawWebhookRequest['headers']) {
	const found = Object.entries(headers).filter(
		([k]) => k.toLowerCase() === 'signature',
	);
	const value = found[0]?.[1];
	if (found.length !== 1 || typeof value !== 'string' || value.length > 4096)
		return;
	return /^keyId=("?)([\w.-]+)\1,\s*algorithm="rsa-sha256",\s*signature=("?)([A-Za-z0-9+/]+={0,2})\3$/.exec(
		value,
	);
}
export function match(req: RawWebhookRequest) {
	return Boolean(signature(req.headers) && parse(req.body));
}
function verify(
	req: { headers: RawWebhookRequest['headers']; rawBody?: string },
	secret: string,
) {
	try {
		const sig = signature(req.headers);
		const payload = parse(req.rawBody);
		if (!sig || !req.rawBody || !payload) return false;
		const stored = publicKeys.parse(JSON.parse(secret));
		if (String(stored.retailerId) !== String(payload.data.retailerId))
			return false;
		const key = stored.signatureKeys.find((k) => String(k.id) === sig[2]);
		if (!key) return false;
		const rsa = createPublicKey({
			key: Buffer.from(key.publicKey, 'base64'),
			format: 'der',
			type: 'spki',
		});
		return (
			rsa.asymmetricKeyType === 'rsa' &&
			verifySignature(
				'RSA-SHA256',
				Buffer.from(req.rawBody),
				rsa,
				Buffer.from(sig[4]!, 'base64'),
			)
		);
	} catch {
		return false;
	}
}
export const webhookContract: PluginWebhookContract = {
	verify,
	eventName: (req) => parse(req.rawBody)?.action ?? null,
	subscribe,
	unsubscribe,
};
function receive(
	event: Event,
): CorsairWebhook<BolcomContext, unknown, z.output<typeof eventSchema>> {
	return {
		match: (req) => parse(req.body)?.action === events[event],
		handler: async (ctx, req) => {
			if (req.hubVerified !== true && !verify(req, ctx.key))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid bol signature',
				};
			const parsed = parse(req.rawBody ?? req.payload);
			if (!parsed || parsed.action !== events[event])
				return { success: false, statusCode: 400, error: 'Invalid bol event' };
			return { success: true, data: parsed.data };
		},
	};
}
export const webhooks = {
	orders: {
		created: receive('ORDER.ORDER_CREATED'),
		cancellationRequested: receive('ORDER.ORDER_ITEM_CANCELLATION_REQUEST'),
	},
	shipments: { transportUpdated: receive('SHIPMENT.UPDATE_TRANSPORT_EVENT') },
	processes: {
		succeeded: receive('PROCESS_STATUS.SUCCESS'),
		failed: receive('PROCESS_STATUS.FAILURE'),
		timedOut: receive('PROCESS_STATUS.TIMEOUT'),
	},
	subscriptions: { test: receive('TEST.NEW') },
};
export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([event, name]) => [
		name,
		{
			payload: eventSchema,
			response: eventSchema,
			description:
				'bol ' + event + ' with retailer ID, resource ID and timestamp.',
		},
	]),
);
// Core runs before hooks ahead of the handler. Do not let a forged delivery
// invoke user code or skip the handler's rejection.
type Hooks = BolcomPluginOptions['webhookHooks'];
export function protectHooks(hooks: Hooks): Hooks {
	if (!hooks) return hooks;
	return Object.fromEntries(
		Object.entries(hooks).map(([group, actions]) => [
			group,
			Object.fromEntries(
				Object.entries(actions ?? {}).map(([action, hook]) => {
					const before = hook?.before;
					if (!before) return [action, hook];
					return [
						action,
						{
							...hook,
							before(ctx: BolcomContext, request: WebhookRequest) {
								if (request.hubVerified === true || verify(request, ctx.key)) {
									const payload = parse(request.rawBody ?? request.payload);
									if (payload && payload.action === group + '.' + action)
										return before(ctx, { ...request, payload: payload.data });
								}
								return { ctx, args: request, continue: true };
							},
						},
					];
				}),
			),
		]),
	) as Hooks;
}
