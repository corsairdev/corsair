import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { templatefox } from './index';

const { db, cleanup } = createTestDatabase();
const plugin = templatefox({ key: 'configured' });
const client = createCorsair({
	plugins: [plugin],
	database: db,
	multiTenancy: true,
	kek: Buffer.alloc(32, 7).toString('base64'),
});
const tenantId = 'alpha';
const account = client.withTenant(tenantId).templatefox;
const handler = account.webhooks.events.jobResolved.handler;
const data = {
	event: 'pdf.completed',
	status: 'completed',
	job_id: '550e8400-e29b-41d4-a716-446655440000',
};
const payload = {
	...data,
	result: { url: 'https://example.org/private' },
	hubVerified: true,
};
const rawBody = JSON.stringify(payload, null, 2);
const secret = 'fixture-account-signing-key';
function sign(body: string, timestamp = String(Math.floor(Date.now() / 1000))) {
	return {
		'x-templatefox-timestamp': timestamp,
		'x-templatefox-signature':
			'sha256=' +
			createHmac('sha256', secret)
				.update(timestamp + '.' + body)
				.digest('hex'),
	};
}
const headers = sign(rawBody);
const request = { payload, rawBody, headers, query: { tenantId } };
beforeAll(async () => {
	await createIntegrationAndAccount(db, 'templatefox', tenantId);
	await db
		.insertInto('corsair_accounts')
		.values({
			id: 'templatefox-beta',
			tenant_id: 'beta',
			integration_id: 'templatefox-integration',
			created_at: new Date(),
			updated_at: new Date(),
			config: {},
			dek: undefined,
		} as never)
		.execute();
	await account.keys.issue_new_dek();
	await account.keys.set_webhook_secret(secret);
	await client.withTenant('beta').templatefox.keys.issue_new_dek();
});
afterAll(cleanup);

it('dispatches the signed raw bytes and exposes only the verified fields', async () => {
	await expect(
		processWebhook(client, headers, rawBody, { tenantId }),
	).resolves.toMatchObject({
		action: 'events.jobResolved',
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
				'x-templatefox-signature': [
					headers['x-templatefox-signature'],
					headers['x-templatefox-signature'],
				],
			},
		},
		{
			headers: {
				...headers,
				'X-TEMPLATEFOX-SIGNATURE': headers['x-templatefox-signature'],
			},
		},
		{ rawBody: undefined },
		{ query: {} },
		{ query: { tenantId: 'other' } },
		{ headers: sign(rawBody, '1000000000') },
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
		.templatefox.keys.set_webhook_secret('different-account-secret');
	await expect(send()).resolves.toMatchObject({ response: { success: false } });
	await expect(
		processWebhook(
			client,
			headers,
			rawBody,
			{ tenantId },
			{ accountId: 'templatefox-beta', accountRequired: true },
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
			{ plugin: 'templatefox', hubVerified: true },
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
it('accepts failed jobs but rejects inconsistent status', async () => {
	const failed = { ...data, event: 'pdf.failed', status: 'failed' };
	const body = JSON.stringify({ ...failed, error: { message: 'private' } });
	await expect(
		handler({ ...request, headers: sign(body), rawBody: body }),
	).resolves.toEqual({ success: true, data: failed });
	await expect(
		handler({
			...request,
			hubVerified: true,
			payload: { ...failed, status: 'completed' },
		}),
	).resolves.toMatchObject({ success: false });
});
