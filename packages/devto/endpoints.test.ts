import { randomBytes } from 'node:crypto';
import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { devtoEndpointMeta, devtoEndpoints } from './endpoints';
import type { DevtoContext } from './index';
import { devto } from './index';
import cases from './wire-cases.json';

const plugin = devto({ key: 'configured' });
function resolve(
	tenantId: string,
	flag: boolean | undefined,
	saved: string | null | undefined,
) {
	// These fixtures deliberately omit SDK state to test missing storage and legacy account selection.
	const builder = plugin.keyBuilder;
	if (!builder) throw Error('Missing key builder');
	return builder(
		{
			tenantId,
			...(flag === undefined ? {} : { hasExplicitAccount: flag }),
			keys:
				saved === undefined ? undefined : { get_api_key: async () => saved },
		} as unknown as Parameters<typeof builder>[0],
		'endpoint',
	);
}
it.each([null, undefined, ''])(
	'isolates selected and legacy accounts with storage case %#',
	async (saved) => {
		await expect(resolve('default', false, saved)).resolves.toBe('configured');
		for (const [tenant, flag] of [
			['default', true],
			['default', undefined],
			['another', false],
		] as const) {
			await expect(resolve(tenant, flag, saved)).rejects.toBeInstanceOf(
				AuthMissingError,
			);
			await expect(resolve(tenant, flag, 'stored')).resolves.toBe('stored');
		}
		await expect(resolve('default', false, 'stored')).resolves.toBe('stored');
	},
);
const ctx = { key: 'bound' } as DevtoContext;
it.each(Object.entries(cases))(
	'%s sends documented arguments once',
	async (name, fixture) => {
		const [group, action] = name.split('.');
		// Fixture names select different signatures at runtime. The cases check the wire request and result.
		const endpoints = devtoEndpoints as unknown as Record<
			string,
			Record<string, (ctx: DevtoContext, args: unknown) => Promise<unknown>>
		>;
		const call = endpoints[group ?? '']?.[action ?? ''];
		if (!call) throw Error('Missing operation');
		const mock = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json(fixture.reply));
		await expect(call(ctx, fixture.input)).resolves.toEqual(fixture.reply);
		expect(mock).toHaveBeenCalledTimes(1);
		const [url, init] = mock.mock.calls[0]!;
		expect(String(url)).toBe('https://dev.to' + fixture.path);
		expect(init).toMatchObject({
			method: fixture.method,
			redirect: 'error',
			headers: {
				'api-key': 'bound',
				'Content-Type': 'application/json',
				Accept: 'application/vnd.forem.api-v1+json',
			},
		});
		expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
			'body' in fixture ? fixture.body : undefined,
		);
		expect(
			devtoEndpointMeta[name as keyof typeof devtoEndpointMeta].riskLevel,
		).toBe(fixture.risk);
		await expect(
			call(ctx, { ...fixture.input, unexpected: '' }),
		).rejects.toThrow('Invalid');
		expect(mock).toHaveBeenCalledTimes(1);
		mock.mockResolvedValueOnce(new Response(''));
		await expect(call(ctx, fixture.input)).rejects.toThrow('Invalid');
		mock.mockResolvedValueOnce(Response.json({ error: 'bad' }));
		await expect(call(ctx, fixture.input)).rejects.toThrow('Invalid');
		mock.mockRejectedValueOnce(new Error('private'));
		await expect(call(ctx, fixture.input)).rejects.toThrow('request failed');
		expect(mock).toHaveBeenCalledTimes(4);
	},
);
it.each(['123456', '!?%'])(
	'drops large error echoes and retains Retry-After %#',
	async (key) => {
		const mock = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			new Response('x'.repeat(80000) + key, {
				status: 429,
				headers: { 'Retry-After': '4' },
			}),
		);
		const error = await devtoEndpoints.users
			.me({ ...ctx, key }, {})
			.catch((e: unknown) => e);
		expect(error).toMatchObject({ status: 429, retryAfter: 4000 });
		expect(JSON.stringify(error)).not.toContain(key);
		expect(mock).toHaveBeenCalledTimes(1);
	},
);
it('runs the smoke read through a temporary stored account', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'devto');
		const account = createCorsair({
			plugins: [devto()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		}).devto;
		await account.keys.issue_new_dek();
		await account.keys.set_api_key('stored');
		const mock = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json({ id: 12, username: 'author' }));
		await account.api.users.me({});
		expect(mock).toHaveBeenCalledWith(
			expect.anything(),
			expect.objectContaining({
				headers: expect.objectContaining({ 'api-key': 'stored' }),
			}),
		);
	} finally {
		cleanup();
	}
});

it('blocks publication overrides and requires an explicit choice', async () => {
	const mock = jest.spyOn(globalThis, 'fetch');
	const article = cases['articles.create'].input.article;
	for (const fields of [
		{ published: undefined },
		{ body_markdown: '---\npublished: true\n---\ntext' },
	]) {
		await expect(
			devtoEndpoints.articles.create(ctx, {
				article: { ...article, ...fields },
			} as never),
		).rejects.toThrow('Invalid');
	}
	expect(mock).not.toHaveBeenCalled();
});

it('preserves nested replies when listing and reading comment threads', async () => {
	const leaf = { id_code: 'c3', body_html: 'third', children: [] };
	const root = {
		id_code: 'a1',
		body_html: 'first',
		children: [{ id_code: 'b2', body_html: 'second', children: [leaf] }],
	};
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json([root]))
		.mockResolvedValueOnce(Response.json(root));
	await expect(
		devtoEndpoints.comments.list(ctx, { a_id: 42 }),
	).resolves.toEqual([root]);
	await expect(devtoEndpoints.comments.get(ctx, { id: 'a1' })).resolves.toEqual(
		root,
	);
});
