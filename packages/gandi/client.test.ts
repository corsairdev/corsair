import { createCorsair } from 'corsair/core';
import type { GandiPluginOptions } from './index';
import { gandi } from './index';

const make = (options: Partial<GandiPluginOptions> = {}) =>
	createCorsair({
		plugins: [
			gandi({ key: 'main', permissions: { mode: 'open' }, ...options }),
		],
	}).gandi.api;
const app = make();
const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});
const at = { domain: 'example.com' };
const done = { message: 'Confirmation message.' };
const header = (name: string) =>
	new Headers(mock.mock.calls[0]?.[1]?.headers).get(name);

it('keeps transfer codes and TSIG secrets out of replies', async () => {
	const domain = { id: 'a', fqdn: 'example.com' };
	mock.mockResolvedValueOnce(
		Response.json({ ...domain, authinfo: '8vyhljvJg+' }),
	);
	expect(await app.domains.get(at)).toEqual({ ...domain, authinfo: '[set]' });
	mock.mockResolvedValueOnce(Response.json([{ id: 'a', secret: 'aiG5ji3' }]));
	expect(await app.tsigKeys.list({})).toEqual([{ id: 'a', secret: '[set]' }]);
});

it('goes to the real account unless it is told to use the sandbox', async () => {
	mock.mockImplementation(async () => Response.json({ id: 'a' }));
	await app.organizations.getUser({});
	await make({ environment: 'Sandbox' }).organizations.getUser({});
	expect(mock.mock.calls.map(([url]) => new URL(String(url)).host)).toEqual([
		'api.gandi.net',
		'api.sandbox.gandi.net',
	]);
	await expect(
		make({ environment: 'test' }).organizations.getUser({}),
	).rejects.toThrow('environment');
	expect(mock).toHaveBeenCalledTimes(2);
});

it('checks an order without placing it', async () => {
	const answer = {
		status: 'error',
		errors: [{ name: 'duration', location: 'body', description: 'Too long' }],
	};
	mock.mockResolvedValueOnce(Response.json(answer));
	expect(
		await app.domains.renew({ ...at, duration: 9, dry_run: true }),
	).toEqual(answer);
	expect(header('Dry-Run')).toBe('1');
	expect(mock.mock.calls[0]?.[1]?.body).toBe('{"duration":9}');
});

it.each([undefined, false])(
	'places the order when dry_run is %s',
	async (dry_run) => {
		mock.mockResolvedValueOnce(Response.json(done, { status: 202 }));
		await app.domains.renew({ ...at, dry_run });
		expect(header('Dry-Run')).toBeNull();
		// The same answer is no success for a real order.
		mock.mockResolvedValueOnce(
			Response.json({ status: 'error', errors: [{ name: 'duration' }] }),
		);
		await expect(app.domains.renew({ ...at, dry_run })).rejects.toThrow(
			'reports an error. Check duration. Check the outcome',
		);
	},
);

it('tells where a new record is', async () => {
	const location = 'https://api.gandi.net/v5/template/templates/7f1c';
	mock.mockResolvedValueOnce(
		Response.json(done, { status: 201, headers: { Location: location } }),
	);
	expect(await app.domainTemplates.create({ name: 'a', payload: {} })).toEqual({
		...done,
		location,
	});
});

it('gives the place of a new record also without a body or an answer', async () => {
	const location = 'https://api.gandi.net/v5/domain/domains/a.com/hosts/ns1';
	const headers = { Location: location };
	mock.mockResolvedValueOnce(new Response(null, { status: 202, headers }));
	const glue = { domain: 'a.com', name: 'ns1', ips: ['192.0.2.1'] };
	expect(await app.glueRecords.create(glue)).toEqual({ location });
	mock.mockResolvedValueOnce(Response.json(done, { status: 202, headers }));
	expect(await app.glueRecords.create(glue)).toEqual({ ...done, location });
	mock.mockResolvedValueOnce(new Response(null, { status: 202 }));
	expect(await app.glueRecords.create(glue)).toBeNull();
	// This request has no body of its own.
	mock.mockResolvedValueOnce(
		Response.json({ id: 't1' }, { status: 201, headers }),
	);
	expect(await app.tsigKeys.create({})).toEqual({ id: 't1', location });
});

it('takes the environment from where the token is', async () => {
	const build = async (keys: object) =>
		JSON.parse(
			String(
				await gandi({ key: 'own', environment: 'sandbox' }).keyBuilder!(
					// Only the parts the key builder reads.
					{ tenantId: 'default', hasExplicitAccount: false, keys } as never,
					'endpoint',
				),
			),
		);
	const own = { key: 'own', environment: 'sandbox' };
	expect(await build({})).toEqual(own);
	expect(await build({ get_api_key: async () => 'stored' })).toEqual({
		key: 'stored',
	});
	expect(await build({ get_environment: async () => 'live' })).toEqual(own);
});

it('reads the redirect of a finished order as done', async () => {
	mock.mockResolvedValueOnce(
		new Response(null, {
			status: 303,
			headers: {
				Location: 'https://api.gandi.net/v5/domain/domains/example.com',
			},
		}),
	);
	expect(await app.domains.getOrderStatus(at)).toEqual({ step: 'DONE' });
});

it('reports a wrong token as 401 where the connection is checked', async () => {
	// The answer of the live server to a wrong token, on every route.
	const refusal = {
		object: 'HTTPForbidden',
		cause: 'Forbidden',
		code: 403,
		message: 'Access was denied to this resource.',
	};
	mock.mockImplementation(async () => Response.json(refusal, { status: 403 }));
	await expect(app.organizations.getUser({})).rejects.toMatchObject({
		status: 401,
	});
	// Elsewhere a good token can lack a permission.
	await expect(app.domains.list({})).rejects.toMatchObject({ status: 403 });
});
