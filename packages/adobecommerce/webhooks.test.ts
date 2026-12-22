import { createSign, generateKeyPairSync } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { adobecommerce } from './index';
import { events, webhookSchemas } from './webhooks';

const { publicKey, privateKey } = generateKeyPairSync('rsa', {
	modulusLength: 2048,
});
const secret = publicKey.export({ type: 'spki', format: 'pem' }).toString();
const before = jest.fn((ctx, args) => ({ ctx, args }));
const after = jest.fn();
const plugin = adobecommerce({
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
			event_id: 7,
			entity_id: 42,
			data: 'sensitive',
		});
		const headers = {
			'x-adobe-commerce-webhook-signature': createSign('SHA256')
				.update(Buffer.from(rawBody).toString('base64'))
				.sign(privateKey, 'base64'),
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
		expect(await contract.verify(req, 'bad pem')).toBe(false);
		expect(contract.eventName(req)).toBe(action);
		before.mockClear();
		after.mockClear();
		const result = await processWebhook(client, headers, rawBody);
		expect(result).toMatchObject({ action, response: { success: true } });
		expect(after).toHaveBeenCalledTimes(1);
		expect(before.mock.calls[0]?.[1].rawBody).toBeUndefined();
		const delivered = after.mock.calls[0]?.[1].data;
		expect(delivered).toEqual(before.mock.calls[0]?.[1].payload);
		expect(delivered).toMatchObject({ resourceId: '42' });
		expect(JSON.stringify(delivered)).not.toContain('sensitive');
	},
);

it.each([null, true, { id: 4 }])(
	'ignores invalid entity IDs without losing the signed event %#',
	async (entity_id) => {
		const rawBody = JSON.stringify({ event_id: 7, entity_id });
		const headers = {
			'x-adobe-commerce-webhook-signature': createSign('SHA256')
				.update(Buffer.from(rawBody).toString('base64'))
				.sign(privateKey, 'base64'),
		};
		after.mockClear();
		await processWebhook(client, headers, rawBody);
		expect(after.mock.calls[0]?.[1].data).toMatchObject({
			eventId: '7',
			resourceId: undefined,
		});
	},
);
