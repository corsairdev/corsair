import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { endpointMeta } from './endpoints';
import { bigcartel } from './index';

type Case = {
	id: keyof typeof endpointMeta;
	method: string;
	path: string;
	args: object;
	// The fixture covers unrelated resource bodies and bodyless requests.
	body: unknown;
	query: string[][];
	status: number;
	// The vendor returns resource documents, collections and empty responses.
	result: unknown;
};
// Big Cartel v1 request and response examples, omitting product passwords.
// The abbreviated countries list has been closed after two entries.
const cases: Case[] = JSON.parse(
	readFileSync(join(__dirname, 'wire-cases.json'), 'utf8'),
);
const mock = jest
	.spyOn(globalThis, 'fetch')
	.mockRejectedValue(new Error('offline'));
const { db, cleanup } = createTestDatabase();
const token = randomBytes(24).toString('hex');
const app = createCorsair({
	database: db,
	kek: randomBytes(32).toString('base64'),
	plugins: [
		bigcartel({
			permissions: { mode: 'open' },
			userAgent: 'Store/1.0 (https://example.org/help)',
		}),
	],
});
const { api, keys } = app.bigcartel;
beforeAll(async () => {
	await createIntegrationAndAccount(db, 'bigcartel');
	await keys.issue_new_dek();
	await keys.set_shop_id('1');
	await keys.set_access_token(token);
});
afterEach(() => mock.mockReset().mockRejectedValue(new Error('offline')));
afterAll(() => {
	mock.mockRestore();
	cleanup();
});
it('covers all operations', () =>
	expect(cases.map((c) => c.id).sort()).toEqual(
		Object.keys(endpointMeta).sort(),
	));
it.each(cases)(
	'$id sends the documented JSON:API request and parses the reply',
	async (c) => {
		mock.mockResolvedValueOnce(
			new Response(c.result ? JSON.stringify(c.result) : null, {
				status: c.status,
			}),
		);
		const [group, action] = c.id.split('.');
		const result = await Reflect.get(Reflect.get(api, group!), action!)(c.args);
		expect(result).toEqual(c.result);
		const [uri, opts] = mock.mock.calls[0]!;
		const url = new URL(String(uri));
		expect(url.origin + url.pathname).toBe(
			'https://api.bigcartel.com' + c.path,
		);
		expect([...url.searchParams].sort()).toEqual(c.query.sort());
		expect(opts?.method).toBe(c.method);
		expect(opts?.redirect).toBe('manual');
		const h = new Headers(opts?.headers);
		expect(h.get('Authorization')).toBe('Bearer ' + token);
		expect(h.get('User-Agent')).toBe('Store/1.0 (https://example.org/help)');
		expect(h.get('Accept')).toBe('application/vnd.api+json');
		expect(h.get('Content-Type')).toBe(
			c.body ? 'application/vnd.api+json' : null,
		);
		expect(opts?.body ? JSON.parse(String(opts.body)) : null).toEqual(c.body);
	},
);
it('removes product passwords including side-loaded products without filtering merchant variables or notes', async () => {
	const product = {
		type: 'products',
		id: '5',
		attributes: {
			password: token,
			name: 'Password notebook',
			description: 'api_key',
		},
	};
	mock.mockResolvedValueOnce(
		Response.json({ data: product, included: [product] }),
	);
	const result = await api.products.get({ productId: '5' });
	expect(JSON.stringify(result)).not.toContain(token);
	expect(result.data.attributes).toEqual({
		name: 'Password notebook',
		description: 'api_key',
	});
	const variables = {
		password: 'cover',
		api_key: 17,
		nested: { token: 'gold' },
	};
	mock.mockResolvedValueOnce(
		Response.json({
			data: { id: '2', type: 'app_config', attributes: { variables } },
		}),
	);
	const config = await api.scripts.getConfig({ clientId: '2' });
	expect(config.data.attributes.variables).toEqual(variables);
	mock.mockResolvedValueOnce(new Response(null, { status: 204 }));
	await api.scripts.replaceConfig({
		clientId: '2',
		replaceAll: true,
		variables: config.data.attributes.variables,
	});
	expect(
		JSON.parse(String(mock.mock.calls[2]?.[1]?.body)).data.attributes.variables,
	).toEqual(variables);
});
it('requires approval for operational fields and rejects path traversal', async () => {
	const fields = { name: 'Cover', status: 'active' };
	await expect(
		api.products.editText({ productId: '1', attributes: fields }),
	).rejects.toThrow();
	await expect(api.orders.get({ orderId: '..' })).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});
it('keeps created IDs, sparse receipts and empty successes', async () => {
	mock
		.mockResolvedValueOnce(
			new Response(null, {
				status: 201,
				headers: { Location: '/v1/accounts/1/artists/123?detail=1' },
			}),
		)
		.mockResolvedValueOnce(Response.json({ data: { id: 1 } }))
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	await expect(
		api.artists.create({ attributes: { name: 'Artist' } }),
	).resolves.toEqual({ data: { id: '123', type: 'artists' } });
	await expect(
		api.orders.update({ orderId: 1, attributes: { customer_note: 'note' } }),
	).resolves.toEqual({ data: { id: 1 } });
	await expect(
		api.orders.update({
			orderId: 1,
			attributes: { shipping_status: 'shipped' },
		}),
	).resolves.toBeNull();
});
it('surfaces a revoked access token without attempting an unsupported refresh', async () => {
	mock.mockResolvedValueOnce(
		Response.json({ errors: [{ detail: token }] }, { status: 401 }),
	);
	await expect(api.account.get({})).rejects.toThrow(/Reconnect/);
	expect(mock).toHaveBeenCalledTimes(1);
});
it('does not retry a throttled shipment or reveal vendor details', async () => {
	mock.mockResolvedValueOnce(
		Response.json(
			{ errors: [{ detail: token }] },
			{ status: 429, headers: { 'Retry-After': '9' } },
		),
	);
	await expect(
		api.shipments.delete({ orderId: 'shop 1', shipmentId: 25 }),
	).rejects.toMatchObject({ status: 429, retryAfter: 9000 });
	expect(String(mock.mock.calls[0]?.[0])).toContain('shop%201');
	expect(mock).toHaveBeenCalledTimes(1);
});
it('uses no option credentials on a missing managed account', async () => {
	const options = { authType: 'managed' as const, key: token };
	await expect(
		createCorsair({ plugins: [bigcartel(options)] }).bigcartel.api.account.get(
			{},
		),
	).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});
it.each(['pages.list', 'shipments.list'] as const)(
	'%s requests the next page with the documented bracket keys',
	async (id) => {
		const fixture = cases.find((c) => c.id === id)!;
		mock.mockResolvedValueOnce(Response.json(fixture.result));
		const [group, action] = id.split('.');
		await Reflect.get(
			Reflect.get(api, group!),
			action!,
		)({ ...fixture.args, limit: 10, offset: 20 });
		const url = new URL(String(mock.mock.calls[0]?.[0]));
		expect(url.pathname).toContain(
			id === 'pages.list' ? '/pages' : '/orders/LMFN-543196/shipments',
		);
		expect(Object.fromEntries(url.searchParams)).toEqual({
			'page[limit]': '10',
			'page[offset]': '20',
		});
	},
);
