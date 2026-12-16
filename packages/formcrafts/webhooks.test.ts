import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { formcrafts } from './index';

const { db, cleanup } = createTestDatabase();
const plugin = formcrafts({ key: 'configured' });
const client = createCorsair({
	plugins: [plugin],
	database: db,
	multiTenancy: true,
	kek: Buffer.alloc(32, 7).toString('base64'),
});
const tenantId = 'alpha';
const account = client.withTenant(tenantId).formcrafts;
const handler = account.webhooks.events.responseReceived.handler;
const data = {
	response_id: '1234',
	workspace_id: 'e132bf87',
	form_id: 'abcd1234',
	test: false,
};
const payload = { ...data, answers: ['private'], hubVerified: true };
const rawBody = JSON.stringify(payload, null, 2);
const secret = 'fixture-account-signing-key';
function sign(body: string) {
	return {
		'x-formcrafts-signature':
			'sha256=' + createHmac('sha256', secret).update(body).digest('base64'),
	};
}
const headers = sign(rawBody);
const request = { payload, rawBody, headers, query: { tenantId } };
beforeAll(async () => {
	await createIntegrationAndAccount(db, 'formcrafts', tenantId);
	await db
		.insertInto('corsair_accounts')
		.values({
			id: 'formcrafts-beta',
			tenant_id: 'beta',
			integration_id: 'formcrafts-integration',
			created_at: new Date(),
			updated_at: new Date(),
			config: {},
			dek: undefined,
		} as never)
		.execute();
	await account.keys.issue_new_dek();
	await account.keys.set_webhook_secret(secret);
	await client.withTenant('beta').formcrafts.keys.issue_new_dek();
});
afterAll(cleanup);

it('dispatches the signed raw bytes and exposes only the verified fields', async () => {
	await expect(
		processWebhook(client, headers, rawBody, { tenantId }),
	).resolves.toMatchObject({
		action: 'events.responseReceived',
		response: { success: true },
	});
	await expect(handler({ ...request, payload: {} })).resolves.toEqual({
		success: true,
		data,
	});
	await expect(
		processWebhook(client, headers, rawBody + ' ', { tenantId }),
	).resolves.toMatchObject({ response: { success: false, statusCode: 401 } });
});
it('rejects unsigned, ambiguous and unscoped deliveries', async () => {
	for (const invalid of [
		{ headers: { hubVerified: 'true' } },
		{
			headers: {
				...headers,
				'x-formcrafts-signature': [
					headers['x-formcrafts-signature'],
					headers['x-formcrafts-signature'],
				],
			},
		},
		{
			headers: {
				...headers,
				'X-FORMCRAFTS-SIGNATURE': headers['x-formcrafts-signature'],
			},
		},
		{ rawBody: undefined },
		{ query: {} },
		{ query: { tenantId: 'other' } },
	]) {
		await expect(handler({ ...request, ...invalid })).resolves.toMatchObject({
			success: false,
		});
	}
});
it('rejects missing and wrong account keys and cross-account routing', async () => {
	const send = () =>
		processWebhook(client, headers, rawBody, { tenantId: 'beta' });
	await expect(send()).resolves.toMatchObject({ response: { success: false } });
	await client
		.withTenant('beta')
		.formcrafts.keys.set_webhook_secret('different-account-secret');
	await expect(send()).resolves.toMatchObject({ response: { success: false } });
	await expect(
		processWebhook(
			client,
			headers,
			rawBody,
			{ tenantId },
			{ accountId: 'formcrafts-beta', accountRequired: true },
		),
	).resolves.toMatchObject({ response: { success: false } });
});
it('accepts scoped SDK verification without provider headers and still validates data', async () => {
	await expect(
		processWebhook(
			client,
			{},
			rawBody,
			{ tenantId: 'beta' },
			{ plugin: 'formcrafts', hubVerified: true },
		),
	).resolves.toMatchObject({ response: { success: true } });
	await expect(
		handler({ ...request, headers: {}, hubVerified: true, payload: {} }),
	).resolves.toMatchObject({ success: false });
	await expect(
		handler({
			...request,
			headers: {},
			hubVerified: true,
			query: { tenantId: 'beta' },
		}),
	).resolves.toMatchObject({ success: false });
});
it('never fills a webhook-only account with factory endpoint credentials', async () => {
	const build = plugin.keyBuilder;
	if (!build) throw new Error('No key builder');
	await expect(
		build(
			{
				tenantId: 'default',
				hasExplicitAccount: false,
				keys: { get_webhook_secret: async () => secret },
			} as unknown as Parameters<typeof build>[0],
			'endpoint',
		),
	).rejects.toBeInstanceOf(AuthMissingError);
});
