import { createCorsair } from 'corsair/core';
import { personio } from './index';

it('accepts Hub-verified events.personCreated without a signing key', async () => {
	const { webhooks } = createCorsair({ plugins: [personio()] }).personio;
	await expect(
		webhooks.events.personCreated.handler({
			hubVerified: true,
			headers: {},
			payload: {
				company_id: '121315',
				occurred_at: '2024-04-05T16:19:56Z',
				event_name: 'person.created',
				payload: { id: '4767' },
			},
		}),
	).resolves.toMatchObject({ success: true });
});

it('accepts Hub-verified registration.ping without a signing key', async () => {
	const { webhooks } = createCorsair({ plugins: [personio()] }).personio;
	await expect(
		webhooks.registration.ping.handler({
			hubVerified: true,
			headers: {},
			payload: { event: 'ping' },
		}),
	).resolves.toMatchObject({ success: true, statusCode: 200 });
});
