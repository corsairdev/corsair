import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { maxio } from './index';
import { verifyMaxioSignature } from './webhooks';

const standard = {
	event: 'signup_success',
	id: 762992,
	payload: {
		site: { id: 60050, subdomain: 'chargify-sandbox-141' },
		subscription: { id: 42, product: { name: 'Basic' } },
	},
};
const secretA = 'mock-maxio-first-site';
const secretB = 'mock-maxio-second-site';

function signed(body: string, secret: string) {
	return {
		'X-Chargify-Webhook-Signature-Hmac-Sha-256': createHmac('sha256', secret)
			.update(body)
			.digest('hex'),
	};
}

it('matches the published HMAC test vector over the raw body', () => {
	expect(
		verifyMaxioSignature(
			'payload[chargify]=testing&event=test',
			'19826d51b9f866b26eda1f154de192593360f8d0bcb63df8a28540a5dcf733f1',
			'123',
		),
	).toBe(true);
});

it('routes JSON notifications through the key builder for the site in the body', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'maxio', 'billing-a');
		const now = new Date();
		await db.db
			.insertInto('corsair_accounts')
			.values({
				id: 'maxio-account-b',
				tenant_id: 'billing-b',
				integration_id: 'maxio-integration',
				config: {},
				created_at: now,
				updated_at: now,
			})
			.execute();
		const c = createCorsair({
			plugins: [maxio()],
			database: db.db,
			multiTenancy: true,
			kek: '0123456789abcdef0123456789abcdef',
		});
		for (const [tenant, site, secret] of [
			['billing-a', 'chargify-sandbox-141', secretA],
			['billing-b', 'acme', secretB],
		] as const) {
			const { keys } = c.withTenant(tenant).maxio;
			await keys.issue_new_dek();
			await keys.set_site(site);
			await keys.set_webhook_signature(secret);
			const body = JSON.stringify({
				...standard,
				payload: {
					...standard.payload,
					site: { ...standard.payload.site, subdomain: site },
				},
			});
			await expect(
				processWebhook(c, signed(body, secret), body),
			).resolves.toMatchObject({
				action: 'billing.signupSuccess',
				response: { success: true },
			});
		}
		const body = JSON.stringify(standard);
		await expect(
			processWebhook(c, signed(body, secretB), body),
		).resolves.toMatchObject({ response: { success: false, statusCode: 401 } });
	} finally {
		db.cleanup();
	}
});

it('supports a default self-hosted connection and a trusted Hub replay', async () => {
	const c = createCorsair({ plugins: [maxio({ webhookSecret: secretA })] });
	const body = JSON.stringify(standard);
	await expect(
		processWebhook(c, signed(body, secretA), body),
	).resolves.toMatchObject({
		action: 'billing.signupSuccess',
		response: { success: true },
	});
	await expect(
		processWebhook(c, {}, body, undefined, {
			plugin: 'maxio',
			hubVerified: true,
		}),
	).resolves.toMatchObject({
		action: 'billing.signupSuccess',
		response: { success: true },
	});
});

it('removes customer contact fields from signed webhook results', async () => {
	const c = createCorsair({ plugins: [maxio({ webhookSecret: secretA })] });
	const payload = {
		...standard,
		payload: {
			...standard.payload,
			customer: {
				id: 31,
				cc_emails: ['billing@example.test'],
				address_2: 'Unit 5',
				organization: 'Customer Name',
			},
		},
	};
	const body = JSON.stringify(payload);
	const result = await c.maxio.webhooks.billing.signupSuccess.handler({
		payload,
		rawBody: body,
		headers: signed(body, secretA),
	});
	expect(result).toMatchObject({
		success: true,
		data: { payload: { customer: { id: 31 } } },
	});
	expect(JSON.stringify(result.data)).not.toMatch(
		/cc_emails|address_2|organization/,
	);
});

it('routes catalog event aliases with a raw signature and no site payload', async () => {
	const c = createCorsair({
		plugins: [maxio({ site: 'example', webhookSecret: secretA })],
	});
	const body = JSON.stringify({
		event: 'allocation_change',
		id: 123,
		payload: { component: { id: 456 } },
	});
	await expect(
		processWebhook(c, signed(body, secretA), body),
	).resolves.toMatchObject({ response: { success: true } });
});
