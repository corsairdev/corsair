import { timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import { storedKey } from '../client';
import type { PiapiContext } from '../index';
import { maskOutput } from '../privacy';

const envelope = z.looseObject({
	timestamp: z.number().int(),
	data: z.looseObject({
		task_id: z.string().min(1),
		status: z.enum(['pending', 'processing', 'completed', 'failed']),
	}),
});
type Event = z.infer<typeof envelope>;
type Status = Event['data']['status'];

export const piapiWebhookAccountId = z.string().regex(/^[a-zA-Z0-9_-]{1,128}$/);

function parse(body: unknown) {
	try {
		return envelope.safeParse(
			typeof body === 'string' ? JSON.parse(body) : body,
		).data;
	} catch {
		return undefined;
	}
}

export function piapiTenantMatcher(request: RawWebhookRequest) {
	const route = piapiWebhookAccountId.safeParse(request.query?.account);
	return route.success
		? { linkType: 'webhook_account_id', externalId: route.data }
		: null;
}
export function piapiWebhookMatcher(request: RawWebhookRequest) {
	return Boolean(piapiTenantMatcher(request) && parse(request.body));
}
export async function authorizePiapiWebhook(
	ctx: PiapiContext,
	request: {
		payload: unknown;
		query?: RawWebhookRequest['query'];
		headers: RawWebhookRequest['headers'];
		hubVerified?: boolean;
	},
) {
	if (request.hubVerified) return true;
	const local =
		(ctx.tenantId ?? 'default') === 'default' ? ctx.options : undefined;
	const account =
		(await storedKey(() => ctx.keys?.get_webhook_account_id())) ??
		local?.webhookAccountId;
	if (!account || account !== request.query?.account) return false;
	const event = parse(request.payload);
	if (!event || Math.abs(Date.now() / 1000 - event.timestamp) > 300)
		return false;
	const secret =
		(await storedKey(() => ctx.keys?.get_webhook_signature())) ??
		local?.webhookSecret;
	const header = Object.entries(request.headers).filter(
		([name]) => name.toLowerCase() === 'x-webhook-secret',
	);
	const raw = header.length === 1 ? header[0]?.[1] : undefined;
	const value =
		typeof raw === 'string' ? raw : raw?.length === 1 ? raw[0] : undefined;
	if (!value || !secret) return false;
	const supplied = Buffer.from(value);
	const expected = Buffer.from(secret);
	// PiAPI sends the configured secret in a request header.
	return (
		supplied.length === expected.length && timingSafeEqual(supplied, expected)
	);
}
function event(status: Status): CorsairWebhook<PiapiContext, unknown, Event> {
	return {
		match: ({ body }) => parse(body)?.data.status === status,
		handler: async (ctx, request) => {
			const data = parse(request.payload);
			if (data?.data.status !== status)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid PiAPI callback',
				};
			try {
				if (!(await authorizePiapiWebhook(ctx, request)))
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid PiAPI callback credential',
					};
			} catch {
				return {
					success: false,
					statusCode: 503,
					error: 'Could not load PiAPI webhook settings',
				};
			}
			return { success: true, data: envelope.parse(maskOutput(data)) };
		},
	};
}
export const piapiWebhooks = {
	tasks: {
		pending: event('pending'),
		processing: event('processing'),
		completed: event('completed'),
		failed: event('failed'),
	},
};
export const piapiWebhookSchemas = {
	'tasks.pending': {
		payload: envelope,
		description: 'Receive a PiAPI task creation update.',
	},
	'tasks.processing': {
		payload: envelope,
		description: 'Receive a processing update on models that support it.',
	},
	'tasks.completed': {
		payload: envelope,
		description: 'Receive a completed PiAPI generation.',
	},
	'tasks.failed': {
		payload: envelope,
		description: 'Receive a failed PiAPI generation.',
	},
};
