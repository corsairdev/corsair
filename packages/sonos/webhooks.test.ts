import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { sonos } from './index';
import { webhookContract } from './webhooks';

// Sonos Subscribe example with a Python hashlib digest for a synthetic key and secret.
const headers = {
	'X-Sonos-Event-Seq-Id': '1234',
	'X-Sonos-Namespace': 'groupVolume',
	'X-Sonos-Type': 'groupVolume',
	'X-Sonos-Target-Type': 'groupId',
	'X-Sonos-Target-Value': 'RINCON_00012345678001400:0',
	'X-Sonos-Event-Signature': 'JXF_kNYYn7kCYDYQ0tI-M_h2qux20uF6TLYFgXYqA2Y',
};
const rawBody = '{"volume":16,"muted":false,"fixed":false}';
const request = {
	headers,
	rawBody,
	query: {},
	url: 'https://example.org/events',
};
it('checks the signed envelope and only emits identifiers', async () => {
	expect(webhookContract.verify(request, 'clientsecret')).toBe(true);
	expect(webhookContract.verify(request, 'wrong')).toBe(false);
	expect(webhookContract.eventName(request)).toBe('groupVolume.groupVolume');
	const changed = { ...headers, 'X-Sonos-Target-Value': 'another' };
	expect(
		webhookContract.verify({ ...request, headers: changed }, 'clientsecret'),
	).toBe(false);
	expect(webhookContract.eventName({ ...request, headers: {} })).toBeNull();
	const before = jest.fn(async (ctx, args) => ({ ctx, args, continue: true }));
	const after = jest.fn();
	const client = createCorsair({
		plugins: [
			sonos({
				webhookSecret: 'clientsecret',
				webhookHooks: { groupVolume: { groupVolume: { before, after } } },
			}),
		],
	});
	expect(
		(await processWebhook(client, headers, rawBody)).response?.success,
	).toBe(true);
	expect(after.mock.calls[0][1].data).toEqual({
		sequence: '1234',
		type: 'groupVolume',
		namespace: 'groupVolume',
		targetType: 'groupId',
		targetId: headers['X-Sonos-Target-Value'],
	});
	await processWebhook(client, changed, rawBody);
	expect(before).toHaveBeenCalledTimes(1);
	expect(after).toHaveBeenCalledTimes(1);
});
