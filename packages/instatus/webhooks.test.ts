import { createHmac, randomBytes } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import type { InstatusContext } from './index';
import { matchTenant, webhooks } from './webhooks';

it.each(['incident', 'maintenance', 'component'])(
	'checks signatures and page binding for %s',
	async (kind) => {
		// Supply only the fields read by the handler so missing credentials can be tested in isolation.
		const ctx = {
			key: 'fixture',
			keys: { get_page_id: async () => 'p' },
		} as unknown as InstatusContext;
		const page = { id: 'p' };
		const item = { id: 'i', status: 'UP' };
		const payload = { page, [kind]: item, meta: { unsubscribe: 'private' } };
		const headers = {
			'X-Instatus-Webhook-Signature': createHmac('sha256', ctx.key)
				.update(JSON.stringify(payload))
				.digest('hex'),
		};
		expect(matchTenant({ headers, body: payload })).toEqual({
			linkType: 'page_id',
			externalId: 'p',
		});
		const handle = webhooks.pages.changed.handler;
		await expect(
			handle(ctx, {
				headers,
				payload,
				rawBody: JSON.stringify(payload, null, 2),
			}),
		).resolves.toEqual({
			success: true,
			statusCode: 200,
			data: { page, [kind]: item },
		});
		for (const request of [
			{ headers: {}, payload },
			{ headers, payload: { ...payload, meta: null } },
			{ headers, payload, rawBody: 'bad' },
		])
			await expect(handle(ctx, request)).resolves.toMatchObject({
				success: false,
			});
		await expect(
			handle({ ...ctx, key: 'other' }, { headers, payload }),
		).resolves.toMatchObject({ success: false });
		await expect(
			handle({ ...ctx, keys: undefined as never }, { headers, payload }),
		).resolves.toMatchObject({ success: false });
	},
);

import { instatus } from './index';

it('keeps partial webhook storage separate from a default API key', async () => {
	const build = instatus({ key: 'configured' }).keyBuilder!;
	const scope = {
		tenantId: 'default',
		hasExplicitAccount: false,
		keys: { get_page_id: async () => 'p' },
	} as unknown as Parameters<typeof build>[0];
	await expect(build(scope, 'endpoint')).rejects.toThrow();
	await expect(build(scope, 'webhook')).resolves.toBe('');
});

it('dispatches Hub-verified events without a provider header but still checks the account page', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'instatus');
		const after = jest.fn();
		const client = createCorsair({
			plugins: [instatus({ webhookHooks: { pages: { changed: { after } } } })],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await client.instatus.keys.issue_new_dek();
		await client.instatus.keys.set_page_id('ours');
		const payload = {
			page: { id: 'ours' },
			component: { id: 'part', status: 'OPERATIONAL' },
		};
		const options = { plugin: 'instatus', hubVerified: true };
		await expect(
			processWebhook(client, {}, payload, undefined, options),
		).resolves.toMatchObject({
			plugin: 'instatus',
			action: 'pages.changed',
			response: { success: true },
		});
		await expect(
			processWebhook(
				client,
				{},
				{ ...payload, page: { id: 'other' } },
				undefined,
				options,
			),
		).resolves.toMatchObject({ response: { success: false, statusCode: 401 } });
		await expect(
			processWebhook(client, {}, { page: { id: 'ours' } }, undefined, options),
		).resolves.toMatchObject({ plugin: null });
		const forged = { ...payload, hubVerified: true };
		await expect(
			processWebhook(client, { hubVerified: 'true' }, forged, undefined, {
				plugin: 'instatus',
			}),
		).resolves.toMatchObject({ response: { success: false, statusCode: 401 } });
		await expect(processWebhook(client, {}, forged)).resolves.toMatchObject({
			plugin: null,
		});
		await client.instatus.keys.set_hook_secret('fixture');
		const signed = (body: typeof payload) => ({
			'x-instatus-webhook-signature': createHmac('sha256', 'fixture')
				.update(JSON.stringify(body))
				.digest('hex'),
		});
		await expect(
			processWebhook(client, signed(payload), payload),
		).resolves.toMatchObject({ response: { success: true } });
		expect(after).toHaveBeenCalledTimes(2);
		expect(after.mock.calls.map(([, res]) => res.data)).toEqual([
			payload,
			payload,
		]);
		const other = { ...payload, page: { id: 'other' } };
		await expect(
			processWebhook(client, signed(other), other),
		).resolves.toMatchObject({ response: { success: false, statusCode: 401 } });
		expect(after).toHaveBeenCalledTimes(2);
	} finally {
		cleanup();
	}
});
