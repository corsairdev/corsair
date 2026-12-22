import { createHash, createHmac, randomBytes } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { courier } from './index';
import { events, webhookSchemas } from './webhooks';

const secret = randomBytes(32).toString('hex');
const before = jest.fn((ctx, args) => ({ ctx, args }));
const after = jest.fn();
const plugin = courier({
	webhookSecret: secret,
	webhookHooks: {
		events: Object.fromEntries(
			Object.values(events).map((v) => [v.split('.')[1]!, { before, after }]),
		),
	},
});
const contract = plugin.webhookContract!;
const client = createCorsair({ plugins: [plugin] });
it.each(Object.entries(events))(
	'verifies %s and dispatches %s without customer content',
	async (event, action) => {
		const rawBody = JSON.stringify({
			type: event,
			data: event.startsWith('audiences:')
				? {
						audience_id: 'resource_01',
						user_id: 'u.1',
						status: 'sent',
						text: 'sensitive',
					}
				: {
						id: 'resource_01',
						submission_id: 1620095270807,
						tenant_id: 'tenant',
						text: 'sensitive',
					},
		});
		const t = Math.floor(Date.now() / 1000);
		const headers = {
			'courier-signature':
				't=' +
				t +
				',signature=' +
				createHmac('sha256', secret)
					.update(t + '.' + rawBody)
					.digest('hex'),
		};
		expect(
			webhookSchemas[action]!.payload.safeParse(JSON.parse(rawBody)).success,
		).toBe(true);
		const req = {
			headers,
			rawBody,
			url: 'https://example.org/hook',
			query: {},
		};
		expect(await contract.verify(req, secret)).toBe(true);
		expect(
			await contract.verify({ ...req, rawBody: rawBody + ' ' }, secret),
		).toBe(false);
		expect(await contract.verify(req, secret + 'x')).toBe(false);
		expect(contract.eventName(req)).toBe(action);
		before.mockClear();
		after.mockClear();
		const result = await processWebhook(client, headers, rawBody);
		expect(result).toMatchObject({ action, response: { success: true } });
		expect(after).toHaveBeenCalledTimes(1);
		expect(before.mock.calls[0]?.[1].rawBody).toBeUndefined();
		const delivered = after.mock.calls[0]?.[1].data;
		expect(delivered).toEqual(before.mock.calls[0]?.[1].payload);
		expect(delivered).toMatchObject({ resourceId: 'resource_01' });
		if (!event.startsWith('audiences:'))
			expect(delivered).toMatchObject({
				submissionId: '1620095270807',
				tenantId: 'tenant',
			});
		expect(JSON.stringify(delivered)).not.toContain('sensitive');
	},
);
