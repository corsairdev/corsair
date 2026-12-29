import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import type { Channel3Context } from '../index';
import { protectChannel3Output } from '../privacy';

const price = z.object({
	price: z.number(),
	currency: z.string(),
	compare_at_price: z.number().nullish(),
});
const availability = z.enum(['InStock', 'OutOfStock']);
const subject = z.object({
	product_id: z.string().min(1),
	domain: z.string().min(1),
	locale: z.object({
		language: z.string(),
		country: z.string().nullish(),
		currency: z.string(),
	}),
	selection: z
		.array(z.object({ name: z.string(), label: z.string() }))
		.nullish(),
});
const offerData = z.object({ subscription_id: z.string().min(1), subject });
const changedPriceData = offerData.extend({ previous: price, current: price });
const changedAvailabilityData = offerData.extend({
	previous: availability,
	current: availability,
});
const snapshotData = offerData.extend({
	offer: z.object({
		url: z.string(),
		domain: z.string(),
		price,
		availability,
		condition: z.enum(['new', 'used']).nullish(),
	}),
});

const legacyPrice = z.object({
	type: z.literal('price.changed').optional(),
	canonical_product_id: z.string().min(1),
	domain: z.string().optional(),
	old_price: z.number(),
	new_price: z.number(),
	currency: z.string(),
	buy_url: z.string(),
	timestamp: z.string().min(1),
});
const envelope = z.object({
	id: z.string().min(1),
	timestamp: z.string().min(1),
});
const offerPrice = envelope.extend({
	type: z.literal('offer.price.changed'),
	data: changedPriceData,
});
const offerAvailability = envelope.extend({
	type: z.literal('offer.availability.changed'),
	data: changedAvailabilityData,
});
const offerCreated = envelope.extend({
	type: z.literal('offer.created'),
	data: snapshotData,
});
const offerDeleted = envelope.extend({
	type: z.literal('offer.deleted'),
	data: snapshotData,
});

function header(headers: RawWebhookRequest['headers'], name: string) {
	const value = Object.entries(headers).find(
		([key]) => key.toLowerCase() === name,
	)?.[1];
	return typeof value === 'string' ? value : undefined;
}

function validSignature(
	request: { headers: RawWebhookRequest['headers']; rawBody?: string },
	secret: string,
) {
	const id = header(request.headers, 'svix-id');
	const timestamp = header(request.headers, 'svix-timestamp');
	const signatures = header(request.headers, 'svix-signature');
	if (!id || !timestamp || !signatures || !request.rawBody) return false;
	if (
		!/^\d+$/.test(timestamp) ||
		Math.abs(Date.now() / 1000 - Number(timestamp)) > 300
	)
		return false;
	if (!/^whsec_[A-Za-z0-9+/]+={0,2}$/.test(secret)) return false;
	const key = Buffer.from(secret.slice('whsec_'.length), 'base64');
	if (key.length === 0) return false;
	const expected = createHmac('sha256', key)
		.update(`${id}.${timestamp}.${request.rawBody}`)
		.digest();
	return signatures.split(/\s+/).some((signature) => {
		if (!/^v1,[A-Za-z0-9+/]+={0,2}$/.test(signature)) return false;
		const actual = Buffer.from(signature.slice(3), 'base64');
		return (
			actual.length === expected.length && timingSafeEqual(expected, actual)
		);
	});
}

export function channel3WebhookMatcher({ body }: RawWebhookRequest) {
	return [
		legacyPrice,
		offerPrice,
		offerAvailability,
		offerCreated,
		offerDeleted,
	].some((schema) => schema.safeParse(body).success);
}

function event<T extends Record<string, unknown>>(
	payload: z.ZodType<T>,
	description: string,
) {
	const webhook: CorsairWebhook<Channel3Context, T, T> = {
		match: ({ body }) => payload.safeParse(body).success,
		handler: async (ctx, request) => {
			if (!request.hubVerified && !validSignature(request, ctx.key)) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Channel3 signature.',
				};
			}
			const parsed = payload.safeParse(
				protectChannel3Output(request.payload, [ctx.key]),
			);
			if (!parsed.success) {
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Channel3 event.',
				};
			}
			for (const key of Object.keys(request.payload)) {
				if (!Object.hasOwn(parsed.data, key)) delete request.payload[key];
			}
			Object.assign(request.payload, parsed.data);
			return { success: true, data: parsed.data };
		},
	};
	return { webhook, schema: { payload, response: payload, description } };
}

const events = {
	priceChanged: event(legacyPrice, 'The price changed for a tracked product.'),
	offerPriceChanged: event(offerPrice, 'A subscribed offer changed price.'),
	offerAvailabilityChanged: event(
		offerAvailability,
		'A subscribed offer changed availability.',
	),
	offerCreated: event(offerCreated, 'An offer entered the subscription.'),
	offerDeleted: event(offerDeleted, 'An offer left the subscription.'),
};

export const channel3Webhooks = {
	prices: { changed: events.priceChanged.webhook },
	offers: {
		priceChanged: events.offerPriceChanged.webhook,
		availabilityChanged: events.offerAvailabilityChanged.webhook,
		created: events.offerCreated.webhook,
		deleted: events.offerDeleted.webhook,
	},
};
export const channel3WebhookSchemas = {
	'prices.changed': events.priceChanged.schema,
	'offers.priceChanged': events.offerPriceChanged.schema,
	'offers.availabilityChanged': events.offerAvailabilityChanged.schema,
	'offers.created': events.offerCreated.schema,
	'offers.deleted': events.offerDeleted.schema,
};
