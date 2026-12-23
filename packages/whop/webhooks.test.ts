import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { whop } from './index';

const webhookSecret = 'ws_0123456789abcdef';
const accountId = 'biz_Example';
const id = 'msg_Test';
const example = {
	id,
	type: 'payment.succeeded',
	api_version: 'v1',
	api_version_date: '2026-12-09-3',
	timestamp: '2026-12-11T09:00:00Z',
	data: { id: 'pay_1', status: 'paid', client_secret: 'test-private' },
};
function headers(
	raw: string,
	secret = webhookSecret,
	ts = Math.floor(Date.now() / 1000),
) {
	const mac = createHmac('sha256', secret)
		.update(`${id}.${ts}.${raw}`)
		.digest('base64');
	return {
		'webhook-id': id,
		'webhook-timestamp': String(ts),
		'webhook-signature': `v1,${mac}`,
	};
}
it('accepts the current and older signed account envelopes and masks their credentials', async () => {
	const c = createCorsair({ plugins: [whop({ accountId, webhookSecret })] });
	const event = { ...example, account_id: accountId };
	const raw = JSON.stringify(event, null, 2);
	const req = { payload: event, rawBody: raw, headers: headers(raw) };
	await expect(
		c.whop.webhooks.payments.succeeded.handler(req),
	).resolves.toMatchObject({
		success: true,
		data: { data: { id: 'pay_1', status: 'paid' } },
	});
	const result = await c.whop.webhooks.payments.succeeded.handler(req);
	expect(result.data).not.toHaveProperty('data.client_secret');
	const older = JSON.stringify({
		...example,
		api_version_date: null,
		company_id: accountId,
	});
	await expect(processWebhook(c, headers(older), older)).resolves.toMatchObject(
		{ action: 'payments.succeeded', response: { success: true } },
	);
});
it('accepts a signed delivery with a read-only ID and scrubs its mutable data', async () => {
	const c = createCorsair({ plugins: [whop({ accountId, webhookSecret })] });
	const event = { ...example, account_id: accountId };
	Object.defineProperty(event, 'id', {
		value: id,
		configurable: false,
		writable: false,
	});
	const raw = JSON.stringify(event);
	await expect(processWebhook(c, headers(raw), event)).resolves.toMatchObject({
		response: { success: true },
		body: { data: { id: 'pay_1', status: 'paid' } },
	});
	expect(event.data).not.toHaveProperty('client_secret');
});
it.each(['api_key', 'oauth_2', 'managed'] as const)(
	'%s verifies signed events and refuses missing, forged and stale signatures',
	async (authType) => {
		const c = createCorsair({
			plugins: [whop({ authType, accountId, webhookSecret })],
		});
		const payload = { ...example, account_id: accountId };
		const rawBody = JSON.stringify(payload);
		const handler = c.whop.webhooks.payments.succeeded.handler;
		await expect(
			handler({ payload, rawBody, headers: {} }),
		).resolves.toMatchObject({ success: false, statusCode: 401 });
		await expect(
			handler({ payload, rawBody, headers: headers(rawBody) }),
		).resolves.toMatchObject({ success: true });
		const raw = JSON.stringify({ ...example, account_id: accountId });
		await expect(
			processWebhook(c, headers(raw), raw.replace('paid', 'refund')),
		).resolves.toMatchObject({ response: { statusCode: 401 } });
		for (const moment of [-301, 301]) {
			const ts = Math.floor(Date.now() / 1000) + moment;
			await expect(
				processWebhook(c, headers(raw, webhookSecret, ts), raw),
			).resolves.toMatchObject({ response: { statusCode: 401 } });
		}
	},
);
it('routes events to the matching encrypted account credential', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'whop', 'member');
		const c = createCorsair({
			plugins: [whop({ accountId: 'biz_Other', webhookSecret: 'ws_Other' })],
			database: db.db,
			multiTenancy: true,
			kek: '0123456789abcdef0123456789abcdef',
		});
		const { keys } = c.withTenant('member').whop;
		await keys.issue_new_dek();
		await keys.set_whop_account_id(accountId);
		await keys.set_whop_webhook_secret(webhookSecret);
		await keys.set_whop_environment('sandbox');
		await keys.set_api_key('tenant-key');
		const raw = JSON.stringify({ ...example, account_id: accountId });
		await expect(processWebhook(c, headers(raw), raw)).resolves.toMatchObject({
			response: { success: true },
		});
		await expect(
			processWebhook(c, headers(raw, 'ws_Other'), raw),
		).resolves.toMatchObject({ response: { statusCode: 401 } });
		const unknown = JSON.stringify({ ...example, account_id: 'biz_Unknown' });
		await expect(
			processWebhook(c, headers(unknown, 'ws_Other'), unknown),
		).resolves.toMatchObject({ response: { success: false } });
		jest
			.mocked(fetch)
			.mockResolvedValueOnce(Response.json({ id: 'prod_1', title: 'Example' }));
		await expect(
			c.withTenant('member').whop.api.products.get({ id: 'prod_1' }),
		).resolves.toHaveProperty('id');
		expect(String(jest.mocked(fetch).mock.lastCall?.[0])).toContain(
			'https://sandbox-api.whop.com/',
		);
		expect(
			new Headers(jest.mocked(fetch).mock.lastCall?.[1]?.headers).get(
				'Authorization',
			),
		).toBe('Bearer tenant-key');
	} finally {
		await db.cleanup();
	}
});

it('returns a sanitized signed event body from processWebhook', async () => {
	const c = createCorsair({ plugins: [whop({ accountId, webhookSecret })] });
	const raw = JSON.stringify({
		...example,
		account_id: accountId,
		data: {
			id: 'pay_1',
			client_secret: 'test-secret',
			customer_email: 'buyer@example.com',
			customer_phone: '+12015550011',
			status: 'paid',
		},
	});
	const result = await processWebhook(c, headers(raw), raw);
	expect(result.response).toMatchObject({ success: true });
	expect(result.body).toHaveProperty('data', { id: 'pay_1', status: 'paid' });
});

it('filters invoice recipient and signer emails from a signed callback', async () => {
	const c = createCorsair({ plugins: [whop({ accountId, webhookSecret })] });
	const raw = JSON.stringify({
		...example,
		type: 'invoice.created',
		account_id: accountId,
		data: {
			id: 'inv_1',
			recipient_emails: ['recipient@example.test'],
			signer_email: 'signer@example.test',
			status: 'draft',
		},
	});
	const result = await processWebhook(c, headers(raw), raw);
	expect(result.response).toMatchObject({ success: true });
	expect(result.body).toHaveProperty('data', { id: 'inv_1', status: 'draft' });
});
