import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { clearCommercelayerTokens } from '../client';
import type { CommercelayerContext } from '../index';
import { commercelayer } from '../index';
import {
	COMMERCELAYER_WEBHOOK_EVENTS,
	commercelayerWebhookSchemas,
	commercelayerWebhooks,
	matchCommercelayerTenantWebhook,
	verifyCommercelayerSignature,
} from './index';

// Deliveries as docs.commercelayer.io/core/real-time-webhooks describes them: the resource as the
// Core API returns it, signed with the webhook's shared secret (base64 HMAC-SHA256 of the raw body
// in X-CommerceLayer-Signature), the topic in X-CommerceLayer-Topic. Build-only: illustrative ids.

const SECRET = 'a5f0c3d27b9e4f1c8d6a2b0e9f7c5d3a';
const ORG = 'WXlEOFrjnr';

function order(organization = ORG, extra: Record<string, unknown> = {}) {
	return {
		data: {
			id: 'ordAbCdEfG',
			type: 'orders',
			links: {
				self: 'https://trailhead.commercelayer.io/api/orders/ordAbCdEfG',
			},
			attributes: {
				number: '1001',
				status: 'placed',
				payment_status: 'authorized',
				customer_email: 'dana.reyes@trailhead-outfitters.com',
				...extra,
			},
			relationships: {},
			meta: { mode: 'test', organization_id: organization },
		},
		included: [
			{
				id: 'spAbCdEfGh',
				type: 'stripe_payments',
				attributes: { client_secret: 'pi_3Pz_secret_9Q2' },
			},
		],
	};
}

function signed(body: string, secret = SECRET) {
	return createHmac('sha256', secret).update(body).digest('base64');
}

function delivery(body: object, secret = SECRET, topic = 'orders.place') {
	const raw = JSON.stringify(body);
	return {
		headers: {
			'content-type': 'application/json',
			'x-commercelayer-signature': signed(raw, secret),
			'x-commercelayer-topic': topic,
		},
		body: raw,
	};
}

afterEach(() => {
	jest.restoreAllMocks();
	clearCommercelayerTokens();
});

describe('signature', () => {
	const raw = JSON.stringify(order());

	it('accepts the base64 HMAC-SHA256 of the raw body', () => {
		const request = {
			headers: { 'x-commercelayer-signature': signed(raw) },
			rawBody: raw,
			payload: {},
		};
		expect(verifyCommercelayerSignature(request as never, SECRET)).toBe(true);
		expect(verifyCommercelayerSignature(request as never, 'other')).toBe(false);
		expect(
			verifyCommercelayerSignature(
				{ ...request, rawBody: `${raw} ` } as never,
				SECRET,
			),
		).toBe(false);
	});

	it('accepts any of several secrets, separated by commas or new lines', () => {
		const request = {
			headers: { 'x-commercelayer-signature': signed(raw) },
			rawBody: raw,
			payload: {},
		};
		expect(
			verifyCommercelayerSignature(request as never, `old-secret,\n${SECRET}`),
		).toBe(true);
	});

	it('compares a stored secret whole, never split on spaces (Y90)', () => {
		const spaced = 'two words';
		const request = {
			headers: { 'x-commercelayer-signature': signed(raw, spaced) },
			rawBody: raw,
			payload: {},
		};
		expect(verifyCommercelayerSignature(request as never, spaced)).toBe(true);
		const half = {
			...request,
			headers: { 'x-commercelayer-signature': signed(raw, 'words') },
		};
		expect(verifyCommercelayerSignature(half as never, spaced)).toBe(false);
	});
});

describe('deliveries', () => {
	it('routes by the resource type, returns the topic and drops payment secrets', async () => {
		const { headers, body } = delivery(order());
		const result = await processWebhook(
			createCorsair({ plugins: [commercelayer({ webhookSecret: SECRET })] }),
			headers,
			body,
		);
		expect(result).toMatchObject({
			plugin: 'commercelayer',
			action: 'orders.event',
			response: { success: true },
		});
		const handled = await commercelayerWebhooks.orders.event.handler(
			{ key: SECRET } as CommercelayerContext,
			{ headers, payload: JSON.parse(body), rawBody: body },
		);
		expect(handled).toMatchObject({
			success: true,
			data: { data: { id: 'ordAbCdEfG' }, topic: 'orders.place' },
		});
		expect(JSON.stringify(handled)).not.toContain('pi_3Pz_secret_9Q2');
		expect(JSON.stringify(handled)).toContain('stripe_payments');
	});

	it('refuses a bad signature (401) and a body that is not the resource (400)', async () => {
		const corsair = createCorsair({
			plugins: [commercelayer({ webhookSecret: SECRET })],
		});
		const forged = delivery(order(), 'not-the-secret');
		await expect(
			processWebhook(corsair, forged.headers, forged.body),
		).resolves.toMatchObject({
			response: { success: false, statusCode: 401 },
		});
		const bad = order();
		const broken = delivery({ ...bad, data: { ...bad.data, attributes: 7 } });
		await expect(
			processWebhook(corsair, broken.headers, broken.body),
		).resolves.toMatchObject({
			response: { success: false, statusCode: 400 },
		});
	});

	// Hub stores a delivery's headers for retries without these (corsairdev/hub
	// deliver-and-record.ts UNSTORED_HEADER), so a retry routes by the body.
	it('routes a Hub retry that carries no signature header', async () => {
		const HUB_UNSTORED_HEADER =
			/authorization|cookie|signature|secret|token|key/i;
		const { headers, body } = delivery(order());
		const retry = Object.fromEntries(
			Object.entries(headers).filter(
				([name]) => !HUB_UNSTORED_HEADER.test(name),
			),
		);
		expect(retry).not.toHaveProperty('x-commercelayer-signature');
		await expect(
			processWebhook(
				createCorsair({ plugins: [commercelayer()] }),
				retry,
				body,
				undefined,
				{ plugin: 'commercelayer', hubVerified: true },
			),
		).resolves.toMatchObject({
			plugin: 'commercelayer',
			action: 'orders.event',
			response: { success: true },
		});
	});

	it('has one webhook and one payload schema per resource type with topics', () => {
		expect(Object.keys(COMMERCELAYER_WEBHOOK_EVENTS)).toHaveLength(43);
		for (const [path, type] of Object.entries(COMMERCELAYER_WEBHOOK_EVENTS)) {
			const schema = commercelayerWebhookSchemas[path];
			expect(schema?.description).toContain(`\`${type}.`);
			expect(
				schema?.payload.safeParse({
					data: { id: 'abcDEFghij', type, attributes: {} },
				}).success,
			).toBe(true);
		}
	});

	it('names the tenant by the organization the resource belongs to', () => {
		expect(
			matchCommercelayerTenantWebhook({
				headers: {},
				body: JSON.stringify(order('XyZorgAbCd')),
			}),
		).toEqual({ linkType: 'organization_id', externalId: 'XyZorgAbCd' });
		expect(
			matchCommercelayerTenantWebhook({
				headers: {},
				body: JSON.stringify({ data: { id: 'a', type: 'orders' } }),
			}),
		).toBeNull();
	});
});

describe('two tenants', () => {
	const KEK = '0123456789abcdef0123456789abcdef';
	const TENANTS = {
		harbor: {
			organization: 'HarborOrgA',
			slug: 'harbor-outdoor',
			secret: 'whs-harbor-1',
		},
		northside: {
			organization: 'NorthOrgBb',
			slug: 'northside-gear',
			secret: 'whs-northside-2',
		},
	};

	function tokenFor(slug: string) {
		return `eyJhbGciOiJSUzUxMiJ9.${Buffer.from(
			JSON.stringify({ organization: { slug } }),
		).toString('base64url')}.c2ln`;
	}

	async function twoTenants() {
		const testDb = createTestDatabase();
		await createIntegrationAndAccount(testDb.db, 'commercelayer', 'harbor');
		const now = new Date();
		await testDb.db
			.insertInto('corsair_accounts')
			.values({
				id: 'commercelayer-account-northside',
				created_at: now,
				updated_at: now,
				tenant_id: 'northside',
				integration_id: 'commercelayer-integration',
				config: {},
				dek: undefined,
			} as never)
			.execute();
		const corsair = createCorsair({
			plugins: [commercelayer()],
			database: testDb.db,
			kek: KEK,
			multiTenancy: true,
		});
		for (const [tenantId, tenant] of Object.entries(TENANTS)) {
			const keys = corsair.withTenant(tenantId).commercelayer.keys;
			await keys.issue_new_dek();
			await keys.set_api_key(`secret-${tenantId}`);
			await keys.set_client_id(`client-${tenantId}`);
			await keys.set_organization_id(tenant.organization);
			await keys.set_webhook_signature(tenant.secret);
		}
		return { corsair, testDb };
	}

	it("routes each delivery to its organization's tenant, checked with that tenant's secret", async () => {
		const { corsair, testDb } = await twoTenants();
		try {
			for (const tenant of Object.values(TENANTS)) {
				const { headers, body } = delivery(
					order(tenant.organization),
					tenant.secret,
				);
				await expect(
					processWebhook(corsair, headers, body),
				).resolves.toMatchObject({
					plugin: 'commercelayer',
					action: 'orders.event',
					response: { success: true },
				});
			}
			const crossed = delivery(
				order(TENANTS.harbor.organization),
				TENANTS.northside.secret,
			);
			await expect(
				processWebhook(corsair, crossed.headers, crossed.body),
			).resolves.toMatchObject({
				response: { success: false, statusCode: 401 },
			});
		} finally {
			testDb.cleanup();
		}
	});

	it("signs each tenant in with its own integration and calls its own organization's host", async () => {
		const { corsair, testDb } = await twoTenants();
		const sent: { url: string; authorization: string | null }[] = [];
		jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
			const url = String(input);
			sent.push({
				url,
				authorization: new Headers(init?.headers).get('authorization'),
			});
			if (url === 'https://auth.commercelayer.io/oauth/token') {
				const tenant = JSON.parse(String(init?.body)).client_id.replace(
					'client-',
					'',
				);
				return new Response(
					JSON.stringify({
						access_token: tokenFor(
							TENANTS[tenant as keyof typeof TENANTS].slug,
						),
						expires_in: 7200,
					}),
					{ status: 200, headers: { 'content-type': 'application/json' } },
				);
			}
			return new Response(
				JSON.stringify({
					data: { id: 'skuAbCdEfG', type: 'skus', attributes: {} },
				}),
				{
					status: 200,
					headers: { 'content-type': 'application/vnd.api+json' },
				},
			);
		});
		try {
			await corsair
				.withTenant('harbor')
				.commercelayer.api.skus.get({ skuId: 'skuAbCdEfG' });
			await corsair
				.withTenant('northside')
				.commercelayer.api.skus.get({ skuId: 'skuAbCdEfG' });
			expect(sent).toEqual([
				{
					url: 'https://auth.commercelayer.io/oauth/token',
					authorization: null,
				},
				{
					url: 'https://harbor-outdoor.commercelayer.io/api/2026-05/skus/skuAbCdEfG',
					authorization: `Bearer ${tokenFor('harbor-outdoor')}`,
				},
				{
					url: 'https://auth.commercelayer.io/oauth/token',
					authorization: null,
				},
				{
					url: 'https://northside-gear.commercelayer.io/api/2026-05/skus/skuAbCdEfG',
					authorization: `Bearer ${tokenFor('northside-gear')}`,
				},
			]);
		} finally {
			testDb.cleanup();
		}
	});
});
