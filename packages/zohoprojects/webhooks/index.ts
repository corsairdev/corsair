import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	RequiredPluginWebhookSchemas,
	WebhookRequest,
} from 'corsair/core';
import { getHeader } from 'corsair/core';
import { z } from 'zod';
import type { ZohoProjectsContext } from '../index';

const signatureHeader = 'X-ZP-WEBHOOK-SIGNATURE';

function eventSchema<const Resource extends 'project' | 'task' | 'issue'>(
	resource: Resource,
) {
	return z.object({
		resource: z.literal(resource),
		id: z.string().regex(/^[0-9]+$/),
	});
}

function payload(rawBody: string | undefined): unknown {
	try {
		return rawBody === undefined ? undefined : JSON.parse(rawBody);
	} catch {
		return undefined;
	}
}

export function verifyZohoProjectsSignature(
	request: Pick<WebhookRequest, 'headers' | 'rawBody'>,
	secret: string,
): boolean {
	const signature = getHeader(request.headers, signatureHeader);
	if (
		!signature ||
		!/^[A-Za-z0-9+/]{43}=$/.test(signature) ||
		request.rawBody === undefined ||
		!secret.trim()
	)
		return false;
	const computed = createHmac('sha256', secret)
		.update(request.rawBody, 'utf8')
		.digest('base64');
	return timingSafeEqual(Buffer.from(signature), Buffer.from(computed));
}

function makeWebhook<const Resource extends 'project' | 'task' | 'issue'>(
	resource: Resource,
) {
	const schema = eventSchema(resource);
	type Event = z.infer<typeof schema>;
	const webhook: CorsairWebhook<ZohoProjectsContext, Event, Event> = {
		match: (request) =>
			matchZohoProjectsWebhook(request) &&
			schema.safeParse(
				typeof request.body === 'string' ? payload(request.body) : request.body,
			).success,
		handler: async (ctx, request: WebhookRequest<Event>) => {
			if (!verifyZohoProjectsSignature(request, ctx.key)) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Zoho Projects webhook signature',
				};
			}
			const parsed = schema.safeParse(payload(request.rawBody));
			if (!parsed.success) {
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Zoho Projects webhook payload',
				};
			}
			return { success: true, data: parsed.data };
		},
	};
	return webhook;
}

export function matchZohoProjectsWebhook(request: RawWebhookRequest): boolean {
	return getHeader(request.headers, signatureHeader) !== undefined;
}

// Zoho lets each workflow author choose the JSON body. Configure resource
// and id as shown in the plugin documentation.
export const zohoprojectsWebhooks = {
	projects: { changed: makeWebhook('project') },
	tasks: { changed: makeWebhook('task') },
	issues: { changed: makeWebhook('issue') },
};

export const zohoprojectsWebhookSchemas = {
	'projects.changed': {
		payload: eventSchema('project'),
		response: eventSchema('project'),
	},
	'tasks.changed': {
		payload: eventSchema('task'),
		response: eventSchema('task'),
	},
	'issues.changed': {
		payload: eventSchema('issue'),
		response: eventSchema('issue'),
	},
} satisfies RequiredPluginWebhookSchemas<typeof zohoprojectsWebhooks>;
