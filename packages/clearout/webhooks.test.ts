import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { clearout } from './index';
import fixtures from './webhook-fixtures.json';
import {
	matchClearoutTenantWebhook,
	verifyClearoutSignature,
} from './webhooks';

const secret = 'mock-clearout-signing-secret';
const header = 'x-co-webhook-signature';

const paths = {
	'email_verifier.instant.completed': 'emailVerifier.instantCompleted',
	'email_verifier.bulk.completed': 'emailVerifier.bulkCompleted',
	'email_finder.instant.completed': 'emailFinder.instantCompleted',
	'email_finder.bulk.completed': 'emailFinder.bulkCompleted',
	'form_guard.email_validation.completed': 'formGuard.emailValidated',
	'form_guard.phone_validation.completed': 'formGuard.phoneValidated',
	'form_guard.name_validation.completed': 'formGuard.nameValidated',
};

function sign(
	raw: string,
	key = secret,
	timestamp = Math.floor(Date.now() / 1000),
) {
	const mac = createHmac('sha256', key)
		.update(`${timestamp}.${raw}`)
		.digest('hex');
	return { [header]: `t=${timestamp},v1=${mac}` };
}

it('has each of the seven documented payloads', () => {
	expect(fixtures.map((item) => item.event_type).sort()).toEqual(
		Object.keys(paths).sort(),
	);
});

it.each(fixtures)(
	'dispatches $event_type and rejects an invalid signature',
	async (body) => {
		const corsair = createCorsair({
			plugins: [clearout({ webhookSecret: secret })],
		});
		const raw = JSON.stringify(body, null, 2);
		const action = paths[body.event_type as keyof typeof paths];
		await expect(
			processWebhook(corsair, sign(raw), raw),
		).resolves.toMatchObject({
			plugin: 'clearout',
			action,
			body,
			response: { success: true },
		});
		await expect(
			processWebhook(corsair, sign(raw, 'mock-other-secret'), raw),
		).resolves.toMatchObject({
			plugin: 'clearout',
			action,
			response: { success: false, statusCode: 401 },
		});
	},
);

it.each(fixtures)(
	'accepts a Hub retry of $event_type with signature headers removed',
	async (event) => {
		const raw = JSON.stringify(event);
		const original = {
			...sign(raw),
			'content-type': 'application/json',
			'x-clearout-account': 'revenue-eu',
		};
		const headers = Object.fromEntries(
			Object.entries(original).filter(
				([name]) =>
					!/authorization|cookie|signature|secret|token|key/i.test(name),
			),
		);
		const corsair = createCorsair({ plugins: [clearout()] });
		await expect(
			processWebhook(corsair, headers, raw, undefined, {
				plugin: 'clearout',
				hubVerified: true,
			}),
		).resolves.toMatchObject({
			action: paths[event.event_type as keyof typeof paths],
			response: { success: true },
		});
	},
);

it('verifies original body bytes and refuses timestamps outside the delivery window', () => {
	const body = fixtures[0];
	const raw = JSON.stringify(body, null, 2);
	const now = Math.floor(Date.now() / 1000);
	expect(
		verifyClearoutSignature(
			{ payload: body, rawBody: raw, headers: sign(raw, secret, now) },
			secret,
			now * 1000,
		),
	).toBe(true);
	expect(
		verifyClearoutSignature(
			{
				payload: body,
				rawBody: JSON.stringify(body),
				headers: sign(raw, secret, now),
			},
			secret,
			now * 1000,
		),
	).toBe(false);
	expect(
		verifyClearoutSignature(
			{ payload: body, rawBody: raw, headers: sign(raw, secret, now - 121) },
			secret,
			now * 1000,
		),
	).toBe(false);
});

it('routes two tenant callbacks to their individual signing tokens', async () => {
	const testDb = createTestDatabase();
	try {
		await createIntegrationAndAccount(testDb.db, 'clearout', 'eu');
		const now = new Date();
		await testDb.db
			.insertInto('corsair_accounts')
			.values({
				id: 'clearout-account-us',
				created_at: now,
				updated_at: now,
				tenant_id: 'us',
				integration_id: 'clearout-integration',
				config: {},
				dek: undefined,
			} as never)
			.execute();
		const corsair = createCorsair({
			plugins: [clearout({ webhookSecret: 'mock-default-token' })],
			database: testDb.db,
			kek: '0123456789abcdef0123456789abcdef',
			multiTenancy: true,
		});
		for (const tenant of ['eu', 'us']) {
			const { keys } = corsair.withTenant(tenant).clearout;
			await keys.issue_new_dek();
			await keys.set_webhook_signature(`mock-${tenant}-token`);
			await keys.set_webhook_routing_id(`revenue-${tenant}`);
		}
		const raw = JSON.stringify(
			fixtures.find(
				(event) => event.event_type === 'email_verifier.bulk.completed',
			),
		);
		const from = (tenant: string, key: string) => ({
			...sign(raw, key),
			'x-clearout-account': `revenue-${tenant}`,
		});
		expect(
			matchClearoutTenantWebhook({
				headers: from('eu', 'mock-eu-token'),
				body: raw,
			}),
		).toEqual({ linkType: 'webhook_routing_id', externalId: 'revenue-eu' });
		await expect(
			processWebhook(corsair, from('eu', 'mock-eu-token'), raw),
		).resolves.toMatchObject({
			action: 'emailVerifier.bulkCompleted',
			response: { success: true },
		});
		await expect(
			processWebhook(corsair, from('us', 'mock-eu-token'), raw),
		).resolves.toMatchObject({ response: { statusCode: 401 } });
		await expect(
			processWebhook(corsair, from('us', 'mock-us-token'), raw),
		).resolves.toMatchObject({
			action: 'emailVerifier.bulkCompleted',
			response: { success: true },
		});
	} finally {
		testDb.cleanup();
	}
});
