import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { justworks } from './index';
import examples from './webhook-examples.json';

function sign(raw: string, secret: string) {
	const timestamp = String(Math.floor(Date.now() / 1000));
	return {
		'X-Justworks-Webhook-Signature-Timestamp': timestamp,
		'X-Justworks-Webhook-Signature': createHmac('sha256', secret)
			.update(`${timestamp}.${raw}`)
			.digest('hex'),
	};
}

it.each(examples)(
	'accepts the documented $event_type envelope on verified retry',
	async (body) => {
		const corsair = createCorsair({ plugins: [justworks()] });
		await expect(
			processWebhook(corsair, {}, body, undefined, {
				plugin: 'justworks',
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
		await createIntegrationAndAccount(db.db, 'justworks', 'harbor');
		const now = new Date();
		await db.db
			.insertInto('corsair_accounts')
			.values({
				id: 'justworks-account-northside',
				created_at: now,
				updated_at: now,
				tenant_id: 'northside',
				integration_id: 'justworks-integration',
				config: {},
				dek: undefined,
			} as never)
			.execute();
		const corsair = createCorsair({
			plugins: [justworks()],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
			multiTenancy: true,
		});
		await corsair.keys.justworks.issue_new_dek();
		for (const tenant of ['harbor', 'northside']) {
			const keys = corsair.withTenant(tenant).justworks.keys;
			await keys.issue_new_dek();
			await keys.set_company_id(`org-${tenant}`);
			await keys.set_previous_webhook_signature(`old ${tenant} signing secret`);
			await keys.set_webhook_signature(`mock ${tenant} signing secret`);
		}
		const sample = examples[0];
		if (!sample) throw new Error('Missing Justworks event fixture');
		const raw = JSON.stringify(
			{
				...sample,
				data: {
					company_id: 'org-harbor',
					account_number: '000001234',
					employee_id: 'employee-1',
				},
			},
			null,
			2,
		);
		const headers = sign(raw, 'old harbor signing secret');
		headers['X-Justworks-Webhook-Signature'] =
			`${'a'.repeat(64)}, ${headers['X-Justworks-Webhook-Signature']}`;
		await expect(
			processWebhook(corsair, headers, raw, { tenantId: 'harbor' }),
		).resolves.toMatchObject({
			response: {
				success: true,
			},
		});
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

it('delivers member IDs and omits names and addresses from the after hook', async () => {
	const after = jest.fn();
	const corsair = createCorsair({
		plugins: [justworks({ webhookHooks: { events: { received: { after } } } })],
	});
	const example = examples.find(
		(row) => row.event_type === 'member.profile.updated',
	);
	if (!example) throw new Error('Missing member update example');
	await processWebhook(
		corsair,
		{},
		{
			...example,
			data: {
				member: {
					member_id: 'member_01j6ffn569w683aptpakmzjya1',
					name: { given_name: 'Example First' },
					addresses: [{ line1: 'Example Private Street' }],
					account_number: '00000001',
				},
			},
		},
		undefined,
		{ plugin: 'justworks', hubVerified: true },
	);
	const result = after.mock.calls[0]?.[1];
	expect(result).toMatchObject({
		data: {
			data: { member: { member_id: 'member_01j6ffn569w683aptpakmzjya1' } },
		},
	});
	expect(JSON.stringify(result)).not.toMatch(
		/Example First|Example Private Street|00000001/,
	);
});
