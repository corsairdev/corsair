import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import { storedKey } from '../client';
import type { GetxapiContext } from '../index';
import { maskOutput } from '../privacy';

const routingId = z.string().regex(/^[A-Za-z0-9_-]{1,128}$/);
const tweetPayload = z.looseObject({
	type: z.literal('tweet'),
	delivery_id: z.uuid(),
	tweet: z.looseObject({ id: z.string().min(1) }),
});
const testPayload = z.looseObject({
	type: z.literal('test'),
	delivery_id: z.uuid(),
	message: z.string(),
	timestamp: z.string(),
});
const payload = z.discriminatedUnion('type', [tweetPayload, testPayload]);
type Event = z.infer<typeof payload>;
const secretsSchema = z.record(routingId, z.string().min(1));

function decode(body: unknown): unknown {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body);
	} catch {
		return undefined;
	}
}

function header(headers: RawWebhookRequest['headers'], name: string) {
	const matches = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === name,
	);
	const value = matches.length === 1 ? matches[0]?.[1] : undefined;
	return typeof value === 'string'
		? value
		: value?.length === 1
			? value[0]
			: undefined;
}

export function getxapiTenantMatcher(request: RawWebhookRequest) {
	const account = routingId.safeParse(request.query?.account);
	return account.success
		? { linkType: 'webhook_account_id', externalId: account.data }
		: null;
}

export function getxapiWebhookMatcher(request: RawWebhookRequest) {
	return Boolean(
		getxapiTenantMatcher(request) &&
			header(request.headers, 'x-getxapi-signature') &&
			payload.safeParse(decode(request.body)).success,
	);
}

export function verifyGetxapiWebhook(
	raw: string,
	headers: RawWebhookRequest['headers'],
	secret: string,
) {
	const token = header(headers, 'x-getxapi-signature');
	const signature = token && /^t=(\d{1,12}),v1=([a-f0-9]{64})$/.exec(token);
	if (
		!signature?.[1] ||
		!signature[2] ||
		Math.abs(Date.now() / 1000 - Number(signature[1])) > 300
	)
		return false;
	// GetXAPI signs the timestamp, a period and the original request bytes.
	const expected = createHmac('sha256', secret)
		.update(signature[1] + '.')
		.update(raw)
		.digest();
	return timingSafeEqual(expected, Buffer.from(signature[2], 'hex'));
}

function getSecrets(encoded: string | undefined) {
	if (!encoded) return undefined;
	return secretsSchema.safeParse(decode(encoded)).data;
}

export async function authorizeGetxapiWebhook(
	ctx: GetxapiContext,
	request: {
		rawBody?: string;
		payload: unknown;
		headers: RawWebhookRequest['headers'];
		query?: RawWebhookRequest['query'];
		hubVerified?: boolean;
	},
) {
	if (request.hubVerified) return true;
	const local =
		(ctx.tenantId ?? 'default') === 'default' ? ctx.options : undefined;
	const account =
		(await storedKey(() => ctx.keys?.get_webhook_account_id())) ??
		local?.webhookAccountId;
	const route = routingId.safeParse(request.query?.destination);
	if (!account || account !== request.query?.account || !route.success)
		return false;
	const raw =
		request.rawBody ??
		(typeof request.payload === 'string' ? request.payload : undefined);
	const decoded = payload.safeParse(decode(raw));
	if (
		!raw ||
		!decoded.success ||
		header(request.headers, 'x-getxapi-delivery-id') !==
			decoded.data.delivery_id
	)
		return false;
	const saved = getSecrets(
		await storedKey(() => ctx.keys?.get_webhook_signing_keys()),
	);
	const secret =
		saved && Object.hasOwn(saved, route.data)
			? saved[route.data]
			: local?.webhookSigningKeys &&
					Object.hasOwn(local.webhookSigningKeys, route.data)
				? local.webhookSigningKeys[route.data]
				: undefined;
	return Boolean(secret && verifyGetxapiWebhook(raw, request.headers, secret));
}

function event(
	type: Event['type'],
): CorsairWebhook<GetxapiContext, unknown, Event> {
	return {
		match: ({ body }) => payload.safeParse(decode(body)).data?.type === type,
		handler: async (ctx, request) => {
			const data = payload.safeParse(decode(request.payload));
			const signed = payload.safeParse(
				decode(request.rawBody ?? request.payload),
			);
			if (
				!data.success ||
				!signed.success ||
				data.data.type !== type ||
				signed.data.type !== type ||
				data.data.delivery_id !== signed.data.delivery_id
			) {
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid GetXAPI webhook payload',
				};
			}
			try {
				if (!(await authorizeGetxapiWebhook(ctx, request))) {
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid GetXAPI webhook signature',
					};
				}
			} catch {
				return {
					success: false,
					statusCode: 503,
					error: 'Could not load GetXAPI webhook credentials',
				};
			}
			return { success: true, data: payload.parse(maskOutput(data.data)) };
		},
	};
}

export const getxapiWebhooks = {
	posts: { received: event('tweet') },
	monitoring: { tested: event('test') },
};
export const getxapiWebhookSchemas = {
	'posts.received': {
		payload: tweetPayload,
		description: 'Receive a signed post from a monitored X account.',
	},
	'monitoring.tested': {
		payload: testPayload,
		description: 'Receive a signed GetXAPI destination test.',
	},
};
