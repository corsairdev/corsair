import { createHmac, randomBytes } from 'node:crypto';
import { processWebhook } from 'corsair';
import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import {
	GOODY_API_BASE,
	GOODY_SANDBOX_API_BASE,
	GoodyAPIError,
	makeGoodyRequest,
} from './client';
import { goody, verifyGoodyWebhookSignature } from './index';

const sampleOrder = {
	id: 'e3d4235a-9367-4bff-a0dd-a9339784cac2',
	recipient_first_name: 'Alena',
	recipient_last_name: 'Kenter',
	recipient_email: 'alena@example.com',
	status: 'created',
	individual_gift_link: 'https://gifts.ongoody.com/gift/ABC123',
	cart: {
		id: '1d2b284b-9a88-4ea1-8b0b-1ca983d214c9',
		items: [
			{
				id: '9acd31ae-a9bd-43e4-9b7d-dd6ace754184',
				quantity: 1,
				product: {
					id: 'b55b1c75-d69a-42fd-a1d3-aaa881db000d',
					name: 'Cookies',
					brand: {
						id: 'c710da1e-18d0-46b2-93c1-7b91f93603c5',
						name: 'Cookie Company',
					},
				},
			},
		],
	},
	shipments: [],
	amounts: {
		amount_product: 1000,
		amount_shipping: 1000,
		amount_processing_fee: 100,
		amount_pre_tax_total: 2100,
		amount_tax: null,
		amount_total: null,
		amount_global_relay_cost: null,
	},
	sender: {
		first_name: 'Test',
		last_name: 'User',
		email: 'sender@example.com',
	},
	workspace_id: '7fb09027-7350-46bc-954a-ee9c2b4f5126',
	workspace_name: 'Test Team',
	reference_id: 'REF123',
};

function signSvix(
	secret: string,
	svixId: string,
	timestamp: string,
	rawBody: string,
): string {
	const material = secret.startsWith('whsec_')
		? secret.slice('whsec_'.length)
		: secret;
	const key = Buffer.from(material, 'base64');
	const sig = createHmac('sha256', key)
		.update(`${svixId}.${timestamp}.${rawBody}`)
		.digest('base64');
	return `v1,${sig}`;
}

describe('goody against the shared HTTP and webhook boundary', () => {
	const fetchMock = jest.spyOn(globalThis, 'fetch');

	async function setup(options?: {
		key?: string;
		webhookSecret?: string;
		sandbox?: boolean;
	}) {
		const testDb = createTestDatabase();
		await createIntegrationAndAccount(testDb.db, 'goody', 'default');
		const corsair = createCorsair({
			plugins: [
				goody({
					key: options?.key,
					webhookSecret: options?.webhookSecret,
					sandbox: options?.sandbox,
				}),
			],
			database: testDb.db,
			kek: process.env.CORSAIR_KEK ?? '0123456789abcdef0123456789abcdef',
		});
		return { corsair, testDb };
	}

	afterEach(() => {
		fetchMock.mockReset();
	});

	it('sends Authorization: Bearer and routes production vs sandbox base URLs', async () => {
		const { corsair: prodCorsair, testDb: prodDb } = await setup({
			key: 'goody-prod-key',
		});
		try {
			fetchMock.mockResolvedValueOnce(
				new Response(
					JSON.stringify({
						email: 'api-user@example.com',
						public_app_id: null,
					}),
					{ status: 200, headers: { 'Content-Type': 'application/json' } },
				),
			);

			const me = await prodCorsair.goody.api.currentUser.get({});
			expect(me.email).toBe('api-user@example.com');
			const [url, init] = fetchMock.mock.calls[0] ?? [];
			expect(String(url)).toBe(`${GOODY_API_BASE}/v1/me`);
			expect(new Headers(init?.headers).get('authorization')).toBe(
				'Bearer goody-prod-key',
			);
		} finally {
			await prodDb.cleanup();
		}

		const { corsair: sbCorsair, testDb: sbDb } = await setup({
			key: 'goody-sandbox-key',
			sandbox: true,
		});
		try {
			fetchMock.mockResolvedValueOnce(
				new Response(
					JSON.stringify({
						data: [sampleOrder],
						list_meta: { total_count: 1 },
					}),
					{ status: 200, headers: { 'Content-Type': 'application/json' } },
				),
			);

			const list = await sbCorsair.goody.api.orders.list({
				page: 2,
				per_page: 25,
				'created_at[after]': '2026-01-01T00:00:00Z',
			});
			expect(list.data).toHaveLength(1);
			const [sbUrl, sbInit] = fetchMock.mock.calls[1] ?? [];
			expect(String(sbUrl)).toBe(
				`${GOODY_SANDBOX_API_BASE}/v1/orders?page=2&per_page=25&created_at%5Bafter%5D=2026-01-01T00%3A00%3A00Z`,
			);
			expect(new Headers(sbInit?.headers).get('authorization')).toBe(
				'Bearer goody-sandbox-key',
			);
		} finally {
			await sbDb.cleanup();
		}
	});

	it('sends POST JSON bodies for orderBatches.calculatePrice and orders.updateExpiration', async () => {
		const { corsair, testDb } = await setup({ key: 'goody-key' });
		try {
			fetchMock.mockResolvedValueOnce(
				new Response(
					JSON.stringify({
						cart_price: {
							price_product: 1000,
							price_shipping: 1000,
							price_processing_fee: 100,
							price_pre_tax: 2100,
							price_est_tax_low: 0,
							price_est_tax_high: 210,
							price_est_total_low: 2100,
							price_est_total_high: 2310,
						},
						total_price: {
							recipients: 1,
							est_group_total_low: 2100,
							est_group_total_high: 2310,
						},
					}),
					{ status: 200, headers: { 'Content-Type': 'application/json' } },
				),
			);

			const price = await corsair.goody.api.orderBatches.calculatePrice({
				send_method: 'link_multiple_custom_list',
				recipients: [{ first_name: 'Alena', email: 'alena@example.com' }],
				cart: { items: [{ product_id: 'prod-1', quantity: 1 }] },
			});
			expect(price.cart_price?.price_pre_tax).toBe(2100);
			const [, priceInit] = fetchMock.mock.calls[0] ?? [];
			expect(priceInit?.method).toBe('POST');
			expect(new Headers(priceInit?.headers).get('content-type')).toContain(
				'application/json',
			);

			fetchMock.mockResolvedValueOnce(
				new Response(
					JSON.stringify({
						...sampleOrder,
						expires_at: '2026-12-31T23:59:59Z',
					}),
					{ status: 200, headers: { 'Content-Type': 'application/json' } },
				),
			);

			const updated = await corsair.goody.api.orders.updateExpiration({
				id: sampleOrder.id,
				expiration: '2026-12-31T23:59:59Z',
			});
			expect(updated.expires_at).toBe('2026-12-31T23:59:59Z');
			const [expUrl, expInit] = fetchMock.mock.calls[1] ?? [];
			expect(String(expUrl)).toBe(
				`${GOODY_API_BASE}/v1/orders/${sampleOrder.id}/update_expiration`,
			);
			expect(JSON.parse(String(expInit?.body))).toEqual({
				expiration: '2026-12-31T23:59:59Z',
			});
		} finally {
			await testDb.cleanup();
		}
	});

	it('fails closed with AuthMissingError when API key or webhook secret is not configured', async () => {
		const { corsair, testDb } = await setup();
		try {
			await expect(corsair.goody.api.currentUser.get({})).rejects.toThrow(
				AuthMissingError,
			);
			expect(fetchMock).not.toHaveBeenCalled();

			const payload = {
				event_type: 'order.created',
				id: 'evt_1',
				data: sampleOrder,
			};
			await expect(
				corsair.goody.webhooks.orders.created.handler({
					payload: payload as never,
					headers: {},
					rawBody: JSON.stringify(payload),
				}),
			).rejects.toThrow(AuthMissingError);
		} finally {
			await testDb.cleanup();
		}
	});

	it('rejects empty, whitespace, and control-character API keys before calling fetch', async () => {
		for (const badKey of [
			'',
			'   ',
			'key with space',
			'key\nline',
			'key\x00',
		]) {
			await expect(makeGoodyRequest('/v1/me', badKey)).rejects.toBeInstanceOf(
				GoodyAPIError,
			);
		}
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('processes a valid Svix-signed Goody webhook through processWebhook and rejects tampered/stale requests', async () => {
		const secret = `whsec_${randomBytes(32).toString('base64')}`;
		const { corsair, testDb } = await setup({
			key: 'goody-key',
			webhookSecret: secret,
		});
		try {
			const payload = {
				event_type: 'order.gift_accepted',
				id: 'evt_accepted_1',
				data: {
					...sampleOrder,
					status: 'accepted',
				},
			};
			const rawBody = JSON.stringify(payload);
			const nowTs = String(Math.floor(Date.now() / 1000));
			const validSig = signSvix(secret, 'msg_1', nowTs, rawBody);

			// Valid signature (including rotated multi-signature header)
			const res = await processWebhook(
				corsair,
				{
					'svix-id': 'msg_1',
					'svix-timestamp': nowTs,
					'svix-signature': `v1,aW52YWxpZA== ${validSig}`,
				},
				rawBody,
			);
			expect(res.plugin).toBe('goody');
			expect(res.action).toBe('orders.giftAccepted');
			expect(res.response?.success).toBe(true);

			// Invalid signature returns 401
			const badRes = await processWebhook(
				corsair,
				{
					'svix-id': 'msg_1',
					'svix-timestamp': nowTs,
					'svix-signature': 'v1,aW52YWxpZA==',
				},
				rawBody,
			);
			expect(badRes.plugin).toBe('goody');
			expect(badRes.response?.success).toBe(false);
			expect(badRes.response?.statusCode).toBe(401);

			// Replay outside 5-minute window is rejected
			const staleTs = String(Math.floor(Date.now() / 1000) - 600);
			const staleSig = signSvix(secret, 'msg_1', staleTs, rawBody);
			const staleCheck = verifyGoodyWebhookSignature(
				{
					payload,
					rawBody,
					headers: {
						'svix-id': 'msg_1',
						'svix-timestamp': staleTs,
						'svix-signature': staleSig,
					},
				},
				secret,
			);
			expect(staleCheck).toEqual({
				valid: false,
				error: 'Webhook timestamp outside tolerance',
			});

			// Future timestamp outside 5-minute window is rejected
			const futureTs = String(Math.floor(Date.now() / 1000) + 600);
			const futureSig = signSvix(secret, 'msg_1', futureTs, rawBody);
			expect(
				verifyGoodyWebhookSignature(
					{
						payload,
						rawBody,
						headers: {
							'svix-id': 'msg_1',
							'svix-timestamp': futureTs,
							'svix-signature': futureSig,
						},
					},
					secret,
				),
			).toEqual({
				valid: false,
				error: 'Webhook timestamp outside tolerance',
			});

			// Does not falsely match non-Goody Svix events
			const nonGoodyRes = await processWebhook(
				corsair,
				{
					'svix-id': 'msg_2',
					'svix-timestamp': nowTs,
					'svix-signature': validSig,
				},
				JSON.stringify({ type: 'email.sent', data: { email_id: 'em_1' } }),
			);
			expect(nonGoodyRes.plugin).toBeNull();
		} finally {
			await testDb.cleanup();
		}
	});
});
