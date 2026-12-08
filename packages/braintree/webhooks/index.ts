import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import type { BraintreeContext } from '../index';

const posted = z.object({
	bt_signature: z.string().min(1).max(8192),
	bt_payload: z
		.string()
		.regex(/^[A-Za-z0-9+/=\r\n]+$/)
		.max(3_000_000),
});
const notification = z.object({
	kind: z.string(),
	timestamp: z.string().optional(),
});

function form(input: unknown): unknown {
	if (typeof input !== 'string') return input;
	const fields = new URLSearchParams(input);
	return Object.fromEntries(
		['bt_signature', 'bt_payload'].map((name) => [
			name,
			fields.getAll(name).length === 1 ? fields.get(name) : undefined,
		]),
	);
}

function challengeOf(request: Pick<RawWebhookRequest, 'query'>) {
	const value = request.query?.bt_challenge;
	return typeof value === 'string' && /^[a-f0-9]{20,32}$/.test(value)
		? value
		: undefined;
}

function deliveryMatches(request: RawWebhookRequest) {
	return posted.safeParse(form(request.body)).success;
}

export function matchBraintreeWebhook(request: RawWebhookRequest) {
	return deliveryMatches(request) || Boolean(challengeOf(request));
}

export function matchBraintreeTenant(request: RawWebhookRequest) {
	const id = request.query?.braintreeAccount;
	return typeof id === 'string' &&
		/^[A-Za-z0-9_-]{32,128}$/.test(id) &&
		matchBraintreeWebhook(request)
		? { linkType: 'braintree_callback_id', externalId: id }
		: null;
}

function credential(value?: string | null) {
	const match = value?.match(/^([A-Za-z0-9_-]+):([A-Za-z0-9_-]+)$/);
	return match?.[1] && match[2]
		? { publicKey: match[1], privateKey: match[2] }
		: undefined;
}

function digest(privateKey: string, content: string) {
	// Braintree's legacy verifier requires HMAC-SHA1 with the SHA-1 key digest.
	// https://github.com/braintree/braintree_node/blob/master/lib/braintree/digest.js
	return createHmac('sha1', createHash('sha1').update(privateKey).digest())
		.update(content)
		.digest();
}

const delivery: CorsairWebhook<
	BraintreeContext,
	unknown,
	z.infer<typeof notification>
> = {
	match: deliveryMatches,
	handler: async (ctx, request) => {
		const result = posted.safeParse(form(request.payload ?? request.rawBody));
		if (!result.success)
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid Braintree webhook form',
			};
		const { bt_signature: signature, bt_payload: encoded } = result.data;
		if (request.hubVerified !== true) {
			const key = credential(ctx.key);
			const seen = signature
				.split('&')
				.map((part) => part.split('|'))
				.find(([publicKey]) => publicKey === key?.publicKey)?.[1];
			if (
				!key ||
				!seen ||
				!/^[a-fA-F0-9]{40}$/.test(seen) ||
				![encoded, encoded + '\n'].some((data) =>
					timingSafeEqual(
						Buffer.from(seen, 'hex'),
						digest(key.privateKey, data),
					),
				)
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Braintree webhook signature',
				};
			}
		}
		const xml = Buffer.from(encoded, 'base64').toString('utf8');
		const kind = /<kind>([a-z_0-9]+)<\/kind>/.exec(xml)?.[1];
		const timestamp =
			/<timestamp(?:\s+type="datetime")?>(\d{4}-\d{2}-\d{2}T[\d:.]+(?:Z|[+-]\d{2}:\d{2}))<\/timestamp>/.exec(
				xml,
			)?.[1];
		return kind && /<notification(?:\s|>)/.test(xml)
			? {
					success: true,
					statusCode: 200,
					data: { kind, ...(timestamp ? { timestamp } : {}) },
				}
			: {
					success: false,
					statusCode: 400,
					error: 'Invalid Braintree webhook notification',
				};
	},
};

const challenge: CorsairWebhook<BraintreeContext, unknown, undefined> = {
	match: (request) => Boolean(challengeOf(request)),
	handler: async (ctx, request) => {
		const value = challengeOf(request);
		if (!value)
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid Braintree webhook challenge',
			};
		const key = credential(
			ctx.key || (await ctx.keys?.get_webhook_signature()),
		);
		if (!key)
			return {
				success: false,
				statusCode: 401,
				error: 'Braintree webhook verification key missing',
			};
		return {
			success: true,
			statusCode: 200,
			// The webhook transport sends a single validationToken as plain text.
			returnToSender: {
				validationToken: `${key.publicKey}|${digest(key.privateKey, value).toString('hex')}`,
			},
		};
	},
};

export const braintreeWebhooks = { notifications: { delivery, challenge } };
export const braintreeWebhookSchemas = {
	'notifications.delivery': {
		description: 'Verified Braintree notification kind and timestamp.',
		payload: notification,
	},
	'notifications.challenge': {
		description: 'Return the signed challenge to Braintree.',
		payload: z.undefined(),
	},
};
