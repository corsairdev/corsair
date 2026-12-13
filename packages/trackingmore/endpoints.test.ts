import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { reason } from './client';
import { trackingmore, trackingmoreEndpointSchemas } from './index';

const key = 'mock-credential';
const plugin = trackingmore({ key: 'option' });
const { db, cleanup } = createTestDatabase();
const { trackingmore: account } = createCorsair({
	plugins: [plugin],
	database: db,
	kek: Buffer.alloc(32, 7).toString('base64'),
});
beforeAll(async () => {
	await createIntegrationAndAccount(db, 'trackingmore');
	await account.keys.issue_new_dek();

	await account.keys.set_api_key(key);
});
afterAll(cleanup);
type Fixture = {
	id: keyof typeof trackingmoreEndpointSchemas;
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
	const tree = account.api as unknown as Record<string, Record<string, Call>>;
	const call = group && name ? tree[group]?.[name] : undefined;
	if (!call) throw new Error('Unknown endpoint');
	return call(test.args);
}
const first = cases[0] as Fixture;
it('covers the complete API surface', () =>
	expect(cases.map((c) => c.id).sort()).toEqual(
		Object.keys(trackingmoreEndpointSchemas).sort(),
	));
it.each(cases)('$id sends the documented request', async (c) => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(c.response, { status: c.status }));
	await expect(invoke(c)).resolves.toEqual(c.response);
	expect(plugin.endpointMeta?.[c.id]?.riskLevel).toBe(c.risk);
	expect(fetcher).toHaveBeenCalledTimes(1);
	const [url, sent] = fetcher.mock.lastCall ?? [];
	expect(url).toBe('https://api.trackingmore.com/v4' + c.path);
	expect(sent).toMatchObject({
		method: c.method,
		redirect: 'manual',
		credentials: 'omit',
	});
	const headers = new Headers({
		Accept: 'application/json',
		'Tracking-Api-Key': '' + key,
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
		const build = plugin.keyBuilder;
		if (!build) throw new Error('Missing key builder');
		type Context = Parameters<typeof build>[0];
		const scope = (tenantId: string, selected?: boolean, saved?: string) =>
			({
				tenantId,
				...(selected === undefined ? {} : { hasExplicitAccount: selected }),
				keys: storage ? { get_api_key: async () => saved ?? null } : undefined,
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
			'option',
		);
		if (storage)
			await expect(
				build(scope('default', true, key), 'endpoint'),
			).resolves.toBe('' + key);
	},
);
it('blocks oversized batches before spending credits', async () => {
	await expect(
		account.api.trackings.batch({
			body: Array.from({ length: 41 }, () => ({
				tracking_number: 'LX123456789CN',
				courier_code: 'china-post',
			})),
		}),
	).rejects.toThrow(/Invalid/);
});
it.each(['123', '!!!'])(
	'preserves numeric responses for unusual credentials, case %#',
	async (value) => {
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json(first.response));
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'trackingmore');
			const { trackingmore: account } = createCorsair({
				plugins: [trackingmore()],
				database: db,
				kek: Buffer.alloc(32, 4).toString('base64'),
			});
			await account.keys.issue_new_dek();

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
					'Tracking-Api-Key',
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

it.each(['true', 'tracking'])(
	'sends the archive selector %s unchanged',
	async (archived_status) => {
		const c = cases.find((c) => c.id === 'trackings.list')!;
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json(c.response));
		await invoke({ ...c, args: { ...c.args, archived_status } });
		expect(
			new URL(String(wire.mock.calls[0]?.[0])).searchParams.get(
				'archived_status',
			),
		).toBe(archived_status);
	},
);
it.each([true, false, 'false', 'archived'])(
	'rejects invalid archive selectors (%#)',
	async (archived_status) => {
		const c = cases.find((c) => c.id === 'trackings.list')!;
		const wire = jest.spyOn(globalThis, 'fetch');
		await expect(
			invoke({ ...c, args: { ...c.args, archived_status } }),
		).rejects.toThrow(/Invalid/);
		expect(wire).not.toHaveBeenCalled();
	},
);
