import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { leapsome } from './index';

const body = {
	metadata: {
		absenceID: '58d55e3ffdc2eb20547edd0a',
		absenceType: 'Holiday',
		absenceStart: '2026-08-14T00:00:00Z',
		absenceEnd: '2026-08-16T00:00:00Z',
		absenceStartDuration: 'fullDay',
		absenceEndDuration: 'fullDay',
		absenceDurationCalendarDays: 3,
		absenceActualDurationDays: 2,
		absenceStatus: 'active',
		absenceApprovalStatus: 'approved',
	},
};
const headers = (key: string) => ({ Authorization: `Bearer ${key}` });

it('checks the workflow bearer credential before invoking an absence hook', async () => {
	const before = jest.fn((ctx, args) => ({ ctx, args, continue: true }));
	const corsair = createCorsair({
		plugins: [
			leapsome({
				webhookSecret: 'mock-webhook-secret',
				webhookHooks: { absences: { changed: { before } } },
			}),
		],
	});
	await expect(
		processWebhook(corsair, headers('wrong'), body),
	).resolves.toMatchObject({ response: { statusCode: 401 } });
	expect(before).not.toHaveBeenCalled();
	await expect(
		processWebhook(corsair, headers('mock-webhook-secret'), body),
	).resolves.toMatchObject({
		action: 'absences.changed',
		response: { success: true },
	});
	expect(before).toHaveBeenCalledTimes(1);
});

it('routes to the right stored account and rejects the other tenant’s credential', async () => {
	const database = createTestDatabase();
	try {
		await createIntegrationAndAccount(database.db, 'leapsome', 'tenant-a');
		const timestamp = new Date();
		await database.db
			.insertInto('corsair_accounts')
			.values({
				id: 'leapsome-account-b',
				integration_id: 'leapsome-integration',
				tenant_id: 'tenant-b',
				config: {},
				created_at: timestamp,
				updated_at: timestamp,
			})
			.execute();
		const corsair = createCorsair({
			plugins: [leapsome()],
			database: database.db,
			multiTenancy: true,
			kek: '0123456789abcdef0123456789abcdef',
		});
		for (const tenant of ['tenant-a', 'tenant-b']) {
			const keys = corsair.withTenant(tenant).leapsome.keys;
			await keys.issue_new_dek();
			await keys.set_webhook_client_id(tenant);
			await keys.set_webhook_secret(`mock-${tenant}`);
			await expect(
				processWebhook(corsair, headers(`mock-${tenant}`), body, {
					clientId: tenant,
				}),
			).resolves.toMatchObject({ response: { success: true } });
		}
		await expect(
			processWebhook(corsair, headers('mock-tenant-a'), body, {
				clientId: 'tenant-b',
			}),
		).resolves.toMatchObject({ response: { statusCode: 401 } });
	} finally {
		database.cleanup();
	}
});

it('matches a verified Hub replay after the authorization header is removed', async () => {
	const corsair = createCorsair({ plugins: [leapsome()] });
	await expect(
		processWebhook(corsair, {}, body, undefined, {
			plugin: 'leapsome',
			hubVerified: true,
		}),
	).resolves.toMatchObject({
		action: 'absences.changed',
		response: { success: true },
	});
});

it('exposes only documented absence metadata after authentication', async () => {
	const corsair = createCorsair({
		plugins: [leapsome({ webhookSecret: 'mock-secret' })],
	});
	await expect(
		processWebhook(corsair, headers('mock-secret'), {
			employee: { firstName: 'Synthetic' },
			metadata: { ...body.metadata, compensation: 42 },
		}),
	).resolves.toMatchObject({ body, response: { success: true } });
	const result = await processWebhook(corsair, headers('mock-secret'), {
		employee: { firstName: 'Synthetic' },
		metadata: { ...body.metadata, compensation: 42 },
	});
	expect(result?.body).toEqual(body);
});

it('delivers an authenticated absence that requires no approval', async () => {
	const secret = 'mock-approval-webhook-secret';
	const corsair = createCorsair({
		plugins: [leapsome({ webhookSecret: secret })],
	});
	const event = {
		metadata: { ...body.metadata, absenceApprovalStatus: 'notNeeded' },
	};
	await expect(
		processWebhook(corsair, headers(secret), event),
	).resolves.toMatchObject({
		action: 'absences.changed',
		body: event,
		response: { success: true },
	});
});
