import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import type { InstatusContext } from '../index';

const id = z.string().min(1).max(256);
const page = z.object({ id });
const item = z.object({ id, status: z.string().min(1) });
const payload = z.union([
	z.object({ page, incident: item }),
	z.object({ page, maintenance: item }),
	z.object({ page, component: item }),
]);
// Adapters may supply raw text or unvalidated JSON. Check the shape before dispatch.
function parse(body: unknown) {
	try {
		const value = typeof body === 'string' ? JSON.parse(body) : body;
		const result = payload.safeParse(value);
		if (result.success)
			return { event: result.data, serialized: JSON.stringify(value) };
	} catch {
		return undefined;
	}
}
function signature(headers: RawWebhookRequest['headers']) {
	const matches = Object.entries(headers).filter(
		([name]) => name.toLowerCase() === 'x-instatus-webhook-signature',
	);
	const value = matches[0]?.[1];
	return matches.length === 1 &&
		typeof value === 'string' &&
		/^[a-f0-9]{64}$/.test(value)
		? value
		: undefined;
}
export function matchWebhook(request: RawWebhookRequest) {
	return !!signature(request.headers) && !!parse(request.body);
}
export function matchTenant(request: RawWebhookRequest) {
	const data = parse(request.body);
	return data ? { linkType: 'page_id', externalId: data.event.page.id } : null;
}
const changed: CorsairWebhook<
	InstatusContext,
	unknown,
	z.infer<typeof payload>
> = {
	// Hub names the plugin and may omit the original signature header.
	// The plugin-level matcher still requires that header for discovery.
	match: (request) => !!parse(request.body),
	handler: async (ctx, request) => {
		const data = parse(request.rawBody ?? request.payload);
		const signed = signature(request.headers);
		if (
			!data ||
			(request.hubVerified !== true &&
				(!signed ||
					!ctx.key ||
					!timingSafeEqual(
						Buffer.from(signed, 'hex'),
						createHmac('sha256', ctx.key).update(data.serialized).digest(),
					))) ||
			data.event.page.id !== (await ctx.keys?.get_page_id?.())
		)
			return {
				success: false,
				statusCode: 401,
				error: 'Invalid Instatus notification',
			};
		return { success: true, statusCode: 200, data: data.event };
	},
};
export const webhooks = { pages: { changed } };
export const webhookSchemas = {
	'pages.changed': {
		payload,
		description: 'Signed incident, maintenance or component status change.',
	},
};
