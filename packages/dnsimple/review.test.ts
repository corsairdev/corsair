import { createCorsair } from 'corsair/core';
import { endpointSchemas, endpoints } from './endpoints';
import * as plugin from './index';

it('supports only account or user tokens, including a database-free connection', async () => {
	expect(Object.keys(plugin.dnsimple().authConfig!)).toEqual(['api_key']);
	expect(plugin.dnsimple().oauthConfig).toBeUndefined();
	expect('exchangeDNSimpleCode' in plugin).toBe(false);
	const client = createCorsair({
		plugins: [plugin.dnsimple({ key: 'token' })],
	});
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ data: [] }));
	await client.dnsimple.api.accounts.list({});
	expect(new Headers(spy.mock.calls[0]![1]?.headers).get('authorization')).toBe(
		'Bearer token',
	);
	await expect(
		plugin.dnsimple({ key: 'token' }).keyBuilder!(
			// The mock implements only the account methods used by the key builder.
			{ tenantId: 'other', hasExplicitAccount: false } as never,
			'endpoint',
		),
	).rejects.toThrow('auth-missing');
});
it.each(['HTTPS', 'SVCB', 'TLSA', 'TYPE64'])(
	'supports %s for both creation methods',
	(type) => {
		const args = { account: 1, zone: 'example.org' };
		const record = { name: '', type, content: 'sample' };
		endpointSchemas['records.create'].input.parse({ ...args, body: record });
		endpointSchemas['records.batchChange'].input.parse({
			...args,
			body: { creates: [record] },
		});
	},
);
it('uses the reset epoch and reports validation fields and plan failures', async () => {
	// The test supplies only the credential and callbacks this handler reads from the bound context.
	const ctx = { key: 'token' } as never;
	const spy = jest.spyOn(globalThis, 'fetch');
	for (const [status, reason] of [
		[400, 'ttl'],
		[402, 'payment refused'],
		[412, 'Feature unavailable'],
	] as const) {
		spy.mockResolvedValueOnce(
			Response.json({ errors: { ttl: ['private'] } }, { status }),
		);
		await expect(endpoints.accounts.list(ctx, {})).rejects.toThrow(reason);
	}
	const reset = Math.ceil(Date.now() / 1000) + 300;
	spy.mockResolvedValueOnce(
		new Response(null, {
			status: 429,
			headers: { 'X-RateLimit-Reset': String(reset) },
		}),
	);
	const error = await endpoints.accounts
		.list(ctx, {})
		.catch((e: { retryAfter: number }) => e);
	expect('retryAfter' in error && error.retryAfter).toBeGreaterThan(290000);
});

import { routes } from './endpoints/routes';

it('keeps consequential actions and their approval text visible', () => {
	expect(routes['domains.create'].description).toContain(
		'ge for the zone on each renewal invoice.',
	);

	expect(routes['zones.createSecondary'].description).toContain(
		'ge for the zone on each renewal invoice.',
	);

	expect(routes['domains.delete'].description).toContain(
		'from the account. This cannot be undone.',
	);

	expect(routes['registrar.register'].description).toContain(
		'acy and trustee services can cost extra.',
	);

	expect(routes['registrar.transfer'].description).toContain(
		'acy and trustee services can cost extra.',
	);

	expect(routes['registrar.authorizeTransferOut'].description).toContain(
		'tion code to the administrative contact.',
	);

	expect(routes['pushes.initiate'].description).toContain(
		'main to another account upon acceptance.',
	);

	expect(routes['zones.activate'].description).toContain(
		'e DNS hosting. Billing applies per zone.',
	);

	expect(routes['records.create'].description).toContain(
		' provider, including Route 53 and Azure.',
	);

	expect(routes['records.batchChange'].description).toContain(
		'Integrated DNS Providers do not support batch changes',
	);

	expect(routes['domains.create'].riskLevel).toBe('destructive');

	expect(routes['zones.createSecondary'].riskLevel).toBe('destructive');

	expect(routes['domains.delete'].riskLevel).toBe('destructive');

	expect(routes['registrar.register'].riskLevel).toBe('destructive');

	expect(routes['registrar.transfer'].riskLevel).toBe('destructive');

	expect(routes['registrar.authorizeTransferOut'].riskLevel).toBe(
		'destructive',
	);

	expect(routes['pushes.initiate'].riskLevel).toBe('destructive');

	expect(routes['zones.activate'].riskLevel).toBe('destructive');

	expect(routes['records.create'].riskLevel).toBe('destructive');

	expect(routes['records.batchChange'].riskLevel).toBe('destructive');
});

it.each([429, 503])(
	'never retries paid registrations after a %i through createCorsair',
	async (status) => {
		const client = createCorsair({
			plugins: [plugin.dnsimple({ key: 'test' })],
		});
		const spy = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(
				async () =>
					new Response(null, { status, headers: { 'Retry-After': '0' } }),
			);
		await expect(
			client.dnsimple.api.registrar.register({
				account: 1,
				domain: 'example.org',
				body: { registrant_id: 7 },
			}),
		).rejects.toMatchObject({ status });
		expect(spy).toHaveBeenCalledTimes(1);
	},
);
it('retries a briefly throttled read through createCorsair', async () => {
	const client = createCorsair({ plugins: [plugin.dnsimple({ key: 'test' })] });
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response(null, { status: 429, headers: { 'Retry-After': '0' } }),
		)
		.mockResolvedValueOnce(Response.json({ data: [] }));
	await expect(client.dnsimple.api.accounts.list({})).resolves.toMatchObject({
		data: [],
	});
	expect(spy).toHaveBeenCalledTimes(2);
});
