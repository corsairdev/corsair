import { createHash, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type {
	SeventeentrackContext,
	SeventeentrackPluginOptions,
} from '../index';

const events = {
	TRACKING_UPDATED: 'tracking.updated',
	TRACKING_STOPPED: 'tracking.stopped',
	AWB_UPDATED: 'airCargo.updated',
	AWB_STOPPED: 'airCargo.stopped',
} as const;
const eventSchema = z.object({
	event: z.enum([
		'TRACKING_UPDATED',
		'TRACKING_STOPPED',
		'AWB_UPDATED',
		'AWB_STOPPED',
	]),
	data: z.object({
		number: z.union([z.string().min(1), z.number()]),
		carrier: z.union([z.number(), z.string()]).nullish().catch(undefined),
		icao: z.string().nullish().catch(undefined),
	}),
});
// Only retain the references needed to fetch the current shipment. Notifications include private delivery details.
// Raw requests may be serialized or parsed JSON until validated against the event schema.
function parse(body: unknown) {
	try {
		const parsed = eventSchema.safeParse(
			typeof body === 'string' ? JSON.parse(body) : body,
		);
		if (parsed.success)
			return { action: events[parsed.data.event], data: parsed.data };
	} catch {
		return;
	}
}
function signature(headers: RawWebhookRequest['headers']) {
	const matches = Object.entries(headers).filter(
		([name]) => name.toLowerCase() === 'sign',
	);
	const raw = matches[0]?.[1];
	return matches.length === 1 &&
		typeof raw === 'string' &&
		/^[a-f0-9]{64}$/.test(raw)
		? raw
		: undefined;
}
export function match(request: RawWebhookRequest) {
	return Boolean(signature(request.headers) && parse(request.body));
}
function verify(
	request: { headers: RawWebhookRequest['headers']; rawBody?: string },
	key: string,
) {
	const signed = signature(request.headers);
	if (!key || !request.rawBody || !signed || !parse(request.rawBody))
		return false;
	const expected = createHash('sha256')
		.update(request.rawBody)
		.update('/')
		.update(key)
		.digest();
	return timingSafeEqual(expected, Buffer.from(signed, 'hex'));
}
export const webhookContract: PluginWebhookContract = {
	verify,
	eventName: (req) => parse(req.rawBody)?.action ?? null,
};
function receive(event: keyof typeof events): CorsairWebhook<
	SeventeentrackContext,
	// The webhook binder accepts untrusted payloads until the handler validates them.
	unknown,
	z.output<typeof eventSchema>
> {
	return {
		match: (req) => parse(req.body)?.action === events[event],
		handler: async (ctx, req) => {
			if (req.hubVerified !== true && !verify(req, ctx.key))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid 17TRACK signature',
				};
			const payload = parse(req.rawBody ?? req.payload);
			if (!payload || payload.action !== events[event])
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid 17TRACK event',
				};
			return { success: true, data: payload.data };
		},
	};
}
export const webhooks = {
	tracking: {
		updated: receive('TRACKING_UPDATED'),
		stopped: receive('TRACKING_STOPPED'),
	},
	airCargo: {
		updated: receive('AWB_UPDATED'),
		stopped: receive('AWB_STOPPED'),
	},
};
export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([event, name]) => [
		name,
		{
			payload: eventSchema,
			response: eventSchema,
			description:
				'17TRACK ' + event + ' with tracking number and carrier or airline.',
		},
	]),
);
// Core runs before hooks ahead of the handler. Do not let a forged delivery
// invoke user code or skip the handler's rejection.
type Hooks = SeventeentrackPluginOptions['webhookHooks'];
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
							before(ctx: SeventeentrackContext, request: WebhookRequest) {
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
