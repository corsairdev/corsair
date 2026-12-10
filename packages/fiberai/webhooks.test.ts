import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { fiberai } from './index';
import fixtures from './webhook-fixtures.json';

const secret = 'mock-fiber-signing-key';
const other = 'mock-other-fiber-signing-key';
const wrapped = (value: string) =>
	'whsec_' + Buffer.from(value).toString('base64');

function headers(
	raw: string,
	signingKey = secret,
	timestamp = Math.floor(Date.now() / 1000),
) {
	const id = 'msg_mock_fiber_webhook';
	const mac = createHmac('sha256', signingKey)
		.update(`${id}.${timestamp}.${raw}`)
		.digest('base64');
	return {
		'svix-id': id,
		'svix-timestamp': String(timestamp),
		'svix-signature': `v1,${mac}`,
	};
}

it.each(fixtures)(
	'accepts the published $name body and its verified Hub retry',
	async ({ example }) => {
		const corsair = createCorsair({
			plugins: [fiberai({ webhookSecret: wrapped(secret) })],
		});
		const raw = JSON.stringify(example, null, 2);
		await expect(
			processWebhook(corsair, headers(raw), raw),
		).resolves.toMatchObject({
			action: 'events.received',
			response: { success: true },
		});
		await expect(
			processWebhook(corsair, {}, raw, undefined, {
				plugin: 'fiberai',
				hubVerified: true,
			}),
		).resolves.toMatchObject({
			action: 'events.received',
			response: { success: true },
		});
	},
);

it('routes configured callback URLs and verifies the stored signing key for each tenant', async () => {
	const testDb = createTestDatabase();
	try {
		await createIntegrationAndAccount(testDb.db, 'fiberai', 'eu');
		const now = new Date();
		await testDb.db
			.insertInto('corsair_accounts')
			.values({
				id: 'fiberai-account-us',
				created_at: now,
				updated_at: now,
				tenant_id: 'us',
				integration_id: 'fiberai-integration',
				config: {},
				dek: undefined,
			} as never)
			.execute();

		const before = jest.fn((ctx, args) => ({
			ctx,
			args,
			continue: true as const,
		}));
		const corsair = createCorsair({
			plugins: [
				fiberai({
					webhookSecret: wrapped(secret),
					webhookHooks: { events: { received: { before } } },
				}),
			],
			database: testDb.db,
			kek: '0123456789abcdef0123456789abcdef',
			multiTenancy: true,
		});
		for (const [tenantId, routeId, signingKey] of [
			['eu', 'endpoint-eu', secret],
			['us', 'endpoint-us', other],
		] as const) {
			const { keys } = corsair.withTenant(tenantId).fiberai;
			await keys.issue_new_dek();
			await keys.set_webhook_routing_id(routeId);
			await keys.set_webhook_signature(wrapped(signingKey));
		}
		const raw = JSON.stringify(fixtures[0]?.example);
		const eu = { fiber_webhook_id: 'endpoint-eu' };
		const us = { fiber_webhook_id: 'endpoint-us' };

		await expect(
			processWebhook(corsair, headers(raw), raw, eu),
		).resolves.toMatchObject({ response: { success: true } });
		await expect(
			processWebhook(corsair, headers(raw), raw, us),
		).resolves.toMatchObject({ response: { statusCode: 401 } });
		await expect(
			processWebhook(corsair, headers(raw, other), raw, us),
		).resolves.toMatchObject({ response: { success: true } });
		await expect(
			processWebhook(corsair, headers(raw), raw, {
				fiber_webhook_id: 'unknown',
			}),
		).resolves.toMatchObject({ response: { statusCode: 401 } });
		expect(before.mock.calls.map(([ctx]) => ctx.tenantId)).toEqual([
			'eu',
			'us',
		]);
	} finally {
		testDb.cleanup();
	}
});

it('requires verification before invoking configured hooks', async () => {
	const before = jest.fn((ctx, args) => ({
		ctx,
		args,
		continue: true as const,
	}));
	const after = jest.fn();
	const corsair = createCorsair({
		plugins: [
			fiberai({
				webhookSecret: wrapped(secret),
				webhookHooks: { events: { received: { before, after } } },
			}),
		],
	});
	const raw = JSON.stringify(fixtures[0]?.example);
	await expect(
		processWebhook(corsair, headers(raw, other), raw),
	).resolves.toMatchObject({ response: { statusCode: 401 } });
	expect(before).not.toHaveBeenCalled();
	expect(after).not.toHaveBeenCalled();
	await expect(
		processWebhook(corsair, headers(raw), raw),
	).resolves.toMatchObject({ response: { success: true } });
	expect(before).toHaveBeenCalledTimes(1);
	expect(after).toHaveBeenCalledTimes(1);
});
