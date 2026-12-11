import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { builderio } from './index';

const mockPublish = {
	newValue: {
		id: 'cs3df',
		published: 'published',
		name: 'My great page',
		data: { property: 'value', apiKey: 'mock-private-field' },
	},
	previousValue: null,
	modelName: 'page',
	operation: 'publish',
};

function headers(space: string, secret: string) {
	return {
		'content-type': 'application/json',
		'X-Builder-Space-Id': space,
		Authorization: `Bearer ${secret}`,
	};
}

test('verifies Builder deliveries with the secret stored for the routed tenant', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'builderio', 'north');
		const date = new Date();
		await db.db
			.insertInto('corsair_accounts')
			.values({
				id: 'builderio-account-south',
				created_at: date,
				updated_at: date,
				tenant_id: 'south',
				integration_id: 'builderio-integration',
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
				builderio({
					webhookHooks: { entries: { published: { after, before } } },
				}),
			],
		});
		for (const tenant of ['north', 'south'] as const) {
			const keys = corsair.withTenant(tenant).builderio.keys;
			await keys.issue_new_dek();
			await keys.set_webhook_space(`${tenant}-space`);
			await keys.set_webhook_secret(`mock-${tenant}-secret`);
		}
		for (const tenant of ['north', 'south']) {
			await expect(
				processWebhook(
					corsair,
					headers(`${tenant}-space`, `mock-${tenant}-secret`),
					JSON.stringify(mockPublish),
				),
			).resolves.toMatchObject({
				plugin: 'builderio',
				action: 'entries.published',
				response: { success: true },
			});
		}
		await expect(
			processWebhook(
				corsair,
				headers('north-space', 'mock-south-secret'),
				JSON.stringify(mockPublish),
			),
		).resolves.toMatchObject({ response: { success: false, statusCode: 401 } });
		expect(before).toHaveBeenCalledTimes(2);
		expect(after.mock.calls[0]?.[2]).toBe('verified');
		expect(after.mock.calls.map(([ctx]) => ctx.tenantId)).toEqual([
			'north',
			'south',
		]);
		expect(after.mock.calls[0]?.[1]?.data?.newValue?.data).toEqual({
			property: 'value',
		});
	} finally {
		db.cleanup();
	}
});

test('matches a Hub retry by body when the authorization header is removed', async () => {
	const after = jest.fn();
	const corsair = createCorsair({
		plugins: [builderio({ webhookHooks: { entries: { deleted: { after } } } })],
	});
	const event = {
		operation: 'delete',
		modelName: 'page',
		newValue: null,
		previousValue: { id: 'cs3df' },
	};
	await expect(
		processWebhook(corsair, {}, JSON.stringify(event), undefined, {
			plugin: 'builderio',
			hubVerified: true,
		}),
	).resolves.toMatchObject({
		plugin: 'builderio',
		action: 'entries.deleted',
		response: { success: true },
	});
	expect(after).toHaveBeenCalledTimes(1);
});
