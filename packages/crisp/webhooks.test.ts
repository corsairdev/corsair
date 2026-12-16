import { createHmac } from 'node:crypto';
import type { CrispContext } from './index';
import { crispEvents } from './webhook-events';
import {
	crispWebhookSchemas,
	crispWebhooks,
	matchCrispTenant,
	verifyCrispHook,
} from './webhooks';

const secret = 'crisp-hook-fixture';
const website = '8c842203-7ed8-4e29-a608-7cf78a7d2fcc';
const timestamp = '1509126752561';
const ctx = { key: secret } as CrispContext;

it.each(Object.entries(crispWebhooks))(
	'authenticates, routes and returns the full %s delivery',
	async (name, hook) => {
		const event = crispEvents[name as keyof typeof crispEvents];
		const payload = {
			website_id: website,
			event,
			data: { customField: true },
			timestamp: Number(timestamp),
			addition: true,
		};
		const signature = createHmac('sha256', secret)
			.update(`[${timestamp};${JSON.stringify(payload)}]`)
			.digest('hex');
		const headers = {
			'x-crisp-request-timestamp': timestamp,
			'x-crisp-signature': signature,
		};
		expect(hook.match({ headers, body: payload })).toBe(true);
		expect(matchCrispTenant({ headers, body: payload })).toEqual({
			linkType: 'website_id',
			externalId: website,
		});
		const schema =
			crispWebhookSchemas[name as keyof typeof crispWebhookSchemas].payload;
		expect(schema.parse(payload)).toEqual(payload);
		await expect(hook.handler(ctx, { headers, payload })).resolves.toEqual({
			success: true,
			data: payload,
		});
		await expect(
			hook.handler(ctx, { headers, payload: { ...payload, addition: false } }),
		).resolves.toMatchObject({ success: false, statusCode: 401 });
		await expect(
			hook.handler(ctx, { headers: {}, payload }),
		).resolves.toMatchObject({ success: false, statusCode: 401 });
	},
);

it('rejects malformed signing headers', () => {
	expect(verifyCrispHook(secret, 'yesterday', '0'.repeat(64), {})).toBe(false);
	expect(verifyCrispHook(secret, timestamp, 'invalid', {})).toBe(false);
});

it.each(['messageReceived', 'messageSend', 'messageUpdated'] as const)(
	'%s retains a signed file message',
	async (name) => {
		const payload = {
			website_id: website,
			event: crispEvents[name],
			timestamp: Number(timestamp),
			data: {
				type: 'file',
				content: {
					name: 'invoice.pdf',
					type: 'application/pdf',
					url: 'https://example.test/invoice.pdf',
				},
			},
		};
		const signature = createHmac('sha256', secret)
			.update(`[${timestamp};${JSON.stringify(payload)}]`)
			.digest('hex');
		const headers = {
			'x-crisp-request-timestamp': timestamp,
			'x-crisp-signature': signature,
		};
		await expect(
			crispWebhooks[name].handler(ctx, { headers, payload }),
		).resolves.toEqual({ success: true, data: payload });
	},
);

it('accepts a Hub-verified message without a local signing secret', async () => {
	const payload = {
		website_id: website,
		event: 'message:send',
		data: { content: 'Planning notes' },
	};
	await expect(
		crispWebhooks.messageSend.handler({} as CrispContext, {
			headers: {},
			payload,
			hubVerified: true,
		}),
	).resolves.toMatchObject({ success: true, data: payload });
});
