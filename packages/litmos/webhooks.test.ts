import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { litmos } from './index';

const fixture = {
	id: 7315,
	created: '2026-12-12T09:15:10.297',
	type: 'achievement.earned',
	object: 'event',
	data: {
		userId: 'mock-learner',
		courseId: 'mock-course',
		achievementId: 372112,
		result: 'Completed',
	},
};
function signed(body: string, secret: string) {
	const timestamp = '1797080000';
	const hash = createHmac('sha256', secret)
		.update(`${timestamp}.${body}`)
		.digest('hex');
	return { 'Litmos-Signature': `t=${timestamp}, s=${hash}` };
}

it.each([
	['achievement.earned', 'achievements.earned'],
	['Session.Created', 'sessions.changed'],
	['Session.Updated', 'sessions.changed'],
	['Session.Registration', 'sessions.registrationChanged'],
	['Session.RegistrationUpdate', 'sessions.registrationChanged'],
	['ElearningCourse.Processed', 'eLearning.processed'],
	['Learner.overdue', 'learners.overdue'],
	['Learner.notcompliant', 'learners.notCompliant'],
])('verifies and routes %s', async (type, action) => {
	const corsair = createCorsair({
		plugins: [litmos({ webhookSecret: 'mock-signing-secret' })],
	});
	const data = { ...fixture, type };
	const body = JSON.stringify(
		{
			...data,
			data: {
				...data.data,
				firstName: 'Synthetic',
				sessionUrl: 'https://test.example/private',
			},
		},
		null,
		2,
	);
	await expect(
		processWebhook(corsair, signed(body, 'mock-signing-secret'), body),
	).resolves.toMatchObject({ action, body: data, response: { success: true } });
});

it('keeps signed bytes intact and rejects a mismatch before the hook runs', async () => {
	const before = jest.fn((ctx, args) => ({ ctx, args, continue: true }));
	const corsair = createCorsair({
		plugins: [
			litmos({
				webhookSecret: 'mock-secret',
				webhookHooks: { achievements: { earned: { before } } },
			}),
		],
	});
	const body = JSON.stringify(fixture);
	await expect(
		processWebhook(
			corsair,
			signed(body, 'mock-secret'),
			JSON.stringify(fixture, null, 2),
		),
	).resolves.toMatchObject({ response: { statusCode: 401 } });
	expect(before).not.toHaveBeenCalled();
	await expect(
		processWebhook(corsair, signed(body, 'mock-secret'), body),
	).resolves.toMatchObject({ response: { success: true } });
	expect(before).toHaveBeenCalledTimes(1);
});

it('looks up the signing secret using the callback client ID for the correct account', async () => {
	const database = createTestDatabase();
	try {
		await createIntegrationAndAccount(database.db, 'litmos', 'tenant-a');
		const now = new Date();
		await database.db
			.insertInto('corsair_accounts')
			.values({
				id: 'litmos-account-b',
				integration_id: 'litmos-integration',
				tenant_id: 'tenant-b',
				config: {},
				created_at: now,
				updated_at: now,
			})
			.execute();
		const corsair = createCorsair({
			plugins: [litmos({ webhookSecret: 'default-secret' })],
			database: database.db,
			multiTenancy: true,
			kek: '0123456789abcdef0123456789abcdef',
		});
		const body = JSON.stringify(fixture);
		for (const tenant of ['tenant-a', 'tenant-b']) {
			const keys = corsair.withTenant(tenant).litmos.keys;
			await keys.issue_new_dek();
			await keys.set_webhook_client_id(tenant);
			await keys.set_webhook_secret(`mock-${tenant}`);
			await expect(
				processWebhook(corsair, signed(body, `mock-${tenant}`), body, {
					clientId: tenant,
				}),
			).resolves.toMatchObject({ response: { success: true } });
		}
		await expect(
			processWebhook(corsair, signed(body, 'mock-tenant-a'), body, {
				clientId: 'tenant-b',
			}),
		).resolves.toMatchObject({ response: { statusCode: 401 } });
	} finally {
		database.cleanup();
	}
});
