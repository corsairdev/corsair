import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { jazzhr } from './index';

const verification = '{"data":"JazzHR Verify Event"}';
const candidate =
	'{"candidate":{"alternateIds":[],"person":{"name":{"given":"Morgan","family":"Reed"}},"profiles":[]}}';

function headers(body: string, secret: string, event = 'VERIFY') {
	return {
		'X-JazzHR-Event': event,
		'X-JazzHR-Signature': createHmac('sha256', secret)
			.update(body)
			.digest('hex'),
	};
}

it('accepts the JazzHR verification fixture and rejects a changed body', async () => {
	const corsair = createCorsair({
		plugins: [jazzhr({ webhookSecret: 'secret-key' })],
	});
	const signed = {
		'X-JazzHR-Event': 'VERIFY',
		'X-JazzHR-Signature':
			'4fdc7dcdcb02bca16c7ec4a15b9d6436de1f186e11ff155d0ab178b5aca4f30e',
	};
	await expect(
		processWebhook(corsair, signed, verification),
	).resolves.toMatchObject({
		action: 'candidateExports.verify',
		response: { success: true },
	});
	await expect(
		processWebhook(corsair, signed, verification + ' '),
	).resolves.toMatchObject({
		response: { statusCode: 401 },
	});
});

it('routes two stored client IDs through the real tenant matcher and rejects the other tenant’s signature', async () => {
	const database = createTestDatabase();
	try {
		await createIntegrationAndAccount(database.db, 'jazzhr', 'tenant-a');
		const now = new Date();
		await database.db
			.insertInto('corsair_accounts')
			.values({
				id: 'jazzhr-account-b',
				integration_id: 'jazzhr-integration',
				tenant_id: 'tenant-b',
				config: {},
				created_at: now,
				updated_at: now,
			})
			.execute();
		const corsair = createCorsair({
			plugins: [jazzhr({ webhookSecret: 'default-secret' })],
			database: database.db,
			multiTenancy: true,
			kek: '0123456789abcdef0123456789abcdef',
		});
		for (const tenant of ['tenant-a', 'tenant-b']) {
			const keys = corsair.withTenant(tenant).jazzhr.keys;
			await keys.issue_new_dek();
			await keys.set_webhook_client_id(tenant);
			await keys.set_webhook_secret(`mock-${tenant}`);
		}
		for (const tenant of ['tenant-a', 'tenant-b']) {
			await expect(
				processWebhook(
					corsair,
					headers(candidate, `mock-${tenant}`, 'CANDIDATE-EXPORT'),
					candidate,
					{ id: tenant },
				),
			).resolves.toMatchObject({
				action: 'candidateExports.exported',
				response: { success: true },
			});
		}
		await expect(
			processWebhook(
				corsair,
				headers(candidate, 'mock-tenant-a', 'CANDIDATE-EXPORT'),
				candidate,
				{ id: 'tenant-b' },
			),
		).resolves.toMatchObject({ response: { statusCode: 401 } });
	} finally {
		database.cleanup();
	}
});

it('uses the default client ID option with a stored signing secret', async () => {
	const database = createTestDatabase();
	try {
		await createIntegrationAndAccount(database.db, 'jazzhr', 'default');
		const corsair = createCorsair({
			plugins: [
				jazzhr({
					webhookClientId: 'configured-client',
					webhookSecret: 'option-secret',
				}),
			],
			database: database.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		await corsair.jazzhr.keys.issue_new_dek();
		await corsair.jazzhr.keys.set_webhook_secret('stored-secret');
		await expect(
			processWebhook(
				corsair,
				headers(verification, 'stored-secret'),
				verification,
				{ id: 'configured-client' },
			),
		).resolves.toMatchObject({
			action: 'candidateExports.verify',
			response: { success: true },
		});
		await expect(
			processWebhook(
				corsair,
				headers(verification, 'option-secret'),
				verification,
				{ id: 'configured-client' },
			),
		).resolves.toMatchObject({ response: { statusCode: 401 } });
	} finally {
		database.cleanup();
	}
});

it('matches a Hub retry from its body when the signature header is absent', async () => {
	const corsair = createCorsair({ plugins: [jazzhr()] });
	await expect(
		processWebhook(corsair, {}, candidate, undefined, {
			plugin: 'jazzhr',
			hubVerified: true,
		}),
	).resolves.toMatchObject({
		action: 'candidateExports.exported',
		response: { success: true },
	});
});

it('blocks user before hooks until signature verification passes', async () => {
	const before = jest.fn((ctx, args) => ({ ctx, args, continue: true }));
	const corsair = createCorsair({
		plugins: [
			jazzhr({
				webhookSecret: 'configured-secret',
				webhookHooks: { candidateExports: { verify: { before } } },
			}),
		],
	});
	await expect(
		processWebhook(corsair, headers(verification, 'bad-secret'), verification),
	).resolves.toMatchObject({
		response: { statusCode: 401 },
	});
	expect(before).not.toHaveBeenCalled();
	await expect(
		processWebhook(
			corsair,
			headers(verification, 'configured-secret'),
			verification,
		),
	).resolves.toMatchObject({
		response: { success: true },
	});
	expect(before).toHaveBeenCalledTimes(1);
});
