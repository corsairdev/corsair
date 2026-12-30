import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { readBodyRecord } from 'corsair/core';
import { z } from 'zod';
import type { WistiaContext } from '../index';

export const wistiaDeliverySchema = z.looseObject({
	hook: z.looseObject({ uuid: z.string() }),
	events: z.array(
		z.looseObject({
			uuid: z.string(),
			type: z.string(),
			generated_at: z.string(),
			payload: z.looseObject({}),
			metadata: z.looseObject({ account_id: z.string().nullish() }).nullish(),
		}),
	),
});

type WistiaDelivery = z.infer<typeof wistiaDeliverySchema>;

function signature({
	headers,
}: Pick<RawWebhookRequest, 'headers'>): string | undefined {
	const values = Object.entries(headers).filter(
		([name]) => name.toLowerCase() === 'x-wistia-signature',
	);
	const value = values.length === 1 ? values[0]?.[1] : undefined;
	return typeof value === 'string' && /^[0-9a-f]{64}$/i.test(value)
		? value
		: undefined;
}

export function matchesWistiaWebhook(request: RawWebhookRequest): boolean {
	return signature(request) !== undefined;
}

export function matchWistiaTenantWebhook(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	if (!matchesWistiaWebhook(request)) return null;
	const delivery = wistiaDeliverySchema.safeParse(readBodyRecord(request));
	if (!delivery.success) return null;
	const [first, ...remaining] = delivery.data.events;
	const account = first?.metadata?.account_id;
	if (
		!account ||
		remaining.some((event) => event.metadata?.account_id !== account)
	)
		return null;
	return { linkType: 'account_id', externalId: account };
}

// Wistia batches different event types in a single signed delivery.
export const wistiaDelivery: CorsairWebhook<
	WistiaContext,
	unknown,
	WistiaDelivery
> = {
	match: matchesWistiaWebhook,
	handler: async (ctx, request) => {
		const received = signature(request);
		if (
			request.hubVerified !== true &&
			(!ctx.key ||
				request.rawBody === undefined ||
				!received ||
				!timingSafeEqual(
					createHmac('sha256', ctx.key).update(request.rawBody).digest(),
					Buffer.from(received, 'hex'),
				))
		) {
			return {
				success: false,
				statusCode: 401,
				error: 'Invalid Wistia webhook signature',
			};
		}
		let body: unknown;
		try {
			body =
				request.rawBody === undefined
					? request.payload
					: JSON.parse(request.rawBody);
		} catch {
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid Wistia webhook JSON',
			};
		}
		const parsed = wistiaDeliverySchema.safeParse(body);
		if (!parsed.success) {
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid Wistia webhook delivery',
			};
		}
		return { success: true, data: parsed.data };
	},
};
