// The vendor supplies different record shapes per operation. Validate each at the boundary before using its fields.
import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { LINEContext, LINEPluginOptions } from '../index';
export const events = { batch: 'events.batch' } as const;
type Event = keyof typeof events;
const ref = z
	.string()
	.regex(/^[a-zA-Z0-9_-]{1,150}$/)
	.optional()
	.catch(undefined);
const eventSchema = z.object({
	event_type: z.literal('batch'),
	count: z.number().int(),
	items: z.array(
		z.object({
			type: z.string().regex(/^[A-Za-z0-9_-]{1,80}$/),
			mode: z.string().optional(),
			isRedelivery: z.boolean().optional(),
			postback: z
				.looseObject({ data: z.string(), params: z.looseObject({}).optional() })
				.optional(),
			unsend: z.object({ messageId: ref }).optional(),
			sourceId: ref,
			eventId: ref,
			messageId: ref,
			senderId: ref,
			replyToken: z.string().optional(),
			markAsReadToken: z.string().optional(),
			message: z
				.looseObject({
					type: z.string().optional(),
					id: ref,
					text: z.string().optional(),
				})
				.optional(),
		}),
	),
});
function parse(body: unknown) {
	try {
		const data = typeof body === 'string' ? JSON.parse(body) : body;
		const events = z
			.array(
				z.looseObject({
					type: z.string(),
					webhookEventId: ref,
					deliveryContext: z
						.looseObject({ isRedelivery: z.boolean().optional() })
						.optional(),
					replyToken: z.string().optional(),
					markAsReadToken: z.string().optional(),
					source: z
						.looseObject({ userId: ref, roomId: ref, groupId: ref })
						.optional(),
					message: z.looseObject({ id: ref }).optional(),
				}),
			)
			.parse(data?.events);
		return eventSchema.parse({
			event_type: 'batch',
			count: events.length,
			items: events.map((x) => ({
				eventId: x.webhookEventId,
				type: x.type,
				mode: x.mode,
				isRedelivery: x.deliveryContext?.isRedelivery,
				postback: x.postback,
				unsend: x.unsend,
				sourceId: x.source?.groupId ?? x.source?.roomId ?? x.source?.userId,
				messageId:
					x.message?.id ??
					(x.unsend as { messageId?: string } | undefined)?.messageId,
				senderId: x.source?.userId,
				replyToken: x.replyToken,
				markAsReadToken: x.message?.markAsReadToken ?? x.markAsReadToken,
				message: x.type === 'message' ? x.message : undefined,
			})),
		});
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
		header(request.headers, 'x-line-signature') && parse(request.body),
	);
}
function verify(
	request: { headers: RawWebhookRequest['headers']; rawBody?: string },
	secret: string,
) {
	const { rawBody, headers } = request;
	const sig = header(headers, 'x-line-signature');
	if (
		!secret?.trim() ||
		!rawBody ||
		!sig ||
		!/^[A-Za-z0-9+/]{43}=$/.test(sig) ||
		!parse(rawBody)
	)
		return false;
	return timingSafeEqual(
		createHmac('sha256', secret).update(rawBody).digest(),
		Buffer.from(sig, 'base64'),
	);
}
export const webhookContract: PluginWebhookContract = {
	verify,
	eventName(req) {
		const payload = parse(req.rawBody);
		return payload ? events[payload.event_type] : null;
	},
};
function receive(
	event: Event,
): CorsairWebhook<LINEContext, unknown, z.output<typeof eventSchema>> {
	return {
		match: (request) => parse(request.body)?.event_type === event,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !verify(request, ctx.key))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid LINE signature',
				};
			const data = parse(request.rawBody ?? request.payload);
			if (!data || data.event_type !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid LINE event',
				};
			return { success: true, data };
		},
	};
}
export const webhooks = { events: { batch: receive('batch') } };
export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([event, path]) => [
		path,
		{
			payload: z.looseObject({
				destination: z.string().optional(),
				events: z.array(
					z.looseObject({
						type: z.string(),
						source: z.looseObject({}).optional(),
						message: z.looseObject({}).optional(),
						replyToken: z.string().optional(),
						markAsReadToken: z.string().optional(),
					}),
				),
			}),
			response: eventSchema,
			description: 'LINE ' + event + ' notification.',
		},
	]),
);
// Core runs before hooks ahead of the handler. Do not let a forged delivery
// invoke user code or skip the handler's rejection.
type Hooks = LINEPluginOptions['webhookHooks'];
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
							async before(ctx: LINEContext, request: WebhookRequest) {
								if (request.hubVerified === true || verify(request, ctx.key)) {
									const payload = parse(request.rawBody ?? request.payload);
									if (
										payload &&
										events[payload.event_type] === group + '.' + action
									) {
										const next = await before(ctx, {
											headers: request.headers,
											query: request.query,
											payload,
										});
										return { ...next, args: request };
									}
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
