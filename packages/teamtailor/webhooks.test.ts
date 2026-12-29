import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { teamtailor } from './index';

const { db, cleanup } = createTestDatabase();
const plugin = teamtailor({ key: 'configured', region: 'eu' });
const client = createCorsair({
	plugins: [plugin],
	database: db,
	multiTenancy: true,
	kek: Buffer.alloc(32, 7).toString('base64'),
});
const tenantId = 'alpha';
const account = client.withTenant(tenantId).teamtailor;
const handler = account.webhooks.events.companyEvent.handler;
const data = { payload: { event_name: 'job.update', data: { id: '2' } } };
const payload = { ...data, private: 'private', hubVerified: true };
const rawBody = JSON.stringify(payload, null, 2);
const secret = 'fixture-account-signing-key';
function sign(body: string, timestamp = String(Math.floor(Date.now() / 1000))) {
	return {
		'tt-signature': Buffer.from(
			't=' +
				timestamp +
				',v2=' +
				createHmac('sha256', secret)
					.update(timestamp + '.' + body)
					.digest('hex'),
		).toString('base64'),
	};
}
const headers = sign(rawBody);
const request = { payload, rawBody, headers, query: { tenantId } };
beforeAll(async () => {
	await createIntegrationAndAccount(db, 'teamtailor', tenantId);
	await db
		.insertInto('corsair_accounts')
		.values({
			id: 'teamtailor-beta',
			tenant_id: 'beta',
			integration_id: 'teamtailor-integration',
			created_at: new Date(),
			updated_at: new Date(),
			config: {},
			dek: undefined,
		} as never)
		.execute();
	await account.keys.issue_new_dek();
	await account.keys.set_webhook_secret(secret);
	await client.withTenant('beta').teamtailor.keys.issue_new_dek();
});
afterAll(cleanup);

it('dispatches the signed raw bytes and exposes only the verified fields', async () => {
	await expect(
		processWebhook(client, headers, rawBody, { tenantId }),
	).resolves.toMatchObject({
		action: 'events.companyEvent',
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
				'tt-signature': [headers['tt-signature'], headers['tt-signature']],
			},
		},
		{ headers: { ...headers, 'TT-SIGNATURE': headers['tt-signature'] } },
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
		.teamtailor.keys.set_webhook_secret('different-account-secret');
	await expect(send()).resolves.toMatchObject({ response: { success: false } });
	await expect(
		processWebhook(
			client,
			headers,
			rawBody,
			{ tenantId },
			{ accountId: 'teamtailor-beta', accountRequired: true },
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
			{ plugin: 'teamtailor', hubVerified: true },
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
it('projects the distinct audit event envelope', async () => {
	const audit = { payload: { event_name: 'audit_event.create', id: 143 } };
	const body = JSON.stringify({
		payload: { ...audit.payload, actor_label: 'private' },
	});
	await expect(
		handler({ ...request, rawBody: body, headers: sign(body) }),
	).resolves.toEqual({ success: true, data: audit });
});
