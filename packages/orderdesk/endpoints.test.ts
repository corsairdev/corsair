import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { reason } from './client';
import { orderdesk, orderdeskEndpointSchemas } from './index';

const key = 'mock-credential';
const plugin = orderdesk({ key: 'option', storeId: '123' });
const { db, cleanup } = createTestDatabase();
const { orderdesk: account } = createCorsair({
	plugins: [plugin],
	database: db,
	kek: Buffer.alloc(32, 7).toString('base64'),
});
beforeAll(async () => {
	await createIntegrationAndAccount(db, 'orderdesk');
	await account.keys.issue_new_dek();
	await account.keys.set_store_id('123');
	await account.keys.set_api_key(key);
});
afterAll(cleanup);
type Fixture = {
	id: keyof typeof orderdeskEndpointSchemas;
	args: Record<string, unknown>;
	method: string;
	path: string;
	body: object | null;
	response: object;
	status: number;
	risk: string;
};
const cases = require('./wire-cases.json') as Fixture[];
type Call = (args: object) => Promise<unknown>;
function invoke(test: Fixture) {
	const [group, name] = test.id.split('.');
	// Fixture names select different signatures at runtime. The cases check the wire request and result.
	const tree = account.api as unknown as Record<string, Record<string, Call>>;
	const call = group && name ? tree[group]?.[name] : undefined;
	if (!call) throw new Error('Unknown endpoint');
	return call(test.args);
}
const first = cases[0] as Fixture;
it('covers the complete API surface', () =>
	expect(cases.map((c) => c.id).sort()).toEqual(
		Object.keys(orderdeskEndpointSchemas).sort(),
	));
it.each(cases)('$id sends the documented request', async (c) => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(c.response, { status: c.status }));
	await expect(invoke(c)).resolves.toEqual(c.response);
	expect(plugin.endpointMeta?.[c.id]?.riskLevel).toBe(c.risk);
	expect(fetcher).toHaveBeenCalledTimes(1);
	const [url, sent] = fetcher.mock.lastCall ?? [];
	expect(url).toBe('https://app.orderdesk.me/api/v2' + c.path);
	expect(sent).toMatchObject({
		method: c.method,
		redirect: 'manual',
		credentials: 'omit',
	});
	const headers = new Headers({
		Accept: 'application/json',
		'ORDERDESK-API-KEY': '' + key,
		'ORDERDESK-STORE-ID': '123',
	});
	if (c.body) headers.set('Content-Type', 'application/json');
	expect(Object.fromEntries(new Headers(sent?.headers))).toEqual(
		Object.fromEntries(headers),
	);
	expect(
		sent?.body === undefined ? null : JSON.parse(String(sent.body)),
	).toEqual(c.body);
});
it.each(cases)('$id rejects empty responses without replay', async (c) => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null));
	await expect(invoke(c)).rejects.toThrow(/empty/);
	expect(fetcher).toHaveBeenCalledTimes(1);
});
it('rejects unknown inputs before transport', async () => {
	await expect(
		invoke({ ...first, args: { ...first.args, extra: '' } }),
	).rejects.toThrow(/Invalid/);
});
it.each([302, 429, 503])(
	'retains HTTP %i without leaking echoed data',
	async (status) => {
		const fetcher = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			Response.json(
				{ message: key + ' person@example.org' },
				{
					status,
					headers: { 'Retry-After': '90', Location: 'https://example.org' },
				},
			),
		);
		await expect(invoke(first)).rejects.toMatchObject({
			status,
			retryAfter: 90000,
			message: expect.not.stringMatching(/mock-credential|example/),
		});
		expect(fetcher).toHaveBeenCalledTimes(1);
	},
);
it('bounds read retries', async () => {
	const fetcher = jest.spyOn(globalThis, 'fetch');
	for (let i = 0; i < 4; i++)
		fetcher.mockResolvedValueOnce(
			new Response(null, { status: 429, headers: { 'Retry-After': '0' } }),
		);
	await expect(invoke(first)).rejects.toMatchObject({ status: 429 });
	expect(fetcher).toHaveBeenCalledTimes(4);
});
it('rejects malformed success', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ error: 'failed' }));
	await expect(invoke(first)).rejects.toThrow(/Invalid/);
});
it.each(['', '123', '!!!'])(
	'bounds and filters error text, case %#',
	(value) => {
		const start = Date.now();
		expect(reason({ message: 'a'.repeat(80000) + value }, value, 400)).toBe(
			'Invalid request',
		);
		expect(reason({ message: 'Validation failed' }, value, 422)).toBe(
			'Validation failed',
		);
		expect(Date.now() - start).toBeLessThan(process.env.CI ? 10000 : 100);
	},
);
it.each([true, false])(
	'isolates selected, legacy and named accounts with storage %s',
	async (storage) => {
		// These fixtures deliberately omit SDK state to test missing storage and legacy account selection.
		const build = plugin.keyBuilder;
		if (!build) throw new Error('Missing key builder');
		type Context = Parameters<typeof build>[0];
		const scope = (tenantId: string, selected?: boolean, saved?: string) =>
			({
				tenantId,
				...(selected === undefined ? {} : { hasExplicitAccount: selected }),
				keys: storage
					? {
							get_store_id: async () => (saved ? '123' : null),
							get_api_key: async () => saved ?? null,
						}
					: undefined,
			}) as unknown as Context;
		for (const ctx of [
			scope('default', true),
			scope('default'),
			scope('other', false),
		])
			await expect(build(ctx, 'endpoint')).rejects.toBeInstanceOf(
				AuthMissingError,
			);
		await expect(build(scope('default', false), 'endpoint')).resolves.toBe(
			'123\noption',
		);
		if (storage)
			await expect(
				build(scope('default', true, key), 'endpoint'),
			).resolves.toBe('123\n' + key);
	},
);
it.each([
	['123', null],
	[null, 'saved'],
])('rejects a partial stored login, case %#', async (store, key) => {
	const build = plugin.keyBuilder;
	if (!build) throw new Error('Missing key builder');
	await expect(
		build(
			{
				tenantId: 'default',
				hasExplicitAccount: false,
				keys: { get_store_id: async () => store, get_api_key: async () => key },
			} as unknown as Parameters<typeof build>[0],
			'endpoint',
		),
	).rejects.toBeInstanceOf(AuthMissingError);
});
it.each(['123', '!!!'])(
	'preserves numeric responses for unusual credentials, case %#',
	async (value) => {
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json(first.response));
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'orderdesk');
			const { orderdesk: account } = createCorsair({
				plugins: [orderdesk()],
				database: db,
				kek: Buffer.alloc(32, 4).toString('base64'),
			});
			await account.keys.issue_new_dek();
			await account.keys.set_store_id('123');
			await account.keys.set_api_key(value);
			const [group, name] = first.id.split('.');
			const tree = account.api as unknown as Record<
				string,
				Record<string, Call>
			>;
			const call = group && name ? tree[group]?.[name] : undefined;
			if (!call) throw new Error('Missing smoke operation');
			await expect(call(first.args)).resolves.toEqual(first.response);
			expect(
				new Headers(fetcher.mock.lastCall?.[1]?.headers).get(
					'ORDERDESK-API-KEY',
				),
			).toBe('' + value);
		} finally {
			cleanup();
		}
	},
);
const mutation = cases.find((c) => c.risk !== 'read');
if (mutation)
	it('does not replay an ambiguous write failure', async () => {
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(new Response(null, { status: 503 }));
		await expect(invoke(mutation)).rejects.toMatchObject({ status: 503 });
		expect(fetcher).toHaveBeenCalledTimes(1);
	});

it('prefers the vendor retry delay in seconds and preserves it on a blocked write', async () => {
	const write = cases.find((c) => c.method === 'POST')!;
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(null, {
			status: 429,
			headers: { 'x-retry-after': '8', 'Retry-After': '90' },
		}),
	);
	await expect(invoke(write)).rejects.toMatchObject({
		status: 429,
		retryAfter: 8000,
	});
	expect(wire).toHaveBeenCalledTimes(1);
});
it('uses the vendor delay for a throttled read', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response(null, {
				status: 429,
				headers: { 'X-Retry-After': '0', 'Retry-After': '90' },
			}),
		)
		.mockResolvedValueOnce(Response.json(first.response));
	await expect(invoke(first)).resolves.toEqual(first.response);
	expect(wire).toHaveBeenCalledTimes(2);
});

it('preserves order_shipments on order responses', async () => {
	const fixture = cases.find((c) => c.id === 'orders.get')!;
	const result = {
		status: 'success',
		order: {
			id: '123',
			order_shipments: [
				{ id: 51, carrier_code: 'UPS', tracking_number: '1Z999AA10123456784' },
			],
		},
	};
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json(result));
	await expect(invoke(fixture)).resolves.toEqual(result);
});
