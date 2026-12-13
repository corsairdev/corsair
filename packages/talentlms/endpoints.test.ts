import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { talentlms, talentlmsEndpointSchemas } from './index';

const key = '123';
const portal = 'demo'; // pair
const options = {
	key: 'configured',
	portal: 'factory', // pair
};
const plugin = talentlms(options);
const { db, cleanup } = createTestDatabase();
const { talentlms: account } = createCorsair({
	plugins: [plugin],
	database: db,
	kek: Buffer.alloc(32, 7).toString('base64'),
});
beforeAll(async () => {
	await createIntegrationAndAccount(db, 'talentlms');
	await account.keys.issue_new_dek();
	await account.keys.set_api_portal(portal); // pair
	await account.keys.set_api_key(key);
});
afterAll(cleanup);
type Fixture = {
	id: keyof typeof talentlmsEndpointSchemas;
	args: Record<string, unknown>;
	method: string;
	path: string;
	body: unknown;
	response: unknown;
	expected: unknown;
	risk: string;
};
const cases = require('./wire-cases.json') as Fixture[];
function call(c: Fixture) {
	const [group = '', name = ''] = c.id.split('.');
	// Fixture names select different signatures at runtime. The cases check the wire request and result.
	const api = account.api as unknown as Record<
		string,
		Record<string, (input: unknown) => Promise<unknown>>
	>;
	const run = api[group]?.[name];
	if (!run) throw new Error('Unknown operation');
	return run(c.args);
}
function mock(body: unknown) {
	return Response.json(body);
}
it('covers every operation', () =>
	expect(cases.map((c) => c.id).sort()).toEqual(
		Object.keys(talentlmsEndpointSchemas).sort(),
	));
it.each(cases)(
	'$id sends the exact request using the stored account',
	async (c) => {
		const spy = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(mock(c.response));
		await expect(call(c)).resolves.toEqual(c.expected);
		expect(spy).toHaveBeenCalledTimes(1);
		const [url, opts] = spy.mock.calls[0] ?? [];
		expect(url).toBe('https://demo.talentlms.com' + c.path);
		expect(opts).toMatchObject({
			method: c.method,
			credentials: 'omit',
			redirect: 'manual',
		});
		expect(opts?.headers).toEqual({
			'X-API-Key': key,
			'X-API-Version': '2025-01-01',
			Accept: 'application/json',
			...(c.body === null ? {} : { 'Content-Type': 'application/json' }),
		});
		expect(opts?.body ? JSON.parse(String(opts.body)) : null).toEqual(c.body);
		expect(plugin.endpointMeta?.[c.id]?.riskLevel).toBe(c.risk);
	},
);
it.each(cases)('$id rejects malformed success without replay', async (c) => {
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ error: 'private@example.com' }));
	await expect(call(c)).rejects.toThrow(/response/);
	expect(spy).toHaveBeenCalledTimes(1);
});
it('runs the live smoke path with temporary encrypted storage', async () => {
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(mock(cases[0]?.response));
	await expect(account.api.portal.statistics({})).resolves.toEqual(
		cases[0]?.expected,
	);
	expect(spy).toHaveBeenCalledTimes(1);
});
it.each(['123', '!!!'])(
	'discards untrusted errors, keeps status and retry timing (%#)',
	async (secret) => {
		await account.keys.set_api_key(secret);
		try {
			const spy = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
				Response.json(
					{
						error: secret + ' private@example.com ' + 'a'.repeat(80000),
						name: 'Jane Doe',
						value: '',
					},
					{
						status: 429,
						statusText: 'Jane Doe',
						headers: { 'Retry-After': '7' },
					},
				),
			);
			const error = await account.api.portal
				.statistics({})
				.catch((e: Error) => e);
			expect(error).toMatchObject({ status: 429, retryAfter: 7000 });
			const message = String(error) + JSON.stringify(error);
			expect(message).not.toContain(secret);
			expect(message).not.toMatch(/private@|Jane Doe/);
			expect(spy).toHaveBeenCalledTimes(1);
		} finally {
			await account.keys.set_api_key(key);
		}
	},
);
it.each([200, 302, 503])(
	'fails closed on status %i with no body',
	async (status) => {
		const spy = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			new Response(null, {
				status,
				headers: { Location: 'https://example.com' },
			}),
		);
		await expect(account.api.portal.statistics({})).rejects.toThrow();
		expect(spy).toHaveBeenCalledTimes(1);
	},
);
it.each([true, false])(
	'isolates explicit and legacy accounts with storage %s',
	async (storage) => {
		// These fixtures deliberately omit SDK state to test missing storage and legacy account selection.
		const build = plugin.keyBuilder;
		if (!build) throw new Error('Missing key builder');
		const keys = storage
			? {
					get_api_key: async () => null,
					get_api_portal: async () => null, // pair
				}
			: undefined;
		const resolve = (scope: object) =>
			build(
				{ tenantId: 'default', keys, ...scope } as unknown as Parameters<
					typeof build
				>[0],
				'endpoint',
			);
		await expect(resolve({ hasExplicitAccount: false })).resolves.toBe(
			'factory\n' + // pair
				'configured',
		);
		for (const scope of [
			{},
			{ hasExplicitAccount: true },
			{ hasExplicitAccount: false, tenantId: 'other' },
		])
			await expect(resolve(scope)).rejects.toBeInstanceOf(AuthMissingError);
		for (const [a, b] of [
			['demo', null],
			[null, key],
		])
			await expect(
				resolve({
					hasExplicitAccount: false,
					keys: { get_api_portal: async () => a, get_api_key: async () => b },
				}),
			).rejects.toBeInstanceOf(AuthMissingError); // pair
	},
);
it('does not replay writes after an ambiguous service failure', async () => {
	const write = cases.find((c) => c.method === 'POST');
	if (!write) throw new Error('Missing write fixture');
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ message: 'private@example.com' }, { status: 503 }),
		);
	await expect(call(write)).rejects.toMatchObject({ status: 503 });
	expect(spy).toHaveBeenCalledTimes(1);
});
it.each(['x.example.com', 'example@host', 'host/path', 'host?x', '-bad'])(
	'rejects invalid portal labels before transport (%#)',
	async (portal) => {
		await account.keys.set_api_portal(portal);
		try {
			await expect(account.api.portal.statistics({})).rejects.toThrow();
		} finally {
			await account.keys.set_api_portal('demo');
		}
	},
);

it('retains courses with null, omitted and boolean catalog flags', async () => {
	const data = {
		_data: [
			{ id: 5, name: 'Course', is_hidden_from_catalog: null },
			{ id: 6, name: 'Private', is_hidden_from_catalog: true },
			{ id: 7, name: 'Public' },
		],
	};
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(mock(data));
	await expect(
		call(cases.find((c) => c.id === 'courses.list')!),
	).resolves.toEqual(data);
});
it('accepts null status for test results only', async () => {
	const data = { _data: { status: null, score: null } };
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(mock(data))
		.mockResolvedValueOnce(mock(data));
	await expect(
		call(cases.find((c) => c.id === 'progress.testResult')!),
	).resolves.toEqual(data);
	await expect(
		call(cases.find((c) => c.id === 'progress.unit')!),
	).rejects.toThrow(/Unexpected/);
});
