import { createHmac } from 'node:crypto';
import { performance } from 'node:perf_hooks';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import type { HeymarketOperationId } from './index';
import { heymarket, heymarketEndpointSchemas } from './index';
import { errorRedactor } from './privacy';
import fixtures from './wire-fixtures.json';

const key = 'unit-heymarket';
const api = (value = key) =>
	createCorsair({ plugins: [heymarket({ key: value })] }).heymarket.api;
const auth = () =>
	new Headers(jest.mocked(fetch).mock.lastCall?.[1]?.headers).get(
		'Authorization',
	);

it.each(Object.entries(fixtures.routes))(
	'uses the published route and body for %s',
	async (name, fixture) => {
		const [groupName, operation] = name.split('.');
		// Provider fixtures name heterogeneous operations. Check the operation at
		// runtime and pass fixture JSON through the endpoint input validation.
		const group: unknown = Reflect.get(api(), groupName ?? '');
		if (!group || typeof group !== 'object')
			throw new Error(`Unknown Heymarket fixture group: ${groupName}`);
		const call: unknown = Reflect.get(group, operation ?? '');
		if (typeof call !== 'function')
			throw new Error(`Unknown Heymarket fixture operation: ${name}`);
		jest.mocked(fetch).mockResolvedValueOnce(Response.json(fixture.response));
		expect(await call(fixture.args)).toEqual(fixture.response);
		const [url, options] = jest.mocked(fetch).mock.lastCall!;
		const expected = new URL(fixture.path, 'https://api.heymarket.com');
		for (const [field, value] of Object.entries(fixture.query))
			expected.searchParams.set(field, String(value));
		expect(String(url)).toBe(expected.toString());
		expect(options?.method).toBe(fixture.method);
		expect(auth()).toBe(`Bearer ${key}`);
		if ('body' in fixture.args)
			expect(JSON.parse(String(options?.body))).toEqual(fixture.args.body);
		else expect(options?.body).toBeUndefined();
	},
);

it('returns count strings for bare numeric responses, including zero', async () => {
	const client = api();
	jest
		.mocked(fetch)
		.mockResolvedValueOnce(new Response('0'))
		.mockResolvedValueOnce(new Response('36'))
		.mockResolvedValueOnce(new Response('9007199254740993'));
	await expect(client.contacts.count({ body: {} })).resolves.toBe('0');
	await expect(client.conversations.count({ body: {} })).resolves.toBe('36');
	await expect(client.messages.count({ body: {} })).resolves.toBe(
		'9007199254740993',
	);
});

it.each(
	fixtures.examples.map(([name, response]) => ({
		name: name as HeymarketOperationId,
		response,
	})),
)('accepts the published $name response example', ({ name, response }) => {
	expect(
		heymarketEndpointSchemas[name].output.safeParse(response).success,
	).toBe(true);
});

it('passes the documented page cursor to the next contact request', async () => {
	jest
		.mocked(fetch)
		.mockResolvedValueOnce(Response.json([{ id: 9980041, first: 'John' }]))
		.mockResolvedValueOnce(Response.json([]));
	expect(await api().contacts.list({ body: { limit: 20 } })).toEqual([
		{ id: 9980041, first: 'John' },
	]);
	await expect(
		api().contacts.list({ body: { limit: 20, page: 9980041 } }),
	).resolves.toEqual([]);
	expect(jest.mocked(fetch)).toHaveBeenLastCalledWith(
		new URL('https://api.heymarket.com/v2/contacts/list'),
		expect.objectContaining({
			method: 'POST',
			body: '{"limit":20,"page":9980041}',
		}),
	);
});

it('sends the reference SMS body and requires approval metadata', async () => {
	jest.mocked(fetch).mockResolvedValueOnce(Response.json({ id: 9980041 }));
	const body = {
		creator_id: 1,
		inbox_id: 1,
		phone_number: '16505551003',
		text: 'My first api message',
		local_id: '6d8d0429-3f15-4293-8d0b-38bf1dd5ca06',
	};
	expect(await api().messages.send({ body })).toEqual({ id: 9980041 });
	expect(jest.mocked(fetch)).toHaveBeenCalledWith(
		new URL('https://api.heymarket.com/v1/message/send'),
		expect.objectContaining({ method: 'POST' }),
	);
	expect(
		JSON.parse(String(jest.mocked(fetch).mock.lastCall?.[1]?.body)),
	).toEqual(body);
	expect(heymarket().endpointMeta?.['messages.send']?.riskLevel).toBe(
		'destructive',
	);
});

it('deletes a contact with the literal DELETE path and reads the plain acknowledgement', async () => {
	jest.mocked(fetch).mockResolvedValueOnce(new Response('ok'));
	await expect(api().contacts.deleteById({ id: 9980041 })).resolves.toBe('ok');
	expect(jest.mocked(fetch)).toHaveBeenCalledWith(
		new URL('https://api.heymarket.com/v1/contact/9980041'),
		expect.objectContaining({ method: 'DELETE', body: undefined }),
	);
});

it('passes the documented bad_data reason and checks both empty string paths', async () => {
	jest
		.mocked(fetch)
		.mockResolvedValueOnce(Response.json('bad_data', { status: 400 }));
	await expect(
		api().templates.create({ body: { title: '', content: { text: '' } } }),
	).rejects.toThrow('Heymarket HTTP 400: bad_data');
	expect(errorRedactor([''], { token: '', title: '' })('bad_data')).toBe(
		'bad_data',
	);
	expect(errorRedactor([''], { token: '', title: ' ' })('bad_data')).toBe(
		'bad_data',
	);
});

it.each(['87654', '!!!'])(
	'scrubs the full credential from errors for any key shape',
	async (credential) => {
		jest
			.mocked(fetch)
			.mockResolvedValueOnce(
				Response.json(`bad_data: ${credential}`, { status: 400 }),
			);
		await expect(api(credential).inboxes.list({})).rejects.toThrow(
			'Heymarket HTTP 400: bad_data: [REDACTED]',
		);
	},
);

it('preserves a numeric output that matches an authentication key', async () => {
	jest.mocked(fetch).mockResolvedValueOnce(Response.json([{ id: 87654 }]));
	await expect(api('87654').inboxes.list({})).resolves.toEqual([{ id: 87654 }]);
});

it('handles 80,000 characters without an email separator', () => {
	const text = 'a'.repeat(80_000);
	const started = performance.now();
	expect(errorRedactor([key], {})(text)).toBe(text);
	expect(performance.now() - started).toBeLessThan(
		process.env.CI ? 10_000 : 100,
	);
});

it('rejects an empty successful read and acknowledges an empty successful write', async () => {
	jest
		.mocked(fetch)
		.mockResolvedValueOnce(new Response('', { status: 200 }))
		.mockResolvedValueOnce(new Response('', { status: 200 }));
	await expect(api().inboxes.list({})).rejects.toThrow(
		'Heymarket returned an empty response',
	);
	await expect(
		api().contacts.deleteById({ id: 9980041 }),
	).resolves.toMatchObject({ ok: true, status: 200 });
});

it('signs the documented JWT and resolves every stored field before the default option', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'heymarket', 'default');
		const app = createCorsair({
			plugins: [heymarket({ key, secretId: 'default-service' })],
			database: db,
			kek: Buffer.alloc(32, 7).toString('base64'),
		});
		await app.keys.heymarket.issue_new_dek();
		await app.heymarket.keys.issue_new_dek();
		for (const [secret, issuer] of [
			[key, 'default-service'],
			['stored-signing-secret', 'default-service'],
			['stored-signing-secret', 'stored-service'],
		]) {
			jest.mocked(fetch).mockResolvedValueOnce(Response.json([]));
			await app.heymarket.api.inboxes.list({});
			const [header, payload, signature] = (auth() ?? '')
				.replace(/^Bearer /, '')
				.split('.');
			expect(JSON.parse(Buffer.from(header!, 'base64url').toString())).toEqual({
				alg: 'HS256',
				typ: 'JWT',
			});
			expect(JSON.parse(Buffer.from(payload!, 'base64url').toString())).toEqual(
				{
					iss: issuer,
					iat: expect.any(Number),
				},
			);
			expect(signature).toBe(
				createHmac('sha256', `${issuer}||${secret}`)
					.update(`${header}.${payload}`)
					.digest('base64url'),
			);
			if (secret === key)
				await app.heymarket.keys.set_api_key('stored-signing-secret');
			else if (issuer === 'default-service')
				await app.heymarket.keys.set_secret_id('stored-service');
		}
	} finally {
		cleanup();
	}
});

it('sends the recent page and preserves ascending order for a historical scan', async () => {
	const client = api();
	jest
		.mocked(fetch)
		.mockResolvedValueOnce(Response.json([]))
		.mockResolvedValueOnce(
			Response.json([{ id: 7, date: '2026-04-16T14:22:00Z' }]),
		)
		.mockResolvedValueOnce(Response.json([]));
	await client.messages.list({ body: {} });
	expect(jest.mocked(fetch).mock.lastCall?.[1]?.body).toBe('{}');
	const sorting = { ascending: true, order: 'created_at' as const };
	const history = await client.messages.list({
		body: { ...sorting, created_at: '2026-04-16T00:00:00Z' },
	});
	await client.messages.list({
		body: {
			...sorting,
			created_at: Array.isArray(history)
				? (history[0]?.date ?? undefined)
				: undefined,
		},
	});
	expect(
		JSON.parse(String(jest.mocked(fetch).mock.lastCall?.[1]?.body)),
	).toEqual({
		ascending: true,
		order: 'created_at',
		created_at: '2026-04-16T14:22:00Z',
	});
});

it('enforces the exclusive search modes and validates filter depth and total leaves', async () => {
	const client = api();
	const leaf = { field: 'name', op: 'eq', value: 'John Smith' };
	const check = (body: unknown) =>
		client.contacts.search({ body: body as never });
	await expect(check({})).rejects.toThrow('Supply exactly one');
	await expect(
		check({
			contact_channels: [{ channel_ids: ['15105553344'] }],
			filters: { conditions: [leaf] },
		}),
	).rejects.toThrow('Supply exactly one');
	await expect(
		check({
			filters: { conditions: [{ conditions: [{ conditions: [leaf] }] }] },
		}),
	).rejects.toThrow('Invalid Heymarket input');
	await expect(
		check({
			filters: {
				conditions: [
					{ conditions: Array(6).fill(leaf) },
					{ conditions: Array(5).fill(leaf) },
				],
			},
		}),
	).rejects.toThrow('Use at most ten leaf conditions');
	expect(fetch).not.toHaveBeenCalled();
	jest.mocked(fetch).mockResolvedValueOnce(Response.json([]));
	await expect(
		check({ filters: { conditions: [{ conditions: [leaf] }] } }),
	).resolves.toEqual([]);
});

it('keeps coupon codes on tracked destinations and removes credential parameters', async () => {
	jest.mocked(fetch).mockResolvedValueOnce(
		Response.json({
			original_url: 'https://example.com/promo?code=SUMMER&token=unit-token',
		}),
	);
	await expect(api().links.get({ id: 9 })).resolves.toMatchObject({
		original_url: 'https://example.com/promo?code=SUMMER&token=[REDACTED]',
	});
});
