import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { reason } from './client';
import { aftership, aftershipEndpointSchemas } from './index';

const key = 'mock-credential';
const plugin = aftership({ authType: 'api_key', key: 'option' });
const { db, cleanup } = createTestDatabase();
const { aftership: account } = createCorsair({
	plugins: [plugin],
	database: db,
	kek: Buffer.alloc(32, 7).toString('base64'),
});
beforeAll(async () => {
	await createIntegrationAndAccount(db, 'aftership');
	await account.keys.issue_new_dek();

	await account.keys.set_api_key(key);
});
afterAll(cleanup);
type Schemas = typeof aftershipEndpointSchemas;
type Fixture = {
	[K in keyof Schemas]: {
		id: K;
		args: import('zod').input<Schemas[K]['input']>;
	};
}[keyof Schemas] & {
	method: string;
	path: string;
	body: object | null;
	response: object;
	status: number;
	risk: string;
};
const cases: Fixture[] = require('./wire-cases.json');
function invoke(test: Fixture, api = account.api) {
	switch (test.id) {
		case 'couriers.list':
			return api.couriers.list(test.args);
		case 'couriers.detect':
			return api.couriers.detect(test.args);
		case 'trackings.list':
			return api.trackings.list(test.args);
		case 'trackings.create':
			return api.trackings.create(test.args);
		case 'trackings.get':
			return api.trackings.get(test.args);
		case 'trackings.delete':
			return api.trackings.delete(test.args);
		case 'trackings.retrack':
			return api.trackings.retrack(test.args);
		case 'trackings.complete':
			return api.trackings.complete(test.args);
		case 'trackings.update':
			return api.trackings.update(test.args);
		case 'connections.list':
			return api.connections.list(test.args);
		case 'connections.get':
			return api.connections.get(test.args);
		default:
			throw new Error('Unknown fixture operation');
	}
}
const first = cases.find((c) => c.id === 'couriers.list')!;
it('covers the complete API surface', () =>
	expect(cases.map((c) => c.id).sort()).toEqual(
		Object.keys(aftershipEndpointSchemas).sort(),
	));
it.each(cases)('$id sends the documented request', async (c) => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(c.response, { status: c.status }));
	await expect(invoke(c)).resolves.toEqual(c.response);
	expect(plugin.endpointMeta?.[c.id]?.riskLevel).toBe(c.risk);
	expect(fetcher).toHaveBeenCalledTimes(1);
	const [url, sent] = fetcher.mock.lastCall ?? [];
	expect(url).toBe('https://api.aftership.com/tracking/2026-07' + c.path);
	expect(sent).toMatchObject({
		method: c.method,
		redirect: 'manual',
		credentials: 'omit',
	});
	const headers = new Headers({
		Accept: 'application/json',
		'as-api-key': '' + key,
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
		// @ts-expect-error Exercise the runtime guard with an undeclared property.
		account.api.couriers.list({ ...first.args, extra: '' }),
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
		const build = plugin.keyBuilder;
		if (!build) throw new Error('Missing key builder');
		type Context = Parameters<typeof build>[0];
		const scope = (
			tenantId: string,
			selected?: boolean,
			saved?: string,
		): Context => {
			const ctx = {
				authType: 'api_key' as const,
				options: plugin.options!,
				tenantId,
				...(selected === undefined ? {} : { hasExplicitAccount: selected }),
			};
			if (storage)
				return {
					...ctx,
					keys: { ...account.keys, get_api_key: async () => saved ?? null },
				};
			// @ts-expect-error Older runtimes can omit storage despite the current SDK type.
			return ctx;
		};
		for (const ctx of [
			scope('default', true),
			scope('default'),
			scope('other', false),
		])
			await expect(build(ctx, 'endpoint')).rejects.toBeInstanceOf(
				AuthMissingError,
			);
		await expect(build(scope('default', false), 'endpoint')).resolves.toBe(
			'option',
		);
		if (storage)
			await expect(
				build(scope('default', true, key), 'endpoint'),
			).resolves.toBe('' + key);
	},
);

it.each(['123', '!!!'])(
	'preserves numeric responses for unusual credentials, case %#',
	async (value) => {
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json(first.response));
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'aftership');
			const { aftership: account } = createCorsair({
				plugins: [aftership()],
				database: db,
				kek: Buffer.alloc(32, 4).toString('base64'),
			});
			await account.keys.issue_new_dek();

			await account.keys.set_api_key(value);
			await expect(invoke(first, account.api)).resolves.toEqual(first.response);
			expect(
				new Headers(fetcher.mock.lastCall?.[1]?.headers).get('as-api-key'),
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

it('forwards the courier slug alongside active', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(first.response));
	await invoke({ ...first, args: { active: true, slug: 'ups' } });
	const query = new URL(String(wire.mock.lastCall?.[0])).searchParams;
	expect(Object.fromEntries(query)).toEqual({ active: 'true', slug: 'ups' });
});
it.each([
	['couriers.detect', '20240229'],
	['trackings.create', '2024-02-29'],
	['trackings.create', '2024-02-29T12:13:14'],
	['trackings.create', '2024-02-29T12:13:14Z'],
])('preserves %s shipping date %s', async (id, tracking_ship_date) => {
	const c =
		id === 'couriers.detect'
			? cases.find((c) => c.id === 'couriers.detect')!
			: cases.find((c) => c.id === 'trackings.create')!;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(c.response, { status: c.status }));
	const args = { body: { ...c.args.body, tracking_ship_date } };
	if (c.id === 'couriers.detect')
		await account.api.couriers.detect({
			body: { ...c.args.body, tracking_ship_date },
		});
	else
		await account.api.trackings.create({
			body: { ...c.args.body, tracking_ship_date },
		});
	expect(JSON.parse(String(wire.mock.lastCall?.[1]?.body))).toEqual(args.body);
});
it.each([
	['couriers.detect', '20230229'],
	['couriers.detect', '2024-02-29'],
	['trackings.create', '20240229'],
])('rejects invalid %s shipping date %s', async (id, tracking_ship_date) => {
	const c =
		id === 'couriers.detect'
			? cases.find((c) => c.id === 'couriers.detect')!
			: cases.find((c) => c.id === 'trackings.create')!;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('unexpected'));
	await expect(
		c.id === 'couriers.detect'
			? account.api.couriers.detect({
					body: { ...c.args.body, tracking_ship_date },
				})
			: account.api.trackings.create({
					body: { ...c.args.body, tracking_ship_date },
				}),
	).rejects.toThrow(/Invalid/);
	expect(wire).not.toHaveBeenCalled();
});
