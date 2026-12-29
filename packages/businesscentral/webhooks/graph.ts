import { timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { readBodyRecord, readQueryParam } from 'corsair/core';
import { z } from 'zod';
import type { BusinessCentralContext } from '../index';

const resourcePattern =
	/^\/?api\/v2\.0\/companies\([a-f0-9-]+\)\/[a-z]+(?:\([a-f0-9-]+\))?(?:\?.*)?$/i;

const event = z
	.object({
		subscriptionId: z.string().min(1),
		subscriptionExpirationDateTime: z.string().nullish(),
		resource: z.string().regex(resourcePattern),
		changeType: z.enum(['created', 'updated', 'deleted', 'collection']),
		resourceData: z
			.object({ id: z.string().nullish() })
			.passthrough()
			.nullish(),
	})
	.passthrough();

const notification = event.extend({
	clientState: z.string().max(2048).optional(),
});
const delivery = z
	.object({ value: z.array(notification).min(1) })
	.passthrough();
const changes = z.object({ value: z.array(event).min(1) }).passthrough();
const challenge = z.object({ validationToken: z.string().min(1).max(4096) });
const challengeRequest = z
	.object({ validationToken: challenge.shape.validationToken.optional() })
	.passthrough();

function validationToken(request: RawWebhookRequest): string | undefined {
	if (readQueryParam(request, 'corsairPlugin') !== 'businesscentral')
		return undefined;
	return readQueryParam(request, 'validationToken');
}

function notificationBody(request: RawWebhookRequest) {
	if (typeof request.body !== 'string') return readBodyRecord(request);
	try {
		return readBodyRecord({ ...request, body: JSON.parse(request.body) });
	} catch {
		return null;
	}
}

function eventMatches(request: RawWebhookRequest): boolean {
	const body = notificationBody(request);
	return (
		Array.isArray(body?.value) &&
		body.value.some((item: unknown) => {
			if (typeof item !== 'object' || item === null || !('resource' in item))
				return false;
			return (
				typeof item.resource === 'string' && resourcePattern.test(item.resource)
			);
		})
	);
}

function matchesSecret(
	received: string | undefined,
	secret: string | undefined,
): boolean {
	if (!received || !secret) return false;
	const actual = Buffer.from(received);
	const expected = Buffer.from(secret);
	return actual.length === expected.length && timingSafeEqual(actual, expected);
}

function deliverySubscription(
	items: readonly { subscriptionId: string }[],
): string | undefined {
	const id = items[0]?.subscriptionId;
	return id && items.every((item) => item.subscriptionId === id)
		? id
		: undefined;
}

const subscriptionValidation: CorsairWebhook<
	BusinessCentralContext,
	z.infer<typeof challengeRequest>,
	z.infer<typeof challenge>
> = {
	match: (request) => Boolean(validationToken(request)),
	handler: async (_ctx, request) => {
		const token = validationToken({
			headers: request.headers,
			body: request.payload,
			query: request.query,
		});
		const parsed = challenge.safeParse({ validationToken: token });
		if (!parsed.success)
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid Microsoft validation token',
			};
		return {
			success: true,
			statusCode: 200,
			returnToSender: parsed.data,
			responseHeaders: { 'content-type': 'text/plain; charset=utf-8' },
			data: parsed.data,
		};
	},
};

const resourceChanged: CorsairWebhook<
	BusinessCentralContext,
	z.infer<typeof delivery>,
	z.infer<typeof changes>
> = {
	match: eventMatches,
	handler: async (ctx, request) => {
		const parsed = delivery.safeParse(request.payload);
		if (!parsed.success)
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid Microsoft notification',
			};
		if (!deliverySubscription(parsed.data.value)) {
			return {
				success: false,
				statusCode: 400,
				error: 'Microsoft notification batch spans subscriptions',
			};
		}
		if (
			!request.hubVerified &&
			!parsed.data.value.every((item) =>
				matchesSecret(item.clientState, ctx.key),
			)
		) {
			return {
				success: false,
				statusCode: 401,
				error: 'Invalid Microsoft client state',
			};
		}
		return {
			success: true,
			statusCode: 200,
			data: {
				...parsed.data,
				value: parsed.data.value.map(
					({ clientState: _secret, ...item }) => item,
				),
			},
		};
	},
};

export const businesscentralWebhooks = {
	subscriptions: { subscriptionValidation },
	records: { changed: resourceChanged },
} as const;

export const businesscentralWebhookSchemas = {
	'subscriptions.subscriptionValidation': {
		payload: challengeRequest,
		response: challenge,
	},
	'records.changed': { payload: delivery, response: changes },
};

export const matchBusinessCentralWebhook = (request: RawWebhookRequest) =>
	subscriptionValidation.match(request) || resourceChanged.match(request);

export function matchBusinessCentralWebhookTenant(request: RawWebhookRequest) {
	const parsed = delivery.safeParse(notificationBody(request));
	const subscriptionId = parsed.success
		? deliverySubscription(parsed.data.value)
		: undefined;
	return subscriptionId
		? { linkType: 'subscription_id', externalId: subscriptionId }
		: null;
}
