import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import { storedKey } from '../client';
import type { AgentlineContext } from '../index';
import { maskOutput } from '../privacy';
import { getAgentWebhookConfig } from './config';

const eventTypes = [
	'call.received',
	'call.utterance',
	'call.completed',
	'call.owner_task',
	'call.failed',
	'call.busy',
	'call.no-answer',
	'call.canceled',
	'sms.received',
	'webhook.test',
] as const;
const envelope = z.looseObject({
	event_id: z.string().min(1),
	agent_id: z.string().min(1),
	event_type: z.enum(eventTypes),
	payload: z.looseObject({}),
	created_at: z.string().nullish(),
});
type Event = z.infer<typeof envelope>;
type EventType = (typeof eventTypes)[number];

export const agentlineWebhookAccountId = z
	.string()
	.regex(/^[A-Za-z0-9_.-]{1,128}$/);

function decode(body: unknown) {
	try {
		return envelope.safeParse(
			typeof body === 'string' ? JSON.parse(body) : body,
		).data;
	} catch {
		return undefined;
	}
}

export function agentlineTenantMatcher(request: RawWebhookRequest) {
	const account = agentlineWebhookAccountId.safeParse(request.query?.account);
	return account.success
		? { linkType: 'webhook_account_id', externalId: account.data }
		: null;
}
export function agentlineWebhookMatcher(request: RawWebhookRequest) {
	return Boolean(agentlineTenantMatcher(request) && decode(request.body));
}

export async function authorizeAgentlineWebhook(
	ctx: AgentlineContext,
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
	const raw =
		request.rawBody ??
		(typeof request.payload === 'string' ? request.payload : undefined);
	const event = decode(raw);
	if (!account || request.query?.account !== account || !raw || !event)
		return false;
	const config = await getAgentWebhookConfig(ctx, event.agent_id);
	if (!config) return false;
	const header = (
		config.signatureHeader ?? 'X-Webhook-Signature'
	).toLowerCase();
	const matches = Object.entries(request.headers).filter(
		([name]) => name.toLowerCase() === header,
	);
	const value = matches.length === 1 ? matches[0]?.[1] : undefined;
	const signature =
		typeof value === 'string'
			? value
			: value?.length === 1
				? value[0]
				: undefined;
	if (!signature || !/^[a-f0-9]{64}$/.test(signature)) return false;
	// AgentLine's guide signs the exact raw body without an added timestamp.
	const expected = createHmac('sha256', config.secret).update(raw).digest();
	return timingSafeEqual(expected, Buffer.from(signature, 'hex'));
}

function event(
	type: EventType,
): CorsairWebhook<AgentlineContext, unknown, Event> {
	return {
		match: ({ body }) => decode(body)?.event_type === type,
		handler: async (ctx, request) => {
			const data = decode(request.payload);
			const original = decode(request.rawBody ?? request.payload);
			if (
				data?.event_type !== type ||
				original?.event_type !== type ||
				data.event_id !== original.event_id ||
				data.agent_id !== original.agent_id
			)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid AgentLine event',
				};
			try {
				if (!(await authorizeAgentlineWebhook(ctx, request)))
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid AgentLine signature',
					};
			} catch {
				return {
					success: false,
					statusCode: 503,
					error: 'Could not load AgentLine webhook settings',
				};
			}
			return { success: true, data: envelope.parse(maskOutput(data)) };
		},
	};
}

export const agentlineWebhooks = {
	calls: {
		received: event('call.received'),
		utterance: event('call.utterance'),
		completed: event('call.completed'),
		ownerTask: event('call.owner_task'),
		failed: event('call.failed'),
		busy: event('call.busy'),
		noAnswer: event('call.no-answer'),
		canceled: event('call.canceled'),
	},
	messages: { received: event('sms.received') },
	deliveries: { tested: event('webhook.test') },
};
export const agentlineWebhookSchemas = {
	'calls.received': {
		payload: envelope,
		description: 'Receive an inbound call event.',
	},
	'calls.utterance': {
		payload: envelope,
		description: 'Receive a live caller turn.',
	},
	'calls.completed': {
		payload: envelope,
		description: 'Receive a completed call.',
	},
	'calls.ownerTask': {
		payload: envelope,
		description: 'Receive a task from the account owner.',
	},
	'calls.failed': { payload: envelope, description: 'Receive a failed call.' },
	'calls.busy': {
		payload: envelope,
		description: 'Receive a busy call outcome.',
	},
	'calls.noAnswer': {
		payload: envelope,
		description: 'Receive an unanswered call outcome.',
	},
	'calls.canceled': {
		payload: envelope,
		description: 'Receive a canceled call outcome.',
	},
	'messages.received': {
		payload: envelope,
		description: 'Receive an inbound SMS.',
	},
	'deliveries.tested': {
		payload: envelope,
		description: 'Receive a signed AgentLine test event.',
	},
};
