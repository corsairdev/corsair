import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import type { StatusPalContext } from './index';

const id = z.string().regex(/^[a-zA-Z0-9_-]{1,128}$/);
const base = z.object({
	occurred_at: z.iso.datetime({ offset: true }),
	status_page: z.object({ subdomain: id }),
});
const status = z.enum(['ok', 'minor', 'major', 'critical', 'maintenance']);
const item = z.object({ slug: id });
const notice = z.object({
	id,
	type: z.enum(['incident', 'maintenance', 'info']),
	status: id,
});
const payload = z.discriminatedUnion('event', [
	base.extend({
		event: z.literal('service.status_changed'),
		data: z.object({
			service: item,
			container: item.nullable(),
			old_status: status,
			new_status: status,
		}),
	}),
	base.extend({
		event: z.literal('notice.created'),
		data: z.object({ notice }),
	}),
	base.extend({
		event: z.literal('notice.updated'),
		data: z.object({ notice }),
	}),
	base.extend({
		event: z.literal('notice.update_posted'),
		data: z.object({
			notice,
			update: z.object({ id, status: id }),
			service_statuses: z.array(
				z.object({ service: item, container: item.nullable(), status }),
			),
		}),
	}),
]);
function projectId(event: z.infer<typeof payload>) {
	return event.status_page.subdomain;
}
function authorized(
	headers: RawWebhookRequest['headers'],
	secret: string,
	raw?: string,
) {
	const match = /^t=(\d{10}),v1=([a-fA-F0-9]{64})$/.exec(
		header(headers, 'x-statuspal-signature') ?? '',
	);
	if (
		!secret?.trim() ||
		!raw ||
		!match ||
		Math.abs(Date.now() / 1000 - Number(match[1])) > 300
	)
		return false;
	const expected = createHmac('sha256', secret)
		.update(match[1] + '.' + raw)
		.digest();
	return timingSafeEqual(expected, Buffer.from(match[2]!, 'hex'));
}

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

export function matchTenant({ body }: RawWebhookRequest) {
	const event = payload.safeParse(decode(body));
	return event.success
		? { linkType: 'webhook_id', externalId: projectId(event.data) }
		: null;
}
type DeliveryContext = {
	key: string;
	keys?: { get_webhook_id?: () => Promise<string | null> };
};

type Delivery = CorsairWebhook<
	StatusPalContext,
	// Neither the adapter nor a valid signature establishes the payload shape.
	unknown,
	z.infer<typeof payload>
>;
export async function handle(
	ctx: DeliveryContext,
	request: Parameters<Delivery['handler']>[1],
): ReturnType<Delivery['handler']> {
	const verified = request.hubVerified === true;
	if (!verified && !authorized(request.headers, ctx.key, request.rawBody))
		return { success: false, statusCode: 401 };
	const event = payload.safeParse(
		decode(verified ? request.payload : request.rawBody),
	);
	if (!event.success) return { success: false, statusCode: 400 };
	if (projectId(event.data) !== (await ctx.keys?.get_webhook_id?.()))
		return { success: false, statusCode: 401 };
	return { success: true, statusCode: 200, data: event.data };
}
const received: Delivery = {
	match: (request) => !!matchTenant(request),
	handler: handle,
};
export const webhooks = { events: { received } };
export const webhookSchemas = {
	'events.received': {
		payload,
		description:
			'Receive signed service status changes, notice creation, edits and posted updates.',
	},
};
