import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import type { WebhookRequest } from 'corsair/core';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { identifyCompany } from './client';
import type { PayfitContext } from './index';
import { payfit } from './index';
import examples from './webhook-examples.json';

const headers = (secret: string, raw: string) => {
	const id = 'msg_mock_payfit';
	const timestamp = String(Math.floor(Date.now() / 1_000));
	const signature = createHmac('sha256', Buffer.from(secret.slice(6), 'base64'))
		.update(`${id}.${timestamp}.${raw}`)
		.digest('base64');
	return {
		'svix-id': id,
		'svix-timestamp': timestamp,
		'svix-signature': `v1,${signature}`,
	};
};

describe('PayFit webhook deliveries', () => {
	it.each(examples)(
		'parses the documented $type example with Hub credential headers stripped',
		async (body) => {
			const corsair = createCorsair({ plugins: [payfit()] });
			await expect(
				processWebhook(corsair, {}, body, undefined, {
					plugin: 'payfit',
					hubVerified: true,
				}),
			).resolves.toMatchObject({
				action: body.type,
				response: { success: true },
			});
		},
	);

	it('learns the company id with the documented introspection request', async () => {
		const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			Response.json({
				active: true,
				scope: 'collaborators:read',
				company_id: '602e441f3e724b4d74a9cc87',
				token_type: 'bearer',
			}),
		);
		await expect(identifyCompany('mock-payfit-access-token')).resolves.toEqual({
			linkType: 'company_id',
			externalId: '602e441f3e724b4d74a9cc87',
		});
		expect(fetch).toHaveBeenLastCalledWith(
			'https://oauth.payfit.com/introspect',
			expect.objectContaining({
				method: 'POST',
				body: '{"token":"mock-payfit-access-token"}',
				headers: {
					'Content-Type': 'application/json',
					Authorization: 'Bearer mock-payfit-access-token',
				},
			}),
		);
	});

	it('only invokes before hooks for deliveries signed for the selected company', async () => {
		const testDb = createTestDatabase();
		const before = jest.fn((ctx: PayfitContext, args: WebhookRequest) => ({
			ctx,
			args,
			continue: true as const,
		}));
		try {
			await createIntegrationAndAccount(testDb.db, 'payfit', 'harbor');
			const now = new Date();
			await testDb.db
				.insertInto('corsair_accounts')
				.values({
					id: 'payfit-account-northside',
					created_at: now,
					updated_at: now,
					tenant_id: 'northside',
					integration_id: 'payfit-integration',
					config: {},
					dek: undefined,
				} as never)
				.execute();
			const corsair = createCorsair({
				plugins: [
					payfit({ webhookHooks: { integration: { activated: { before } } } }),
				],
				database: testDb.db,
				kek: '0123456789abcdef0123456789abcdef',
				multiTenancy: true,
			});
			await corsair.keys.payfit.issue_new_dek();
			const sample = examples[0];
			if (!sample) throw new Error('Missing PayFit published fixture');
			for (const [tenant, company, secret] of [
				['harbor', sample.data.companyId, 'mock harbor signing key'],
				['northside', '602e441f3e724b4d74a9cc88', 'mock northside signing key'],
			] as const) {
				const keys = corsair.withTenant(tenant).payfit.keys;
				await keys.issue_new_dek();
				await keys.set_company_id(company);
				const encoded = `whsec_${Buffer.from(secret).toString('base64')}`;
				await keys.set_webhook_signature(encoded);
				const raw = JSON.stringify({
					...sample,
					data: { ...sample.data, companyId: company },
				});
				await expect(
					processWebhook(corsair, headers(encoded, raw), raw),
				).resolves.toMatchObject({ response: { success: true } });
			}
			const raw = JSON.stringify(sample);
			const wrong = `whsec_${Buffer.from('mock northside signing key').toString('base64')}`;
			expect(before).toHaveBeenCalledTimes(2);
			await expect(
				processWebhook(corsair, headers(wrong, raw), raw),
			).resolves.toMatchObject({
				response: { success: false, statusCode: 401 },
			});
			expect(before).toHaveBeenCalledTimes(2);
		} finally {
			testDb.cleanup();
		}
	});
});
