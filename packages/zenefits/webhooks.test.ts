import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { zenefits } from './index';
import { verifyZenefitsSignature } from './webhooks';
import example from './webhooks/example.json';

// Public test vector from the TriNet Webhooks authentication example.
const PUBLISHED_TEST_KEY =
	'lDVtBQnoRcqYv4fUeVD0oyzgsKWHGtqhatjBX5wXRFQzkVUCzBA571E4qUxvR5LE';
const PUBLISHED_SIGNATURE =
	'219a08ea32f319931dc849badc076323f40367aad859ddba4de82e33135fad31';

const sign = (raw: string, secret: string) => ({
	Signature: createHmac('sha256', secret).update(raw).digest('hex'),
});

it('checks the TriNet published HMAC-SHA256 test vector', () => {
	expect(
		verifyZenefitsSignature(
			'{"test":"valid payload"}',
			PUBLISHED_SIGNATURE,
			PUBLISHED_TEST_KEY,
		),
	).toBe(true);
	expect(
		verifyZenefitsSignature(
			'{"test":"wrong payload"}',
			PUBLISHED_SIGNATURE,
			PUBLISHED_TEST_KEY,
		),
	).toBe(false);
});

it('matches Hub retries using only the event body and mapped company', async () => {
	const corsair = createCorsair({ plugins: [zenefits({ companyId: '1' })] });
	await expect(
		processWebhook(corsair, {}, example, undefined, {
			plugin: 'zenefits',
			hubVerified: true,
		}),
	).resolves.toMatchObject({
		action: 'events.receive',
		response: { success: true },
	});
});

it('delivers the signed installation-ready event for an expanded company', async () => {
	const webhookSecret = 'mock-installation-signature';
	const corsair = createCorsair({
		plugins: [zenefits({ companyId: '1', webhookSecret })],
	});
	const raw = JSON.stringify({
		object: '/meta/event',
		type: 'company_installs.should_sync_install',
		data: {
			object: '/platform/company_installs',
			company: { data: { id: '1' } },
		},
	});
	await expect(
		processWebhook(corsair, sign(raw, webhookSecret), raw),
	).resolves.toMatchObject({
		action: 'events.receive',
		response: { success: true },
	});
});

it('routes two company links through processWebhook and uses their stored secrets', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'zenefits', 'harbor');
		const corsair = createCorsair({
			plugins: [zenefits()],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
			multiTenancy: true,
		});
		for (const [tenant, company] of [
			['harbor', '1'],
			['other', '2'],
		] as const) {
			const connection = corsair.withTenant(tenant).zenefits;
			await connection.keys.issue_new_dek();
			await connection.keys.set_company_id(company);
			await connection.keys.set_webhook_signature(`mock-signature-${tenant}`);
		}
		const body = (id: string) =>
			JSON.stringify(
				{
					object: '/meta/event',
					type: 'companies.did_change',
					data: { object: '/core/companies', id },
				},
				null,
				2,
			);
		for (const [tenant, id] of [
			['harbor', '1'],
			['other', '2'],
		] as const) {
			const raw = body(id);
			await expect(
				processWebhook(corsair, sign(raw, `mock-signature-${tenant}`), raw),
			).resolves.toMatchObject({
				action: 'events.receive',
				response: { success: true },
			});
			await expect(
				processWebhook(corsair, sign(raw, 'mock-signature-different'), raw),
			).resolves.toMatchObject({
				response: { success: false, statusCode: 401 },
			});
		}
	} finally {
		db.cleanup();
	}
});
