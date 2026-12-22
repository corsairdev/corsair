import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { HerokuContext } from '../index';
export const events = {
	'addon-attachment': 'addonAttachment.changed',
	addon: 'addon.changed',
	app: 'app.changed',
	build: 'build.changed',
	collaborator: 'collaborator.changed',
	domain: 'domain.changed',
	dyno: 'dyno.changed',
	formation: 'formation.changed',
	release: 'release.changed',
	'sni-endpoint': 'sniEndpoint.changed',
} as const;
type Event = keyof typeof events;
// Delivery and resource identifiers may be numbers or opaque strings.
// Ignore an unusable identifier without discarding the signed event.
const identifier = z
	.union([z.string().min(1), z.number()])
	.optional()
	.catch(undefined);
const eventSchema = z.object({
	data: z
		.object({
			id: identifier,
			app: z.object({ id: identifier }).nullish(),
			addon: z.object({ id: identifier }).nullish(),
			release: z.object({ id: identifier }).nullish(),
			user: z.object({ id: identifier }).nullish(),
			build: z.object({ id: identifier }).nullish(),
		})
		.nullish(),
	app: z.object({ id: identifier }).nullish(),
	resource: z.enum(Object.keys(events) as Event[]),
	action: z.enum(['create', 'update', 'destroy']),
	webhook_metadata: z.object({
		event: z.object({ id: identifier }),
		delivery: z.object({ id: identifier }).optional(),
		attempt: z.object({ id: identifier }).optional(),
	}),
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
		header(request.headers, 'heroku-webhook-hmac-sha256') &&
			parse(request.body),
	);
}
function verify(
	request: { headers: RawWebhookRequest['headers']; rawBody?: string },
	secret: string,
) {
	const { rawBody, headers } = request;
	const supplied = header(headers, 'heroku-webhook-hmac-sha256');
	if (!secret?.trim() || !supplied || !rawBody) return false;
	if (!/^[A-Za-z0-9+/]{43}=$/.test(supplied)) return false;
	return timingSafeEqual(
		Buffer.from(supplied),
		Buffer.from(createHmac('sha256', secret).update(rawBody).digest('base64')),
	);
}
export const webhookContract: PluginWebhookContract = {
	verify,
	eventName(req) {
		const payload = parse(req.rawBody);
		return payload ? events[payload.resource] : null;
	},
};
function receive(
	event: Event,
	// The webhook receives an untrusted body and returns a validated event.
): CorsairWebhook<HerokuContext, unknown, z.output<typeof eventSchema>> {
	return {
		match: (request) => parse(request.body)?.resource === event,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !verify(request, ctx.key))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Heroku signature',
				};
			const data = parse(request.rawBody ?? request.payload);
			if (!data || data.resource !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Heroku event',
				};
			return { success: true, data };
		},
	};
}
export const webhooks = {
	addonAttachment: { changed: receive('addon-attachment') },
	addon: { changed: receive('addon') },
	app: { changed: receive('app') },
	build: { changed: receive('build') },
	collaborator: { changed: receive('collaborator') },
	domain: { changed: receive('domain') },
	dyno: { changed: receive('dyno') },
	formation: { changed: receive('formation') },
	release: { changed: receive('release') },
	sniEndpoint: { changed: receive('sni-endpoint') },
};
export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([event, path]) => [
		path,
		{
			payload: eventSchema,
			response: eventSchema,
			description:
				'Heroku ' + event + ' notification with sensitive fields omitted.',
		},
	]),
);

import type { WebhookRequest, WebhookResponse } from 'corsair/core';
import type { HerokuPlugin, HerokuPluginOptions } from '../index';

type Decision = void | { continue?: boolean; passToAfter?: string };
type Delivery = z.output<typeof eventSchema>;
export type DeliveryHooks = {
	[G in keyof typeof webhooks]?: {
		[A in keyof (typeof webhooks)[G]]?: {
			before?: (
				ctx: HerokuContext,
				request: WebhookRequest<Delivery>,
			) => Decision | Promise<Decision>;
			after?: (
				ctx: HerokuContext,
				response: WebhookResponse<Delivery>,
				passToAfter?: string,
			) => void | Promise<void>;
		};
	};
};
type Hooks = HerokuPlugin<HerokuPluginOptions>['webhookHooks'];
export function protectHooks(hooks: DeliveryHooks | undefined): Hooks {
	if (!hooks) return;
	return Object.fromEntries(
		Object.entries(hooks).map(([group, actions]) => [
			group,
			Object.fromEntries(
				Object.entries(actions ?? {}).map(([action, hook]) => [
					action,
					{
						async before(ctx: HerokuContext, request: WebhookRequest) {
							if (request.hubVerified === true || verify(request, ctx.key)) {
								const payload = parse(request.rawBody ?? request.payload);
								if (
									payload &&
									events[payload.resource] === group + '.' + action
								) {
									const result = await hook?.before?.(ctx, {
										headers: { ...request.headers },
										query: request.query,
										payload,
									});
									return {
										ctx,
										args: { ...request, hubVerified: true },
										continue: result?.continue !== false,
										passToAfter: result?.passToAfter,
									};
								}
							}
							return { ctx, args: request, continue: true };
						},
						async after(
							ctx: HerokuContext,
							response: WebhookResponse<Delivery>,
							passToAfter?: string,
						) {
							if (response.success)
								await hook?.after?.(ctx, response, passToAfter);
						},
					},
				]),
			),
		]),
	) as Hooks;
}
