import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { spendesk } from './index';

const settlement = {
	data: {
		companyId: '7j6mvn11rqf7j5',
		id: '314a39ea-ada1-57d4-ac08-2632a8cd306e',
		version: 1,
	},
	event: {
		entity: 'settlements',
		eventType: 'created',
		id: '9ec10a05-f7d7-41dc-b62e-221bcf4a06ee',
		timestamp: '2024-11-22T08:49:04.509Z',
	},
};
const secretA = 'mock-signing-secret-for-company-a-1234';
const secretB = 'mock-signing-secret-for-company-b-5678';

function sign(raw: string, secret: string) {
	return {
		'x-spendesk-webhook-signature': createHmac('sha256', secret)
			.update(raw)
			.digest('hex'),
	};
}

it('routes two company deliveries and checks every stored secret within the matched tenant', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'spendesk', 'books-a');
		const date = new Date();
		await db.db
			.insertInto('corsair_accounts')
			.values({
				id: 'spendesk-account-b',
				tenant_id: 'books-b',
				integration_id: 'spendesk-integration',
				config: {},
				created_at: date,
				updated_at: date,
			})
			.execute();
		const c = createCorsair({
			plugins: [spendesk()],
			database: db.db,
			multiTenancy: true,
			kek: '0123456789abcdef0123456789abcdef',
		});
		for (const [tenant, company, secret] of [
			['books-a', '7j6mvn11rqf7j5', secretA],
			['books-b', 'olal1n9o5bsbyb', secretB],
		] as const) {
			const { keys } = c.withTenant(tenant).spendesk;
			await keys.issue_new_dek();
			await keys.set_webhook_company_id(company);
			await keys.set_webhook_secrets(JSON.stringify([secret]));
			const raw = JSON.stringify({
				...settlement,
				data: { ...settlement.data, companyId: company },
			});
			await expect(
				processWebhook(c, sign(raw, secret), raw),
			).resolves.toMatchObject({
				action: 'settlements.created',
				response: { success: true },
			});
		}
		const raw = JSON.stringify(settlement);
		await expect(
			processWebhook(c, sign(raw, secretB), raw),
		).resolves.toMatchObject({ response: { success: false, statusCode: 401 } });
	} finally {
		db.cleanup();
	}
});

it('checks a default tenant without a database and matches a Hub retry by body', async () => {
	const c = createCorsair({ plugins: [spendesk({ webhookSecret: secretA })] });
	const raw = JSON.stringify(settlement);
	await expect(
		processWebhook(c, sign(raw, secretA), raw),
	).resolves.toMatchObject({
		action: 'settlements.created',
		response: { success: true },
	});
	await expect(
		processWebhook(c, {}, raw, undefined, {
			plugin: 'spendesk',
			hubVerified: true,
		}),
	).resolves.toMatchObject({
		action: 'settlements.created',
		response: { success: true },
	});
});
