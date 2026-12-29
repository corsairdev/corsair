import { createCorsair } from 'corsair/core';
import { breezyhr } from './index';

it('accepts Hub-verified events.candidateAdded without a signing key', async () => {
	const { webhooks } = createCorsair({ plugins: [breezyhr()] }).breezyhr;
	await expect(
		webhooks.events.candidateAdded.handler({
			hubVerified: true,
			headers: {},
			payload: {
				_id: '5992fe8c126a',
				type: 'candidateAdded',
				object: { company: { _id: 'eaf1c6' }, candidate: { _id: '4d2f6b' } },
				creation_date: '2026-04-09T01:02:03Z',
			},
		}),
	).resolves.toMatchObject({ success: true });
});
