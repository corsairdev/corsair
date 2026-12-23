// DNSimple developer reference examples for all public operations. The fixture bodies use example accounts and zones.
// https://developer.dnsimple.com/v2/ and https://developer.dnsimple.com/v2/openapi.json
import { readFileSync } from 'node:fs';
import { endpointSchemas, endpoints } from './endpoints';

type Case = {
	id: string;
	method: string;
	url: string;
	// Keys depend on the selected route and its validated input schema.
	args: Record<string, unknown>;
	// Request and response shapes vary by operation and are checked at runtime.
	response: unknown;
};
const cases: Case[] = JSON.parse(
	readFileSync(__dirname + '/wire.json', 'utf8'),
);
const key = 'mock-access';
it('covers all operations', () =>
	expect(cases.map((x) => x.id).sort()).toEqual(
		Object.keys(endpointSchemas).sort(),
	));
it.each(cases)(
	'$id sends the expected request and decodes the response',
	async (c) => {
		const [group, action] = c.id.split('.') as [keyof typeof endpoints, string];
		const run =
			// The fixture selects a handler dynamically, so its input type is known only at runtime.
			(
				endpoints[group] as Record<
					string,
					// Each operation validates the decoded reply with its own response schema.
					(ctx: never, args: never) => Promise<unknown>
				>
			)[action]!;
		const spy = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				c.response === null ? new Response(null) : Response.json(c.response),
			);
		// The test supplies only the credential and callbacks this handler reads from the bound context.
		const result = await run({ key } as never, c.args as never);
		expect(result).toEqual(c.response);
		expect(spy).toHaveBeenCalledTimes(1);
		const [url, init] = spy.mock.calls[0]!;
		expect(String(url)).toBe(c.url);
		expect(init?.method).toBe(c.method);
		expect(init?.redirect).toBe('manual');
		const headers = new Headers(init?.headers);
		expect(headers.get('Authorization')).toBe('Bearer ' + key);
		expect(headers.get('Accept')).toBe('application/json');
		expect(headers.get('Content-Type')).toBe(
			c.args.body ? 'application/json' : null,
		);
		expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
			c.args.body,
		);
	},
);
const additional: Partial<Case>[] = JSON.parse(
	readFileSync(__dirname + '/additional.json', 'utf8'),
);
it.each(additional)('$id accepts alternate published examples', (c) => {
	const schema = endpointSchemas[c.id as keyof typeof endpointSchemas];
	if (c.args) expect(schema.input.parse(c.args)).toEqual(c.args);
	else expect(schema.output.parse(c.response)).toEqual(c.response);
});
it('checks paths, preserves apex record names and rejects empty list envelopes', async () => {
	// The test supplies only the credential and callbacks this handler reads from the bound context.
	const ctx = { key } as never;
	await expect(
		endpoints.domains.get(ctx, { account: 1, domain: '..' }),
	).rejects.toThrow('input');
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(endpoints.domains.list(ctx, { account: 1 })).rejects.toThrow(
		'response',
	);
});
it('does not replay a registration after a service error', async () => {
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{ message: 'private' },
				{ status: 503, headers: { 'Retry-After': '10' } },
			),
		);
	await expect(
		// The test supplies only the credential and callbacks this handler reads from the bound context.
		endpoints.registrar.register({ key } as never, {
			account: 1,
			domain: 'example.com',
			body: { registrant_id: 7 },
		}),
	).rejects.toMatchObject({
		status: 503,
		retryAfter: 10000,
		message: expect.stringContaining('Check the outcome'),
	});
	expect(spy).toHaveBeenCalledTimes(1);
});
it('masks only callback passwords and leaves ordinary zone content intact', async () => {
	const spy = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			data: [{ id: 1, url: 'https://user:pass@example.org/hooks/a?filter=1' }],
		}),
	);
	expect(
		// The test supplies only the credential and callbacks this handler reads from the bound context.
		await endpoints.webhooks.list({ key } as never, { account: 1 }),
	).toEqual({
		data: [{ id: 1, url: 'https://user:***@example.org/hooks/a?filter=1' }],
	});
	const value = {
		data: { type: 'TXT', name: '', content: 'token=customer-content' },
	};
	spy.mockResolvedValueOnce(Response.json(value));
	expect(
		// The test supplies only the credential and callbacks this handler reads from the bound context.
		await endpoints.records.get({ key } as never, {
			account: 1,
			zone: 'example.org',
			zonerecord: 2,
		}),
	).toEqual(value);
});
it('passes page controls to accounts.list', async () => {
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 403 }));
	await expect(
		// The test supplies only the credential and callbacks this handler reads from the bound context.
		endpoints.accounts.list({ key } as never, { page: 2, per_page: 10 }),
	).rejects.toMatchObject({ status: 403 });
	const url = new URL(String(spy.mock.calls.at(-1)?.[0]));
	expect(Object.fromEntries(url.searchParams)).toMatchObject({
		page: '2',
		per_page: '10',
	});
});
it('passes page controls to webhooks.list', async () => {
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 403 }));
	await expect(
		// The test supplies only the credential and callbacks this handler reads from the bound context.
		endpoints.webhooks.list({ key } as never, {
			account: 1010,
			sort: 'id:asc',
			page: 2,
			per_page: 10,
		}),
	).rejects.toMatchObject({ status: 403 });
	const url = new URL(String(spy.mock.calls.at(-1)?.[0]));
	expect(Object.fromEntries(url.searchParams)).toMatchObject({
		page: '2',
		per_page: '10',
	});
});

it.each(['register', 'transfer', 'renew', 'restore'] as const)(
	'reports a pending %s without requiring a receipt',
	async (action) => {
		const input = cases.find((item) => item.id === 'registrar.' + action)!.args;
		const spy = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(new Response(null, { status: 202 }));
		await expect(
			// The test supplies only the credential and callbacks this handler reads from the bound context.
			endpoints.registrar[action]({ key } as never, input as never),
		).resolves.toEqual({ status: 'pending' });
		expect(spy).toHaveBeenCalledTimes(1);
	},
);
it('preserves comma-delimited analytics groupings and sort columns', async () => {
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 403 }));
	await expect(
		// The test supplies only the credential and callbacks this handler reads from the bound context.
		endpoints.analytics.query({ key } as never, {
			account: 1385,
			groupings: 'date,zone_name',
			sort: 'date:desc,zone_name:asc',
		}),
	).rejects.toMatchObject({ status: 403 });
	expect(new URL(String(spy.mock.calls[0]![0])).search).toBe(
		'?groupings=date%2Czone_name&sort=date%3Adesc%2Czone_name%3Aasc',
	);
});
