import { createHash, createHmac, randomBytes } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { duffel } from './index';
import { events, webhookSchemas } from './webhooks';

const secret = randomBytes(32).toString('hex');
const before = jest.fn((ctx, args) => ({
	ctx,
	args: { ...args, payload: { ...args.payload, objectId: 'replaced' } },
}));
const after = jest.fn();
const plugin = duffel({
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
			id: 'wev_01',
			data: { object: { id: 'ord_01', name: 'sensitive' } },
		});
		const t = Math.floor(Date.now() / 1000);
		const headers = {
			'x-duffel-signature':
				't=' +
				t +
				',v1=' +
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
		expect(delivered).toEqual({
			...before.mock.calls[0]?.[1].payload,
			objectId: 'replaced',
		});
		expect(delivered).toMatchObject({ eventId: 'wev_01' });
		expect(JSON.stringify(delivered)).not.toContain('sensitive');
	},
);
