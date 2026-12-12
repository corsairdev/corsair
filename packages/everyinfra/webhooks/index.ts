import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import { storedKey } from '../client';
import type { EveryinfraContext } from '../index';
import { maskOutput } from '../privacy';

const routeId = z.string().regex(/^[A-Za-z0-9_-]{1,128}$/);
const envelope = z.looseObject({
	id: z.string().min(1),
	type: z.enum(['balance.low', 'job.finished', 'webhook.test']),
	created_at: z.union([z.string(), z.number()]),
	data: z.looseObject({}),
});
type Event = z.infer<typeof envelope>;

function parse(raw: unknown) {
	try {
		return envelope.safeParse(typeof raw === 'string' ? JSON.parse(raw) : raw)
			.data;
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

export function everyinfraTenantMatcher(request: RawWebhookRequest) {
	const account = routeId.safeParse(request.query?.account);
	return account.success
		? { linkType: 'webhook_account_id', externalId: account.data }
		: null;
}
export function everyinfraWebhookMatcher(request: RawWebhookRequest) {
	return Boolean(
		everyinfraTenantMatcher(request) &&
			header(request.headers, 'x-everyinfra-signature') &&
			parse(request.body),
	);
}

const verificationTimes = new WeakMap<object, number>();

export function preserveEveryinfraDeliveryTime(
	request: object,
	receivedAt: number,
) {
	verificationTimes.set(request, receivedAt);
}

export async function authorizeEveryinfraWebhook(
	ctx: EveryinfraContext,
	request: {
		rawBody?: string;
		payload: unknown;
		headers: RawWebhookRequest['headers'];
		query?: RawWebhookRequest['query'];
		hubVerified?: boolean;
	},
) {
	const receivedAt = verificationTimes.get(request) ?? Date.now();
	verificationTimes.delete(request);
	if (request.hubVerified) return true;
	const local =
		(ctx.tenantId ?? 'default') === 'default' ? ctx.options : undefined;
	const account =
		(await storedKey(() => ctx.keys?.get_webhook_account_id())) ??
		local?.webhookAccountId;
	if (!account || account !== request.query?.account) return false;
	const raw =
		request.rawBody ??
		(typeof request.payload === 'string' ? request.payload : undefined);
	const signed = parse(raw);
	const timestamp = header(request.headers, 'x-everyinfra-timestamp');
	const digest = /^v1=([a-f0-9]{64})$/.exec(
		header(request.headers, 'x-everyinfra-signature') ?? '',
	)?.[1];
	if (
		!raw ||
		!signed ||
		!timestamp ||
		!/^\d{1,12}$/.test(timestamp) ||
		!digest ||
		Math.abs(receivedAt / 1000 - Number(timestamp)) > 300 ||
		header(request.headers, 'x-everyinfra-event-id') !== signed.id
	)
		return false;
	const secret =
		(await storedKey(() => ctx.keys?.get_webhook_signature())) ??
		local?.webhookSecret;
	if (!secret) return false;
	// The vendor signs the timestamp, a period and the exact raw JSON.
	const expected = createHmac('sha256', secret)
		.update(timestamp + '.')
		.update(raw)
		.digest();
	return timingSafeEqual(expected, Buffer.from(digest, 'hex'));
}

function event(
	type: Event['type'],
): CorsairWebhook<EveryinfraContext, unknown, Event> {
	return {
		match: ({ body }) => parse(body)?.type === type,
		handler: async (ctx, request) => {
			const data = parse(request.payload);
			const original = parse(request.rawBody ?? request.payload);
			if (!data || data.type !== type || original?.type !== type)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid EveryInfra webhook payload',
				};
			try {
				if (!(await authorizeEveryinfraWebhook(ctx, request)))
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid EveryInfra webhook signature',
					};
			} catch {
				return {
					success: false,
					statusCode: 503,
					error: 'Could not load EveryInfra webhook credentials',
				};
			}
			return { success: true, data: envelope.parse(maskOutput(data)) };
		},
	};
}
export const everyinfraWebhooks = {
	balance: { low: event('balance.low') },
	jobs: { finished: event('job.finished') },
	deliveries: { tested: event('webhook.test') },
};
export const everyinfraWebhookSchemas = {
	'balance.low': {
		payload: envelope,
		description: 'Receive a signed low balance alert.',
	},
	'jobs.finished': {
		payload: envelope,
		description: 'Receive a signed async job result notification.',
	},
	'deliveries.tested': {
		payload: envelope,
		description: 'Receive a signed test delivery.',
	},
};
