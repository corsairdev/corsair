import { timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import type { BraintrustContext } from './index';

const id = z.string().regex(/^[a-zA-Z0-9_-]{1,128}$/);
const resource = z.object({ id });
const project = z.object({ project: resource, organization: resource });
const automation = z.object({ id: z.uuid() });
const windowFields = z.object({
	time_start: z.iso.datetime({ offset: true }),
	time_end: z.iso.datetime({ offset: true }),
});
const change = z.object({ action: z.enum(['update', 'delete']) });
const payload = z.union([
	z.object({
		type: z.literal('pattern_alert'),
		event: z.enum(['created', 'reactivated', 'severity_raised']),
		event_id: id,
		project_id: id,
		pattern: resource,
	}),
	project.extend({
		automation: automation.extend({ event_type: z.literal('logs') }),
		details: windowFields.extend({
			is_test: z.boolean(),
			count: z.number().int().nonnegative(),
		}),
	}),
	project.extend({
		version: z.literal(1),
		automation: automation.extend({ event_type: z.literal('windowed') }),
		details: windowFields.extend({
			transition: z.enum([
				'scheduled',
				'firing',
				'recovery',
				'renotify',
				'evaluation_failed',
				'evaluation_recovered',
			]),
		}),
	}),
	project.extend({
		automation: automation.extend({
			event_type: z.literal('environment_update'),
		}),
		details: z.discriminatedUnion('object_type', [
			change.extend({ object_type: z.literal('prompt'), prompt: resource }),
			change.extend({ object_type: z.literal('dataset'), dataset: resource }),
		]),
	}),
]);
function header(headers: RawWebhookRequest['headers'], name: string) {
	const entries = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === name,
	);
	const value = entries.length === 1 ? entries[0]?.[1] : undefined;
	return typeof value === 'string' ? value : undefined;
}
// Adapters may supply raw text or unvalidated JSON. Check the shape before dispatch.
function decode(body: unknown): unknown {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body);
	} catch {
		return undefined;
	}
}

function projectId(event: z.infer<typeof payload>) {
	return 'project_id' in event ? event.project_id : event.project.id;
}
export function matchTenant({ body }: RawWebhookRequest) {
	const event = payload.safeParse(decode(body));
	return event.success
		? { linkType: 'webhook_id', externalId: projectId(event.data) }
		: null;
}
function authorized(headers: RawWebhookRequest['headers'], secret: string) {
	const token = header(headers, 'x-braintrust-token');
	if (!secret || !token || token.includes(',') || !/^[!-~]+$/.test(token))
		return false;
	const expected = Buffer.from(secret);
	const actual = Buffer.from(token);
	return actual.length === expected.length && timingSafeEqual(expected, actual);
}
const received: CorsairWebhook<
	BraintrustContext,
	unknown,
	z.infer<typeof payload>
> = {
	match: (request) => !!matchTenant(request),
	handler: async (ctx, request) => {
		if (request.hubVerified !== true && !authorized(request.headers, ctx.key))
			return { success: false, statusCode: 401 };
		const event = payload.safeParse(decode(request.rawBody ?? request.payload));
		if (!event.success) return { success: false, statusCode: 400 };
		if (projectId(event.data) !== (await ctx.keys?.get_webhook_id?.()))
			return { success: false, statusCode: 401 };
		return { success: true, statusCode: 200, data: event.data };
	},
};
export const webhooks = { events: { received } };
export const webhookSchemas = {
	'events.received': {
		payload,
		description:
			'Receive Braintrust log, time window, pattern and environment alerts.',
	},
};
