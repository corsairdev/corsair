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
			'X-Webhook-Event': 'agent.message',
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
