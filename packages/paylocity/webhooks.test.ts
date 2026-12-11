import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { paylocity } from './index';

const COMPANY = 'GC3456789';
const OTHER_COMPANY = 'GC9876543';
const auth = (password: string) => ({
	Authorization: `Basic ${Buffer.from(`webhook-user:${password}`).toString('base64')}`,
});

describe('Paylocity WebLink webhooks', () => {
	it.each([
		['employee.changed', { companyId: COMPANY, employeeId: '12345' }],
		[
			'employee.hired',
			{
				companyId: COMPANY,
				employeeId: '12345',
				employeeHireDate: '2015-10-14T00:00:00Z',
				employeeWorkEMailAddress: 'jdoe@work.com',
			},
		],
		[
			'employee.terminated',
			{
				companyId: COMPANY,
				employeeId: '12345',
				employeeTerminationDate: '2015-09-30T00:00:00Z',
			},
		],
		[
			'payroll.processed',
			{
				companyId: COMPANY,
				processId: 2022012701,
				checkDate: '2022-01-27',
				runId: 1,
				status: 'Processed',
			},
		],
		[
			'timeOff.approved',
			{
				companyId: COMPANY,
				employeeId: '12345',
				hoursPerDay: 8,
				timeOffStartDate: '2017-02-16T08:00:00-06:00',
			},
		],
	] as const)(
		'matches the documented %s payload on a Hub retry with credential headers removed',
		async (action, body) => {
			const corsair = createCorsair({ plugins: [paylocity()] });
			await expect(
				processWebhook(corsair, {}, body, undefined, {
					plugin: 'paylocity',
					hubVerified: true,
				}),
			).resolves.toMatchObject({
				plugin: 'paylocity',
				action,
				response: { success: true },
			});
		},
	);

	it('routes by stored company ID and verifies the selected tenant Basic password', async () => {
		const testDb = createTestDatabase();
		try {
			await createIntegrationAndAccount(testDb.db, 'paylocity', 'harbor');
			const now = new Date();
			await testDb.db
				.insertInto('corsair_accounts')
				.values({
					id: 'paylocity-account-northside',
					created_at: now,
					updated_at: now,
					tenant_id: 'northside',
					integration_id: 'paylocity-integration',
					config: {},
					dek: undefined,
				} as never)
				.execute();
			const seen: string[] = [];
			const corsair = createCorsair({
				plugins: [
					paylocity({
						webhookHooks: {
							employee: {
								changed: {
									after: async (ctx) => {
										seen.push(ctx.tenantId ?? 'default');
									},
								},
							},
						},
					}),
				],
				database: testDb.db,
				kek: '0123456789abcdef0123456789abcdef',
				multiTenancy: true,
			});
			await corsair.keys.paylocity.issue_new_dek();
			for (const [tenant, company, password] of [
				['harbor', COMPANY, 'harbor password'],
				['northside', OTHER_COMPANY, 'northside password'],
			] as const) {
				const keys = corsair.withTenant(tenant).paylocity.keys;
				await keys.issue_new_dek();
				await keys.set_company_id(company);
				await keys.set_webhook_username('webhook-user');
				await keys.set_webhook_signature(password);
				await expect(
					processWebhook(corsair, auth(password), {
						companyId: company,
						employeeId: '12345',
					}),
				).resolves.toMatchObject({ response: { success: true } });
			}
			await expect(
				processWebhook(corsair, auth('northside password'), {
					companyId: COMPANY,
					employeeId: '12345',
				}),
			).resolves.toMatchObject({
				response: { success: false, statusCode: 401 },
			});
			await expect(
				processWebhook(
					corsair,
					{},
					{ companyId: COMPANY, employeeId: '12345' },
					undefined,
					{ plugin: 'paylocity' },
				),
			).resolves.toMatchObject({
				response: { success: false, statusCode: 401 },
			});
			expect(seen).toEqual(['harbor', 'northside']);
		} finally {
			testDb.cleanup();
		}
	});
});
