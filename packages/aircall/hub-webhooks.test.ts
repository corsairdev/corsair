import { createCorsair } from 'corsair/core';
import { aircall } from './index';

it('accepts Hub-verified events.callCreated without a signing key', async () => {
	const { webhooks } = createCorsair({ plugins: [aircall()] }).aircall;
	await expect(
		webhooks.events.callCreated.handler({
			hubVerified: true,
			headers: {},
			payload: {
				event: 'call.created',
				resource: 'call',
				timestamp: 1585002050,
				data: { id: 812 },
				token: 'recorded-test-verification-token',
			},
		}),
	).resolves.toMatchObject({ success: true });
});
