import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import type { PlanningCenterOnlineContext } from '../index';

const signatureHeader = 'x-pco-webhooks-authenticity';
const resourceSchema = z.object({
	type: z.string().min(1),
	id: z.string().min(1),
});
const deliverySchema = z.object({
	type: z.literal('EventDelivery'),
	id: z.string().min(1),
	attributes: z.object({
		name: z.string().min(1),
		attempt: z.number().int().nonnegative(),
		payload: z.string(),
	}),
	relationships: z.object({
		organization: z.object({
			data: z.object({
				type: z.literal('Organization'),
				id: z.string().min(1),
			}),
		}),
	}),
});
const envelopeSchema = z.object({ data: z.array(deliverySchema).min(1) });
const payloadSchema = z.object({ data: resourceSchema });
const settingsSchema = z.object({
	signingKey: z.string().min(1),
	organizationId: z.string().min(1),
});
const eventResponseSchema = z.object({
	organizationId: z.string(),
	deliveries: z.array(
		z.object({
			id: z.string(),
			name: z.string(),
			attempt: z.number(),
			resource: resourceSchema.optional(),
		}),
	),
});

function parseJson(raw: string): unknown {
	try {
		return JSON.parse(raw);
	} catch {
		return undefined;
	}
}

function getDeliveries(body: unknown) {
	const result = envelopeSchema.safeParse(
		typeof body === 'string' ? parseJson(body) : body,
	);
	if (!result.success) return undefined;
	const organizationId =
		result.data.data[0]?.relationships.organization.data.id;
	if (
		!organizationId ||
		result.data.data.some(
			(delivery) =>
				delivery.relationships.organization.data.id !== organizationId,
		)
	)
		return undefined;
	return { organizationId, deliveries: result.data.data };
}

export function matchPlanningCenterOnline(request: RawWebhookRequest) {
	return getDeliveries(request.body) !== undefined;
}

export function matchPlanningCenterOnlineTenant(request: RawWebhookRequest) {
	const event = getDeliveries(request.body);
	return event
		? { linkType: 'webhook_organization_id', externalId: event.organizationId }
		: null;
}

const received: CorsairWebhook<
	PlanningCenterOnlineContext,
	unknown,
	z.infer<typeof eventResponseSchema>
> = {
	match: matchPlanningCenterOnline,
	handler: async (ctx, request) => {
		const invalid = {
			success: false,
			statusCode: 401,
			error: 'Invalid Planning Center webhook signature or organization',
		} as const;
		if (!request.hubVerified) {
			const signature = request.headers[signatureHeader];
			const settings = settingsSchema.safeParse(parseJson(ctx.key ?? ''));
			if (
				typeof signature !== 'string' ||
				!/^[a-f0-9]{64}$/i.test(signature) ||
				typeof request.rawBody !== 'string' ||
				!settings.success
			)
				return invalid;
			const expected = createHmac('sha256', settings.data.signingKey)
				.update(request.rawBody)
				.digest();
			if (!timingSafeEqual(expected, Buffer.from(signature, 'hex')))
				return invalid;
			const signed = getDeliveries(request.rawBody);
			if (!signed || signed.organizationId !== settings.data.organizationId)
				return invalid;
		}

		const event = getDeliveries(
			request.hubVerified ? request.payload : request.rawBody,
		);
		if (!event)
			return {
				success: false,
				statusCode: 400,
				error: 'Malformed Planning Center webhook delivery',
			};
		return {
			success: true,
			statusCode: 200,
			data: {
				organizationId: event.organizationId,
				deliveries: event.deliveries.map(({ id, attributes }) => {
					const payload = payloadSchema.safeParse(
						parseJson(attributes.payload),
					);
					return {
						id,
						name: attributes.name,
						attempt: attributes.attempt,
						...(payload.success ? { resource: payload.data.data } : {}),
					};
				}),
			},
		};
	},
};

export const planningcenteronlineWebhooks = { events: { received } };
export const planningcenteronlineWebhookSchemas = {
	'events.received': { response: eventResponseSchema },
};
