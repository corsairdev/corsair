import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { fairing, fairingEndpointSchemas } from './index';
import fixtures from './reference-fixtures.json';

const key = 'unit-fairing-secret';
const client = () => createCorsair({ plugins: [fairing({ key })] }).fairing.api;

it('retrieves documented question targeting with the raw secret token', async () => {
	const fetch = jest.mocked(globalThis.fetch);
	fetch.mockResolvedValueOnce(
		Response.json(fixtures['questions.list']['200'][1]),
	);
	const result = await client().questions.list({ include_targeting: true });
	expect(result).toMatchObject({
		data: expect.arrayContaining([
			expect.objectContaining({ id: 1818, targeting: expect.any(Object) }),
		]),
	});
	const [url, init] = fetch.mock.calls[0] ?? [];
	expect(String(url)).toBe(
		'https://app.fairing.co/api/questions?include_targeting=true',
	);
	expect(init?.method).toBe('GET');
	expect(new Headers(init?.headers).get('authorization')).toBe(key);
});

it('follows the documented response cursor and keeps the original filters', async () => {
	const fetch = jest.mocked(globalThis.fetch);
	fetch
		.mockResolvedValueOnce(Response.json(fixtures['responses.list']['200'][0]))
		.mockResolvedValueOnce(Response.json({ data: [], next: null, prev: null }));
	const api = client();
	const args = { limit: 50, inserted_at_min: '2026-05-01T00:00:00Z' };
	const first = await api.responses.list(args);
	expect(first).toMatchObject({
		data: expect.arrayContaining([
			expect.objectContaining({ id: 'ENz45Kvbxru0B5X6kDN7Y' }),
		]),
		next: 'https://app.fairing.co/api/responses?starting_after=pk9ZDChjMNueWHZqHEF5Z',
	});
	if (!('next' in first) || !first.next)
		throw new Error('Missing Fairing pagination example.');
	const cursor = new URL(first.next).searchParams.get('starting_after');
	if (!cursor) throw new Error('Missing Fairing cursor.');
	expect(await api.responses.list({ ...args, starting_after: cursor })).toEqual(
		{ data: [], next: null, prev: null },
	);
	expect(String(fetch.mock.calls[0]?.[0])).toBe(
		'https://app.fairing.co/api/responses?inserted_at_min=2026-05-01T00%3A00%3A00Z&limit=50',
	);
	expect(String(fetch.mock.calls[1]?.[0])).toBe(
		'https://app.fairing.co/api/responses?starting_after=pk9ZDChjMNueWHZqHEF5Z&inserted_at_min=2026-05-01T00%3A00%3A00Z&limit=50',
	);
	expect(first).not.toHaveProperty('data.0.email');
});

it('posts the literal sources payload and returns the documented 207 partitions', async () => {
	const fetch = jest.mocked(globalThis.fetch);
	fetch.mockResolvedValueOnce(
		Response.json(fixtures['sources.createMany']['207'][0], { status: 207 }),
	);
	const result = await client().sources.createMany({
		body: {
			sources: [
				{ name: 'MrBeast', channel: 'YouTube', channel_source_id: '@MrBeast' },
				{ name: 'Crime Junkie', channel: 'Podcast' },
			],
		},
	});
	expect(result).toMatchObject({
		created: expect.any(Array),
		rejected: expect.any(Array),
		summary: { created: 1, rejected: 2 },
	});
	const [url, init] = fetch.mock.calls[0] ?? [];
	expect(String(url)).toBe('https://app.fairing.co/api/sources');
	expect(init?.method).toBe('POST');
	expect(init?.body).toBe(
		'{"sources":[{"name":"MrBeast","channel":"YouTube","channel_source_id":"@MrBeast"},{"name":"Crime Junkie","channel":"Podcast"}]}',
	);
});

it('keeps the vendor error when optional source handles are empty or punctuation', async () => {
	const fetch = jest.mocked(globalThis.fetch);
	for (const channel_source_id of ['', ' ', '@']) {
		fetch.mockResolvedValueOnce(
			Response.json(fixtures['sources.createMany']['422'][0], { status: 422 }),
		);
		await expect(
			client().sources.createMany({
				body: {
					sources: [
						{ name: 'Crime Junkie', channel: 'Podcast', channel_source_id },
					],
				},
			}),
		).rejects.toMatchObject({
			status: 422,
			message:
				'Fairing HTTP 422: Unprocessable Entity base: must contain at most 100 sources',
		});
	}
});

it('rejects simultaneous cursors and unknown nested source fields before sending', async () => {
	const fetch = jest.mocked(globalThis.fetch);
	await expect(
		client().responses.list({
			starting_after: 'ENz45Kvbxru0B5X6kDN7Y',
			ending_before: 'pk9ZDChjMNueWHZqHEF5Z',
		}),
	).rejects.toThrow('Choose starting_after or ending_before.');
	const source = {
		name: 'Crime Junkie',
		channel: 'Podcast' as const,
		tracking_token: 'do not send',
	};
	await expect(
		client().sources.createMany({ body: { sources: [source] } }),
	).rejects.toThrow('Unknown fields.');
	expect(fetch).not.toHaveBeenCalled();
});

it('keeps the relative quota reset and returns a long wait without retrying', async () => {
	const fetch = jest.mocked(globalThis.fetch);
	fetch.mockResolvedValueOnce(
		Response.json(
			{ status: 429, message: 'Too Many Requests' },
			{
				status: 429,
				headers: {
					'Retry-After': '61',
					'x-ratelimit-limit': '100',
					'x-ratelimit-remaining': '0',
					'x-ratelimit-reset': '61',
				},
			},
		),
	);
	await expect(client().responses.list({ limit: 50 })).rejects.toMatchObject({
		status: 429,
		retryAfter: 61_000,
		rateLimitLimit: 100,
		rateLimitRemaining: 0,
		message: 'Fairing HTTP 429: Too Many Requests',
	});
	expect(fetch).toHaveBeenCalledTimes(1);
});

it('accepts every published successful response example', () => {
	for (const [operation, cases] of Object.entries(fixtures)) {
		const schema =
			fairingEndpointSchemas[operation as keyof typeof fairingEndpointSchemas]
				.output;
		for (const [status, values] of Object.entries(cases)) {
			if (!status.startsWith('2')) continue;
			expect(values.length).toBeGreaterThan(0);
			for (const value of values)
				expect(schema.safeParse(value).success).toBe(true);
		}
	}
});

it('uses a default option with empty database keys, then prefers the stored key', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'fairing', 'default');
		const app = createCorsair({
			plugins: [fairing({ key })],
			database: db.db,
			kek: Buffer.alloc(32, 7).toString('base64'),
		});
		await app.keys.fairing.issue_new_dek();
		await app.fairing.keys.issue_new_dek();
		const fetch = jest.mocked(globalThis.fetch);
		fetch
			.mockResolvedValueOnce(Response.json({ data: [] }))
			.mockResolvedValueOnce(Response.json({ data: [] }));
		await app.fairing.api.questions.list({});
		await app.fairing.keys.set_api_key('unit-stored-fairing');
		await app.fairing.api.questions.list({});
		expect(
			fetch.mock.calls.map(([, init]) =>
				new Headers(init?.headers).get('authorization'),
			),
		).toEqual([key, 'unit-stored-fairing']);
	} finally {
		db.cleanup();
	}
});

it('refreshes a named tenant with Basic auth and replays an unauthorized read with the new bearer token', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'fairing', 'north');
		const app = createCorsair({
			plugins: [fairing({ authType: 'oauth_2' })],
			database: db.db,
			kek: Buffer.alloc(32, 9).toString('base64'),
			multiTenancy: true,
		});
		await app.keys.fairing.issue_new_dek();
		await app.keys.fairing.set_client_id('unit-client');
		await app.keys.fairing.set_client_secret('unit-secret');
		const tenant = app.withTenant('north').fairing;
		await tenant.keys.issue_new_dek();
		await tenant.keys.set_refresh_token('unit-refresh');
		await tenant.keys.set_access_token('unit-old');
		await tenant.keys.set_expires_at(String(Date.now() + 600_000));
		const fetch = jest.mocked(globalThis.fetch);
		fetch
			.mockResolvedValueOnce(
				Response.json({ error: 'unauthorized' }, { status: 401 }),
			)
			.mockResolvedValueOnce(
				Response.json({ access_token: 'unit-new', expires_in: 900 }),
			)
			.mockResolvedValueOnce(Response.json({ data: [] }));
		await expect(tenant.api.questions.list({})).resolves.toEqual({ data: [] });
		expect(fetch.mock.calls.map(([url]) => String(url))).toEqual([
			'https://app.fairing.co/api/questions',
			'https://app.fairing.co/oauth/api/token',
			'https://app.fairing.co/api/questions',
		]);
		const headers = fetch.mock.calls.map(([, init]) =>
			new Headers(init?.headers).get('authorization'),
		);
		expect(headers).toEqual([
			'Bearer unit-old',
			'Basic dW5pdC1jbGllbnQ6dW5pdC1zZWNyZXQ=',
			'Bearer unit-new',
		]);
		expect(
			Object.fromEntries(
				new URLSearchParams(String(fetch.mock.calls[1]?.[1]?.body)),
			),
		).toEqual({
			grant_type: 'refresh_token',
			refresh_token: 'unit-refresh',
		});
		expect(await tenant.keys.get_refresh_token()).toBe('unit-refresh');
	} finally {
		db.cleanup();
	}
});

it('does not replay source creation after an interrupted connection', async () => {
	const fetch = jest.mocked(globalThis.fetch);
	fetch.mockRejectedValueOnce(new Error('Connection lost'));
	const body = { sources: [{ name: 'Sample', channel: 'Podcast' as const }] };
	await expect(client().sources.createMany({ body })).rejects.toThrow(
		'Fairing connection failed.',
	);
	expect(fetch).toHaveBeenCalledTimes(1);
});

it('does not replay source creation after a server error', async () => {
	const fetch = jest.mocked(globalThis.fetch);
	fetch.mockResolvedValueOnce(Response.json({}, { status: 503 }));
	const body = { sources: [{ name: 'Sample', channel: 'Podcast' as const }] };
	await expect(client().sources.createMany({ body })).rejects.toMatchObject({
		status: 503,
	});
	expect(fetch).toHaveBeenCalledTimes(1);
});

it('requires a usable partial-success body before confirming the outcome', async () => {
	const fetch = jest.mocked(globalThis.fetch);
	const body = { sources: [{ name: 'Sample', channel: 'Podcast' as const }] };
	fetch.mockResolvedValueOnce(
		new Response(
			new ReadableStream({
				start(controller) {
					controller.error(new Error('Connection lost'));
				},
			}),
			{ status: 207 },
		),
	);
	await expect(client().sources.createMany({ body })).rejects.toThrow(
		'Could not read the Fairing response.',
	);
	fetch.mockResolvedValueOnce(Response.json({}, { status: 207 }));
	await expect(client().sources.createMany({ body })).rejects.toThrow(
		'Fairing returned an invalid partial-success result.',
	);
	expect(fetch).toHaveBeenCalledTimes(2);
});
