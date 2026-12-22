import { createHmac, randomBytes } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { backblaze } from './index';
import { events } from './webhooks';

const secret = randomBytes(32).toString('hex');
const plugin = backblaze({ webhookSecret: secret });

const contract = plugin.webhookContract!;
it.each(Object.entries(events))(
	'accepts signed %s and rejects tampering',
	async (event, action) => {
		const rawBody = JSON.stringify({
			events: [
				{
					eventId: 'example',
					eventType: 'b2:ObjectCreated:Upload',
					eventTimestamp: 1684793309123,
					objectName: 'path/to/file',
					bucketId: 42,
					objectVersionId: {},
					privateNote: 'hidden',
				},
			],
		});
		const headers = {
			'X-Bz-Event-Notification-Signature':
				'v1=' + createHmac('sha256', secret).update(rawBody).digest('hex'),
		};
		const req = {
			rawBody,
			headers,
			query: {},
			url: 'https://example.org/callback',
		};
		expect(await contract.verify(req, secret)).toBe(true);
		expect(contract.eventName(req)).toBe(action);
		const before = jest.fn(),
			after = jest.fn();
		const [group, name] = action.split('.');
		const receiver = backblaze({
			webhookSecret: secret,
			webhookHooks: { [group!]: { [name!]: { before, after } } },
		});
		const result = await processWebhook(
			createCorsair({ plugins: [receiver] }),
			headers,
			rawBody,
		);
		expect(before).toHaveBeenCalledTimes(1);
		expect(before.mock.calls[0]?.[1]?.payload.events[0]).toMatchObject({
			bucketId: 42,
			objectName: 'path/to/file',
		});
		expect(after).toHaveBeenCalledTimes(1);
		expect(JSON.stringify(before.mock.calls[0]?.[1]?.payload)).not.toContain(
			'hidden',
		);
		expect(JSON.stringify(after.mock.calls[0]?.[1]?.data)).not.toContain(
			'hidden',
		);
		expect(result).toMatchObject({
			plugin: 'backblaze',
			action,
			response: { success: true },
		});
		expect(JSON.stringify(result.response)).not.toContain('hidden');
		expect(
			await contract.verify({ ...req, rawBody: rawBody + ' ' }, secret),
		).toBe(false);
		expect(await contract.verify(req, secret + 'x')).toBe(false);
		expect(await contract.verify({ ...req, headers: {} }, secret)).toBe(false);
	},
);
it('accepts only authenticated B2 setup events with a v1 signature', async () => {
	const rawBody = JSON.stringify({ eventType: 'b2:TestEvent' });
	const hex = createHmac('sha256', secret).update(rawBody).digest('hex');
	const delivery = (signature: string) => ({
		rawBody,
		headers: { 'X-Bz-Event-Notification-Signature': signature },
		url: 'https://example.org',
		query: {},
	});
	expect(await contract.verify(delivery('v1=' + hex), secret)).toBe(true);
	expect(await contract.verify(delivery(hex), secret)).toBe(false);
	expect(await contract.verify(delivery('v1=' + hex), secret + 'x')).toBe(
		false,
	);
});

it('does not accept a malformed event batch as a setup notification', async () => {
	const rawBody = JSON.stringify({
		eventType: 'b2:TestEvent',
		events: [{ eventType: 'broken' }],
	});
	const headers = {
		'X-Bz-Event-Notification-Signature':
			'v1=' + createHmac('sha256', secret).update(rawBody).digest('hex'),
	};
	expect(
		await contract.verify(
			{ headers, rawBody, query: {}, url: 'https://example.org' },
			secret,
		),
	).toBe(false);
});
