import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { loyaltylion } from './index';
import payloads from './webhook-cases.json';
import { topics } from './webhooks/topics';

const secret = 'test-secret with spaces';
const route = 'example-site';
const headers = (body: string, signing = secret) => ({
	'X-LoyaltyLion-Hmac-Sha256': createHmac('sha256', signing)
		.update(body)
		.digest('base64'),
});
const query = (externalId = route) => ({ loyaltylion_route: externalId });
it.each(Object.entries(topics))(
	'verifies and dispatches %s',
	async (action, topic) => {
		const raw = JSON.stringify(payloads[topic], null, 2);
		const instance = createCorsair({
			plugins: [loyaltylion({ webhookRoute: route, webhookSecret: secret })],
		});
		await expect(
			processWebhook(instance, headers(raw), raw, query()),
		).resolves.toMatchObject({
			action,
			response: { success: true },
		});
	},
);
it('checks the whole secret against the original body and strips customer contacts', async () => {
	const raw = JSON.stringify(
		{
			id: 'message-1',
			topic: 'customers/update',
			created_at: '2026-01-01T00:00:00Z',
			customer: {
				id: 77,
				email: 'test@example.com',
				properties: {
					name: 'Example Person',
					first_name: 'Example',
					last_name: 'Person',
					language: 'en',
				},
			},
			voucher_code: 'sample-secret',
		},
		null,
		2,
	);
	const instance = createCorsair({
		plugins: [loyaltylion({ webhookRoute: route, webhookSecret: secret })],
	});
	await expect(
		instance.loyaltylion.webhooks.customers.updated.handler({
			payload: JSON.parse(raw),
			rawBody: raw,
			headers: headers(raw),
			query: query(),
		}),
	).resolves.toMatchObject({ success: true, data: { customer: { id: 77 } } });
	const changed = raw.replace('77', '78');
	await expect(
		processWebhook(instance, headers(raw), changed, query()),
	).resolves.toMatchObject({ response: { success: false, statusCode: 401 } });
	await expect(
		processWebhook(instance, headers(raw), raw, query('unmapped')),
	).resolves.toMatchObject({ response: { success: false } });
});
it('routes tenant keys without falling back to a different site secret', async () => {
	const testDb = createTestDatabase();
	try {
		await createIntegrationAndAccount(testDb.db, 'loyaltylion', 'north');
		const date = new Date();
		await testDb.db
			.insertInto('corsair_accounts')
			.values({
				id: 'loyaltylion-account-south',
				created_at: date,
				updated_at: date,
				tenant_id: 'south',
				integration_id: 'loyaltylion-integration',
				config: {},
				dek: undefined,
			} as never)
			.execute();
		const instance = createCorsair({
			plugins: [loyaltylion()],
			database: testDb.db,
			kek: '0123456789abcdef0123456789abcdef',
			multiTenancy: true,
		});
		for (const site of ['north', 'south']) {
			const { keys } = instance.withTenant(site).loyaltylion;
			await keys.issue_new_dek();
			await keys.set_loyaltylion_route(site);
			await keys.set_loyaltylion_site_secret(`key-${site}`);
		}
		const raw = JSON.stringify(payloads['customers/update']);
		await expect(
			processWebhook(instance, headers(raw, 'key-north'), raw, query('north')),
		).resolves.toMatchObject({ response: { success: true } });
		await expect(
			processWebhook(instance, headers(raw, 'key-north'), raw, query('south')),
		).resolves.toMatchObject({ response: { statusCode: 401 } });
		await expect(
			processWebhook(instance, headers(raw, 'key-south'), raw, query('south')),
		).resolves.toMatchObject({ response: { success: true } });
	} finally {
		await testDb.cleanup();
	}
});

it('drops private fields from the dispatcher body of rejected signed events', async () => {
	const instance = createCorsair({
		plugins: [loyaltylion({ webhookRoute: route, webhookSecret: secret })],
	});
	const raw = JSON.stringify({
		topic: 'customers/update',
		customer: { email: 'test@example.com', name: 'Example Person' },
		voucher_code: 'private-voucher',
	});
	const result = await processWebhook(instance, headers(raw), raw, query());
	expect(result).toMatchObject({
		action: 'customers.updated',
		response: {
			success: false,
			statusCode: 400,
			error: 'Invalid LoyaltyLion webhook payload.',
		},
	});
	expect(result.body).toEqual({});
});

it('keeps public loyalty values and masks names and voucher codes in webhook data', async () => {
	const c = createCorsair({
		plugins: [loyaltylion({ webhookRoute: route, webhookSecret: secret })],
	});
	const payload = {
		id: 'sample-event',
		topic: 'program_events/customer.approaching_reward_expiration',
		created_at: '2026-12-11T09:00:00Z',
		payload: {
			properties: {
				customer: {
					id: 77,
					properties: {
						name: 'Example Person',
						first_name: 'Example',
						last_name: 'Person',
						locale: 'en',
					},
					email: 'test@example.com',
				},
				voucher_code: 'private-voucher',
				reward: { id: 88, name: 'Example reward' },
			},
		},
	};
	const raw = JSON.stringify(payload);
	await expect(
		c.loyaltylion.webhooks.program.approachingRewardExpiration.handler({
			payload,
			rawBody: raw,
			headers: headers(raw),
			query: query(),
		}),
	).resolves.toEqual({
		success: true,
		data: {
			...payload,
			payload: {
				properties: {
					customer: { id: 77, properties: { locale: 'en' } },
					reward: { id: 88, name: 'Example reward' },
				},
			},
		},
	});
});

it('removes personal names from both sides of a referral in handler and dispatcher output', async () => {
	const c = createCorsair({
		plugins: [loyaltylion({ webhookRoute: route, webhookSecret: secret })],
	});
	const payload = {
		id: 'referral-event',
		topic: 'program_events/customer.referral_complete',
		created_at: '2026-12-11T09:00:00Z',
		payload: {
			properties: {
				referring_customer: {
					id: 77,
					properties: { name: 'Referring Person', locale: 'en' },
				},
				referred_customer: {
					id: 78,
					properties: {
						first_name: 'Referred',
						last_name: 'Person',
						locale: 'en',
					},
				},
			},
		},
	};
	const raw = JSON.stringify(payload);
	const clean = {
		properties: {
			referring_customer: { id: 77, properties: { locale: 'en' } },
			referred_customer: { id: 78, properties: { locale: 'en' } },
		},
	};
	const result = await processWebhook(c, headers(raw), raw, query());
	expect(result.response).toMatchObject({ success: true });
	expect(result.body).toHaveProperty('payload', clean);
	await expect(
		c.loyaltylion.webhooks.program.referralComplete.handler({
			payload,
			rawBody: raw,
			headers: headers(raw),
			query: query(),
		}),
	).resolves.toMatchObject({ success: true, data: { payload: clean } });
});
