import { createHash, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { logEventFromContext, readBodyRecord } from 'corsair/core';
import { z } from 'zod';
import type { FraudLabsProContext } from '../index';

export const OrderStatusChangedSchema = z.looseObject({
	fraudlabspro_id: z.string().min(1),
	fraudlabspro_status: z.enum(['APPROVE', 'REJECT']),
	user_order_id: z.string().nullish(),
	full_name: z.string().nullish(),
	email: z.string().nullish(),
	currency: z.string().nullish(),
	amount: z.union([z.number(), z.string()]).nullish(),
});

export type OrderStatusChanged = z.output<typeof OrderStatusChangedSchema>;

export function isOrderStatusChanged(request: RawWebhookRequest): boolean {
	const body = readBodyRecord(request);
	return (
		typeof body?.fraudlabspro_id === 'string' &&
		typeof body.fraudlabspro_status === 'string'
	);
}

function digest(value: string): Buffer {
	return createHash('sha256').update(value).digest();
}

export const orderStatusChanged: CorsairWebhook<
	FraudLabsProContext,
	OrderStatusChanged,
	OrderStatusChanged
> = {
	match: isOrderStatusChanged,
	handler: async (ctx, request) => {
		const token = request.query?.fraudlabspro_token;
		if (
			!request.hubVerified &&
			(!ctx.key ||
				typeof token !== 'string' ||
				!timingSafeEqual(digest(token), digest(ctx.key)))
		) {
			return {
				success: false,
				statusCode: 401,
				error: 'Invalid FraudLabs Pro callback token',
			};
		}
		const payload = OrderStatusChangedSchema.safeParse(request.payload);
		if (!payload.success) {
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid FraudLabs Pro order status payload',
			};
		}
		await logEventFromContext(
			ctx,
			'fraudlabspro.orders.statusChanged',
			{ status: payload.data.fraudlabspro_status },
			'completed',
		);
		return { success: true, data: payload.data };
	},
};
