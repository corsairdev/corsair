import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { CartesiaContext } from '../index';

type Headers = RawWebhookRequest['headers'];
function header(headers: Headers, name: string) {
	const fields = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === name,
	);
	const value = fields.length === 1 ? fields[0]?.[1] : undefined;
	return typeof value === 'string' && value.length <= 1024 ? value : '';
}
const id = z.string().regex(/^[A-Za-z0-9_-]{1,128}$/);
const ended = z.object({
	type: z.literal('call_ended'),
	data: z.object({ id, agent_id: id, status: z.enum(['completed', 'failed']) }),
});
const legacy = z.object({
	type: z.enum([
		'call_started',
		'call_turn',
		'call_completed',
		'call_failed',
		'post_call_analysis',
	]),
	call_id: id,
	agent_id: id,
	webhook_id: id,
	webhook_request_id: id,
});
const event = z.discriminatedUnion('type', [ended, legacy]);
type Event = z.infer<typeof event>;
const paths = {
	call_ended: 'calls.ended',
	call_started: 'calls.started',
	call_turn: 'calls.turn',
	call_completed: 'calls.completed',
	call_failed: 'calls.failed',
	post_call_analysis: 'calls.analysis',
} as const;
// Adapters can supply raw JSON or an unvalidated parsed value.
function parse(body: unknown) {
	try {
		return event.safeParse(typeof body === 'string' ? JSON.parse(body) : body)
			.data;
	} catch {
		return undefined;
	}
}

// https://docs.cartesia.ai/agents/webhooks#verify-requests
function verify(
	headers: Headers,
	raw: string | undefined,
	secret: string,
	type: Event['type'],
) {
	if (!secret.trim() || !raw) return false;
	if (type !== 'call_ended') {
		// Never permit a Standard Webhooks secret to authenticate legacy events.
		const token = header(headers, 'x-webhook-secret');
		if (
			secret.startsWith('whsec_') ||
			!/^[!-~]+$/.test(token) ||
			token.includes(',') ||
			token.length !== secret.length ||
			Buffer.byteLength(secret) !== token.length
		)
			return false;
		return timingSafeEqual(Buffer.from(secret), Buffer.from(token));
	}
	const stamp = header(headers, 'webhook-timestamp');
	const message = header(headers, 'webhook-id');
	const signatures = header(headers, 'webhook-signature').split(' ');
	if (
		!/^whsec_[a-zA-Z0-9+/]+={0,2}$/.test(secret) ||
		!/^[a-zA-Z0-9_-]{1,256}$/.test(message) ||
		!/^\d{10}$/.test(stamp) ||
		Math.abs(Date.now() / 1000 - Number(stamp)) > 300
	)
		return false;
	const key = Buffer.from(secret.slice(6), 'base64');
	if (
		!key.length ||
		key.toString('base64').replace(/=+$/, '') !==
			secret.slice(6).replace(/=+$/, '')
	)
		return false;
	const expected = createHmac('sha256', key)
		.update(message + '.' + stamp + '.')
		.update(raw)
		.digest('base64');
	let matched = false;
	for (const entry of signatures) {
		if (!/^v1,[A-Za-z0-9+/]{43}=$/.test(entry)) return false;
		if (timingSafeEqual(Buffer.from(entry.slice(3)), Buffer.from(expected)))
			matched = true;
	}
	return matched;
}
export const webhookContract: PluginWebhookContract = {
	verify: ({ headers, rawBody }, secret) => {
		const data = parse(rawBody);
		return !!data && verify(headers, rawBody, secret, data.type);
	},
	eventName: ({ rawBody }) => {
		const data = parse(rawBody);
		return data ? paths[data.type] : null;
	},
};
export function matches({ headers, body }: RawWebhookRequest) {
	const data = parse(body);
	return Boolean(
		data &&
			header(
				headers,
				data.type === 'call_ended' ? 'webhook-signature' : 'x-webhook-secret',
			),
	);
}
// Only the verified response is an Event. The incoming payload is untrusted.
function receive(
	type: Event['type'],
): CorsairWebhook<CartesiaContext, unknown, Event> {
	return {
		match: ({ body }) => parse(body)?.type === type,
		handler: async (ctx, request) => {
			const data = parse(request.rawBody ?? request.payload);
			if (data?.type !== type)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Cartesia event',
				};
			if (
				request.hubVerified !== true &&
				!verify(request.headers, request.rawBody, ctx.key ?? '', type)
			)
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Cartesia credentials',
				};
			return { success: true, statusCode: 200, data };
		},
	};
}
export const webhooks = {
	calls: {
		ended: receive('call_ended'),
		started: receive('call_started'),
		turn: receive('call_turn'),
		completed: receive('call_completed'),
		failed: receive('call_failed'),
		analysis: receive('post_call_analysis'),
	},
};
export const webhookSchemas = {
	'calls.ended': {
		payload: ended,
		description: 'A call ended with completed or failed status.',
	},
	'calls.started': {
		payload: legacy.extend({ type: z.literal('call_started') }),
		description: 'Legacy call connected.',
	},
	'calls.turn': {
		payload: legacy.extend({ type: z.literal('call_turn') }),
		description: 'Legacy conversation turn finished.',
	},
	'calls.completed': {
		payload: legacy.extend({ type: z.literal('call_completed') }),
		description: 'Legacy call completed.',
	},
	'calls.failed': {
		payload: legacy.extend({ type: z.literal('call_failed') }),
		description: 'Legacy call failed.',
	},
	'calls.analysis': {
		payload: legacy.extend({ type: z.literal('post_call_analysis') }),
		description: 'Legacy call analysis is ready.',
	},
};
