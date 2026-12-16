import { randomBytes } from 'node:crypto';
import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { unkeyEndpointMeta, unkeyEndpoints } from './endpoints';
import type { UnkeyContext } from './index';
import { unkey } from './index';
import cases from './wire-cases.json';

const plugin = unkey({ key: 'configured' });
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
const ctx = { key: 'bound' } as UnkeyContext;
it.each(Object.entries(cases))(
	'%s sends documented arguments once',
	async (name, fixture) => {
		const [group, action] = name.split('.');
		// Fixture names select different signatures at runtime. The cases check the wire request and result.
		const endpoints = unkeyEndpoints as unknown as Record<
			string,
			Record<string, (ctx: UnkeyContext, args: unknown) => Promise<unknown>>
		>;
		const call = endpoints[group ?? '']?.[action ?? ''];
		if (!call) throw Error('Missing operation');
		const mock = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json(fixture.reply));
		await expect(call(ctx, fixture.input)).resolves.toEqual(fixture.reply);
		expect(mock).toHaveBeenCalledTimes(1);
		const [url, init] = mock.mock.calls[0]!;
		expect(String(url)).toBe('https://api.unkey.com' + fixture.path);
		expect(init).toMatchObject({
			method: fixture.method,
			redirect: 'error',
			headers: {
				Authorization: 'Bearer bound',
				'Content-Type': 'application/json',
				Accept: 'application/json',
			},
		});
		expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
			'body' in fixture ? fixture.body : undefined,
		);
		expect(
			unkeyEndpointMeta[name as keyof typeof unkeyEndpointMeta].riskLevel,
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
		const error = await unkeyEndpoints.projects
			.list({ ...ctx, key }, { limit: 5 })
			.catch((e: unknown) => e);
		expect(error).toMatchObject({ status: 429, retryAfter: 4000 });
		expect(JSON.stringify(error)).not.toContain(key);
		expect(mock).toHaveBeenCalledTimes(1);
	},
);
it('runs the smoke read through a temporary stored account', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'unkey');
		const account = createCorsair({
			plugins: [unkey()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		}).unkey;
		await account.keys.issue_new_dek();
		await account.keys.set_api_key('stored');
		const mock = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			Response.json({
				meta: { requestId: 'req_test' },
				data: [
					{
						id: 'proj_test',
						name: 'Example',
						slug: 'example',
						createdAt: 123456,
						deleteProtection: true,
					},
				],
				pagination: { hasMore: false },
			}),
		);
		await account.api.projects.list({ limit: 5 });
		expect(mock).toHaveBeenCalledWith(
			expect.anything(),
			expect.objectContaining({
				headers: expect.objectContaining({ Authorization: 'Bearer stored' }),
			}),
		);
	} finally {
		cleanup();
	}
});

it('drops nested configuration and preserves numeric fields', async () => {
	const fixture = cases['projects.get'];
	const reply = {
		...fixture.reply,
		data: {
			...fixture.reply.data,
			token: 'private',
			git: { password: 'hidden' },
		},
	};
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json(reply));
	await expect(
		unkeyEndpoints.projects.get({ ...ctx, key: '123456' }, fixture.input),
	).resolves.toEqual(fixture.reply);
});
