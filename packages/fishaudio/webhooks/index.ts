import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { z } from 'zod';
import { tryGetStoredKey } from '../client';
import type { FishaudioContext } from '../index';

const agent = z.looseObject({
	agent_id: z.string().min(1),
	session_id: z.string().nullish(),
});
const call = z.looseObject({ event: z.literal('call.inbound'), call: agent });
const postCall = z.looseObject({
	event: z.enum(['call.ended', 'call.analyzed', 'phone_call.dial_finished']),
	event_id: z.string().min(1),
	session: agent,
});
const payload = z.union([call, postCall]);
type Event = z.infer<typeof payload>;

function agentID(event: Event): string {
	return event.event === 'call.inbound'
		? event.call.agent_id
		: event.session.agent_id;
}

function parse(body: unknown): Event | undefined {
	try {
		return payload.safeParse(typeof body === 'string' ? JSON.parse(body) : body)
			.data;
	} catch {
		return undefined;
	}
}

export function matchFishaudioWebhook(request: RawWebhookRequest) {
	return Boolean(parse(request.body));
}

export function matchFishaudioTenant(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	const event = parse(request.body);
	return event
		? { linkType: 'fish_agent_id', externalId: agentID(event) }
		: null;
}

function validSignature(raw: string, header: string, secret: string) {
	const parts = header.split(',').map((value) => value.trim());
	const writtenTimes = parts.filter((value) => value.startsWith('t='));
	const writtenSignatures = parts.filter((value) => value.startsWith('v1='));
	if (writtenTimes.length !== 1 || writtenSignatures.length !== 1) return false;
	const time = writtenTimes[0]?.slice(2) ?? '';
	const signature = writtenSignatures[0]?.slice(3) ?? '';
	if (
		!/^\d+$/.test(time) ||
		!/^[a-f0-9]{64}$/.test(signature) ||
		Math.abs(Date.now() / 1000 - Number(time)) > 300
	)
		return false;
	const expected = createHmac('sha256', secret)
		.update(`${time}.`)
		.update(raw)
		.digest();
	return timingSafeEqual(expected, Buffer.from(signature, 'hex'));
}

function webhook(
	eventName: Event['event'],
): CorsairWebhook<FishaudioContext, Event, Event> {
	return {
		match: (request) => parse(request.body)?.event === eventName,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true) {
				const headers = Object.entries(request.headers).filter(
					([name]) => name.toLowerCase() === 'x-fish-webhook-signature',
				);
				const value = headers.length === 1 ? headers[0]?.[1] : undefined;
				const signature =
					typeof value === 'string'
						? value
						: value?.length === 1
							? value[0]
							: undefined;
				if (
					!signature ||
					!ctx.key ||
					request.rawBody === undefined ||
					!validSignature(request.rawBody, signature, ctx.key)
				) {
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid Fish Audio webhook signature',
					};
				}
			}
			const event = parse(request.payload);
			if (!event || event.event !== eventName)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Fish Audio event',
				};
			const getAgent = ctx.keys?.get_fish_agent_id;
			const expected = getAgent ? await tryGetStoredKey(getAgent) : undefined;
			if (expected && expected !== agentID(event))
				return {
					success: false,
					statusCode: 403,
					error: 'Unexpected Fish Audio agent',
				};
			return { success: true, statusCode: 200, data: event };
		},
	};
}

export const fishaudioWebhooksNested = {
	calls: {
		ended: webhook('call.ended'),
		analyzed: webhook('call.analyzed'),
		dialFinished: webhook('phone_call.dial_finished'),
		inbound: webhook('call.inbound'),
	},
};
export const fishaudioWebhookSchemas = {
	'calls.ended': {
		description: 'Receives the terminal Fish Audio call event.',
		payload: postCall,
		response: postCall,
	},
	'calls.analyzed': {
		description: 'Receives the completed call analysis and transcript.',
		payload: postCall,
		response: postCall,
	},
	'calls.dialFinished': {
		description: 'Receives the result of an outbound dial attempt.',
		payload: postCall,
		response: postCall,
	},
	'calls.inbound': {
		description:
			'Receives an inbound call and acknowledges the agent defaults.',
		payload: call,
		response: call,
	},
};
