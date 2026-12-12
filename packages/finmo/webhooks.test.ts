import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { finmo } from './index';
import { finmoTenantMatcher } from './webhooks';
import fixtures from './webhooks/fixtures.json';

const example = fixtures[0]!;
const header = (token: string) => ({ 'X-Security-Token': token });

it.each(fixtures)(
	'verifies the documented $event_name payload',
	async (body) => {
		const corsair = createCorsair({
			plugins: [
				finmo({
					webhookToken: 'mock-signing-token',
					webhookOrgId: body.org_id,
				}),
			],
		});
		const result = await processWebhook(
			corsair,
			header('mock-signing-token'),
			JSON.stringify(body),
		);
		expect(result.response).toMatchObject({ success: true });
	},
);

it('routes two organizations by org_id and refuses a token from the other tenant', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'finmo', 'org-a');
		const now = new Date();
		await db.db
			.insertInto('corsair_accounts')
			.values({
				id: 'finmo-org-b',
				tenant_id: 'org-b',
				integration_id: 'finmo-integration',
				config: {},
				created_at: now,
				updated_at: now,
			})
			.execute();
		const corsair = createCorsair({
			plugins: [
				finmo({
					webhookToken: 'mock-default-token',
					webhookOrgId: 'default-org',
				}),
			],
			database: db.db,
			multiTenancy: true,
			kek: '0123456789abcdef0123456789abcdef',
		});
		for (const tenant of ['org-a', 'org-b']) {
			const { keys } = corsair.withTenant(tenant).finmo;
			await keys.issue_new_dek();
			await keys.set_webhook_org_id(tenant);
			await keys.set_webhook_token(`token-${tenant}`);
			const raw = JSON.stringify({ ...example, org_id: tenant });
			expect(
				finmoTenantMatcher({
					headers: header(`token-${tenant}`),
					body: JSON.parse(raw),
				}),
			).toEqual({
				linkType: 'webhook_org_id',
				externalId: tenant,
			});
			await expect(
				processWebhook(corsair, header(`token-${tenant}`), raw),
			).resolves.toMatchObject({
				action: 'checkouts.created',
				response: { success: true },
			});
		}
		await expect(
			processWebhook(
				corsair,
				header('token-org-a'),
				JSON.stringify({ ...example, org_id: 'org-b' }),
			),
		).resolves.toMatchObject({ response: { statusCode: 401 } });
	} finally {
		db.cleanup();
	}
});

it('handles Hub retries after the security token header is removed', async () => {
	const corsair = createCorsair({ plugins: [finmo()] });
	const result = await processWebhook(
		corsair,
		{},
		JSON.stringify(example),
		undefined,
		{
			plugin: 'finmo',
			hubVerified: true,
		},
	);
	expect(result).toMatchObject({
		action: 'checkouts.created',
		response: { success: true },
	});
});

it('removes personal and secret fields from the result body without rewriting event IDs', async () => {
	const body = {
		...example,
		event_detail: {
			...example.event_detail,
			email: 'private@example.test',
			iban: 'test-bank-number',
		},
		headers: { 'x-security-token': 'mock-signing-token' },
	};
	const corsair = createCorsair({
		plugins: [
			finmo({
				webhookToken: 'mock-signing-token',
				webhookOrgId: example.org_id,
			}),
		],
	});
	const result = await processWebhook(
		corsair,
		header('mock-signing-token'),
		JSON.stringify(body),
	);
	expect(result.response?.success).toBe(true);
	expect(result.body).not.toHaveProperty('event_detail.email');
	expect(result.body).not.toHaveProperty('event_detail.iban');
	expect(result.body).not.toHaveProperty('headers');
	expect(result.body).toHaveProperty('event_id', example.event_id);
});

it('checks the Finmo token and organization before invoking a caller hook', async () => {
	const before = jest.fn().mockImplementation((ctx, args) => ({ ctx, args }));
	const corsair = createCorsair({
		plugins: [
			finmo({
				webhookToken: 'mock-signing-token',
				webhookOrgId: example.org_id,
				webhookHooks: { checkouts: { created: { before } } },
			}),
		],
	});
	const wrong = JSON.stringify({ ...example, org_id: 'mock-other-org' });
	await expect(
		processWebhook(corsair, header('mock-signing-token'), wrong),
	).resolves.toMatchObject({ response: { statusCode: 403 } });
	expect(before).not.toHaveBeenCalled();
	await expect(
		processWebhook(
			corsair,
			header('mock-signing-token'),
			JSON.stringify(example),
		),
	).resolves.toMatchObject({ response: { success: true } });
	expect(before).toHaveBeenCalledTimes(1);
});
