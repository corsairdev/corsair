import { createCorsair } from 'corsair/core';
import { hibob } from './index';

it('accepts Hub-verified registration.ping without a signing key', async () => {
	const { webhooks } = createCorsair({ plugins: [hibob()] }).hibob;
	await expect(
		webhooks.registration.ping.handler({
			hubVerified: true,
			headers: {},
			payload: { text: 'Ping test' },
		}),
	).resolves.toMatchObject({ success: true, statusCode: 200 });
});
