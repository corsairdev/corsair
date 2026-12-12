import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { employmenthero } from './index';
import examples from './webhook-examples.json';

function sign(raw: string, secret: string) {
	const timestamp = String(Math.floor(Date.now() / 1000));
	return {
		'X-EmploymentHero-Timestamp': timestamp,
		'X-EmploymentHero-Signature': createHmac(
			'sha256',
			Buffer.from(secret, 'base64'),
		)
			.update(`${timestamp}.${raw}`)
			.digest('base64'),
	};
}

it.each(examples)(
	'accepts the documented $event envelope on verified retry',
	async (body) => {
		const corsair = createCorsair({ plugins: [employmenthero()] });
		await expect(
			processWebhook(corsair, {}, body, undefined, {
				plugin: 'employmenthero',
				hubVerified: true,
			}),
		).resolves.toMatchObject({
			action: 'events.received',
			response: { success: true },
		});
	},
);

it('checks the raw payload against the secret of the explicitly named tenant', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'employmenthero', 'harbor');
		const now = new Date();
		await db.db
			.insertInto('corsair_accounts')
			.values({
				id: 'employmenthero-account-northside',
				created_at: now,
				updated_at: now,
				tenant_id: 'northside',
				integration_id: 'employmenthero-integration',
				config: {},
				dek: undefined,
			} as never)
			.execute();
		const corsair = createCorsair({
			plugins: [employmenthero()],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
			multiTenancy: true,
		});
		await corsair.keys.employmenthero.issue_new_dek();
		for (const tenant of ['harbor', 'northside']) {
			const keys = corsair.withTenant(tenant).employmenthero.keys;
			await keys.issue_new_dek();
			await keys.set_organisation_id(`org-${tenant}`);
			await keys.set_webhook_signature(
				Buffer.from(`mock ${tenant} signing secret`).toString('base64'),
			);
		}
		const raw =
			'{"event":"bank_account_created", "data": {"organisation_id":"org-harbor","account_number":"000001234","employee_id":"employee-1"}}';
		const headers = sign(
			raw,
			Buffer.from('mock harbor signing secret').toString('base64'),
		);
		await expect(
			processWebhook(corsair, headers, raw, { tenantId: 'harbor' }),
		).resolves.toMatchObject({
			response: {
				success: true,
			},
		});
		const checked = await processWebhook(corsair, headers, raw, {
			tenantId: 'harbor',
		});
		expect(JSON.stringify(checked.response)).not.toContain('000001234');
		for (const [submitted, tenantId] of [
			[raw, 'northside'],
			[raw.replace('employee-1', 'employee-2'), 'harbor'],
			[raw, undefined],
		] as const) {
			const rejected = await processWebhook(corsair, headers, submitted, {
				tenantId,
			}).catch(() => undefined);
			expect(rejected?.response?.success).not.toBe(true);
		}
	} finally {
		db.cleanup();
	}
});

it('keeps resource IDs and removes personal fields from verified hook data', async () => {
	const after = jest.fn();
	const corsair = createCorsair({
		plugins: [
			employmenthero({ webhookHooks: { events: { received: { after } } } }),
		],
	});
	await processWebhook(
		corsair,
		{},
		{
			event: 'employee_created',
			data: {
				id: 'example-employee',
				first_name: 'Example First',
				last_name: 'Example Last',
				personal_mobile_number: '000000000',
				unique_taxpayer_reference: 'mock-private-utr',
			},
		},
		undefined,
		{ plugin: 'employmenthero', hubVerified: true },
	);
	expect(after.mock.calls[0]?.[1]).toMatchObject({
		data: { event: 'employee_created', data: { id: 'example-employee' } },
	});
	expect(JSON.stringify(after.mock.calls[0]?.[1])).not.toMatch(
		/Example First|Example Last|000000000|mock-private-utr/,
	);
});
