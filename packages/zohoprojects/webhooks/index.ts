import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	RequiredPluginWebhookSchemas,
	WebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { asRecord, getHeader } from 'corsair/core';
import { z } from 'zod';
import type { ZohoProjectsContext } from '../index';

const signatureHeader = 'X-ZP-WEBHOOK-SIGNATURE';

function eventSchema<const Resource extends 'project' | 'task' | 'issue'>(
	resource: Resource,
) {
	return z.looseObject({
		resource: z.literal(resource),
		id: z.string().regex(/^[0-9]+$/),
		portal_id: z.string().regex(/^[0-9]+$/),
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
	secret: string | undefined,
): boolean {
	const signature = getHeader(request.headers, signatureHeader);
	if (
		!signature ||
		!/^[A-Za-z0-9+/]{43}=$/.test(signature) ||
		request.rawBody === undefined ||
		!secret?.trim()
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
	let cached: ReturnType<typeof eventSchema<Resource>> | undefined;
	const schema = () => (cached ??= eventSchema(resource));
	type Event = z.infer<ReturnType<typeof schema>>;
	const webhook: CorsairWebhook<ZohoProjectsContext, Event, Event> = {
		match: (request) =>
			schema().safeParse(
				typeof request.body === 'string' ? payload(request.body) : request.body,
			).success,
		handler: async (ctx, request: WebhookRequest<Event>) => {
			if (
				request.hubVerified !== true &&
				!verifyZohoProjectsSignature(request, ctx.key)
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Zoho Projects webhook signature',
				};
			}
			const parsed = schema().safeParse(
				request.rawBody === undefined
					? request.payload
					: payload(request.rawBody),
			);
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
	return {
		webhook,
		schemas: {
			get payload() {
				return schema();
			},
			get response() {
				return schema();
			},
		},
	};
}

export function matchZohoProjectsWebhook(request: RawWebhookRequest): boolean {
	return getHeader(request.headers, signatureHeader) !== undefined;
}

export function matchZohoProjectsTenantWebhook(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	if (!matchZohoProjectsWebhook(request)) return null;
	const portalId = asRecord(
		typeof request.body === 'string' ? payload(request.body) : request.body,
	)?.portal_id;
	if (typeof portalId !== 'string' || !/^[0-9]+$/.test(portalId)) return null;
	return { linkType: 'portal_id', externalId: portalId };
}

const projects = makeWebhook('project');
const tasks = makeWebhook('task');
const issues = makeWebhook('issue');
export const zohoprojectsWebhooks = {
	projects: { changed: projects.webhook },
	tasks: { changed: tasks.webhook },
	issues: { changed: issues.webhook },
};

export const zohoprojectsWebhookSchemas = {
	'projects.changed': projects.schemas,
	'tasks.changed': tasks.schemas,
	'issues.changed': issues.schemas,
} satisfies RequiredPluginWebhookSchemas<typeof zohoprojectsWebhooks>;
