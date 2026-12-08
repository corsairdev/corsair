import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { z } from 'zod';
import type { MercuryContext } from '../index';

const schema = z.looseObject({
	id: z.string().uuid(),
	resourceType: z.string(),
	resourceId: z.string(),
});
type Event = z.infer<typeof schema>;

function signedHeader(headers: RawWebhookRequest['headers']) {
	const value = Object.entries(headers).find(
		([key]) => key.toLowerCase() === 'mercury-signature',
	)?.[1];
	if (typeof value !== 'string') return undefined;
	const fields = value.split(',').map((entry) => entry.trim());
	const timestamp = fields.find((entry) => /^t=\d+$/.test(entry))?.slice(2);
	const digests = fields
		.filter((entry) => /^v1=[a-f0-9]{64}$/i.test(entry))
		.map((entry) => Buffer.from(entry.slice(3), 'hex'));
	return timestamp && digests.length ? { timestamp, digests } : undefined;
}

function parse(body: unknown) {
	try {
		return schema.safeParse(typeof body === 'string' ? JSON.parse(body) : body)
			.data;
	} catch {
		return undefined;
	}
}

export function matchMercuryTenantWebhook(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	if (!signedHeader(request.headers) || !parse(request.body)) return null;
	const endpoint = request.query?.webhook_endpoint_id;
	return typeof endpoint === 'string' && /^[a-zA-Z0-9_-]{1,120}$/.test(endpoint)
		? { linkType: 'webhook_endpoint_id', externalId: endpoint }
		: null;
}

export function matchMercuryWebhook(request: RawWebhookRequest) {
	return matchMercuryTenantWebhook(request) !== null;
}

const receive: CorsairWebhook<MercuryContext, Event, Event> = {
	match: matchMercuryWebhook,
	handler: async (ctx, request) => {
		if (request.hubVerified !== true) {
			const signed = signedHeader(request.headers);
			if (!ctx.key || !signed || !request.rawBody) {
				return {
					success: false,
					statusCode: 401,
					error: 'Missing Mercury signature',
				};
			}
			if (Math.abs(Date.now() - Number(signed.timestamp) * 1000) > 300_000) {
				return {
					success: false,
					statusCode: 401,
					error: 'Expired Mercury signature',
				};
			}
			const expected = createHmac('sha256', ctx.key)
				.update(`${signed.timestamp}.${request.rawBody}`)
				.digest();
			if (
				!signed.digests.some((candidate) =>
					timingSafeEqual(expected, candidate),
				)
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Mercury signature',
				};
			}
		}
		const data = parse(request.rawBody ?? request.payload);
		return data
			? { success: true, data }
			: { success: false, statusCode: 400, error: 'Invalid Mercury event' };
	},
};

export const mercuryWebhooks = { events: { receive } };
export const mercuryWebhookSchemas = {
	'events.receive': {
		description: 'Mercury resource event with its JSON Merge Patch.',
		payload: schema,
		response: schema,
	},
};
