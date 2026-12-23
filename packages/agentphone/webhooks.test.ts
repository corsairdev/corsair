import { createHmac } from 'node:crypto';
import type { AgentPhoneContext } from './index';
import {
	agentphoneWebhooksNested,
	matchAgentPhoneWebhook,
	verifyAgentPhoneSignature,
} from './webhooks';

const secret = 'test-signing-secret';
const ctx = { key: secret } as AgentPhoneContext;
const inbound = {
	event: 'agent.message' as const,
	channel: 'sms',
	timestamp: '2026-11-29T08:30:00Z',
	agentId: null,
	data: {
		messageId: 'msg_example',
		numberId: 'num_example',
		message: 'Sample message',
	},
};

function delivery(
	rawBody: string,
	timestamp = Math.floor(Date.now() / 1000).toString(),
	event = 'agent.message',
) {
	const sign = createHmac('sha256', secret)
		.update(`${timestamp}.`)
		.update(rawBody)
		.digest('hex');
	return {
		body: null,
		payload: inbound,
		rawBody,
		headers: {
			'X-Webhook-Timestamp': timestamp,
			'X-Webhook-Signature': `sha256=${sign}`,
			'X-Webhook-Event': event,
			'X-Webhook-Id': 'msg_example',
		},
	};
}

it('dispatches a signed inbound SMS using the original body', async () => {
	const request = delivery(JSON.stringify(inbound, null, 2));
	const endpoint = agentphoneWebhooksNested.agents.message;
	expect(matchAgentPhoneWebhook(request)).toBe(true);
	expect(endpoint.match(request)).toBe(true);
	expect(await endpoint.handler(ctx, request)).toEqual({
		success: true,
		data: inbound,
	});
});

it('refuses tampering, malformed signatures, and timestamps outside five minutes', () => {
	const body = JSON.stringify(inbound);
	const request = delivery(body);
	expect(
		verifyAgentPhoneSignature({ ...request, rawBody: `${body}\n` }, secret),
	).toBe(false);
	expect(verifyAgentPhoneSignature(request, 'wrong-secret')).toBe(false);
	expect(verifyAgentPhoneSignature(delivery(body, '0'), secret)).toBe(false);
	expect(
		verifyAgentPhoneSignature(
			{
				...request,
				headers: { ...request.headers, 'X-Webhook-Signature': 'sha256=00' },
			},
			secret,
		),
	).toBe(false);
});

it('rejects a signed payload whose event disagrees with the routing header', async () => {
	const request = delivery(
		JSON.stringify({ ...inbound, event: 'agent.call_started' }),
	);
	expect(
		await agentphoneWebhooksNested.agents.message.handler(ctx, request),
	).toMatchObject({
		success: false,
		statusCode: 400,
	});
});

// Payloads from AgentPhone's webhook guide (docs.agentphone.ai/documentation/guides/webhooks).
const documented = [
	[
		agentphoneWebhooksNested.agents.reaction,
		{
			event: 'agent.reaction',
			channel: 'imessage',
			timestamp: '2025-01-15T12:01:00Z',
			agentId: 'agt_abc123',
			data: {
				conversationId: 'conv_def456',
				numberId: 'num_xyz789',
				reactionType: 'love',
				fromNumber: '+15559876543',
				direction: 'inbound',
				messageId: 'msg_001',
				messageBody: 'Hey! How can I help?',
				messageMediaUrl: null,
				createdAt: '2025-01-15T12:01:00Z',
			},
		},
	],
	[
		agentphoneWebhooksNested.agents.contactShared,
		{
			event: 'agent.contact_shared',
			channel: 'imessage',
			timestamp: '2025-01-15T12:01:00Z',
			agentId: 'agt_abc123',
			data: {
				address: '+15559876543',
				numberId: 'num_xyz789',
				displayName: 'Jane Doe',
				firstName: 'Jane',
				lastName: 'Doe',
				externalId: null,
			},
		},
	],
	[
		agentphoneWebhooksNested.agents.callStarted,
		{
			event: 'agent.call_started',
			channel: 'voice',
			timestamp: '2025-01-15T14:00:00Z',
			agentId: 'agt_abc123',
			data: {
				callId: 'call_ghi012',
				numberId: 'num_xyz789',
				externalId: null,
				agentId: 'agt_abc123',
				direction: 'inbound',
				from: '+15559876543',
				to: '+15551234567',
				startedAt: '2025-01-15T14:00:00Z',
			},
		},
	],
	[
		agentphoneWebhooksNested.agents.callEnded,
		{
			event: 'agent.call_ended',
			channel: 'voice',
			timestamp: '2025-01-15T14:05:30Z',
			agentId: 'agt_abc123',
			data: {
				callId: 'call_ghi012',
				status: 'completed',
				startedAt: '2025-01-15T14:00:00Z',
				endedAt: '2025-01-15T14:05:30Z',
				durationSeconds: 330,
				disconnectionReason: 'agent_hangup',
				transcript: [
					{ role: 'agent', content: 'Hello! How can I help you today?' },
					{ role: 'user', content: 'I need help with my order.' },
				],
				summary: 'Customer called about an order inquiry.',
				callSuccessful: true,
			},
		},
	],
	[
		agentphoneWebhooksNested.numbers.released,
		{
			event: 'number.released',
			timestamp: '2026-11-15T00:00:12Z',
			agentId: 'agt_abc123',
			data: {
				numberId: 'num_xyz789',
				phoneNumber: '+15551234567',
				externalId: 'lease-4421',
				// A reason other than today's 'expired' still parses.
				reason: 'cancelled',
				expiresAt: '2026-11-15T00:00:00Z',
			},
		},
	],
] as const;

it.each(documented)(
	'parses the documented %#th event payload',
	async (endpoint, payload) => {
		const request = delivery(JSON.stringify(payload), undefined, payload.event);
		expect(matchAgentPhoneWebhook(request)).toBe(true);
		expect(endpoint.match(request)).toBe(true);
		// The table mixes events, so its handler type is an intersection no single request satisfies.
		const handler = endpoint.handler as unknown as (
			context: AgentPhoneContext,
			request: ReturnType<typeof delivery>,
		) => Promise<unknown>;
		expect(await handler(ctx, request)).toEqual({
			success: true,
			data: payload,
		});
	},
);
