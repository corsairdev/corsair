import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { teamtailor, teamtailorEndpointSchemas } from './index';

const key = '123';
const region = 'na'; // pair
const options = {
	key: 'configured',
	region: 'eu', // pair
};
const plugin = teamtailor(options);
const { db, cleanup } = createTestDatabase();
const { teamtailor: account } = createCorsair({
	plugins: [plugin],
	database: db,
	kek: Buffer.alloc(32, 7).toString('base64'),
});
beforeAll(async () => {
	await createIntegrationAndAccount(db, 'teamtailor');
	await account.keys.issue_new_dek();
	await account.keys.set_api_region(region); // pair
	await account.keys.set_api_key(key);
});
afterAll(cleanup);
type Fixture = {
	id: keyof typeof teamtailorEndpointSchemas;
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
		Object.keys(teamtailorEndpointSchemas).sort(),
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
		expect(url).toBe('https://api.na.teamtailor.com' + c.path);
		expect(opts).toMatchObject({
			method: c.method,
			credentials: 'omit',
			redirect: 'manual',
		});
		expect(opts?.headers).toEqual({
			Authorization: 'Token token=' + key,
			'X-Api-Version': '20240404',
			Accept: 'application/vnd.api+json',
			...(c.body === null
				? {}
				: { 'Content-Type': 'application/vnd.api+json' }),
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
	await expect(account.api.jobs.list({ size: 2 })).resolves.toEqual(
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
			const error = await account.api.jobs
				.list({ size: 2 })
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
		await expect(account.api.jobs.list({ size: 2 })).rejects.toThrow();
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
					get_api_region: async () => null, // pair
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
			'eu\n' + // pair
				'configured',
		);
		for (const scope of [
			{},
			{ hasExplicitAccount: true },
			{ hasExplicitAccount: false, tenantId: 'other' },
		])
			await expect(resolve(scope)).rejects.toBeInstanceOf(AuthMissingError);
		for (const [a, b] of [
			['na', null],
			[null, key],
		])
			await expect(
				resolve({
					hasExplicitAccount: false,
					keys: { get_api_region: async () => a, get_api_key: async () => b },
				}),
			).rejects.toBeInstanceOf(AuthMissingError); // pair
	},
);
it('follows the next cursor without following vendor hosts', async () => {
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({
				data: [],
				links: { next: 'https://example.com/?page[after]=MTA' },
			}),
		)
		.mockResolvedValueOnce(Response.json({ data: [] }));
	const page = await account.api.candidates.list({});
	await account.api.candidates.list({ after: page.nextCursor });
	expect(spy.mock.calls[1]?.[0]).toBe(
		'https://api.na.teamtailor.com/v1/candidates?page%5Bafter%5D=MTA',
	);
});
it('rejects an arbitrary region before fetch', async () => {
	await account.keys.set_api_region('example.com');
	try {
		await expect(account.api.jobs.list({})).rejects.toThrow();
	} finally {
		await account.keys.set_api_region('na');
	}
});

it.each([
	['locations.list', 'division'],
	['users.list', 'division'],
	['users.list', 'location'],
] as const)(
	'serializes %s %s selections without widening path IDs',
	async (id, filter) => {
		const fixture = cases.find((c) => c.id === id)!;
		const spy = jest.spyOn(globalThis, 'fetch');
		for (const value of ['null', '12', '12,34', '34,null']) {
			spy.mockResolvedValueOnce(mock(fixture.response));
			await call({ ...fixture, args: { [filter]: value } });
			const url = new URL(String(spy.mock.calls.at(-1)?.[0]));
			expect(url.searchParams.get('filter[' + filter + ']')).toBe(value);
		}
		for (const value of ['0', '12,', '12,,34', 'invalid', null]) {
			expect(
				teamtailorEndpointSchemas[id].input.safeParse({ [filter]: value })
					.success,
			).toBe(false);
		}
		for (const value of ['null', '12,null']) {
			for (const op of ['locations.get', 'users.get'] as const) {
				expect(
					teamtailorEndpointSchemas[op].input.safeParse({ id: value }).success,
				).toBe(false);
			}
		}
	},
);
