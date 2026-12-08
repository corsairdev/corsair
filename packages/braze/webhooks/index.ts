import { timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { z } from 'zod';
import type { BrazeContext } from '../index';

const eventSchema = z.looseObject({
	user: z.looseObject({}).nullish(),
	properties: z.looseObject({}).nullish(),
});
export const brazeDeliverySchema = z.looseObject({
	events: z.array(eventSchema),
});
type Payload = z.infer<typeof brazeDeliverySchema>;

function header(
	headers: RawWebhookRequest['headers'],
	name: string,
): string | undefined {
	const entries = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === name,
	);
	const value = entries.length === 1 ? entries[0]?.[1] : undefined;
	return typeof value === 'string' ? value : undefined;
}

export function matchesBrazeWebhook(request: RawWebhookRequest): boolean {
	return header(request.headers, 'braze-currents-version') === '1';
}

export function matchBrazeTenantWebhook(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	if (!matchesBrazeWebhook(request)) return null;
	const group = request.query?.your_app_group_key;
	return typeof group === 'string' && group.length > 0
		? { linkType: 'app_group_id', externalId: group }
		: null;
}

export const brazeDelivery: CorsairWebhook<BrazeContext, unknown, Payload> = {
	match: (request) =>
		matchesBrazeWebhook(request) ||
		brazeDeliverySchema.safeParse(request.body).success,
	handler: async (ctx, request) => {
		if (request.hubVerified !== true) {
			const received = header(request.headers, 'authorization');
			const value = received?.match(/^Bearer ([A-Za-z0-9._~+/-]+=*)$/i)?.[1];
			const expected = Buffer.from(ctx.key ?? '');
			const actual = value ? Buffer.from(value) : undefined;
			if (
				!ctx.key ||
				!actual ||
				expected.length !== actual.length ||
				!timingSafeEqual(actual, expected)
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Braze Currents token',
				};
			}
		}

		if (request.payload == null || request.payload === '')
			return { success: true };
		const parsed = brazeDeliverySchema.safeParse(request.payload);
		if (!parsed.success) {
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid Braze Currents delivery',
			};
		}
		return parsed.data.events.length === 0
			? { success: true }
			: { success: true, data: parsed.data };
	},
};
