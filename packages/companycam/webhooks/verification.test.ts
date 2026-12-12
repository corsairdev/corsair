import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { companycam } from '../index';

const alpha = { id: '42', secret: 'mock-alpha-webhook' };
const beta = { id: '43', secret: 'mock-beta-webhook' };

// Envelope published at https://developers.companycam.com/webhooks.
const projectCreated = {
	event_type: 'project.created',
	created_at: 1661361759,
	payload: { id: '123' },
};

function delivery(id: string, secret: string) {
	const body = JSON.stringify(
		{ ...projectCreated, webhook_id: Number(id) },
		null,
		2,
	);
	return {
		body,
		headers: {
			'content-type': 'application/json',
			'x-companycam-signature': createHmac('sha1', secret)
				.update(body)
				.digest('base64'),
		},
	};
}

it('resolves the linked tenant and rejects an otherwise valid signature for a different tenant', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'companycam', 'alpha');
		const now = new Date();
		await db.db
			.insertInto('corsair_accounts')
			.values({
				id: 'companycam-account-beta',
				tenant_id: 'beta',
				integration_id: 'companycam-integration',
				created_at: now,
				updated_at: now,
				config: {},
				dek: undefined,
			} as never)
			.execute();
		const corsair = createCorsair({
			plugins: [companycam({ webhookSecret: 'mock-inline-webhook' })],
			database: db.db,
			multiTenancy: true,
			kek: Buffer.alloc(32, 31).toString('base64'),
		});
		for (const [tenant, config] of Object.entries({ alpha, beta })) {
			const keys = corsair.withTenant(tenant).companycam.keys;
			await keys.issue_new_dek();
			await keys.set_webhook_id(config.id);
			await keys.set_webhook_signature(config.secret);
			const valid = delivery(config.id, config.secret);
			await expect(
				processWebhook(corsair, valid.headers, valid.body),
			).resolves.toMatchObject({
				action: 'events.projectCreated',
				response: { success: true },
			});
			await expect(
				processWebhook(corsair, valid.headers, valid.body + '\n'),
			).resolves.toMatchObject({
				response: { success: false, statusCode: 401 },
			});
		}
		const wrong = delivery(alpha.id, beta.secret);
		await expect(
			processWebhook(corsair, wrong.headers, wrong.body),
		).resolves.toMatchObject({
			response: { success: false, statusCode: 401 },
		});
		const keys = corsair.withTenant('alpha').companycam.keys;
		await keys.set_webhook_signatures(
			JSON.stringify({ '44': 'mock-extra-webhook' }),
		);
		const extra = delivery('44', 'mock-extra-webhook');
		await expect(
			processWebhook(corsair, extra.headers, extra.body, { tenantId: 'alpha' }),
		).resolves.toMatchObject({
			action: 'events.projectCreated',
			response: { success: true },
		});
	} finally {
		db.cleanup();
	}
});

it('matches a verified retry without the original signature header', async () => {
	const corsair = createCorsair({ plugins: [companycam()] });
	await expect(
		processWebhook(
			corsair,
			{ 'content-type': 'application/json' },
			JSON.stringify({ ...projectCreated, webhook_id: Number(alpha.id) }),
			undefined,
			{ plugin: 'companycam', hubVerified: true },
		),
	).resolves.toMatchObject({
		action: 'events.projectCreated',
		response: { success: true },
	});
});
