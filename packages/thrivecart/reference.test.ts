import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { withoutRequestData } from './client';
import { parseThrivecartWebhookForm, thrivecart } from './index';

afterEach(() => jest.restoreAllMocks());

function body(slug: string, secret: string) {
	return parseThrivecartWebhookForm(
		new URLSearchParams({
			event: 'order.success',
			thrivecart_account: slug,
			thrivecart_secret: secret,
			webhook_id: 'delivery-1',
			order_id: '42',
			'customer[name]': 'Taylor',
			'customer[email]': 'mock-buyer@example.com',
			'passthrough[buyer_email]': 'mock-checkout@example.com',
			'order[charges][0][reference]': 'product-1',
			'fulfillment[url]': 'https://example.com/private-confirmation',
		}),
	);
}

it('routes form deliveries to two named tenants and verifies the whole stored secret', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'thrivecart', 'harbor');
		const now = new Date();
		await db.db
			.insertInto('corsair_accounts')
			.values({
				id: 'thrivecart-account-northside',
				tenant_id: 'northside',
				integration_id: 'thrivecart-integration',
				config: {},
				created_at: now,
				updated_at: now,
			} as never)
			.execute();
		const seen: unknown[] = [];
		const corsair = createCorsair({
			plugins: [
				thrivecart({
					webhookHooks: {
						orders: {
							changed: {
								after: async (ctx, response) => {
									seen.push({ tenant: ctx.tenantId, event: response.data });
								},
							},
						},
					},
				}),
			],
			database: db.db,
			kek: Buffer.alloc(32, 66).toString('base64'),
			multiTenancy: true,
		});
		await corsair.keys.thrivecart.issue_new_dek();
		for (const [tenant, secret] of [
			['harbor', 'first webhook secret'],
			['northside', 'second webhook secret'],
		] as const) {
			const keys = corsair.withTenant(tenant).thrivecart.keys;
			await keys.issue_new_dek();
			await keys.set_account_slug(tenant);
			await keys.set_webhook_secret(secret);
			await expect(
				processWebhook(corsair, {}, body(tenant, secret)),
			).resolves.toMatchObject({
				plugin: 'thrivecart',
				response: { success: true },
			});
		}
		await expect(
			processWebhook(corsair, {}, body('northside', 'first webhook secret')),
		).resolves.toMatchObject({
			response: { success: false, statusCode: 401 },
		});
		await expect(
			processWebhook(corsair, {}, body('northside', 'second')),
		).resolves.toMatchObject({
			response: { success: false, statusCode: 401 },
		});
		expect(seen).toMatchObject([
			{
				tenant: 'harbor',
				event: {
					order: { charges: { 0: { reference: 'product-1' } } },
				},
			},
			{ tenant: 'northside', event: { webhook_id: 'delivery-1' } },
		]);
		expect(JSON.stringify(seen)).not.toMatch(
			/thrivecart_secret|private-confirmation|Taylor|mock-buyer@example.com|mock-checkout@example.com|passthrough/,
		);
	} finally {
		db.cleanup();
	}
});

it('handles a Hub-verified event without the original secret and rejects ambiguous form keys', async () => {
	const corsair = createCorsair({ plugins: [thrivecart()] });
	await expect(
		processWebhook(
			corsair,
			{},
			{
				event: 'order_created',
				thrivecart_account: 'harbor',
				webhook_id: 'delivery-1',
			},
			undefined,
			{ plugin: 'thrivecart', hubVerified: true },
		),
	).resolves.toMatchObject({
		plugin: 'thrivecart',
		response: { success: true },
	});
	expect(() =>
		parseThrivecartWebhookForm('thrivecart_secret=a&thrivecart_secret=b'),
	).toThrow(/Duplicate/);
	expect(() => parseThrivecartWebhookForm('a[__proto__][x]=a')).toThrow(
		/Invalid/,
	);
});

it('sends refund parameters as a URL-encoded form in test mode', async () => {
	const corsair = createCorsair({
		plugins: [thrivecart({ key: 'unit-token', mode: 'test' })],
	});
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ success: true }));
	await corsair.thrivecart.api.transactions.refund({
		order_id: '42',
		reference: 'product-1',
		reason: 'Order correction',
	});
	expect(String(mock.mock.calls[0]?.[0])).toBe(
		'https://thrivecart.com/api/external/refund',
	);
	const request = mock.mock.calls[0]?.[1];
	const headers = new Headers(request?.headers);
	expect(headers.get('authorization')).toBe('Bearer unit-token');
	expect(headers.get('x-tc-mode')).toBe('test');
	expect(headers.get('content-type')).toBe('application/x-www-form-urlencoded');
	expect(
		Object.fromEntries(new URLSearchParams(String(request?.body))),
	).toEqual({
		order_id: '42',
		reference: 'product-1',
		reason: 'Order correction',
	});
});

it('accepts documented affiliate product lists and lowercase currencies', async () => {
	const corsair = createCorsair({
		plugins: [thrivecart({ key: 'unit-token' })],
	});
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({}))
		.mockResolvedValueOnce(Response.json({ transactions: [] }));
	await corsair.thrivecart.api.affiliates.create({
		email: 'affiliate@example.com',
		product_ids: [1, 15],
	});
	await corsair.thrivecart.api.transactions.search({ currency: 'usd' });
	const form = new URLSearchParams(String(fetch.mock.calls[0]?.[1]?.body));
	expect(form.get('product_ids')).toBe('[1,15]');
	expect(form.has('product_id')).toBe(false);
	expect(
		new URL(String(fetch.mock.calls[1]?.[0])).searchParams.get('currency'),
	).toBe('usd');
});

it('handles JSON refund notifications only after verification', async () => {
	const before = jest.fn();
	const after = jest.fn();
	const opts = {
		webhookAccount: 'harbor',
		webhookSecret: 'mock-secret',
		webhookHooks: { orders: { changed: { before, after } } },
	};
	const corsair = createCorsair({ plugins: [thrivecart(opts)] });
	const event = { event: 'order_refund', thrivecart_account: 'harbor' };
	await expect(
		processWebhook(corsair, {}, { ...event, thrivecart_secret: 'wrong' }),
	).resolves.toMatchObject({ response: { success: false, statusCode: 401 } });
	expect(after).not.toHaveBeenCalled();
	await expect(
		processWebhook(corsair, {}, { ...event, thrivecart_secret: 'mock-secret' }),
	).resolves.toMatchObject({ response: { success: true } });
	expect(before).not.toHaveBeenCalled();
	expect(after).toHaveBeenCalledTimes(1);
});

it('uses the documented multipart keys for a ThriveCart Learn student', async () => {
	const corsair = createCorsair({
		plugins: [thrivecart({ key: 'unit-token' })],
	});
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ success: true }));
	await corsair.thrivecart.api.students.create({
		email: 'student@example.com',
		course_id: 1,
		tags: ['alumni', 'member'],
		order_id: 42,
		purchase_type: 'product',
		purchase_id: 1,
		trigger_emails: false,
	});
	const form = mock.mock.calls[0]?.[1]?.body;
	if (!(form instanceof FormData)) throw new Error('Expected multipart form');
	expect(form.getAll('tags[]')).toEqual(['alumni', 'member']);
	expect(form.get('order_info[order_id]')).toBe('42');
	expect(form.get('trigger_emails')).toBe('false');
});

it('preserves the vendor reason when a credential-named and ordinary field are empty', () => {
	const error = new ApiError(
		{
			method: 'POST',
			url: '/api/external/refund',
			body: 'secret=&reason=',
		},
		{
			url: 'https://thrivecart.com/api/external/refund',
			ok: false,
			status: 422,
			statusText: 'Unprocessable Entity',
			body: { message: 'Missing reference and reason.' },
		},
		'request failed',
	);
	expect(withoutRequestData(error, 'unit-token').message).toBe(
		'ThriveCart 422: Missing reference and reason.',
	);
});

it('masks credentials even when a successful write returns an undocumented response shape', async () => {
	const corsair = createCorsair({
		plugins: [thrivecart({ key: 'unit-token' })],
	});
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json([{ access_token: 'hidden', state: 'queued' }]),
		);
	await expect(
		corsair.thrivecart.api.transactions.refund({
			order_id: 42,
			reference: 'product-1',
		}),
	).resolves.toEqual([{ state: 'queued' }]);
	expect(mock).toHaveBeenCalledTimes(1);
});

it('uses the inline key for an empty default account and prefers its stored key', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'thrivecart', 'default');
		const corsair = createCorsair({
			plugins: [
				thrivecart({
					key: 'mock-inline',
					baseUrl: 'https://override.example.com',
					mode: 'test',
				}),
			],
			database: db.db,
			kek: Buffer.alloc(32, 51).toString('base64'),
		});
		await corsair.keys.thrivecart.issue_new_dek();
		const account = corsair.thrivecart;
		await account.keys.issue_new_dek();

		expect(await account.keys.get_api_key()).toBeNull();
		const mock = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async () => Response.json({}));
		await account.api.accounts.ping({});
		await account.keys.set_api_key('mock-stored');
		await account.api.accounts.ping({});
		expect(
			mock.mock.calls.map(([, init]) =>
				new Headers(init?.headers).get('authorization'),
			),
		).toEqual(['Bearer mock-inline', 'Bearer mock-stored']);
		expect(
			mock.mock.calls.map(([, init]) =>
				new Headers(init?.headers).get('x-tc-mode'),
			),
		).toEqual(['test', 'test']);
		expect(
			mock.mock.calls
				.map(([url]) => new URL(String(url)))
				.map((url) => url.origin),
		).toEqual(['https://override.example.com', 'https://override.example.com']);
	} finally {
		db.cleanup();
	}
});

it('uses the inline webhook secret for a stored default scope until a secret is stored', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'thrivecart', 'default');
		const corsair = createCorsair({
			plugins: [
				thrivecart({ webhookAccount: 'harbor', webhookSecret: 'mock-inline' }),
			],
			database: db.db,
			kek: Buffer.alloc(32, 52).toString('base64'),
		});
		await corsair.keys.thrivecart.issue_new_dek();
		const keys = corsair.thrivecart.keys;
		await keys.issue_new_dek();
		await keys.set_account_slug('harbor');
		expect(await keys.get_webhook_secret()).toBeNull();
		const deliver = (secret: string) =>
			processWebhook(corsair, {}, body('harbor', secret));
		await expect(deliver('mock-inline')).resolves.toMatchObject({
			plugin: 'thrivecart',
			response: { success: true },
		});
		await keys.set_webhook_secret('mock-stored');
		await expect(deliver('mock-inline')).resolves.toMatchObject({
			response: { success: false, statusCode: 401 },
		});
		await keys.set_account_slug(null);
		expect(await keys.get_account_slug()).toBeNull();
		await expect(deliver('mock-stored')).resolves.toMatchObject({
			response: { success: true },
		});
	} finally {
		db.cleanup();
	}
});
