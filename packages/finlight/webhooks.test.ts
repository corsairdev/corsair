import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { finlight } from './index';

const ids = [
	'3b9f0c2e-6d1a-4c7e-9a52-0f1e2d3c4b5a',
	'41d97f32-7456-492d-bf1b-5ca9b24344c5',
] as const;
function event(subscriptionId: string, update = false) {
	return {
		eventId: update
			? 'evt_Uer0oZ9yR-0G7UmdVb9xcb'
			: 'evt_9_Rx6TwzctfS0RigczzhjK',
		event: update ? 'article.updated' : 'article.created',
		occurredAt: '2026-09-18T12:03:05.000Z',
		payloadVersion: 3,
		subscriptionId,
		data: {
			id: 'pXhK9f2aQ1mZ0bT7cY3rLw',
			source: { domain: 'www.reuters.com' },
			media: [],
		},
	};
}
function headers(
	raw: string,
	key: string,
	timestamp = new Date().toISOString(),
) {
	return {
		'X-Webhook-Timestamp': timestamp,
		'X-Webhook-Signature':
			'sha256=' +
			createHmac('sha256', key).update(`${timestamp}.${raw}`).digest('hex'),
	};
}
it('selects a different signing secret for each subscription on one tenant', async () => {
	const corsair = createCorsair({
		plugins: [
			finlight({
				webhookSubscriptions: {
					[ids[0]]: 'mock-a',
					[ids[1]]: 'mock-b',
				},
			}),
		],
	});
	const created = JSON.stringify(event(ids[0]));
	const updated = JSON.stringify(event(ids[1], true));
	await expect(
		processWebhook(corsair, headers(created, 'mock-a'), created),
	).resolves.toMatchObject({
		action: 'articles.created',
		response: { success: true },
	});
	await expect(
		processWebhook(corsair, headers(updated, 'mock-b'), updated),
	).resolves.toMatchObject({
		action: 'articles.updated',
		response: { success: true },
	});
	await expect(
		processWebhook(corsair, headers(updated, 'mock-a'), updated),
	).resolves.toMatchObject({
		response: { statusCode: 401 },
	});
});

it('routes two stored primary subscriptions and uses their stored secrets', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'finlight', 'tenant-a');
		const now = new Date();
		await db.db
			.insertInto('corsair_accounts')
			.values({
				id: 'finlight-account-b',
				integration_id: 'finlight-integration',
				tenant_id: 'tenant-b',
				config: {},
				created_at: now,
				updated_at: now,
			})
			.execute();
		const corsair = createCorsair({
			plugins: [finlight()],
			database: db.db,
			multiTenancy: true,
			kek: '0123456789abcdef0123456789abcdef',
		});
		for (const [tenant, id] of [
			['tenant-a', ids[0]],
			['tenant-b', ids[1]],
		] as const) {
			const { keys } = corsair.withTenant(tenant).finlight;
			await keys.issue_new_dek();
			await keys.set_webhook_subscription_id(id);
			await keys.set_webhook_subscriptions(
				JSON.stringify({ [id]: `mock-${tenant}` }),
			);
			const raw = JSON.stringify(event(id));
			await expect(
				processWebhook(corsair, headers(raw, `mock-${tenant}`), raw),
			).resolves.toMatchObject({
				action: 'articles.created',
				response: { success: true },
			});
		}
	} finally {
		db.cleanup();
	}
});

it('accepts Hub replay without stored signing headers', async () => {
	const corsair = createCorsair({ plugins: [finlight()] });
	await expect(
		processWebhook(corsair, {}, event(ids[1], true), undefined, {
			plugin: 'finlight',
			hubVerified: true,
		}),
	).resolves.toMatchObject({
		action: 'articles.updated',
		response: { success: true },
	});
});

it('does not call a user before hook for a forged delivery', async () => {
	const before = jest
		.fn()
		.mockImplementation((ctx, args) => ({ ctx, args, continue: true }));
	const corsair = createCorsair({
		plugins: [
			finlight({
				webhookSubscriptions: { [ids[0]]: 'mock-a' },
				webhookHooks: { articles: { created: { before } } },
			}),
		],
	});
	const raw = JSON.stringify(event(ids[0]));
	await expect(
		processWebhook(corsair, headers(raw, 'wrong-key'), raw),
	).resolves.toMatchObject({
		response: { statusCode: 401 },
	});
	expect(before).not.toHaveBeenCalled();
	await expect(
		processWebhook(corsair, headers(raw, 'mock-a'), raw),
	).resolves.toMatchObject({
		response: { success: true },
	});
	expect(before).toHaveBeenCalledTimes(1);
});
