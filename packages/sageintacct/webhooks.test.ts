// Sage Intacct outbound webhooks ("Outbound webhooks"): a Platform trigger with webhook delivery
// posts its body with X-ClientContext (base64 JSON context) and X-IA-Sage-Signature (an HS256
// JWT signed with the app's client secret: iss "Sage Intacct", exp, payload_signature = SHA-256
// hex of the body). The JWTs below are built here the way the page describes them.
import { createHash, createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import type { SageIntacctContext } from './index';
import { sageintacct } from './index';
import {
	isSageIntacctDelivery,
	matchSageIntacctTenant,
	sageintacctWebhooksNested,
	signatureJwt,
	verifySageIntacctWebhook,
} from './webhooks';

const SECRET = 'a55a58f1aeaf09116cbe1bf28025c183e778268c';
const BODY = JSON.stringify({
	vendorId: 'GK183',
	name: 'Gardener Supplies',
	status: 'active',
});
const CONTEXT = {
	COMPANY: 199056,
	ENTITY: false,
	USER: '9',
	OBJECTNAME: 'VENDOR',
	RESTOBJECTNAME: 'accounts-payable/vendor',
	DOCTYPE: '',
	ID: {},
	VID: 'GK183',
	EVENT: 'after_create',
	EVENTNAME: 'After create or update',
};

const base64url = (value: unknown) =>
	Buffer.from(JSON.stringify(value)).toString('base64url');

function jwt(
	secret: string,
	body: string,
	claims: Record<string, unknown> = {},
): string {
	const now = Date.now();
	const head = base64url({ alg: 'HS256', typ: 'JWT' });
	const payload = base64url({
		iat: now,
		exp: now + 3_600_000,
		iss: 'Sage Intacct',
		tenant_id: 'b5974b6c5d6f2f1edb84.app.sage.com',
		payload_signature: createHash('sha256').update(body).digest('hex'),
		payload_signature_alg: 'SHA-256',
		...claims,
	});
	const signature = createHmac('sha256', secret)
		.update(`${head}.${payload}`)
		.digest('base64url');
	return `${head}.${payload}.${signature}`;
}

function headers(
	token: string,
	context: Record<string, unknown> = CONTEXT,
): Record<string, string> {
	return {
		'content-type': 'application/json',
		'x-clientcontext': Buffer.from(JSON.stringify(context)).toString('base64'),
		'x-ia-sage-signature': token,
		'idempotency-key': '7d6c1f0e-2a3b-4c5d-8e9f-0a1b2c3d4e5f',
	};
}

/** The default tenant's handler context: its webhook key and its own company number. */
function ctx(key: string, companyKey = '199056'): SageIntacctContext {
	return {
		key,
		tenantId: 'default',
		options: { companyKey },
	} as unknown as SageIntacctContext;
}

describe('verification', () => {
	it('accepts a delivery signed with the client secret, and returns its context and body', async () => {
		const result = await sageintacctWebhooksNested.triggers.fired.handler(
			ctx(SECRET),
			{
				payload: JSON.parse(BODY),
				rawBody: BODY,
				headers: headers(jwt(SECRET, BODY)),
			} as never,
		);
		expect(result).toEqual({
			success: true,
			data: {
				event: 'after_create',
				eventName: 'After create or update',
				object: 'VENDOR',
				restObject: 'accounts-payable/vendor',
				recordId: 'GK183',
				company: '199056',
				user: '9',
				idempotencyKey: '7d6c1f0e-2a3b-4c5d-8e9f-0a1b2c3d4e5f',
				payload: {
					vendorId: 'GK183',
					name: 'Gardener Supplies',
					status: 'active',
				},
			},
		});
	});

	it('refuses another secret, a changed body, an expired JWT, another issuer and a missing signature', () => {
		const good = jwt(SECRET, BODY);
		expect(
			verifySageIntacctWebhook(
				{ headers: headers(good), rawBody: BODY },
				SECRET,
			),
		).toBe(true);
		expect(
			verifySageIntacctWebhook(
				{ headers: headers(good), rawBody: BODY },
				'another-secret',
			),
		).toBe(false);
		expect(
			verifySageIntacctWebhook(
				{ headers: headers(good), rawBody: BODY.replace('active', 'inactive') },
				SECRET,
			),
		).toBe(false);
		expect(
			verifySageIntacctWebhook(
				{
					headers: headers(jwt(SECRET, BODY, { exp: Date.now() - 1000 })),
					rawBody: BODY,
				},
				SECRET,
			),
		).toBe(false);
		expect(
			verifySageIntacctWebhook(
				{
					headers: headers(jwt(SECRET, BODY, { iss: 'Someone else' })),
					rawBody: BODY,
				},
				SECRET,
			),
		).toBe(false);
		expect(
			verifySageIntacctWebhook({ headers: {}, rawBody: BODY }, SECRET),
		).toBe(false);
		expect(
			verifySageIntacctWebhook({ headers: headers(good), rawBody: BODY }, ''),
		).toBe(false);
	});

	it('refuses a JWT whose header names another algorithm, even when signed with the secret', () => {
		const [, payload] = jwt(SECRET, BODY).split('.') as [string, string];
		for (const alg of ['none', 'HS512']) {
			const head = base64url({ alg, typ: 'JWT' });
			const signature = createHmac('sha256', SECRET)
				.update(`${head}.${payload}`)
				.digest('base64url');
			expect(
				verifySageIntacctWebhook(
					{
						headers: headers(`${head}.${payload}.${signature}`),
						rawBody: BODY,
					},
					SECRET,
				),
			).toBe(false);
		}
	});

	it('finds the JWT inside a base64 context header too', () => {
		const token = jwt(SECRET, BODY);
		const wrapped = Buffer.from(
			JSON.stringify({ clientId: 'b5974b6c5d6f2f1edb84.app.sage.com', token }),
		).toString('base64');
		expect(signatureJwt(wrapped)).toBe(token);
		expect(
			verifySageIntacctWebhook(
				{ headers: headers(wrapped), rawBody: BODY },
				SECRET,
			),
		).toBe(true);
	});

	it('answers 401 for a delivery it cannot verify', async () => {
		await expect(
			sageintacctWebhooksNested.triggers.fired.handler(ctx(SECRET), {
				payload: JSON.parse(BODY),
				rawBody: BODY,
				headers: headers(jwt('another-secret', BODY)),
			} as never),
		).resolves.toMatchObject({ success: false, statusCode: 401 });
	});

	it('refuses a delivery for another company, or when the account names none (Y104)', async () => {
		const delivery = {
			payload: JSON.parse(BODY),
			rawBody: BODY,
			headers: headers(jwt(SECRET, BODY)),
		} as never;
		await expect(
			sageintacctWebhooksNested.triggers.fired.handler(
				ctx(SECRET, '45211969'),
				delivery,
			),
		).resolves.toMatchObject({ success: false, statusCode: 403 });
		await expect(
			sageintacctWebhooksNested.triggers.fired.handler(
				{ key: SECRET, tenantId: 'default', options: {} } as never,
				delivery,
			),
		).resolves.toMatchObject({ success: false, statusCode: 403 });
	});

	it('matches only deliveries with both Intacct headers, and routes by COMPANY', () => {
		const request = { headers: headers(jwt(SECRET, BODY)), body: BODY };
		expect(isSageIntacctDelivery(request as never)).toBe(true);
		expect(isSageIntacctDelivery({ headers: {}, body: BODY } as never)).toBe(
			false,
		);
		expect(matchSageIntacctTenant(request as never)).toEqual({
			linkType: 'company_key',
			externalId: '199056',
		});
	});
});

// Two companies on one endpoint (Y53): each account stores its client secret (webhook_signature)
// and company_key; processWebhook runs the plugin's real keyBuilder for the account COMPANY picks.
const KEK = '0123456789abcdef0123456789abcdef';
const TENANTS = {
	harbor: { secret: 'harbor-client-secret-5e1d9a7c3b28', company: 199056 },
	northside: {
		secret: 'northside-client-secret-2c6f0b84d7e1',
		company: 45211969,
	},
} as const;

async function twoTenants() {
	const testDb = createTestDatabase();
	await createIntegrationAndAccount(testDb.db, 'sageintacct', 'harbor');
	const now = new Date();
	await testDb.db
		.insertInto('corsair_accounts')
		.values({
			id: 'sageintacct-account-northside',
			created_at: now,
			updated_at: now,
			tenant_id: 'northside',
			integration_id: 'sageintacct-integration',
			config: {},
			dek: undefined,
		} as never)
		.execute();
	const corsair = createCorsair({
		plugins: [sageintacct()],
		database: testDb.db,
		kek: KEK,
		multiTenancy: true,
	});
	for (const [tenantId, tenant] of Object.entries(TENANTS)) {
		const scoped = corsair.withTenant(tenantId);
		await scoped.sageintacct.keys.issue_new_dek();
		await scoped.sageintacct.keys.set_webhook_signature(tenant.secret);
		await scoped.sageintacct.keys.set_company_key(String(tenant.company));
	}
	return { corsair, testDb };
}

describe('two companies on one endpoint', () => {
	it("routes each delivery by COMPANY and checks it with that account's secret", async () => {
		const { corsair, testDb } = await twoTenants();
		try {
			for (const tenant of Object.values(TENANTS)) {
				await expect(
					processWebhook(
						corsair,
						headers(jwt(tenant.secret, BODY), {
							...CONTEXT,
							COMPANY: tenant.company,
						}),
						BODY,
					),
				).resolves.toMatchObject({
					plugin: 'sageintacct',
					action: 'triggers.fired',
					response: { success: true },
				});
			}
		} finally {
			testDb.cleanup();
		}
	});

	it("refuses one company's delivery signed with the other company's secret", async () => {
		const { corsair, testDb } = await twoTenants();
		try {
			await expect(
				processWebhook(
					corsair,
					headers(jwt(TENANTS.northside.secret, BODY), {
						...CONTEXT,
						COMPANY: TENANTS.harbor.company,
					}),
					BODY,
				),
			).resolves.toMatchObject({
				plugin: 'sageintacct',
				response: { success: false, statusCode: 401 },
			});
		} finally {
			testDb.cleanup();
		}
	});
});
