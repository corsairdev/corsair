import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { debounce, debounceEndpointSchemas } from './index';
import { smoke } from './smoke';

const key = 'stored-fixture';
const provider = debounce({ key: 'option-fixture' });
const { db, cleanup } = createTestDatabase();
const { debounce: account } = createCorsair({
	plugins: [provider],
	database: db,
	kek: Buffer.alloc(32, 7).toString('base64'),
});
beforeAll(async () => {
	await createIntegrationAndAccount(db, 'debounce');
	await account.keys.issue_new_dek();
	await account.keys.set_api_key(key);
});
afterAll(cleanup);
type Fixture = {
	id: string;
	args: object;
	url: string;
	response: unknown;
	expected?: unknown;
	headers?: Record<string, string>;
	body?: string;
	method?: string;
	risk?: string;
};
const cases = require('./wire-cases.json') as Fixture[];
function invoke(test: Fixture) {
	const [group, name] = test.id.split('.');
	// Fixture names select different signatures at runtime. The cases check the wire request and result.
	const api = account.api as unknown as Record<
		string,
		Record<string, (args: object) => Promise<unknown>>
	>;
	const call = group && name ? api[group]?.[name] : undefined;
	if (!call) throw new Error('Missing endpoint');
	return call(test.args);
}
function reply(value: unknown) {
	return typeof value === 'string' ? new Response(value) : Response.json(value);
}
it('covers all registered endpoints', () =>
	expect(cases.map((t) => t.id).sort()).toEqual(
		Object.keys(debounceEndpointSchemas).sort(),
	));
it.each(cases)(
	'$id matches the wire contract with stored credentials',
	async (test) => {
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(reply(test.response));
		await expect(invoke(test)).resolves.toEqual(test.expected ?? test.response);
		expect(wire).toHaveBeenCalledTimes(1);
		const [url, init] = wire.mock.calls[0] ?? [];
		expect(url).toBe(test.url);
		expect(init).toMatchObject({
			method: test.method ?? 'GET',
			credentials: 'omit',
			redirect: 'manual',
		});
		expect(Object.fromEntries(new Headers(init?.headers).entries())).toEqual({
			accept: 'application/json',
			...test.headers,
		});
		expect(init?.body).toBe(test.body);
		expect(
			provider.endpointMeta?.[test.id as keyof typeof debounceEndpointSchemas]
				?.riskLevel,
		).toBe(test.risk ?? 'read');
	},
);
it.each(cases)('$id rejects unknown arguments before fetch', async (t) => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(
		invoke({ ...t, args: { ...t.args, unexpected: '' } }),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
});
it.each(cases)(
	'$id rejects empty and malformed successes without replay',
	async (t) => {
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(new Response(''))
			.mockResolvedValueOnce(Response.json({ unexpected: true }));
		await expect(invoke(t)).rejects.toThrow();
		await expect(invoke(t)).rejects.toThrow();
		expect(wire).toHaveBeenCalledTimes(2);
	},
);
it.each([true, false])(
	'isolates unnamed and legacy accounts with storage %s',
	async (storage) => {
		// These fixtures deliberately omit SDK state to test missing storage and legacy account selection.
		const build = provider.keyBuilder;
		if (!build) throw new Error('Missing key builder');
		const resolve = (
			tenantId: string,
			flag: boolean | undefined,
			saved?: string,
		) => {
			const ctx = {
				tenantId,
				...(flag === undefined ? {} : { hasExplicitAccount: flag }),
				...(storage ? { keys: { get_api_key: async () => saved } } : {}),
			} as unknown as Parameters<typeof build>[0];
			return build(ctx, 'endpoint');
		};
		for (const [tenant, flag] of [
			['default', true],
			['default', undefined],
			['other', false],
			['other', true],
		] as const) {
			await expect(resolve(tenant, flag)).rejects.toBeInstanceOf(
				AuthMissingError,
			);
			if (storage) await expect(resolve(tenant, flag, key)).resolves.toBe(key);
		}
		await expect(resolve('default', false)).resolves.toBe('option-fixture');
	},
);
it.each([true, false])(
	'blocks explicitly selected empty accounts with database %s',
	async (storage) => {
		const temp = storage ? createTestDatabase() : undefined;
		try {
			if (temp) await createIntegrationAndAccount(temp.db, 'debounce');
			const client = createCorsair({
				plugins: [provider],
				multiTenancy: true,
				multiAccount: true,
				...(temp
					? { database: temp.db, kek: Buffer.alloc(32, 7).toString('base64') }
					: {}),
			});
			const selected = client.withTenant('default', {
				accounts: { debounce: 'debounce-account' },
				connectLinks: false,
			}).debounce;
			if (temp) await selected.keys.issue_new_dek();
			const wire = jest.spyOn(globalThis, 'fetch');
			await expect(selected.api.account.getBalance({})).rejects.toBeInstanceOf(
				AuthMissingError,
			);
			expect(wire).not.toHaveBeenCalled();
		} finally {
			temp?.cleanup();
		}
	},
);
it('runs the live smoke path against mocked transport', async () => {
	const first = cases[0];
	if (!first) throw new Error('Missing fixture');
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(reply(first.response));
	await expect(smoke(key)).resolves.toEqual(first.expected ?? first.response);
});
it.each(['123', '!?+'])(
	'keeps errors private for %s and preserves retry metadata',
	async (secret) => {
		const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			new Response(secret + 'a'.repeat(80000), {
				status: 429,
				headers: { 'Retry-After': '3' },
			}),
		);
		const task = smoke(secret);
		await expect(task).rejects.toMatchObject({ status: 429, retryAfter: 3000 });
		await expect(task).rejects.not.toThrow(secret);
		expect(wire).toHaveBeenCalledTimes(1);
	},
);
it.each([302, 503])('does not replay or follow HTTP %i', async (status) => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(null, {
			status,
			headers: { location: 'https://example.org/' },
		}),
	);
	await expect(account.api.account.getBalance({})).rejects.toMatchObject({
		status,
	});
	expect(wire).toHaveBeenCalledTimes(1);
});
it.each(['123', '!?+'])(
	'preserves typed fields with a colliding credential %s',
	async (secret) => {
		const first = cases[0];
		if (!first) throw new Error('Missing fixture');
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(reply(first.response));
		await expect(smoke(secret)).resolves.toEqual(
			first.expected ?? first.response,
		);
	},
);

it.each([
	'not a URL person@example.org',
	'https://person:password@example.org/list.csv',
])(
	'rejects malformed and credential-bearing upload URLs without exposing the input',
	async (url) => {
		const upload = cases.find((c) => c.id === 'lists.upload')!;
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockRejectedValue(new Error('unexpected request'));
		const error = await invoke({ ...upload, args: { url } }).catch(
			(cause: unknown) => cause,
		);
		expect(error).toBeInstanceOf(Error);
		expect(error).toMatchObject({
			message: expect.stringMatching(/^Invalid DeBounce input/),
		});
		expect(error).not.toHaveProperty('input');
		expect(wire).not.toHaveBeenCalled();
	},
);
