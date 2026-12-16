import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { certn, certnWebhookChallenge } from './index';
import { certnWebhookSchemas, verifyCertnWebhook } from './webhooks';
import examples from './webhooks/examples.json';

const sign = (body: string, key: string) => ({
	'X-Signature': createHmac('sha256', key).update(body).digest('hex'),
});
const route = (tenantId: string) => ({ certn: 'events', tenantId });

it('validates the documented GET challenge response', async () => {
	const response = certnWebhookChallenge('fixture-challenge');
	expect(response.status).toBe(200);
	expect(response.headers.get('content-type')).toBe('text/plain');
	expect(response.headers.get('x-content-type-options')).toBe('nosniff');
	expect(await response.text()).toBe('fixture-challenge');
});

it('parses the published event bodies', () => {
	expect(examples).toHaveLength(4);
	for (const example of examples) {
		expect(
			certnWebhookSchemas['events.receive'].payload.safeParse(example).success,
		).toBe(true);
	}
});

it('verifies the exact bytes against a fixed HMAC test vector', () => {
	const body = '{"event_type":"CASE_STATUS_CHANGED"}';
	const key = 'mock-certn-hmac-test-vector';
	const digest =
		'62e487b919385ded52d777301e00fa660f8de56e88bd83f61e00dc83081a313c';
	expect(verifyCertnWebhook(body, digest, key)).toBe(true);
	expect(verifyCertnWebhook(`${body}\n`, digest, key)).toBe(false);
	expect(verifyCertnWebhook(body, `${digest} `, key)).toBe(false);
});

it('runs the real key builder and restricts each signing key to its connection', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'certn', 'default');
		const delivered = jest.fn();
		const corsair = createCorsair({
			plugins: [
				certn({
					webhookSecret: 'mock-default-option',
					webhookHooks: {
						events: {
							receive: {
								after: async (ctx, data) => {
									delivered(ctx.tenantId, data.data);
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
		const payload = {
			...examples[0],
			invite_link: 'https://example.com/private',
		};
		const body = JSON.stringify(payload, null, 2);
		await expect(
			processWebhook(
				corsair,
				sign(body, 'mock-default-option'),
				body,
				route('default'),
			),
		).resolves.toMatchObject({
			action: 'events.receive',
			response: { success: true },
		});
		await expect(
			processWebhook(
				corsair,
				sign(body, 'mock-default-option'),
				body,
				route('other'),
			),
		).resolves.toMatchObject({ response: { success: false, statusCode: 403 } });
		for (const tenant of ['default', 'other']) {
			const keys = corsair.withTenant(tenant).certn.keys;
			await keys.issue_new_dek();
			await keys.set_webhook_signature(`mock-${tenant}-stored`);
			await expect(
				processWebhook(
					corsair,
					sign(body, `mock-${tenant}-stored`),
					body,
					route(tenant),
				),
			).resolves.toMatchObject({
				action: 'events.receive',
				response: { success: true },
			});
			expect(delivered).toHaveBeenLastCalledWith(tenant, examples[0]);
		}
		await expect(
			processWebhook(
				corsair,
				sign(body, 'mock-default-option'),
				body,
				route('default'),
			),
		).resolves.toMatchObject({ response: { success: false, statusCode: 403 } });
		await expect(
			processWebhook(
				corsair,
				sign(body, 'mock-default-stored'),
				body,
				route('other'),
			),
		).resolves.toMatchObject({ response: { success: false, statusCode: 403 } });
		await expect(
			processWebhook(
				corsair,
				sign(body, 'mock-other-stored'),
				body + '\n',
				route('other'),
			),
		).resolves.toMatchObject({ response: { success: false, statusCode: 403 } });
		expect(delivered).toHaveBeenCalledTimes(3);
	} finally {
		db.cleanup();
	}
});
