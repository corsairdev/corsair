import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { kobotoolbox } from './index';

const event = {
	submission: {
		_uuid: '8f666ad0-781d-4845-8e80-a50e8d336eef',
		_id: 22,
		region: 'test',
		password: 'mock-secret',
	},
};

function headers(asset: string, secret: string) {
	return {
		'Content-Type': 'application/json',
		'X-Kobo-Asset': asset,
		Authorization: `Bearer ${secret}`,
	};
}

test('verifies a REST Service delivery against the stored credentials of the routed tenant', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'kobotoolbox', 'north');
		const date = new Date();
		await db.db
			.insertInto('corsair_accounts')
			.values({
				id: 'kobo-account-south',
				created_at: date,
				updated_at: date,
				tenant_id: 'south',
				integration_id: 'kobotoolbox-integration',
				config: {},
				dek: undefined,
			} as never)
			.execute();
		const after = jest.fn();
		const before = jest.fn(async (ctx, args) => ({
			continue: true as const,
			ctx,
			args,
			passToAfter: 'verified',
		}));
		const corsair = createCorsair({
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
			multiTenancy: true,
			plugins: [
				kobotoolbox({
					webhookHooks: { submissions: { created: { after, before } } },
				}),
			],
		});
		for (const tenant of ['north', 'south']) {
			const keys = corsair.withTenant(tenant).kobotoolbox.keys;
			await keys.issue_new_dek();
			await keys.set_webhook_asset(`asset-${tenant}`);
			await keys.set_webhook_secret(`mock-${tenant}-secret`);
			await expect(
				processWebhook(
					corsair,
					headers(`asset-${tenant}`, `mock-${tenant}-secret`),
					event,
				),
			).resolves.toMatchObject({
				plugin: 'kobotoolbox',
				action: 'submissions.created',
				response: { success: true },
			});
		}
		await expect(
			processWebhook(
				corsair,
				headers('asset-north', 'mock-south-secret'),
				event,
			),
		).resolves.toMatchObject({ response: { success: false, statusCode: 401 } });
		await processWebhook(
			corsair,
			headers('unknown', 'mock-north-secret'),
			event,
		);
		expect(before).toHaveBeenCalledTimes(2);
		expect(after.mock.calls[0]?.[2]).toBe('verified');
		expect(after.mock.calls.map(([ctx]) => ctx.tenantId)).toEqual([
			'north',
			'south',
		]);
		expect(after.mock.calls[0]?.[1]?.data?.submission).toEqual({
			_uuid: event.submission._uuid,
			_id: 22,
			region: 'test',
		});
	} finally {
		db.cleanup();
	}
});

test('matches a verified Hub retry by the submission envelope', async () => {
	const after = jest.fn();
	const corsair = createCorsair({
		plugins: [
			kobotoolbox({ webhookHooks: { submissions: { created: { after } } } }),
		],
	});
	await expect(
		processWebhook(corsair, {}, JSON.stringify(event), undefined, {
			plugin: 'kobotoolbox',
			hubVerified: true,
		}),
	).resolves.toMatchObject({
		plugin: 'kobotoolbox',
		action: 'submissions.created',
		response: { success: true },
	});
	expect(after).toHaveBeenCalledTimes(1);
});
