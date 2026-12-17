import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import type { GitBookContext } from './index';

const id = z.string().regex(/^[A-Za-z0-9_-]{1,256}$/);
const base = z.object({ eventId: id, installationId: id });
const content = base.extend({
	type: z.literal('space_content_updated'),
	spaceId: id,
	revisionId: id,
});
const view = base.extend({ type: z.literal('site_view'), siteId: id });
const feedback = base.extend({
	type: z.literal('page_feedback'),
	siteId: id,
	spaceId: id,
	pageId: id,
});
const event = z.discriminatedUnion('type', [content, view, feedback]);

function parse(value: unknown) {
	try {
		return event.safeParse(
			typeof value === 'string' ? JSON.parse(value) : value,
		).data;
	} catch {
		return undefined;
	}
}
function signature(headers: RawWebhookRequest['headers']) {
	const entries = Object.entries(headers).filter(
		([name]) => name.toLowerCase() === 'x-gitbook-signature',
	);
	const value = entries[0]?.[1];
	return entries.length === 1 && typeof value === 'string'
		? /^t=(\d{10}),\s*v1=([a-f0-9]{64})$/.exec(value)
		: null;
}
export function matches(req: RawWebhookRequest) {
	return Boolean(signature(req.headers) && parse(req.body));
}
export function tenant(req: RawWebhookRequest) {
	const externalId = parse(req.body)?.installationId;
	return externalId ? { linkType: 'installation_id', externalId } : null;
}
function handler<T extends typeof content | typeof view | typeof feedback>(
	schema: T,
): CorsairWebhook<GitBookContext, unknown, z.output<T>> {
	return {
		match: (req) => schema.safeParse(parse(req.body)).success,
		handler: async (ctx, req) => {
			if (req.hubVerified === true) {
				const parsed = schema.safeParse(parse(req.payload));
				if (!parsed.success)
					return {
						success: false,
						statusCode: 400,
						error: 'Invalid GitBook event',
					};
				return {
					success: true,
					statusCode: 200,
					data: parsed.data as z.output<T>,
				};
			}
			const [installation, secret] = ctx.key.split('\n');
			const [, timestamp, hash] = signature(req.headers) ?? [];
			const raw = req.rawBody;
			if (
				!secret ||
				!timestamp ||
				!hash ||
				!raw ||
				Math.abs(Date.now() / 1000 - Number(timestamp)) > 300 ||
				!timingSafeEqual(
					Buffer.from(hash, 'hex'),
					createHmac('sha256', secret)
						.update(timestamp + '.' + raw)
						.digest(),
				)
			)
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid GitBook signature',
				};
			const parsed = schema.safeParse(parse(raw));
			if (!parsed.success || parsed.data.installationId !== installation)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid GitBook event',
				};
			return {
				success: true,
				statusCode: 200,
				data: parsed.data as z.output<T>,
			};
		},
	};
}
export const webhooks = {
	spaces: { contentUpdated: handler(content) },
	sites: { view: handler(view), feedback: handler(feedback) },
};
export const schemas = {
	'spaces.contentUpdated': {
		payload: content,
		description: 'Identifiers for a new space revision.',
	},
	'sites.view': {
		payload: view,
		description: 'Event, installation and site IDs for a site view.',
	},
	'sites.feedback': {
		payload: feedback,
		description: 'Identifiers for a page feedback event.',
	},
};
