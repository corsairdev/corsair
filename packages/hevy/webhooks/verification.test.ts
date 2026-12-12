import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { hevy } from '../index';

const event = { workoutId: 'f1085cdb-32b2-4003-967d-53a3af8eaecb' };

it('checks the authorization string for the tenant named by the callback URL', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'hevy', 'alpha');
		const now = new Date();
		await db.db
			.insertInto('corsair_accounts')
			.values({
				id: 'hevy-beta',
				tenant_id: 'beta',
				integration_id: 'hevy-integration',
				created_at: now,
				updated_at: now,
				config: {},
				dek: undefined,
			} as never)
			.execute();
		const corsair = createCorsair({
			plugins: [hevy()],
			database: db.db,
			multiTenancy: true,
			kek: Buffer.alloc(32, 77).toString('base64'),
		});
		for (const [tenant, secret] of [
			['alpha', 'Bearer fixture-alpha'],
			['beta', 'Bearer fixture-beta'],
		] as const) {
			const keys = corsair.withTenant(tenant).hevy.keys;
			await keys.issue_new_dek();
			await keys.set_webhook_secret(secret);
		}
		await expect(
			processWebhook(
				corsair,
				{ authorization: 'Bearer fixture-alpha' },
				event,
				{ tenantId: 'alpha' },
			),
		).resolves.toMatchObject({
			action: 'workouts.created',
			response: { success: true },
		});
		await expect(
			processWebhook(
				corsair,
				{ authorization: 'Bearer fixture-alpha' },
				event,
				{ tenantId: 'beta' },
			),
		).resolves.toMatchObject({ response: { success: false, statusCode: 401 } });
		await expect(
			processWebhook(corsair, { authorization: 'Bearer fixture-beta' }, event, {
				tenantId: 'beta',
			}),
		).resolves.toMatchObject({ response: { success: true } });
	} finally {
		db.cleanup();
	}
});

it('matches the workout payload on a Hub replay without Authorization', async () => {
	const corsair = createCorsair({ plugins: [hevy()] });
	await expect(
		processWebhook(
			corsair,
			{},
			event,
			{},
			{ plugin: 'hevy', hubVerified: true },
		),
	).resolves.toMatchObject({
		action: 'workouts.created',
		response: { success: true },
	});
});
