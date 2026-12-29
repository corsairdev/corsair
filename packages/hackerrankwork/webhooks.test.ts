import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { hackerrankwork } from './index';

const report = {
	full_name: 'Fixture Candidate',
	email: 'candidate@example.com',
	result: { contact: 'Send to candidate@example.com', candidate_id: 123 },
	status: 7,
	score: 42,
	invite_link: 'https://example.com/mock-invite',
};
const query = (tenantId: string) => ({
	tenantId,
	hackerrankwork: 'assessment',
});
const headers = (key: string) => ({ Authorization: `Bearer ${key}` });

it('authenticates callbacks with the saved token for the named tenant', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'hackerrankwork', 'default');
		const observed = jest.fn();
		const corsair = createCorsair({
			plugins: [
				hackerrankwork({
					webhookSecret: 'mock-default-option',
					webhookHooks: {
						assessmentResults: {
							receive: {
								after: async (ctx, result) => {
									observed(ctx.tenantId, result.data);
								},
							},
						},
					},
				}),
			],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
			multiTenancy: true,
		});
		await expect(
			processWebhook(
				corsair,
				headers('mock-default-option'),
				report,
				query('default'),
			),
		).resolves.toMatchObject({
			action: 'assessmentResults.receive',
			response: { success: true },
		});
		await expect(
			processWebhook(
				corsair,
				headers('mock-default-option'),
				report,
				query('other'),
			),
		).resolves.toMatchObject({ response: { success: false, statusCode: 403 } });
		for (const tenant of ['default', 'other']) {
			const keys = corsair.withTenant(tenant).hackerrankwork.keys;
			await keys.issue_new_dek();
			await keys.set_webhook_signature(`mock-${tenant}-saved`);
			await expect(
				processWebhook(
					corsair,
					headers(`mock-${tenant}-saved`),
					JSON.stringify(report),
					query(tenant),
				),
			).resolves.toMatchObject({ response: { success: true } });
			expect(observed).toHaveBeenLastCalledWith(tenant, {
				result: { contact: 'Send to [REDACTED]', candidate_id: 123 },
				score: 42,
				status: 7,
			});
		}
		await expect(
			processWebhook(
				corsair,
				headers('mock-default-option'),
				report,
				query('default'),
			),
		).resolves.toMatchObject({ response: { success: false, statusCode: 403 } });
		await expect(
			processWebhook(
				corsair,
				headers('mock-default-saved'),
				report,
				query('other'),
			),
		).resolves.toMatchObject({ response: { success: false, statusCode: 403 } });
		await expect(
			processWebhook(
				corsair,
				headers('mock-other-saved plus extra'),
				report,
				query('other'),
			),
		).resolves.toMatchObject({ response: { success: false, statusCode: 403 } });
		await processWebhook(
			corsair,
			headers('mock-other-saved'),
			report,
			query('other'),
		);
		expect(observed).toHaveBeenCalledTimes(4);
	} finally {
		db.cleanup();
	}
});
