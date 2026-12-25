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

it('keeps transfer codes, TSIG secrets and HMAC keys out of replies', async () => {
	const domain = { id: 'a', fqdn: 'example.com' };
	mock.mockResolvedValueOnce(
		Response.json({ ...domain, authinfo: '8vyhljvJg+' }),
	);
	expect(await app.domains.get(at)).toEqual({ ...domain, authinfo: '[set]' });
	mock.mockResolvedValueOnce(Response.json([{ id: 'a', secret: 'aiG5ji3' }]));
	expect(await app.tsigKeys.list({})).toEqual([{ id: 'a', secret: '[set]' }]);
	const order = { subscription_id: 'a', eab_id: 'b' };
	mock.mockResolvedValueOnce(Response.json([{ ...order, eab_hmac: 'x9Kq' }]));
	expect(await app.acme.listSubscriptions({ sharing_id: 'b' })).toEqual({
		items: [{ ...order, eab_hmac: '[set]' }],
		total: null,
	});
	mock.mockResolvedValueOnce(Response.json({ ...order, eab_hmac: 'x9Kq' }));
	expect(
		await app.acme.getSubscription({ subscription_id: 'a', sharing_id: 'b' }),
	).toEqual({ ...order, eab_hmac: '[set]' });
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

it('says how many rows a list has on all pages', async () => {
	const record = {
		rrset_name: 'www',
		rrset_type: 'A',
		rrset_values: ['192.0.2.1'],
	};
	mock.mockResolvedValueOnce(
		Response.json([record], { headers: { 'Total-Count': '240' } }),
	);
	expect(await app.dnsRecords.list({ fqdn: 'example.com' })).toEqual({
		items: [record],
		total: 240,
	});
	mock.mockResolvedValueOnce(
		Response.json([], {
			headers: { 'Total-Count': '9', 'Filtered-Count': '0' },
		}),
	);
	expect(await app.domains.list({ fqdn: 'a*' })).toEqual({
		items: [],
		total: 0,
	});
	mock.mockResolvedValueOnce(Response.json([]));
	expect(await app.mailForwards.list({})).toEqual({ items: [], total: null });
});

it('reads the empty answer to a hosting action as a failure', async () => {
	mock.mockResolvedValueOnce(new Response(null, { status: 204 }));
	await expect(
		app.hosting.runAction({ instance_id: 'a', action: 'restart' }),
	).rejects.toThrow('Check the outcome before retrying');
});

it.each([
	[undefined, false],
	[true, true],
])(
	'orders mailboxes with a domain only when asked: %s',
	async (given, asked) => {
		mock.mockImplementation(async () => Response.json(done, { status: 202 }));
		const order = {
			fqdn: 'example.com',
			mailbox_optin: given,
			owner: {
				given: 'Alice',
				family: 'Doe',
				email: 'alice@example.org',
				streetaddr: '5 rue neuve',
				country: 'FR',
				type: 'individual' as const,
			},
		};
		await app.domains.register(order);
		await app.domainTransfers.start(order);
		for (const [, init] of mock.mock.calls)
			expect(JSON.parse(String(init?.body)).mailbox_optin).toBe(asked);
		expect(mock).toHaveBeenCalledTimes(2);
	},
);

it('passes on the warning of a checked order', async () => {
	mock.mockResolvedValueOnce(
		Response.json(
			{ status: 'success' },
			{ headers: { Warning: 'The balance is too low' } },
		),
	);
	expect(await app.domains.renew({ ...at, dry_run: true })).toEqual({
		status: 'success',
		warning: 'The balance is too low',
	});
});

it('says where an order is when its answer breaks off', async () => {
	const location = 'https://api.gandi.net/v5/domain/domains/example.com';
	const broken = () =>
		new ReadableStream({
			start(stream) {
				stream.error(new Error('gone'));
			},
		});
	mock.mockResolvedValueOnce(
		new Response(broken(), { status: 202, headers: { Location: location } }),
	);
	// The place is left out when it holds the token.
	const shop = make({ key: 'pat-1a2b3c' });
	await expect(shop.domains.renew(at)).rejects.toThrow(
		`The record is at ${location}. Check the outcome`,
	);
	mock.mockResolvedValueOnce(
		new Response(broken(), {
			status: 202,
			headers: { Location: `${location}?key=main` },
		}),
	);
	await expect(app.domains.renew(at)).rejects.toThrow(
		'broke off. Check the outcome',
	);
});

it('says where an order is when its answer has another shape', async () => {
	const location = 'https://api.gandi.net/v5/domain/domains/example.com';
	const shop = make({ key: 'pat-1a2b3c' });
	const odd = (place: string) =>
		mock.mockResolvedValueOnce(
			Response.json(
				{ message: {} },
				{ status: 202, headers: { Location: place } },
			),
		);
	odd(location);
	await expect(shop.domains.renew(at)).rejects.toThrow(
		`The record is at ${location}. Check the outcome`,
	);
	odd(`${location}/pat-1a2b3c`);
	await expect(shop.domains.renew(at)).rejects.toThrow(
		/does not know, at \w+\. Check/,
	);
});

it('takes an empty environment as the real account', async () => {
	mock.mockResolvedValueOnce(Response.json({ id: 'a' }));
	await make({ environment: '' }).organizations.getUser({});
	expect(String(mock.mock.calls[0]?.[0])).toMatch(
		/^https:\/\/api\.gandi\.net\//,
	);
});

it('takes the blank answer to a deleted subscription as done', async () => {
	const which = { subscription_id: 'a', sharing_id: 'b' };
	mock.mockResolvedValueOnce(new Response('', { status: 200 }));
	expect(await app.acme.deleteSubscription(which)).toBeNull();
	mock.mockResolvedValueOnce(Response.json(''));
	expect(await app.acme.deleteSubscription(which)).toBe('');
});
