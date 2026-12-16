import { createCorsair } from 'corsair/core';
import { copper } from './index';

it('accepts Hub-verified person.new without a signing key', async () => {
	const { webhooks } = createCorsair({ plugins: [copper()] }).copper;
	await expect(
		webhooks.person.new.handler({
			hubVerified: true,
			headers: {},
			payload: {
				type: 'person',
				event: 'new',
				ids: [123],
				subscription_id: 1,
				timestamp: '2021-12-13T19:18:22.084Z',
			},
		}),
	).resolves.toMatchObject({ success: true });
});
