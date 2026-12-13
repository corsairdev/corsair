import { randomBytes } from 'node:crypto';
import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { instatusEndpointMeta, instatusEndpoints } from './endpoints';
import type { InstatusContext } from './index';
import { instatus } from './index';
import cases from './wire-cases.json';

const plugin = instatus({ key: 'configured' });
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
const ctx = { key: 'bound' } as InstatusContext;
it.each(Object.entries(cases))(
	'%s sends documented arguments once',
	async (name, fixture) => {
		const [group, action] = name.split('.');
		// Fixture names select different signatures at runtime. The cases check the wire request and result.
		const endpoints = instatusEndpoints as unknown as Record<
			string,
			Record<string, (ctx: InstatusContext, args: unknown) => Promise<unknown>>
		>;
		const call = endpoints[group ?? '']?.[action ?? ''];
		if (!call) throw Error('Missing operation');
		const mock = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json(fixture.reply));
		await expect(call(ctx, fixture.input)).resolves.toEqual(fixture.reply);
		expect(mock).toHaveBeenCalledTimes(1);
		const [url, init] = mock.mock.calls[0]!;
		expect(String(url)).toBe('https://api.instatus.com' + fixture.path);
		expect(init).toMatchObject({
			method: fixture.method,
			redirect: 'error',
			headers: {
				Authorization: 'Bearer bound',
				'Content-Type': 'application/json',
			},
		});
		expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
			'body' in fixture ? fixture.body : undefined,
		);
		expect(
			instatusEndpointMeta[name as keyof typeof instatusEndpointMeta].riskLevel,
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
		const error = await instatusEndpoints.pages
			.list({ ...ctx, key }, { page: 1, per_page: 5 })
			.catch((e: unknown) => e);
		expect(error).toMatchObject({ status: 429, retryAfter: 4000 });
		expect(JSON.stringify(error)).not.toContain(key);
		expect(mock).toHaveBeenCalledTimes(1);
	},
);
it('runs the smoke read through a temporary stored account', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'instatus');
		const account = createCorsair({
			plugins: [instatus()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		}).instatus;
		await account.keys.issue_new_dek();
		await account.keys.set_api_key('stored');
		const mock = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json([
					{ id: 'p1', name: 'Service', status: 'UP', subdomain: 'service' },
				]),
			);
		await account.api.pages.list({ page: 1, per_page: 5 });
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

it('requires publication choices and preserves numeric output', async () => {
	const mock = jest.spyOn(globalThis, 'fetch');
	await expect(
		instatusEndpoints.incidents.create(ctx, {
			...cases['incidents.create'].input,
			shouldPublish: undefined,
		} as never),
	).rejects.toThrow('Invalid');
	expect(mock).not.toHaveBeenCalled();
	mock.mockResolvedValueOnce(
		Response.json({ ...cases['components.get'].reply, uniqueEmail: 'private' }),
	);
	await expect(
		instatusEndpoints.components.get(
			{ ...ctx, key: '123456' },
			cases['components.get'].input,
		),
	).resolves.toEqual(cases['components.get'].reply);
});

it('accepts ongoing maintenance with null duration on list and get', async () => {
	const fixture = cases['maintenances.get'];
	const ongoing = { ...fixture.reply, duration: null };
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json([ongoing, fixture.reply]))
		.mockResolvedValueOnce(Response.json(ongoing));
	await expect(
		instatusEndpoints.maintenances.list(ctx, cases['maintenances.list'].input),
	).resolves.toEqual([ongoing, fixture.reply]);
	await expect(
		instatusEndpoints.maintenances.get(ctx, fixture.input),
	).resolves.toEqual(ongoing);
});
it('rejects updates without statuses or with unlisted component IDs before posting', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(cases['updates.create'].reply));
	const input = {
		...cases['updates.create'].input,
		status: 'INVESTIGATING' as const,
	};
	for (const statuses of [
		undefined,
		[{ id: 'unlisted', status: 'OPERATIONAL' as const }],
	]) {
		await expect(
			instatusEndpoints.updates.create(ctx, {
				...input,
				statuses,
			} as Parameters<typeof instatusEndpoints.updates.create>[1]),
		).rejects.toThrow('Invalid');
	}
	expect(wire).not.toHaveBeenCalled();
});
it('honors short Retry-After once for rate-limited reads', async () => {
	const api = createCorsair({ plugins: [plugin] }).instatus.api;
	const fixture = cases['pages.list'];
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response(null, { status: 429, headers: { 'Retry-After': '1' } }),
		)
		.mockResolvedValueOnce(Response.json(fixture.reply));
	await expect(api.pages.list(fixture.input)).resolves.toEqual(fixture.reply);
	expect(wire).toHaveBeenCalledTimes(2);
});
it('keeps long quota waits and writes non-retryable', async () => {
	const api = createCorsair({ plugins: [plugin] }).instatus.api;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response(null, { status: 429, headers: { 'Retry-After': '86400' } }),
		)
		.mockResolvedValueOnce(
			new Response(null, { status: 429, headers: { 'Retry-After': '1' } }),
		);
	await expect(api.pages.list(cases['pages.list'].input)).rejects.toMatchObject(
		{ status: 429, retryAfter: 86400000 },
	);
	await expect(
		api.updates.delete(cases['updates.delete'].input),
	).rejects.toMatchObject({ status: 429, retryAfter: 1000 });
	expect(wire).toHaveBeenCalledTimes(2);
});
