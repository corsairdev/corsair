// The vendor supplies different record shapes per operation. Validate each at the boundary before using its fields.
import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { CourierContext, CourierPluginOptions } from '../index';
export const events = {
	'message:updated': 'events.messageUpdated',
	'notification:submitted': 'events.notificationSubmitted',
	'notification:submission_canceled': 'events.notificationSubmissionCanceled',
	'notification:published': 'events.notificationPublished',
	'audiences:calculated': 'events.audiencesCalculated',
	'audiences:user:matched': 'events.audiencesUserMatched',
	'audiences:user:unmatched': 'events.audiencesUserUnmatched',
	'preferences:user:updated': 'events.preferencesUserUpdated',
	'audiences:created': 'events.audiencesCreated',
	'audiences:updated': 'events.audiencesUpdated',
	'audiences:deleted': 'events.audiencesDeleted',
} as const;
type Event = keyof typeof events;
const ref = z.string().min(1).max(512).optional().catch(undefined);
const eventSchema = z.object({
	event_type: z.enum(Object.keys(events) as Event[]),
	tenantId: ref,
	resourceId: ref,
	status: ref,
	submissionId: z
		.union([z.number(), z.string()])
		.transform(String)
		.optional()
		.catch(undefined),
	userId: ref,
	topicId: ref,
});
function parse(body: unknown) {
	try {
		const x = typeof body === 'string' ? JSON.parse(body) : body;
		return eventSchema.safeParse({
			event_type: x?.type,
			tenantId: x?.data?.tenant_id ?? x?.tenant_id,
			status: x?.data?.status,
			submissionId: x?.data?.submission_id,
			userId: x?.data?.user_id,
			topicId: x?.data?.topic_id,
			resourceId:
				x?.data?.id ??
				x?.data?.messageId ??
				x?.data?.notificationId ??
				x?.data?.audience_id ??
				x?.data?.audienceId,
		}).data;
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
		header(request.headers, 'courier-signature') && parse(request.body),
	);
}
function verify(
	request: { headers: RawWebhookRequest['headers']; rawBody?: string },
	secret: string,
) {
	const { rawBody, headers } = request;
	const sig = header(headers, 'courier-signature');
	if (!secret?.trim() || !rawBody || !sig || !parse(rawBody)) return false;
	const m = /^t=(\d{10}|\d{13}),signature=([a-f0-9]{64})$/i.exec(sig);
	if (
		!m?.[2] ||
		!m[1] ||
		Math.abs(Date.now() - Number(m[1]) * (m[1].length === 10 ? 1000 : 1)) >
			300000
	)
		return false;
	return timingSafeEqual(
		createHmac('sha256', secret)
			.update(m[1] + '.' + rawBody)
			.digest(),
		Buffer.from(m[2], 'hex'),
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
): CorsairWebhook<CourierContext, unknown, z.output<typeof eventSchema>> {
	return {
		match: (request) => parse(request.body)?.event_type === event,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !verify(request, ctx.key))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Courier signature',
				};
			const data = parse(request.rawBody ?? request.payload);
			if (!data || data.event_type !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Courier event',
				};
			return { success: true, data };
		},
	};
}
export const webhooks = {
	events: {
		messageUpdated: receive('message:updated'),
		notificationSubmitted: receive('notification:submitted'),
		notificationSubmissionCanceled: receive('notification:submission_canceled'),
		notificationPublished: receive('notification:published'),
		audiencesCalculated: receive('audiences:calculated'),
		audiencesUserMatched: receive('audiences:user:matched'),
		audiencesUserUnmatched: receive('audiences:user:unmatched'),
		preferencesUserUpdated: receive('preferences:user:updated'),
		audiencesCreated: receive('audiences:created'),
		audiencesUpdated: receive('audiences:updated'),
		audiencesDeleted: receive('audiences:deleted'),
	},
};
export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([event, path]) => [
		path,
		{
			payload: z.looseObject({
				type: z.literal(event),
				id: z.string().optional(),
				data: z.looseObject({}),
			}),
			response: eventSchema,
			description: 'Courier ' + event + ' notification.',
		},
	]),
);
// Core runs before hooks ahead of the handler. Do not let a forged delivery
// invoke user code or skip the handler's rejection.
type Hooks = CourierPluginOptions['webhookHooks'];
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
							async before(ctx: CourierContext, request: WebhookRequest) {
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
