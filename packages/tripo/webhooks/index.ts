import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import { storedKey } from '../client';
import type { TripoContext } from '../index';
import { maskOutput } from '../privacy';

const endpointId = z.string().regex(/^[A-Za-z0-9_.:-]{1,128}$/);
const base = z.object({
	id: z.string().min(1),
	created_at: z.iso.datetime({ offset: true }),
});
const task = z.looseObject({
	task_id: z.string().min(1),
	type: z.string(),
	status: z.string(),
	external_task_id: z.string().optional(),
	metadata: z.record(z.string(), z.string()).optional(),
	credits_consumed: z.number().optional(),
	cost_amount: z.string().optional(),
	currency: z.string().optional(),
});
const envelope = z.discriminatedUnion('type', [
	base.extend({ type: z.literal('task.completed'), data: task }),
	base.extend({ type: z.literal('task.failed'), data: task }),
	base.extend({
		type: z.literal('balance.low'),
		data: z.looseObject({ balance: z.number(), threshold: z.number() }),
	}),
]);
type Event = z.infer<typeof envelope>;

function parse(raw: unknown) {
	try {
		return envelope.safeParse(typeof raw === 'string' ? JSON.parse(raw) : raw)
			.data;
	} catch {
		return undefined;
	}
}

function oneHeader(headers: RawWebhookRequest['headers'], name: string) {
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

export function tripoTenantMatcher(request: RawWebhookRequest) {
	const endpoint = endpointId.safeParse(
		oneHeader(request.headers, 'tripo-webhook-id'),
	);
	return endpoint.success
		? { linkType: 'webhook_endpoint_id', externalId: endpoint.data }
		: null;
}

export function tripoWebhookMatcher(request: RawWebhookRequest) {
	return Boolean(
		tripoTenantMatcher(request) &&
			oneHeader(request.headers, 'tripo-webhook-signature') &&
			parse(request.body),
	);
}

export async function authorizeTripoWebhook(
	ctx: TripoContext,
	request: {
		rawBody?: string;
		payload: unknown;
		headers: RawWebhookRequest['headers'];
		hubVerified?: boolean;
	},
) {
	if (request.hubVerified === true) return true;
	const raw =
		request.rawBody ??
		(typeof request.payload === 'string' ? request.payload : undefined);
	const event = parse(raw);
	const delivery = oneHeader(request.headers, 'tripo-webhook-delivery');
	const configured = oneHeader(request.headers, 'tripo-webhook-id');
	const signature = oneHeader(request.headers, 'tripo-webhook-signature');
	if (
		!raw ||
		!event ||
		!delivery?.trim() ||
		!endpointId.safeParse(configured).success ||
		!signature ||
		oneHeader(request.headers, 'tripo-webhook-event') !== event.type
	)
		return false;
	const parts = signature.split(',').map((part) => part.trim());
	const timestamps = parts.flatMap((part) =>
		part.startsWith('t=') ? [part.slice(2)] : [],
	);
	const hashes = parts.flatMap((part) =>
		part.startsWith('v1=') ? [part.slice(3)] : [],
	);
	const [timestamp] = timestamps;
	const [hash] = hashes;
	if (
		timestamps.length !== 1 ||
		hashes.length !== 1 ||
		!timestamp ||
		!hash ||
		!/^\d{1,12}$/.test(timestamp) ||
		!/^[\da-f]{64}$/.test(hash) ||
		Math.abs(Date.now() / 1_000 - Number(timestamp)) > 300
	)
		return false;

	const [endpoint, signingSecret] = await Promise.all([
		storedKey(() => ctx.keys?.get_webhook_endpoint_id()),
		storedKey(() => ctx.keys?.get_webhook_signature()),
	]);
	// The endpoint ID and signing secret must come from the same connection.
	const useOptions =
		!endpoint &&
		!signingSecret &&
		ctx.tenantId === 'default' &&
		'hasExplicitAccount' in ctx &&
		ctx.hasExplicitAccount === false;
	const expected = useOptions ? ctx.options.webhookEndpointId : endpoint;
	const secret = useOptions ? ctx.options.webhookSecret : signingSecret;
	if (!expected || expected !== configured || !secret) return false;
	const digest = createHmac('sha256', secret)
		.update(`${timestamp}.`)
		.update(raw)
		.digest();
	return timingSafeEqual(digest, Buffer.from(hash, 'hex'));
}

function webhook(
	type: Event['type'],
): CorsairWebhook<TripoContext, unknown, Event> {
	return {
		match: ({ body }) => parse(body)?.type === type,
		handler: async (ctx, request) => {
			const rawEvent = parse(request.rawBody ?? request.payload);
			const event = parse(request.payload);
			if (
				!event ||
				event.type !== type ||
				rawEvent?.type !== type ||
				event.id !== rawEvent.id
			) {
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Tripo webhook payload',
				};
			}
			try {
				if (!(await authorizeTripoWebhook(ctx, request)))
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid Tripo webhook signature',
					};
			} catch {
				return {
					success: false,
					statusCode: 503,
					error: 'Could not load Tripo webhook credentials',
				};
			}
			if (event.type === 'balance.low')
				return { success: true, data: envelope.parse(maskOutput(event)) };
			// Download links in a task webhook are temporary credentials. Read the task to get them.
			const { output: _output, ...metadata } = event.data;
			return {
				success: true,
				data: envelope.parse(maskOutput({ ...event, data: metadata })),
			};
		},
	};
}

export const tripoWebhooks = {
	tasks: {
		completed: webhook('task.completed'),
		failed: webhook('task.failed'),
	},
	balance: { low: webhook('balance.low') },
};
export const tripoWebhookSchemas = {
	'tasks.completed': {
		payload: envelope,
		description: 'Receive a signed task completion.',
	},
	'tasks.failed': {
		payload: envelope,
		description: 'Receive a signed task failure or cancellation.',
	},
	'balance.low': {
		payload: envelope,
		description: 'Receive a signed low-credit alert.',
	},
};
