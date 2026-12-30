import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { blandai } from './index';

const KEK = process.env.CORSAIR_KEK ?? '0123456789abcdef0123456789abcdef';

// Two Bland organizations, each with its own signing secret. Bland's deliveries
// name no organization, so each points its webhook at a URL with its tenantId.
const ACME = { tenant: 'acme', secret: 'acme-bland-signing-secret-0001' };
const GLOBEX = { tenant: 'globex', secret: 'globex-bland-signing-secret-0002' };

// https://docs.bland.ai/tutorials/post-call-webhooks (trimmed).
const body = JSON.stringify({
	call_id: 'c5f6b7e8-1a2b-4c3d-9e8f-0a1b2c3d4e5f',
	completed: true,
	status: 'completed',
	to: '+14155550100',
	from: '+14155550199',
	call_length: 0.8,
	summary: 'The caller confirmed the appointment.',
});

function signedBy(secret: string) {
	return {
		'content-type': 'application/json',
		'x-webhook-signature': createHmac('sha256', secret)
			.update(body, 'utf8')
			.digest('hex'),
	};
}

async function setup(options: { webhookSecret?: string } = {}) {
	const testDb = createTestDatabase();
	await createIntegrationAndAccount(testDb.db, 'blandai', ACME.tenant);
	const now = new Date();
	await testDb.db
		.insertInto('corsair_accounts')
		.values({
			id: 'blandai-account-globex',
			created_at: now,
			updated_at: now,
			tenant_id: GLOBEX.tenant,
			integration_id: 'blandai-integration',
			config: {},
			dek: undefined,
		} as never)
		.execute();
	const corsair = createCorsair({
		plugins: [blandai(options)],
		database: testDb.db,
		kek: KEK,
		multiTenancy: true,
	});
	for (const org of [ACME, GLOBEX]) {
		const tenant = corsair.withTenant(org.tenant);
		await tenant.blandai.keys.issue_new_dek();
		await tenant.blandai.keys.set_webhook_signature(org.secret);
	}
	return { corsair, testDb };
}

describe('Bland webhooks with several tenants', () => {
	it('checks each delivery against the secret of the tenant its URL names', async () => {
		const { corsair, testDb } = await setup();
		try {
			for (const org of [ACME, GLOBEX]) {
				const result = await processWebhook(
					corsair,
					signedBy(org.secret),
					body,
					{
						tenantId: org.tenant,
					},
				);
				expect(result).toMatchObject({
					plugin: 'blandai',
					action: 'calls.completed',
					response: { success: true },
				});
			}
		} finally {
			testDb.cleanup();
		}
	});

	it("refuses one organization's delivery on another tenant's URL", async () => {
		const { corsair, testDb } = await setup();
		try {
			const result = await processWebhook(
				corsair,
				signedBy(ACME.secret),
				body,
				{
					tenantId: GLOBEX.tenant,
				},
			);
			expect(result.response).toMatchObject({
				success: false,
				statusCode: 401,
			});
		} finally {
			testDb.cleanup();
		}
	});

	it("uses a named tenant's stored secret, not the factory option", async () => {
		// The option is the default tenant's secret only.
		const { corsair, testDb } = await setup({
			webhookSecret: 'default-tenant-secret',
		});
		try {
			const own = await processWebhook(corsair, signedBy(ACME.secret), body, {
				tenantId: ACME.tenant,
			});
			expect(own.response).toMatchObject({ success: true });
			const option = await processWebhook(
				corsair,
				signedBy('default-tenant-secret'),
				body,
				{ tenantId: ACME.tenant },
			);
			expect(option.response).toMatchObject({
				success: false,
				statusCode: 401,
			});
		} finally {
			testDb.cleanup();
		}
	});

	it('fails closed for a URL without a tenant when the default tenant has no secret', async () => {
		const { corsair, testDb } = await setup();
		try {
			const result = await processWebhook(corsair, signedBy(ACME.secret), body);
			expect(result.response).toMatchObject({
				success: false,
				statusCode: 401,
				error: expect.stringContaining('No Bland webhook signing secret'),
			});
		} finally {
			testDb.cleanup();
		}
	});
});
