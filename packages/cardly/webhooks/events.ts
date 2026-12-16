import { createHash, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { readBodyRecord } from 'corsair/core';
import { z } from 'zod';
import type { CardlyContext } from '../index';

export const routingId = z.uuid();
const routeMetadata = z.object({ corsairRoutingId: routingId });
export const signingConfig = z.object({
	routingId,
	secrets: z.array(z.string().min(1)).min(1).max(10),
});
const incoming = z.object({
	id: z.string().min(1),
	event: z.string().optional(),
	type: z.string().optional(),
	data: z.record(z.string(), z.unknown()),
	metadata: routeMetadata,
});
const safeObject = z.looseObject({});
const visibleKeys = new Set([
	'id',
	'externalId',
	'orderId',
	'contactId',
	'status',
	'createdAt',
	'updatedAt',
	'sentAt',
	'refundedAt',
	'currency',
	'amount',
	'quantity',
	'country',
	'contact',
	'order',
	'line',
	'consignment',
	'giftCard',
	'qrCode',
	'artwork',
	'codeId',
]);

function safeData(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(safeData);
	if (value === null || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([key]) => visibleKeys.has(key))
			.map(([key, field]) => [key, safeData(field)]),
	);
}
function header(headers: RawWebhookRequest['headers'], name: string) {
	const value = Object.entries(headers).find(
		([key]) => key.toLowerCase() === name,
	)?.[1];
	return typeof value === 'string' ? value : undefined;
}
function requestBody(request: RawWebhookRequest) {
	const body =
		typeof request.body === 'string' ? parseJson(request.body) : request.body;
	return readBodyRecord({ ...request, body });
}
function topic(record: ReturnType<typeof readBodyRecord>) {
	if (record?.type && record.event && record.type !== record.event)
		return undefined;
	return record?.type ?? record?.event;
}

export function parseJson(value?: string | null): unknown {
	try {
		return value ? JSON.parse(value) : undefined;
	} catch {
		return undefined;
	}
}

export function matchCardly(request: RawWebhookRequest) {
	return Boolean(
		header(request.headers, 'cardly-timestamp') &&
			header(request.headers, 'cardly-signatures'),
	);
}
export function matchCardlyTenant(request: RawWebhookRequest) {
	const parsed = routeMetadata.safeParse(requestBody(request)?.metadata);
	return parsed.success
		? { linkType: 'routing_id', externalId: parsed.data.corsairRoutingId }
		: null;
}
export function verifyCardly(
	request: WebhookRequest,
	secrets: readonly string[],
	now = Date.now(),
) {
	const timestamp = header(request.headers, 'cardly-timestamp');
	const signatures = header(request.headers, 'cardly-signatures');
	if (
		!timestamp ||
		!/^\d{1,12}$/.test(timestamp) ||
		Math.abs(now / 1000 - Number(timestamp)) > 300 ||
		!signatures ||
		signatures.length > 2048 ||
		request.rawBody === undefined
	)
		return false;
	const parsed = z
		.array(z.string().regex(/^[a-f0-9]{32}$/i))
		.max(20)
		.safeParse(parseJson(signatures));
	if (!parsed.success) return false;
	const candidates = parsed.data.map((value) => Buffer.from(value, 'hex'));
	return secrets.some((secret) => {
		// Cardly's Secure Your Endpoint specification requires MD5 of secret, timestamp and raw body.
		const expected = createHash('md5')
			.update(`${secret}.${timestamp}.`)
			.update(request.rawBody as string)
			.digest();
		return candidates.some((candidate) => timingSafeEqual(candidate, expected));
	});
}
function event<T extends string>(name: T) {
	const schema = z.object({
		id: z.string(),
		type: z.literal(name),
		data: safeObject,
	});
	const webhook: CorsairWebhook<
		CardlyContext,
		unknown,
		z.output<typeof schema>
	> = {
		match: (request) => topic(requestBody(request)) === name,
		handler: async (ctx, request) => {
			const checked = incoming.safeParse(
				request.hubVerified ? request.payload : parseJson(request.rawBody),
			);
			if (!checked.success || topic(checked.data) !== name)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Cardly webhook payload',
				};
			if (!request.hubVerified) {
				const config = signingConfig.safeParse(parseJson(ctx.key));
				if (
					!config.success ||
					config.data.routingId !== checked.data.metadata.corsairRoutingId ||
					!verifyCardly(request, config.data.secrets)
				)
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid Cardly webhook signature or routing ID',
					};
			}
			const data = schema.parse({
				id: checked.data.id,
				type: name,
				data: safeData(checked.data.data),
			});
			return { success: true, data };
		},
	};
	return { schema, webhook };
}

const created = event('contact.order.created');
const sent = event('contact.order.sent');
const refunded = event('contact.order.refunded');
const redeemed = event('giftCard.redeemed');
const scanned = event('qrCode.scanned');
const contactUndeliverable = event('contact.undeliverable');
const contactChangeOfAddress = event('contact.changeOfAddress');
const consignmentUndeliverable = event('consignment.undeliverable');
const consignmentChangeOfAddress = event('consignment.changeOfAddress');

export const webhooks = {
	orders: {
		created: created.webhook,
		sent: sent.webhook,
		refunded: refunded.webhook,
	},
	giftCards: { redeemed: redeemed.webhook },
	qrCodes: { scanned: scanned.webhook },
	contacts: {
		undeliverable: contactUndeliverable.webhook,
		changeOfAddress: contactChangeOfAddress.webhook,
	},
	consignments: {
		undeliverable: consignmentUndeliverable.webhook,
		changeOfAddress: consignmentChangeOfAddress.webhook,
	},
};
export const webhookSchemas = {
	'orders.created': created.schema,
	'orders.sent': sent.schema,
	'orders.refunded': refunded.schema,
	'giftCards.redeemed': redeemed.schema,
	'qrCodes.scanned': scanned.schema,
	'contacts.undeliverable': contactUndeliverable.schema,
	'contacts.changeOfAddress': contactChangeOfAddress.schema,
	'consignments.undeliverable': consignmentUndeliverable.schema,
	'consignments.changeOfAddress': consignmentChangeOfAddress.schema,
};
