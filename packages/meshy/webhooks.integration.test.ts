import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { meshy } from './index';

const KEK = process.env.CORSAIR_KEK ?? '0123456789abcdef0123456789abcdef';

// Two Meshy users, each with its own webhook pointed at the same Corsair URL.
const ACME = {
	tenant: 'acme',
	userId: '7f3c2a10-5b4e-4d8a-9c61-2e0f8b9d4a37',
	secret: 'acme-meshy-webhook-secret-0001',
};
const GLOBEX = {
	tenant: 'globex',
	userId: 'c41d9e02-8a7b-4f3e-b5d6-91a0e2f7c853',
	secret: 'globex-meshy-webhook-secret-0002',
};

// https://docs.meshy.ai/api/v2/webhooks#deliveries: "A v2 delivery" (output trimmed).
const body = JSON.stringify({
	id: '018a210d-8ba4-705c-b111-1f1776f7f578',
	type: 'image-to-3d',
	status: 'SUCCEEDED',
	progress: 100,
	created_at: 1791846275575,
	started_at: 1791846275578,
	finished_at: 1791846334536,
	expires_at: 1792105534536,
	preceding_tasks: 0,
	consumed_credits: 30,
	task_error: null,
	input: {
		image_url: 'https://docs.meshy.ai/images/api/quick-start/source-photo.webp',
		texture_model: 'meshy-7',
	},
	output: {
		model_urls: {
			glb: 'https://assets.meshy.ai/***/tasks/018a210d-8ba4-705c-b111-1f1776f7f578/output/model.glb?Expires=***',
		},
	},
});

function delivery(user: { userId: string; secret: string }) {
	return {
		'content-type': 'application/json',
		'meshy-webhook-version': 'v2',
		'user-agent': 'MeshyAPIWebhook/1.0.0',
		'x-meshy-api-webhook-secret-key': user.secret,
		'x-meshy-api-webhook-user-id': user.userId,
	};
}

async function setup(options: { webhookSecret?: string } = {}) {
	const testDb = createTestDatabase();
	// One Meshy integration, with an account for each tenant.
	await createIntegrationAndAccount(testDb.db, 'meshy', ACME.tenant);
	const now = new Date();
	await testDb.db
		.insertInto('corsair_accounts')
		.values({
			id: 'meshy-account-globex',
			created_at: now,
			updated_at: now,
			tenant_id: GLOBEX.tenant,
			integration_id: 'meshy-integration',
			config: {},
			dek: undefined,
		} as never)
		.execute();
	const corsair = createCorsair({
		plugins: [meshy(options)],
		database: testDb.db,
		kek: KEK,
		multiTenancy: true,
	});
	for (const user of [ACME, GLOBEX]) {
		const tenant = corsair.withTenant(user.tenant);
		await tenant.meshy.keys.issue_new_dek();
		await tenant.meshy.keys.set_webhook_signature(user.secret);
		await tenant.meshy.keys.set_tenant_external_id(user.userId);
	}
	return { corsair, testDb };
}

describe('Meshy webhooks with several tenants on one URL', () => {
	it('routes each delivery to the tenant of its Meshy user and checks that tenant secret', async () => {
		const { corsair, testDb } = await setup();
		try {
			for (const user of [ACME, GLOBEX]) {
				const result = await processWebhook(corsair, delivery(user), body);
				expect(result).toMatchObject({
					plugin: 'meshy',
					action: 'tasks.succeeded',
					response: { success: true },
				});
			}
		} finally {
			testDb.cleanup();
		}
	});

	it("refuses one user's ID sent with another tenant's secret", async () => {
		const { corsair, testDb } = await setup();
		try {
			const result = await processWebhook(
				corsair,
				delivery({ userId: ACME.userId, secret: GLOBEX.secret }),
				body,
			);
			expect(result.response).toMatchObject({
				success: false,
				statusCode: 401,
			});
		} finally {
			testDb.cleanup();
		}
	});

	it('verifies with the secret of the tenant the URL names', async () => {
		const { corsair, testDb } = await setup();
		try {
			const ok = await processWebhook(corsair, delivery(GLOBEX), body, {
				tenantId: GLOBEX.tenant,
			});
			expect(ok.response).toEqual({ success: true });
			const wrong = await processWebhook(corsair, delivery(ACME), body, {
				tenantId: GLOBEX.tenant,
			});
			expect(wrong.response).toMatchObject({ success: false, statusCode: 401 });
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
			const own = await processWebhook(corsair, delivery(ACME), body, {
				tenantId: ACME.tenant,
			});
			expect(own.response).toEqual({ success: true });
			const option = await processWebhook(
				corsair,
				delivery({ userId: ACME.userId, secret: 'default-tenant-secret' }),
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

	it('falls back to the default tenant, and fails closed, for an unknown user', async () => {
		const { corsair, testDb } = await setup();
		try {
			const result = await processWebhook(
				corsair,
				delivery({
					userId: '00000000-0000-4000-8000-000000000000',
					secret: ACME.secret,
				}),
				body,
			);
			expect(result.response).toMatchObject({
				success: false,
				statusCode: 401,
				error: expect.stringContaining('No Meshy webhook secret is set'),
			});
		} finally {
			testDb.cleanup();
		}
	});
});
