import { randomBytes } from 'node:crypto';
import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { ilertEndpointMeta, ilertEndpoints } from './endpoints';
import type { IlertContext } from './index';
import { ilert } from './index';
import cases from './wire-cases.json';

const plugin = ilert({ key: 'configured' });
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
const ctx = { key: 'bound' } as IlertContext;
it.each(Object.entries(cases))(
	'%s sends documented arguments once',
	async (name, fixture) => {
		const [group, action] = name.split('.');
		// Fixture names select different signatures at runtime. The cases check the wire request and result.
		const endpoints = ilertEndpoints as unknown as Record<
			string,
			Record<string, (ctx: IlertContext, args: unknown) => Promise<unknown>>
		>;
		const call = endpoints[group ?? '']?.[action ?? ''];
		if (!call) throw Error('Missing operation');
		const mock = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json(fixture.reply));
		await expect(call(ctx, fixture.input)).resolves.toEqual(fixture.reply);
		expect(mock).toHaveBeenCalledTimes(1);
		const [url, init] = mock.mock.calls[0]!;
		expect(String(url)).toBe('https://api.ilert.com' + fixture.path);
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
			ilertEndpointMeta[name as keyof typeof ilertEndpointMeta].riskLevel,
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
		const error = await ilertEndpoints.teams
			.list({ ...ctx, key }, { 'start-index': 0, 'max-results': 5 })
			.catch((e: unknown) => e);
		expect(error).toMatchObject({ status: 429, retryAfter: 4000 });
		expect(JSON.stringify(error)).not.toContain(key);
		expect(mock).toHaveBeenCalledTimes(1);
	},
);
it('runs the smoke read through a temporary stored account', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'ilert');
		const account = createCorsair({
			plugins: [ilert()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		}).ilert;
		await account.keys.issue_new_dek();
		await account.keys.set_api_key('stored');
		const mock = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json([{ id: 12, name: 'Ops', visibility: 'PRIVATE' }]),
			);
		await account.api.teams.list({ 'start-index': 0, 'max-results': 5 });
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

it('honors a short Retry-After once on a bound GET', async () => {
	const api = createCorsair({ plugins: [plugin] }).ilert.api;
	const fixture = cases['teams.list'];
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response(null, { status: 429, headers: { 'Retry-After': '1' } }),
		)
		.mockResolvedValueOnce(Response.json(fixture.reply));
	await expect(api.teams.list(fixture.input)).resolves.toEqual(fixture.reply);
	expect(wire).toHaveBeenCalledTimes(2);
});
it('does not replay a write or wait out an extended quota', async () => {
	const api = createCorsair({ plugins: [plugin] }).ilert.api;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response(null, { status: 429, headers: { 'Retry-After': '86400' } }),
		)
		.mockResolvedValueOnce(
			new Response(null, { status: 429, headers: { 'Retry-After': '1' } }),
		);
	await expect(api.teams.list(cases['teams.list'].input)).rejects.toMatchObject(
		{ status: 429, retryAfter: 86400000 },
	);
	await expect(api.alerts.accept({ id: 12 })).rejects.toMatchObject({
		status: 429,
	});
	expect(wire).toHaveBeenCalledTimes(2);
});
