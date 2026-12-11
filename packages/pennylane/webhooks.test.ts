import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { pennylane } from './index';

function event(company_id: string) {
	return JSON.stringify({
		id: 987654,
		event: 'customer_invoice.e_invoicing_status_updated',
		retry_count: 0,
		created: 1782864000,
		data: {
			context: { company_id, firm_id: 'firm-456' },
			object: { id: 42, e_invoicing: { status: 'accepted' } },
			previous_attributes: { e_invoicing: { status: 'submitted' } },
		},
	});
}
function sign(body: string, secret: string) {
	const time = String(Math.floor(Date.now() / 1000));
	const digest = createHmac('sha256', secret)
		.update(`${time}.${body}`)
		.digest('hex');
	return { 'X-Pennylane-Signature': `t=${time},v1=${digest}` };
}

it('routes by signed company context and resolves the actual tenant subscription secret', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'pennylane', 'books-a');
		const date = new Date();
		await db.db
			.insertInto('corsair_accounts')
			.values({
				id: 'pennylane-account-b',
				tenant_id: 'books-b',
				integration_id: 'pennylane-integration',
				config: {},
				created_at: date,
				updated_at: date,
				dek: undefined,
			} as never)
			.execute();
		const corsair = createCorsair({
			plugins: [pennylane()],
			database: db.db,
			multiTenancy: true,
			kek: '0123456789abcdef0123456789abcdef',
		});
		for (const [tenant, company] of [
			['books-a', 'abc-123'],
			['books-b', 'abc-124'],
		] as const) {
			const { keys } = corsair.withTenant(tenant).pennylane;
			await keys.issue_new_dek();
			await keys.set_webhook_company_id(company);
			await keys.set_webhook_signature(`mock-${tenant}`);
			const raw = event(company);
			await expect(
				processWebhook(corsair, sign(raw, `mock-${tenant}`), raw),
			).resolves.toMatchObject({
				action: 'customerInvoices.eInvoicingStatusUpdated',
				response: { success: true },
			});
		}
		const raw = event('abc-124');
		await expect(
			processWebhook(corsair, sign(raw, 'mock-books-a'), raw),
		).resolves.toMatchObject({ response: { statusCode: 401 } });
	} finally {
		db.cleanup();
	}
});

it('matches a Hub retry without the Pennylane signature header', async () => {
	const corsair = createCorsair({ plugins: [pennylane()] });
	await expect(
		processWebhook(corsair, {}, event('abc-123'), undefined, {
			plugin: 'pennylane',
			hubVerified: true,
		}),
	).resolves.toMatchObject({
		action: 'customerInvoices.eInvoicingStatusUpdated',
		response: { success: true },
	});
});

it('accepts both the default company secret and the configured app secret', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'pennylane');
		const appSecret = 'mock-default-app-secret';
		const companySecret = 'mock-stored-company-secret';
		const corsair = createCorsair({
			plugins: [pennylane({ webhookSecret: appSecret })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		const { keys } = corsair.pennylane;
		await keys.issue_new_dek();
		await keys.set_webhook_company_id('abc-123');
		await keys.set_webhook_signature(companySecret);
		const raw = event('abc-123');
		for (const secret of [appSecret, companySecret]) {
			await expect(
				processWebhook(corsair, sign(raw, secret), raw),
			).resolves.toMatchObject({
				action: 'customerInvoices.eInvoicingStatusUpdated',
				response: { success: true },
			});
		}
	} finally {
		db.cleanup();
	}
});
