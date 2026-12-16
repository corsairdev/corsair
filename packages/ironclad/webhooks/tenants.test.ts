import { createSign, generateKeyPairSync } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { ironclad } from '../index';
import { verifyIroncladSignature } from './index';

const kek = '0123456789abcdef0123456789abcdef';
const firstCompany = '605b9829cdd37d296123f4a4';
const otherCompany = '605b9829cdd37d296123f4b4';
const completed = {
	companyID: firstCompany,
	payload: {
		event: 'workflow_completed',
		templateID: '6063ac9e01a5542dafa3722b',
		workflowID: '611fbd699f4a33b41d9f8295',
		userEmail: 'signer@example.com',
		ironcladID: 'IC-85',
	},
	timestamp: '2022-04-07T21:36:52.776Z',
	webhookID: '611fb96cb670f852d58db210',
};
const first = generateKeyPairSync('rsa', { modulusLength: 2048 });
const second = generateKeyPairSync('rsa', { modulusLength: 2048 });

function delivery(body: unknown, key: typeof first.privateKey) {
	const eventId = 'webhookEvent611fbd699f4a33b41d9f82a1';
	const nonce = 'sample-nonce-for-test-delivery';
	const signAlgorithm = 'RSA-SHA256';
	const signature = createSign(signAlgorithm)
		.update(eventId)
		.update(JSON.stringify(body))
		.update(nonce)
		.sign(key, 'base64');
	return {
		headers: {
			'content-type': 'application/json',
			'X-Ironclad-Webhook-Event-Id': eventId,
			'X-Ironclad-Webhook-Verification': JSON.stringify({
				nonce,
				signAlgorithm,
				signature,
				encoding: 'base64',
			}),
		},
		body: JSON.stringify(body, null, 2),
	};
}

it('verifies the event ID, JSON body and nonce with the configured public key', () => {
	const signed = delivery(completed, first.privateKey);
	const pub = first.publicKey
		.export({ type: 'spki', format: 'pem' })
		.toString();
	expect(verifyIroncladSignature(signed.headers, completed, pub)).toBe(true);
	expect(
		verifyIroncladSignature(
			signed.headers,
			{ ...completed, companyID: otherCompany },
			pub,
		),
	).toBe(false);
	expect(
		verifyIroncladSignature(
			{ ...signed.headers, 'X-Ironclad-Webhook-Event-Id': 'different-event' },
			completed,
			pub,
		),
	).toBe(false);
	expect(
		verifyIroncladSignature(
			{ ...signed.headers, 'X-Ironclad-Webhook-Verification': '{invalid' },
			completed,
			pub,
		),
	).toBe(false);
});

it('routes single and batched deliveries by company while rejecting another company’s signing key', async () => {
	const testDb = createTestDatabase();
	try {
		await createIntegrationAndAccount(testDb.db, 'ironclad', 'first');
		const now = new Date();
		await testDb.db
			.insertInto('corsair_accounts')
			.values({
				id: 'ironclad-account-second',
				tenant_id: 'second',
				integration_id: 'ironclad-integration',
				created_at: now,
				updated_at: now,
				config: {},
				dek: undefined,
			} as never)
			.execute();
		const corsair = createCorsair({
			plugins: [ironclad()],
			database: testDb.db,
			kek,
			multiTenancy: true,
		});
		for (const [tenant, companyId, pair] of [
			['first', firstCompany, first],
			['second', otherCompany, second],
		] as const) {
			const keys = corsair.withTenant(tenant).ironclad.keys;
			await keys.issue_new_dek();
			await keys.set_company_id(companyId);
			await keys.set_webhook_signature(
				pair.publicKey.export({ type: 'spki', format: 'pem' }).toString(),
			);
		}
		const single = delivery(completed, first.privateKey);
		await expect(
			processWebhook(corsair, single.headers, single.body),
		).resolves.toMatchObject({
			action: 'workflows.completed',
			response: { success: true },
		});
		const result = await corsair
			.withTenant('first')
			.ironclad.webhooks.workflows.completed.handler({
				headers: single.headers,
				payload: completed,
				rawBody: single.body,
			});
		expect(result.data).toMatchObject({
			payload: { workflowID: completed.payload.workflowID },
		});
		expect(JSON.stringify(result.data)).not.toContain('signer@example.com');
		const payload = [
			{
				event: 'contract_updated',
				eventId: 'webhookEvent611fbd699f4a33b41d9f82a1',
				recordId: '611fbd699f4a33b41d9f8295',
			},
		];
		const batch = delivery(
			{ ...completed, companyID: otherCompany, payload },
			second.privateKey,
		);
		await expect(
			processWebhook(corsair, batch.headers, batch.body),
		).resolves.toMatchObject({
			action: 'deliveries.batch',
			response: { success: true },
		});
		const wrong = delivery(
			{ ...completed, companyID: otherCompany },
			first.privateKey,
		);
		await expect(
			processWebhook(corsair, wrong.headers, wrong.body),
		).resolves.toMatchObject({ response: { success: false, statusCode: 401 } });
	} finally {
		testDb.cleanup();
	}
});

it('dispatches a trusted Hub retry without signature headers', async () => {
	const corsair = createCorsair({ plugins: [ironclad()] });
	await expect(
		processWebhook(
			corsair,
			{ 'content-type': 'application/json' },
			JSON.stringify(completed),
			undefined,
			{ plugin: 'ironclad', hubVerified: true },
		),
	).resolves.toMatchObject({
		action: 'workflows.completed',
		response: { success: true },
	});
});
