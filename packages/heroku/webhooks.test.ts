import { createHmac, randomBytes } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { heroku } from './index';
import { events } from './webhooks';

const secret = randomBytes(32).toString('hex');
const plugin = heroku({ webhookSecret: secret });

const contract = plugin.webhookContract!;
it.each(Object.entries(events))(
	'accepts signed %s and rejects tampering',
	async (event, action) => {
		const rawBody = JSON.stringify({
			resource: event,
			action: 'create',
			webhook_metadata: { event: { id: 'event-1' } },
			data: {
				id: 'app-123',
				app: { id: 227 },
				user: { id: {} },
				password: 'hidden',
			},
		});
		const headers = {
			'heroku-webhook-hmac-sha256': createHmac('sha256', secret)
				.update(rawBody)
				.digest('base64'),
		};
		const req = {
			rawBody,
			headers,
			query: {},
			url: 'https://example.org/callback',
		};
		expect(await contract.verify(req, secret)).toBe(true);
		expect(contract.eventName(req)).toBe(action);
		const before = jest.fn().mockReturnValue({ passToAfter: 'correlation' }),
			after = jest.fn();
		const [group, name] = action.split('.');
		const receiver = heroku({
			webhookSecret: secret,
			webhookHooks: { [group!]: { [name!]: { before, after } } },
		});
		const result = await processWebhook(
			createCorsair({ plugins: [receiver] }),
			headers,
			rawBody,
		);
		expect(before).toHaveBeenCalledTimes(1);
		expect(before.mock.calls[0]?.[1]?.payload.data).toEqual({
			id: 'app-123',
			app: { id: 227 },
			user: {},
		});
		expect(after).toHaveBeenCalledTimes(1);
		expect(after.mock.calls[0]?.[2]).toBe('correlation');
		expect(JSON.stringify(after.mock.calls[0]?.[1]?.data)).not.toContain(
			'hidden',
		);
		before.mockReturnValueOnce({ continue: false });
		await processWebhook(
			createCorsair({ plugins: [receiver] }),
			headers,
			rawBody,
		);
		expect(before).toHaveBeenCalledTimes(2);
		expect(after).toHaveBeenCalledTimes(1);
		await processWebhook(
			createCorsair({ plugins: [receiver] }),
			headers,
			rawBody + ' ',
		);
		expect(before).toHaveBeenCalledTimes(2);
		expect(after).toHaveBeenCalledTimes(1);
		expect(JSON.stringify(before.mock.calls[0]?.[1]?.payload)).not.toContain(
			'hidden',
		);
		expect(result).toMatchObject({
			plugin: 'heroku',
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

it('verifies the signature separately from event selection', async () => {
	const rawBody = JSON.stringify({ resource: 'pipeline' });
	const req = {
		rawBody,
		headers: {
			'heroku-webhook-hmac-sha256': createHmac('sha256', secret)
				.update(rawBody)
				.digest('base64'),
		},
		query: {},
		url: 'https://example.org',
	};
	expect(await contract.verify(req, secret)).toBe(true);
	expect(contract.eventName(req)).toBeNull();
});
