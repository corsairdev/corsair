import { createHash, createHmac, randomBytes } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { line } from './index';
import { events, webhookSchemas } from './webhooks';

const secret = randomBytes(32).toString('hex');
const before = jest.fn((ctx, args) => ({ ctx, args }));
const after = jest.fn();
const plugin = line({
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
	'verifies %s and dispatches %s with the incoming message',
	async (event, action) => {
		const rawBody = JSON.stringify({
			destination: 'bot',
			events: [
				{
					type: 'message',
					replyToken: 'reply-1',
					webhookEventId: 'event_1',
					message: {
						markAsReadToken: 'mark-1',
						id: 'msg_1',
						text: 'Help with an order',
						type: 'text',
					},
					source: { userId: 'user_1' },
				},
				{ type: 'follow' },
				{
					type: 'postback',
					mode: 'standby',
					deliveryContext: { isRedelivery: true },
					postback: { data: 'select', params: { date: '2026-01-01' } },
				},
				{ type: 'unsend', unsend: { messageId: 'msg_2' } },
			],
		});
		const headers = {
			'x-line-signature': createHmac('sha256', secret)
				.update(rawBody)
				.digest('base64'),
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
		expect(delivered).toMatchObject({
			items: [
				{ eventId: 'event_1', messageId: 'msg_1' },
				{ type: 'follow' },
				{ type: 'postback' },
				{ type: 'unsend' },
			],
		});
		expect(delivered.items[2]).toMatchObject({
			mode: 'standby',
			isRedelivery: true,
			postback: { data: 'select', params: { date: '2026-01-01' } },
		});
		expect(delivered.items[3].unsend.messageId).toBe('msg_2');
		expect(delivered.items[0]).toMatchObject({
			senderId: 'user_1',
			replyToken: 'reply-1',
			markAsReadToken: 'mark-1',
			message: { text: 'Help with an order' },
		});
		expect(JSON.stringify(delivered)).not.toContain('sensitive');
	},
);
