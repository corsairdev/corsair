import type { LokaliseContext } from './index';
import {
	lokaliseWebhooks,
	matchLokaliseTenantWebhook,
	matchLokaliseWebhook,
} from './webhooks';

it('answers the documented initial ping without a previously registered signing secret', async () => {
	const headers = {};
	const payload = ['ping'];
	expect(matchLokaliseWebhook({ headers, body: payload })).toBe(true);
	await expect(
		lokaliseWebhooks.setup.ping.handler({ key: '' } as LokaliseContext, {
			headers,
			payload,
		}),
	).resolves.toEqual({ success: true, statusCode: 200, data: payload });
	await expect(
		lokaliseWebhooks.setup.ping.handler({} as LokaliseContext, {
			headers,
			payload,
			hubVerified: true,
		}),
	).resolves.toEqual({ success: true, statusCode: 200, data: payload });
});

it('checks the Lokalise secret, routes by Webhook-Id, and preserves the event payload', async () => {
	const ctx = { key: 'lokalise-test-secret' } as LokaliseContext;
	const headers = {
		'x-secret': ctx.key,
		'project-id': '123456.abcd',
		'webhook-id': 'test-handler-id',
	};
	const payload = {
		event: 'project.translation.updated',
		project: { id: '123456.abcd', name: 'Sample project', branch: 'master' },
		translation: { id: 1234, value: 'Sample text' },
	};
	expect(matchLokaliseWebhook({ headers, body: payload })).toBe(true);
	expect(matchLokaliseTenantWebhook({ headers, body: payload })).toEqual({
		linkType: 'webhook_id',
		externalId: 'test-handler-id',
	});
	await expect(
		lokaliseWebhooks.events.received.handler(ctx, { headers, payload }),
	).resolves.toEqual({ success: true, data: payload });
	await expect(
		lokaliseWebhooks.events.received.handler(ctx, { headers: {}, payload }),
	).resolves.toMatchObject({ statusCode: 401 });
	const verified = await lokaliseWebhooks.events.received.handler(
		{} as LokaliseContext,
		{
			headers: {},
			payload: payload,
			hubVerified: true,
		},
	);
	expect(verified).toMatchObject({ success: true, data: payload });
	expect(verified.statusCode ?? 200).toBe(200);
});

it.each([
	['the same length', 'Lokalise-test-secret'],
	['a different length', 'wrong-secret'],
])('rejects an incorrect webhook secret of %s', async (_, secret) => {
	const ctx = { key: 'lokalise-test-secret' } as LokaliseContext;
	await expect(
		lokaliseWebhooks.events.received.handler(ctx, {
			headers: { 'x-secret': secret },
			payload: { event: 'project.translation.updated' },
		}),
	).resolves.toEqual({
		success: false,
		statusCode: 401,
		error: 'Invalid Lokalise webhook secret',
	});
});
