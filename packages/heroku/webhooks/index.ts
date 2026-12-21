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
const eventSchema = z.object({
	resource: z.enum(Object.keys(events) as Event[]),
	action: z.enum(['create', 'update', 'destroy']),
	webhook_metadata: z.object({ event: z.object({ id: z.string().min(1) }) }),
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
	if (!secret?.trim() || !supplied || !rawBody || !parse(rawBody)) return false;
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
