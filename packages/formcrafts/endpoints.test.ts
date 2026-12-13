import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { formcrafts, formcraftsEndpointSchemas } from './index';

const key = '123';
const options = { key: 'configured' };
const plugin = formcrafts(options);
const { db, cleanup } = createTestDatabase();
const { formcrafts: account } = createCorsair({
	plugins: [plugin],
	database: db,
	kek: Buffer.alloc(32, 7).toString('base64'),
});
beforeAll(async () => {
	await createIntegrationAndAccount(db, 'formcrafts');
	await account.keys.issue_new_dek();
	await account.keys.set_api_key(key);
});
afterAll(cleanup);
type Fixture = {
	id: keyof typeof formcraftsEndpointSchemas;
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
	if (body === 'binary')
		return new Response('hello', { headers: { 'Content-Type': 'text/plain' } });
	return Response.json(body);
}
it('covers every operation', () =>
	expect(cases.map((c) => c.id).sort()).toEqual(
		Object.keys(formcraftsEndpointSchemas).sort(),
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
		expect(url).toBe('https://api.formcrafts.com' + c.path);
		expect(opts).toMatchObject({
			method: c.method,
			credentials: 'omit',
			redirect: 'manual',
		});
		expect(opts?.headers).toEqual({
			Authorization: 'Basic ' + Buffer.from(key + ':').toString('base64'),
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
	await expect(
		account.api.workspaces.list({ limit: 5, after: '2024-02-01' }),
	).resolves.toEqual(cases[0]?.expected);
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
			const error = await account.api.workspaces
				.list({ limit: 5, after: '2024-02-01' })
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
		await expect(
			account.api.workspaces.list({ limit: 5, after: '2024-02-01' }),
		).rejects.toThrow();
		expect(spy).toHaveBeenCalledTimes(1);
	},
);
it.each([true, false])(
	'isolates explicit and legacy accounts with storage %s',
	async (storage) => {
		// These fixtures deliberately omit SDK state to test missing storage and legacy account selection.
		const build = plugin.keyBuilder;
		if (!build) throw new Error('Missing key builder');
		const keys = storage ? { get_api_key: async () => null } : undefined;
		const resolve = (scope: object) =>
			build(
				{ tenantId: 'default', keys, ...scope } as unknown as Parameters<
					typeof build
				>[0],
				'endpoint',
			);
		await expect(resolve({ hasExplicitAccount: false })).resolves.toBe(
			'configured',
		);
		for (const scope of [
			{},
			{ hasExplicitAccount: true },
			{ hasExplicitAccount: false, tenantId: 'other' },
		])
			await expect(resolve(scope)).rejects.toBeInstanceOf(AuthMissingError);
	},
);
it('uses the creation timestamp as a pagination boundary', async () => {
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(mock(cases[0]?.response))
		.mockResolvedValueOnce(Response.json({ data: [], has_more: false }));
	const first = await account.api.workspaces.list({});
	await account.api.workspaces.list({ before: first.data[0]?.created_at });
	expect(spy.mock.calls[1]?.[0]).toBe(
		'https://api.formcrafts.com/v2/workspaces?before=2024-02-05T14%3A29%3A38.856Z',
	);
});
it('rejects path traversal and invalid date filters', async () => {
	await expect(account.api.forms.get({ id: '..' })).rejects.toThrow(
		'Invalid Formcrafts',
	);
	await expect(account.api.forms.list({ after: 'yesterday' })).rejects.toThrow(
		'Invalid Formcrafts',
	);
});

it('recovers from a temporary 429 and caps consecutive retries', async () => {
	const limited = () =>
		new Response(null, { status: 429, headers: { 'Retry-After': '1' } });
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(limited())
		.mockResolvedValueOnce(mock(cases[0]!.response));
	const list = () =>
		account.api.workspaces.list({ limit: 5, after: '2024-02-01' });
	await expect(list()).resolves.toEqual(cases[0]!.expected);
	expect(wire).toHaveBeenCalledTimes(2);
	wire.mockImplementation(async () => limited());
	await expect(list()).rejects.toMatchObject({ status: 429, retryAfter: 1000 });
	expect(wire).toHaveBeenCalledTimes(6);
}, 10000);
it.each(['daily quota exceeded', 'monthly_limit_reached'])(
	'stops at %s',
	async (error) => {
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json(
					{ error },
					{ status: 429, headers: { 'Retry-After': '1' } },
				),
			);
		await expect(account.api.workspaces.list({})).rejects.toMatchObject({
			status: 429,
		});
		expect(wire).toHaveBeenCalledTimes(1);
	},
);

it.each(['0', 'Wed, 21 Oct 2015 07:28:00 GMT'])(
	'honors an immediate retry for %s',
	async (retryAfter) => {
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				new Response(null, {
					status: 429,
					headers: { 'Retry-After': retryAfter },
				}),
			)
			.mockResolvedValueOnce(mock(cases[0]!.response));
		await expect(account.api.workspaces.list({})).resolves.toEqual(
			cases[0]!.expected,
		);
		expect(wire).toHaveBeenCalledTimes(2);
	},
);
