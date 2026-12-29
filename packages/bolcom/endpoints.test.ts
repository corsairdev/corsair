import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { send } from './client';
import { endpointMeta, endpointSchemas } from './endpoints';
import { bolcom } from './index';

type Id = keyof typeof endpointMeta;
// Each fixture is a different request and response from the bol OpenAPI schemas and examples.
type Case = {
	id: Id;
	args: { body?: unknown };
	path: string;
	method: string;
	headers: Record<string, string>;
	query: string[][];
	accept: string;
	content: string;
	response: unknown;
	status: number;
	risk: string;
};
const cases: Case[] = JSON.parse(
	readFileSync(join(__dirname, 'wire-cases.json'), 'utf8'),
);
const key = randomBytes(18).toString('hex');
const clientId = 'example';
const plugin = bolcom({ key, clientId, permissions: { mode: 'open' } });
const api = createCorsair({ plugins: [plugin] }).bolcom.api;
const mock = jest
	.spyOn(globalThis, 'fetch')
	.mockRejectedValue(new Error('Offline'));
afterAll(() => mock.mockRestore());
afterEach(() => mock.mockReset().mockRejectedValue(new Error('Offline')));
const grant = (value: string) =>
	Response.json({ access_token: value, expires_in: 299, token_type: 'Bearer' });
function call(id: Id, args: object): Promise<unknown> {
	const [group, action] = id.split('.');
	return Reflect.get(Reflect.get(api, group!), action!)(args);
}
it('covers every registered operation', () =>
	expect(cases.map((c) => c.id).sort()).toEqual(
		Object.keys(endpointMeta).sort(),
	));
it.each(cases)(
	'$id sends the documented request and parses the response',
	async (c) => {
		const raw =
			c.response === 'file'
				? 'file'
				: c.status === 204
					? null
					: JSON.stringify(c.response);
		mock.mockImplementation(async (url) =>
			String(url) === 'https://login.bol.com/token'
				? grant('seller')
				: new Response(raw, {
						status: c.status,
						headers: { 'Content-Type': c.accept },
					}),
		);
		const result = await call(c.id, c.args);
		if (c.response === 'file')
			expect(result).toMatchObject({
				contentBase64: Buffer.from('file').toString('base64'),
				byteLength: 4,
			});
		else expect(result).toEqual(c.status === 204 ? null : c.response);
		expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
		const [target, init] = mock.mock.calls.at(-1)!;
		const url = new URL(String(target));
		expect(url.origin + url.pathname).toBe('https://api.bol.com' + c.path);
		expect([...url.searchParams]).toEqual(c.query);
		expect(init?.method).toBe(c.method);
		expect(init?.redirect).toBe('manual');
		const headers = new Headers(init?.headers);
		expect(headers.get('authorization')).toBe(
			c.id === 'subscriptions.cleanup' ? null : 'Bearer seller',
		);
		for (const [name, value] of Object.entries(c.headers))
			expect(headers.get(name)).toBe(value);
		expect(headers.get('accept')).toBe(c.accept);
		if (c.content === 'multipart/form-data') {
			const req = new Request(url, init);
			expect(req.headers.get('content-type')).toMatch(
				/^multipart\/form-data; boundary=/,
			);
			expect(
				await ((init?.body as FormData).get('invoice') as File).text(),
			).toBe('%PDF-1.4\n');
		} else {
			expect(headers.get('content-type')).toBe(c.content || null);
			expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
				c.args.body,
			);
		}
	},
);
it('shares an exchange, renews once on 401 and refuses a second denial', async () => {
	const account = JSON.stringify({ clientId: 'A', key });
	mock
		.mockResolvedValueOnce(grant('first'))
		.mockResolvedValueOnce(Response.json({}))
		.mockResolvedValueOnce(Response.json({}));
	await Promise.all([
		send(account, 'orders.list', {}),
		send(account, 'orders.list', {}),
	]);
	expect(mock).toHaveBeenCalledTimes(3);
	const [url, init] = mock.mock.calls[0]!;
	expect(url).toBe('https://login.bol.com/token');
	expect(new Headers(init?.headers).get('authorization')).toBe(
		'Basic ' + Buffer.from('A:' + key).toString('base64'),
	);
	expect(init?.body).toBe('grant_type=client_credentials');
	mock
		.mockResolvedValueOnce(new Response(null, { status: 401 }))
		.mockResolvedValueOnce(grant('renewed'))
		.mockResolvedValueOnce(new Response(null, { status: 401 }));
	await expect(send(account, 'orders.list', {})).rejects.toMatchObject({
		status: 401,
	});
	expect(mock).toHaveBeenCalledTimes(6);
	expect(
		new Headers(mock.mock.calls.at(-1)?.[1]?.headers).get('authorization'),
	).toBe('Bearer renewed');
});
it('uses stored credentials per field and isolates other accounts', async () => {
	const build = plugin.keyBuilder!;
	const ctx = {
		keys: {
			get_api_key: async () => key + 'stored',
			get_client_id: async () => null,
		},
		tenantId: 'default',
		hasExplicitAccount: false,
	};
	expect(JSON.parse(await build(ctx as never, 'endpoint'))).toEqual({
		clientId,
		key: key + 'stored',
	});
	for (const flags of [
		{ tenantId: 'elsewhere' },
		{ hasExplicitAccount: true },
		{ hasExplicitAccount: undefined },
	])
		await expect(
			build({ ...ctx, ...flags } as never, 'endpoint'),
		).rejects.toThrow();
	await expect(
		bolcom({ key: key + '\n', clientId }).keyBuilder!(
			{ tenantId: 'default', hasExplicitAccount: false } as never,
			'endpoint',
		),
	).rejects.toThrow(/api_key/);
	await expect(
		createCorsair({
			plugins: [bolcom({ authType: 'managed', key, clientId })],
		}).bolcom.api.offers.list({}),
	).rejects.toThrow(/managed/);
	expect(mock).not.toHaveBeenCalled();
});
it('uses the saved account for the connect read', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'bolcom');
		const account = createCorsair({
			plugins: [bolcom()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		}).bolcom;
		await account.keys.issue_new_dek();
		await account.keys.set_client_id('test');
		await account.keys.set_api_key(key);
		mock
			.mockResolvedValueOnce(grant('ok'))
			.mockResolvedValueOnce(Response.json({ offers: [] }));
		await expect(account.api.offers.list({})).resolves.toEqual({ offers: [] });
	} finally {
		cleanup();
	}
});
it('preserves response data, pagination and accepted jobs without replay', async () => {
	const text =
		'https://example.com/reset-password/{{token}}?token=abc your verification code is 123456';
	const custom = {
		secret: 'a',
		token: 'b',
		authorization: 'c',
		webhook_url: 'd',
	};
	mock.mockResolvedValueOnce(
		Response.json({
			offers: [{ reference: text, custom }],
			page: { nextCursor: 'abc' },
		}),
	);
	const page = await api.offers.list({});
	expect(page.offers[0]).toEqual({
		reference: text,
		custom,
		countryAvailabilities: [],
	});
	mock.mockResolvedValueOnce(Response.json({ offers: [] }));
	await api.offers.list({ cursor: page.page?.nextCursor ?? undefined });
	expect(String(mock.mock.calls.at(-1)?.[0])).toContain('cursor=abc');
	mock.mockResolvedValueOnce(new Response(null, { status: 204 }));
	await api.offers.editText({
		offerId: 1,
		body: { reference: page.offers[0]!.reference! },
	});
	expect(JSON.parse(String(mock.mock.calls.at(-1)?.[1]?.body))).toEqual({
		reference: text,
	});
	const args = {
		body: { orderItems: [{ orderItemId: 123 }], shippingLabelOfferId: 'abc' },
	};
	mock.mockResolvedValueOnce(
		Response.json({ status: 'PENDING' }, { status: 202 }),
	);
	await expect(api.shippingLabels.create(args)).resolves.toEqual({
		status: 'PENDING',
	});
	mock.mockRejectedValueOnce(new Error(key));
	await expect(api.shippingLabels.create(args)).rejects.toThrow(
		/Check the outcome/,
	);
	expect(mock).toHaveBeenCalledTimes(5);
});
it('rejects unsafe segments, a stock edit on the text route and malformed order data', async () => {
	for (const orderId of ['', '.', '..', 'a/b', 'a\\b', 'x\n'])
		await expect(api.orders.get({ orderId })).rejects.toThrow();
	await expect(
		call('offers.editText', { offerId: 12, body: { stock: { amount: 1 } } }),
	).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
	mock.mockResolvedValueOnce(Response.json({ orders: 42 }));
	await expect(api.orders.list({})).rejects.toThrow(/Invalid/);
});
it('retains safe status and retry delay and drops echoed data', async () => {
	mock.mockResolvedValueOnce(
		Response.json(
			{ errorCode: 'BAD_VALUE', detail: key },
			{ status: 429, headers: { 'Retry-After': '3' } },
		),
	);
	await expect(send('token', 'orders.list', {})).rejects.toMatchObject({
		status: 429,
		retryAfter: 3000,
		message: expect.stringContaining('BAD_VALUE'),
	});
});
it.each(['read', 'delete', 'rejected delete'])(
	'refreshes once on %s via login.bol.com and persists the rotated token',
	async (kind) => {
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'bolcom', 'north');
			const provider = bolcom({
				authType: 'oauth_2',
				permissions: { mode: 'open' },
			});
			expect(provider.oauthConfig).toMatchObject({
				authUrl: 'https://login.bol.com/authorize',
				tokenAuthMethod: 'basic',
			});
			const app = createCorsair({
				plugins: [provider],
				database: db,
				kek: Buffer.alloc(32, 5).toString('base64'),
				multiTenancy: true,
			});
			await app.keys.bolcom.issue_new_dek();
			await app.keys.bolcom.set_client_id('local');
			await app.keys.bolcom.set_client_secret('test');
			await app.keys.bolcom.set_redirect_url('https://corsair.dev/callback');
			const account = app.withTenant('north').bolcom;
			await account.keys.issue_new_dek();
			await account.keys.set_access_token('first');
			await account.keys.set_refresh_token('previous');
			const wire = jest
				.spyOn(globalThis, 'fetch')
				.mockResolvedValueOnce(Response.json({}, { status: 401 }))
				.mockResolvedValueOnce(
					Response.json({
						access_token: 'second',
						refresh_token: 'rotated',
						expires_in: 86400,
					}),
				)
				.mockResolvedValueOnce(
					kind === 'read'
						? Response.json({ offers: [] })
						: new Response(null, { status: kind === 'delete' ? 204 : 401 }),
				);
			if (kind === 'read') await account.api.offers.list({});
			else {
				const removal = account.api.offers.delete({ offerId: 'sample' });
				if (kind === 'delete') await expect(removal).resolves.toBeNull();
				else await expect(removal).rejects.toMatchObject({ status: 401 });
				expect(wire.mock.calls[2]?.[1]?.method).toBe('DELETE');
				expect(wire.mock.calls[2]?.[0]).toEqual(wire.mock.calls[0]?.[0]);
			}
			expect(wire).toHaveBeenCalledTimes(3);
			expect(String(wire.mock.calls[1]![0])).toBe(
				'https://login.bol.com/token',
			);
			expect(
				Object.fromEntries(
					new URLSearchParams(String(wire.mock.calls[1]![1]?.body)),
				),
			).toMatchObject({
				grant_type: 'refresh_token',
				refresh_token: 'previous',
			});
			expect(
				wire.mock.calls.map(([, init]) =>
					new Headers(init?.headers).get('authorization'),
				),
			).toEqual([
				'Bearer first',
				'Basic ' + Buffer.from('local:test').toString('base64'),
				'Bearer second',
			]);
			expect(await account.keys.get_refresh_token()).toBe('rotated');
		} finally {
			cleanup();
		}
	},
);
it('returns removal tokens once, masks callback passwords, and keeps seller data intact', async () => {
	const row = {
		id: '1',
		eventDestination: 'https://bot:pwd@example.org/events',
		removalToken: 'once',
		custom: { token: 'seller' },
	};
	mock
		.mockResolvedValueOnce(Response.json(row, { status: 201 }))
		.mockResolvedValueOnce(Response.json({ subscriptions: [row] }))
		.mockResolvedValueOnce(Response.json(row));
	const created = await api.subscriptions.create({
		body: {
			resources: ['ORDER'],
			subscriptionType: 'WEBHOOK',
			eventDestination: row.eventDestination,
		},
	});
	expect(created.removalToken).toBe('once');
	const list = await api.subscriptions.list({});
	const found = await api.subscriptions.get({ subscriptionId: 1 });
	for (const item of [found, list.subscriptions[0]]) {
		expect(item).not.toHaveProperty('removalToken');
		expect(item).toMatchObject({
			eventDestination: 'https://bot:***@example.org/events',
			custom: { token: 'seller' },
		});
	}
	await expect(
		api.subscriptions.update({
			subscriptionId: 1,
			body: { eventDestination: found.eventDestination! },
		}),
	).rejects.toThrow(/real eventDestination/);
});

it('uses just the removal tokens for cleanup without a connected seller', async () => {
	const account = createCorsair({
		plugins: [bolcom({ permissions: { mode: 'open' } })],
	}).bolcom;
	mock.mockResolvedValueOnce(new Response(null, { status: 204 }));
	await expect(
		account.api.subscriptions.cleanup({ body: { removalTokens: ['once'] } }),
	).resolves.toBeNull();
	expect(mock).toHaveBeenCalledTimes(1);
	expect(
		new Headers(mock.mock.calls[0]?.[1]?.headers).has('authorization'),
	).toBe(false);
	expect(JSON.parse(String(mock.mock.calls[0]?.[1]?.body))).toEqual({
		removalTokens: ['once'],
	});
	await expect(account.api.offers.list({})).rejects.toThrow();
	expect(mock).toHaveBeenCalledTimes(1);
});

// bol's null-value convention omits empty lists entirely.
const lists = {
	'commissions.getBulk': 'commissions',
	'insights.getOffer': 'offerInsights',
	'insights.getPerformance': 'performanceIndicators',
	'insights.getProductRanks': 'ranks',
	'inventory.list': 'inventory',
	'invoices.list': 'invoiceListItems',
	'orders.list': 'orders',
	'products.listCategories': 'categories',
	'products.search': 'products',
	'products.getAssets': 'assets',
	'products.listOffers': 'offers',
	'products.getRatings': 'ratings',
	'replenishments.list': 'replenishments',
	'replenishments.listDeliveryDates': 'deliveryDates',
	'replenishments.listPickupSlots': 'timeSlots',
	'replenishments.getDestinations': 'productDestinations',
	'returns.list': 'returns',
	'shipments.list': 'shipments',
	'invoices.listRequests': 'invoiceRequests',
	'shippingLabels.getDeliveryOptions': 'deliveryOptions',
	'deliveryPromise.listProfiles': 'profiles',
	'operators.list': 'operators',
	'offers.list': 'offers',
	'processes.list': 'processStatuses',
	'processes.getBulk': 'processStatuses',
	'content.getRecommendations': 'recommendations',
	'promotions.list': 'promotions',
	'promotions.listProducts': 'products',
	'subscriptions.list': 'subscriptions',
	'subscriptions.getKeys': 'signatureKeys',
} as const;
it.each(Object.keys(lists) as (keyof typeof lists)[])(
	'%s normalizes an omitted empty list',
	(id) => {
		expect(endpointSchemas[id].output.parse({})).toMatchObject({
			[lists[id]]: [],
		});
	},
);
it('normalizes nested order items and keeps paging fields', () => {
	expect(
		endpointSchemas['orders.list'].output.parse({
			orders: [{ orderId: 'a' }],
			page: 1,
		}),
	).toEqual({ orders: [{ orderId: 'a', orderItems: [] }], page: 1 });
});
it('requests explicit account selection for intermediary login', () => {
	expect(plugin.oauthConfig?.authParams).toEqual({ prompt: 'login' });
});
it('uses the renewed token for a read retried after a throttle', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'bolcom');
		const app = createCorsair({
			plugins: [bolcom({ authType: 'oauth_2' })],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await app.keys.bolcom.issue_new_dek();
		await app.keys.bolcom.set_client_id('local');
		await app.keys.bolcom.set_client_secret('test');
		await app.bolcom.keys.issue_new_dek();
		await app.bolcom.keys.set_access_token('first');
		await app.bolcom.keys.set_refresh_token('old');
		mock
			.mockResolvedValueOnce(new Response(null, { status: 401 }))
			.mockResolvedValueOnce(
				Response.json({
					access_token: 'next',
					refresh_token: 'rotated',
					expires_in: 3600,
				}),
			)
			.mockResolvedValueOnce(
				new Response(null, { status: 429, headers: { 'Retry-After': '0' } }),
			)
			.mockResolvedValueOnce(Response.json({ offers: [] }));
		await app.bolcom.api.offers.list({});
		expect(
			new Headers(mock.mock.calls[3]?.[1]?.headers).get('authorization'),
		).toBe('Bearer next');
	} finally {
		cleanup();
	}
});
