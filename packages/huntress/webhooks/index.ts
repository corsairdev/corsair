import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
} from 'corsair/core';
import { z } from 'zod';

type Headers = RawWebhookRequest['headers'];
function header(headers: Headers, name: string) {
	const entries = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === name,
	);
	const value = entries.length === 1 ? entries[0]?.[1] : undefined;
	return typeof value === 'string' && value.length <= 2048 ? value : '';
}
function parse(body: unknown): unknown {
	try {
		return typeof body === 'string' ? JSON.parse(body) : body;
	} catch {
		return undefined;
	}
}

import type { HuntressContext } from '../index';

// Huntress documents the notification categories, but no stable body discriminator.
// Route all four categories to a single receipt. Only the signed headers leave the handler.
// https://support.huntress.io/hc/en-us/articles/51679111552147-How-to-use-Webhooks-Integration
const payload = z.object({});
const receipt = z.object({
	deliveryId: z.string().regex(/^[A-Za-z0-9_-]{1,256}$/),
	timestamp: z.number().int(),
});
function delivery(headers: Headers) {
	// Svix offers an unbranded header family. Never combine values across families.
	const names = Object.keys(headers).map((name) => name.toLowerCase());
	const families = ['svix', 'webhook'].filter((prefix) =>
		['id', 'timestamp', 'signature'].some((field) =>
			names.includes(prefix + '-' + field),
		),
	);
	if (families.length !== 1) return;
	const prefix = families[0];
	const timestamp = header(headers, prefix + '-timestamp');
	const signature = header(headers, prefix + '-signature');
	if (!/^\d{1,12}$/.test(timestamp) || !signature) return;
	const data = receipt.safeParse({
		deliveryId: header(headers, prefix + '-id'),
		timestamp: Number(timestamp),
	}).data;
	if (data) return { data, timestamp, signature };
}
// https://docs.svix.com/receiving/verifying-payloads/how-manual
function verify(headers: Headers, rawBody: string | undefined, secret: string) {
	const message = delivery(headers);
	if (
		!message ||
		!rawBody ||
		Math.abs(Math.floor(Date.now() / 1000) - message.data.timestamp) > 300
	)
		return false;
	if (!/^whsec_[A-Za-z0-9+/]+={0,2}$/.test(secret)) return false;
	const encoded = secret.slice(6);
	const key = Buffer.from(encoded, 'base64');
	if (
		!key.length ||
		key.toString('base64').replace(/=+$/, '') !== encoded.replace(/=+$/, '')
	)
		return false;
	const signed =
		message.data.deliveryId + '.' + message.timestamp + '.' + rawBody;
	const expected = createHmac('sha256', key).update(signed).digest('base64');
	return message.signature
		.split(/\s+/)
		.some(
			(value) =>
				/^v1,[A-Za-z0-9+/]{43}=$/.test(value) &&
				timingSafeEqual(Buffer.from(value.slice(3)), Buffer.from(expected)),
		);
}
export function matches({ headers }: RawWebhookRequest) {
	return Boolean(delivery(headers));
}
export const webhookContract: PluginWebhookContract = {
	verify: ({ headers, rawBody }, secret) => verify(headers, rawBody, secret),
	eventName: ({ headers, rawBody }) =>
		delivery(headers) && payload.safeParse(parse(rawBody)).success
			? 'notifications.received'
			: null,
};
const received: CorsairWebhook<
	HuntressContext,
	unknown,
	z.infer<typeof receipt>
> = {
	match: matches,
	handler: async (ctx, request) => {
		if (
			request.hubVerified !== true &&
			!verify(request.headers, request.rawBody, ctx.key ?? '')
		)
			return {
				success: false,
				statusCode: 401,
				error: 'Invalid Huntress signature',
			};
		const data = delivery(request.headers)?.data;
		if (
			!data ||
			!payload.safeParse(parse(request.rawBody ?? request.payload)).success
		)
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid Huntress notification',
			};
		return { success: true, statusCode: 200, data };
	},
};
export const webhooks = { notifications: { received } };
export const webhookSchemas = {
	'notifications.received': {
		payload,
		response: receipt,
		description:
			'Verified delivery of an incident report, escalation, platform action or account notice. Only the delivery ID and timestamp are returned.',
	},
};
