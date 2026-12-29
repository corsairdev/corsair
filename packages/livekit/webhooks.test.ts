import { createHash, createHmac, randomBytes } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { livekit } from './index';
import { events, webhookSchemas } from './webhooks';

const secret = randomBytes(32).toString('hex');
const before = jest.fn((ctx, args) => ({ ctx, args }));
const after = jest.fn();
const plugin = livekit({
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
			event,
			id: 'EV_1',
			room: { sid: 'RM_1', name: 'sensitive' },
			participant: { sid: 'PA_1' },
		});
		const token = [
			{ alg: 'HS256' },
			{
				iss: 'project',
				exp: Date.now() / 1000 + 60,
				sha256: createHash('sha256').update(rawBody).digest('base64'),
			},
		]
			.map((x) => Buffer.from(JSON.stringify(x)).toString('base64url'))
			.join('.');
		const headers = {
			authorization:
				token +
				'.' +
				createHmac('sha256', secret).update(token).digest('base64url'),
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
			eventId: 'EV_1',
			roomSid: 'RM_1',
			participantSid: 'PA_1',
		});
		expect(JSON.stringify(delivered)).not.toContain('sensitive');
	},
);
