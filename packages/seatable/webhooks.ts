import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import type { SeaTableContext } from './index';

const common = z.object({
	dtable_uuid: z.string().regex(/^[a-f0-9]{32}$/i),
	op_time: z.number(),
	row_count: z.int().positive().optional(),
});
const payload = z.object({
	event: z.literal('update'),
	data: z.union([
		common.extend({
			op_type: z.enum(['insert_row', 'modify_row', 'delete_row']),
			row_id: z.string().min(1),
			table_id: z.string().min(1),
		}),
		common.extend({
			op_type: z.enum([
				'add_link',
				'remove_link',
				'update_links',
				'update_rows_links',
			]),
			link_id: z.string().optional(),
			table1_id: z.string().optional(),
			table2_id: z.string().optional(),
			table1_row_id: z.string().optional(),
			table2_row_id: z.string().optional(),
		}),
	]),
});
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
		? {
				linkType: 'webhook_id',
				externalId: event.data.data.dtable_uuid.toLowerCase(),
			}
		: null;
}
function authorized(
	headers: RawWebhookRequest['headers'],
	secret: string,
	raw?: string,
) {
	const signature = header(headers, 'x-seatable-signature');
	if (
		!secret?.trim() ||
		!raw ||
		!signature ||
		!/^sha256=[0-9a-f]{64}$/i.test(signature)
	)
		return false;
	const actual = Buffer.from(signature.slice(7), 'hex');
	const expected = createHmac('sha256', secret).update(raw).digest();
	return timingSafeEqual(actual, expected);
}
// The adapter can deliver arbitrary JSON or raw text. Validate it before exposing a typed event.
type Delivery = CorsairWebhook<
	SeaTableContext,
	unknown,
	z.infer<typeof payload>
>;
type DeliveryContext = {
	key: string;
	keys: Pick<NonNullable<SeaTableContext['keys']>, 'get_webhook_id'>;
};

export async function handle(
	ctx: DeliveryContext,
	request: Parameters<Delivery['handler']>[1],
): ReturnType<Delivery['handler']> {
	if (
		request.hubVerified !== true &&
		!authorized(request.headers, ctx.key, request.rawBody)
	)
		return { success: false, statusCode: 401 };
	const event = payload.safeParse(decode(request.rawBody ?? request.payload));
	if (!event.success) return { success: false, statusCode: 400 };
	if (
		event.data.data.dtable_uuid.toLowerCase() !==
		(await ctx.keys?.get_webhook_id?.())
	)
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
			'Receive signed row and link changes for a connected SeaTable base.',
	},
};
