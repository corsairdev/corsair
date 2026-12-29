import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { wave } from './index';

const a = '63c77f29-875c-4cdc-947d-07430f628043';
const b = '2c33281b-2e0a-5b5e-894a-0447fd56c5f0';
const secret = 'mock-wave-signature';
function raw(business_id: string) {
	return JSON.stringify({
		business_id,
		event_id: 'a704a98d-2e0a-5b5e-894a-0447fd56c5fb',
		event_type: 'invoice.partially_paid',
		data: {
			amount_paid: '10.22',
			currency_code: 'USD',
			customer_id: '21840161',
			invoice_id: '2496760399374844951',
			paid_date: '2026-04-29',
			remaining_balance: '30.00',
		},
	});
}
function signed(body: string, key: string) {
	const time = String(Math.floor(Date.now() / 1000));
	const mac = createHmac('sha256', key).update(`${time}.${body}`).digest('hex');
	return {
		'x-wave-timestamp': time,
		'x-wave-signature': `t=${time},v1=${mac}`,
	};
}

it('routes Wave deliveries by raw business ID and verifies the connected account secret', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'wave', 'ledger-a');
		const now = new Date();
		await db.db
			.insertInto('corsair_accounts')
			.values({
				id: 'wave-account-b',
				tenant_id: 'ledger-b',
				integration_id: 'wave-integration',
				created_at: now,
				updated_at: now,
				config: {},
				dek: undefined,
			} as never)
			.execute();
		const corsair = createCorsair({
			plugins: [wave()],
			database: db.db,
			multiTenancy: true,
			kek: '0123456789abcdef0123456789abcdef',
		});
		for (const [tenant, id] of [
			['ledger-a', a],
			['ledger-b', b],
		] as const) {
			const { keys } = corsair.withTenant(tenant).wave;
			await keys.issue_new_dek();
			await keys.set_webhook_business_id(id);
			await keys.set_webhook_signature(`${secret}-${tenant}`);
		}
		for (const [id, tenant] of [
			[a, 'ledger-a'],
			[b, 'ledger-b'],
		] as const) {
			await expect(
				processWebhook(
					corsair,
					signed(raw(id), `${secret}-${tenant}`),
					raw(id),
				),
			).resolves.toMatchObject({
				action: 'invoices.partiallyPaid',
				response: { success: true },
			});
		}
		await expect(
			processWebhook(corsair, signed(raw(b), `${secret}-ledger-a`), raw(b)),
		).resolves.toMatchObject({ response: { statusCode: 401 } });
	} finally {
		db.cleanup();
	}
});

it('matches a Wave Hub retry after the signature headers are stripped', async () => {
	const corsair = createCorsair({ plugins: [wave()] });
	await expect(
		processWebhook(corsair, {}, raw(a), undefined, {
			plugin: 'wave',
			hubVerified: true,
		}),
	).resolves.toMatchObject({
		action: 'invoices.partiallyPaid',
		response: { success: true },
	});
});

const publishedEvents: Array<{
	event_type: string;
	business_id: string;
}> = require('./wave-webhook-example-fixtures.json');

it.each(publishedEvents)(
	'matches the documented $event_type payload',
	async (payload) => {
		const corsair = createCorsair({ plugins: [wave()] });
		const event = { ...payload, business_id: a };
		await expect(
			processWebhook(corsair, {}, JSON.stringify(event), undefined, {
				plugin: 'wave',
				hubVerified: true,
			}),
		).resolves.toMatchObject({ response: { success: true } });
	},
);

it.each([
	'without a database',
	'before creating a DEK',
	'with an empty stored link',
] as const)(
	'delivers a signed event for the default tenant %s',
	async (state) => {
		const db =
			state === 'without a database' ? undefined : createTestDatabase();
		try {
			if (db) await createIntegrationAndAccount(db.db, 'wave');
			const corsair = createCorsair({
				plugins: [wave({ webhookSecret: secret })],
				...(db
					? { database: db.db, kek: '0123456789abcdef0123456789abcdef' }
					: {}),
			});
			if (state === 'with an empty stored link')
				await corsair.wave.keys.issue_new_dek();

			const body = raw(a);
			await expect(
				corsair.wave.webhooks.invoices.partiallyPaid.handler({
					payload: JSON.parse(body),
					rawBody: body,
					headers: signed(body, secret),
				}),
			).resolves.toMatchObject({ success: true, data: { business_id: a } });
		} finally {
			db?.cleanup();
		}
	},
);

it('refuses a signed event when a stored webhook link differs', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'wave');
		const corsair = createCorsair({
			plugins: [wave({ webhookSecret: secret })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		await corsair.wave.keys.issue_new_dek();
		await corsair.wave.keys.set_webhook_business_id(b);

		const body = raw(a);
		await expect(
			corsair.wave.webhooks.invoices.partiallyPaid.handler({
				payload: JSON.parse(body),
				rawBody: body,
				headers: signed(body, secret),
			}),
		).resolves.toMatchObject({ success: false, statusCode: 403 });
	} finally {
		db.cleanup();
	}
});
