import { createCorsair } from 'corsair/core';
import { front } from './index';

it('accepts Hub-verified events.inboundReceived without a signing key', async () => {
	const { webhooks } = createCorsair({ plugins: [front()] }).front;
	await expect(
		webhooks.events.inboundReceived.handler({
			hubVerified: true,
			headers: {},
			payload: {
				type: 'inbound_received',
				authorization: { id: 'cmp_abc' },
				payload: { id: 'msg_3qhl' },
			},
		}),
	).resolves.toMatchObject({ success: true });
});

it('accepts Hub-verified registration.challenge without a signing key', async () => {
	const { webhooks } = createCorsair({ plugins: [front()] }).front;
	await expect(
		webhooks.registration.challenge.handler({
			hubVerified: true,
			headers: { 'X-Front-Challenge': 'registration-7632' },
			payload: { type: 'sync', authorization: { id: 'cmp_abc' } },
		}),
	).resolves.toMatchObject({
		success: true,
		statusCode: 200,
		returnToSender: { challenge: 'registration-7632' },
	});
});
