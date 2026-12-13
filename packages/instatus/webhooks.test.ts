import { createHmac } from 'node:crypto';
import type { InstatusContext } from './index';
import { matchTenant, webhooks } from './webhooks';

it.each(['incident', 'maintenance', 'component'])(
	'checks signatures and page binding for %s',
	async (kind) => {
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
