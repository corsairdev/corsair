import type { CorsairEndpoint } from 'corsair/core';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { createJustworksOperation } from './endpoints';
import {
	JustworksManifestSchema,
	justworksManifest,
} from './endpoints/manifest';
import type { JustworksOperationId } from './endpoints/operation-types';
import type { JustworksContext } from './index';
import { justworks } from './index';
import wire from './wire-fixtures.json';

const HOST = 'https://public-api.justworks.com';
const TOKEN = 'mock-justworks-access-token';
const client = () => createCorsair({ plugins: [justworks({ key: TOKEN })] });

describe('published Justworks routes', () => {
	it('validates the manifest and has a fixture for every operation', () => {
		expect(
			JustworksManifestSchema.parse(justworksManifest)
				.operations.map(({ id }) => id)
				.sort(),
		).toEqual(wire.map(({ id }) => id).sort());
	});

	it.each(wire)(
		'sends $method $url',
		async ({ id, input, method, url, body }) => {
			const fetch = jest
				.spyOn(globalThis, 'fetch')
				.mockResolvedValueOnce(new Response(null, { status: 204 }));
			const invoke = createJustworksOperation(
				id as JustworksOperationId,
			) as CorsairEndpoint<JustworksContext, unknown, unknown>;
			await expect(
				invoke(
					{
						key: TOKEN,
						options: {
							environment: String(id).startsWith('webhooks.')
								? 'tour'
								: 'production',
						},
					} as JustworksContext,
					input,
				),
			).resolves.toEqual({ ok: true, status: 204 });
			expect(fetch).toHaveBeenCalledTimes(1);
			const [address, request] = fetch.mock.calls[0] ?? [];
			expect(address).toBe(
				`${String(id).startsWith('webhooks.') ? 'https://public-api.tour.justworks.com' : HOST}${url}`,
			);
			expect(request?.method).toBe(method);
			expect(new Headers(request?.headers).get('Authorization')).toBe(
				`${String(id).startsWith('webhooks.') ? 'Basic' : 'Bearer'} ${TOKEN}`,
			);
			expect(
				request?.body === undefined ? null : JSON.parse(String(request.body)),
			).toEqual(body);
		},
	);
});

describe('Justworks API', () => {
	it('returns the next cursor and passes it through on the follow-up request', async () => {
		const cursor = 'member_01j6ffn569w683aptpakmzjya1';
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json({ items: [{ id: cursor }], next_cursor: cursor }),
			)
			.mockResolvedValueOnce(Response.json({ items: [] }));
		const api = client().justworks.api;
		await expect(api.members.list({ limit: 1 })).resolves.toMatchObject({
			next_cursor: cursor,
		});
		await expect(api.members.list({ limit: 1, cursor })).resolves.toEqual({
			items: [],
		});
		expect(fetch.mock.calls[1]?.[0]).toBe(
			`${HOST}/v1/members?cursor=${cursor}&limit=1`,
		);
	});

	it.each(['', ' '])(
		'preserves the vendor error for a blank preferred name (%j)',
		async (preferred_name) => {
			const fetch = jest
				.spyOn(globalThis, 'fetch')
				.mockResolvedValueOnce(
					Response.json(
						{ message: 'Preferred name cannot be blank.' },
						{ status: 422 },
					),
				);
			await expect(
				client().justworks.api.members.update({
					member_id: 'member_01j6ffn569w683aptpakmzjya1',
					preferred_name,
				}),
			).rejects.toThrow('Justworks HTTP 422: Preferred name cannot be blank.');
			expect(JSON.parse(String(fetch.mock.calls[0]?.[1]?.body))).toEqual({
				preferred_name,
			});
		},
	);

	it('supports a note-free approval and sends the literal action suffix', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(new Response(null, { status: 204 }));
		const fixture = wire.find(({ id }) => id === 'timeOffRequests.approve');
		if (!fixture || !('request_id' in fixture.input))
			throw new Error('Missing Justworks approval fixture');
		const request_id = String(fixture.input.request_id);
		await expect(
			client().justworks.api.timeOffRequests.approve({ request_id }),
		).resolves.toEqual({ ok: true, status: 204 });
		expect(fetch).toHaveBeenCalledWith(
			`${HOST}/v1/time-off/requests/${request_id}:approve`,
			expect.objectContaining({ method: 'POST', body: undefined }),
		);
	});

	it('uses a scoped API key for company reads and refuses OAuth-only writes', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json({ id: 'company_01j6feh5sp5jr16vtnp95kyqby' }),
			);
		const api = createCorsair({
			plugins: [justworks({ authType: 'api_key', key: 'mock-justworks-key' })],
		}).justworks.api;
		await expect(api.company.get({})).resolves.toMatchObject({
			id: 'company_01j6feh5sp5jr16vtnp95kyqby',
		});
		expect(
			new Headers(fetch.mock.calls[0]?.[1]?.headers).get('X-API-Key'),
		).toBe('mock-justworks-key');
		await expect(
			api.members.update({
				member_id: 'member_01j6ffn569w683aptpakmzjya1',
				preferred_name: 'Ada',
			}),
		).rejects.toThrow('requires OAuth authorization');
		expect(fetch).toHaveBeenCalledTimes(1);
	});

	it('uses app Basic auth for webhook administration in Tour', async () => {
		const db = createTestDatabase();
		try {
			await createIntegrationAndAccount(db.db, 'justworks', 'harbor');
			const corsair = createCorsair({
				plugins: [justworks({ environment: 'tour' })],
				database: db.db,
				kek: '0123456789abcdef0123456789abcdef',
				multiTenancy: true,
			});
			await corsair.keys.justworks.issue_new_dek();
			await corsair.keys.justworks.set_client_id('mock-tour-client');
			await corsair.keys.justworks.set_client_secret('mock-tour-secret');
			const fetch = jest
				.spyOn(globalThis, 'fetch')
				.mockResolvedValueOnce(Response.json([]));
			await expect(
				corsair.withTenant('harbor').justworks.api.webhooks.list({}),
			).resolves.toEqual([]);
			const [url, init] = fetch.mock.calls[0] ?? [];
			expect(url).toBe('https://public-api.tour.justworks.com/v1/webhooks');
			expect(new Headers(init?.headers).get('Authorization')).toBe(
				`Basic ${Buffer.from('mock-tour-client:mock-tour-secret').toString('base64')}`,
			);
		} finally {
			db.cleanup();
		}
	});
});

it.each(['harbor', 'default'])(
	'refreshes a Justworks OAuth token after an expired-token 401 and replays the read once for %s',
	async (tenantId) => {
		const db = createTestDatabase();
		try {
			await createIntegrationAndAccount(db.db, 'justworks', tenantId);
			const corsair = createCorsair({
				plugins: [justworks({ key: 'mock-option-fallback' })],
				database: db.db,
				kek: '0123456789abcdef0123456789abcdef',
				multiTenancy: true,
			});
			await corsair.keys.justworks.issue_new_dek();
			await corsair.keys.justworks.set_client_id('mock-client');
			await corsair.keys.justworks.set_client_secret('mock-secret');
			const tenant = corsair.withTenant(tenantId).justworks;
			await tenant.keys.issue_new_dek();
			await tenant.keys.set_access_token('mock-expired-access');
			await tenant.keys.set_refresh_token('mock-refresh');
			const fetch = jest
				.spyOn(globalThis, 'fetch')
				.mockResolvedValueOnce(
					Response.json({ message: 'Access token expired.' }, { status: 401 }),
				)
				.mockResolvedValueOnce(
					Response.json({
						access_token: TOKEN,
						refresh_token: 'mock-new-refresh',
						expires_at: '2027-01-01T00:00:00Z',
						token_type: 'bearer',
						scope: 'company.basic:read',
					}),
				)
				.mockResolvedValueOnce(
					Response.json({ id: 'company_01j6feh5sp5jr16vtnp95kyqby' }),
				);
			await expect(tenant.api.company.get({})).resolves.toMatchObject({
				id: 'company_01j6feh5sp5jr16vtnp95kyqby',
			});
			const [url, init] = fetch.mock.calls[1] ?? [];
			expect(url).toBe(`${HOST}/oauth/token`);
			expect(new URLSearchParams(String(init?.body)).get('refresh_token')).toBe(
				'mock-refresh',
			);
			expect(
				new Headers(fetch.mock.calls[2]?.[1]?.headers).get('Authorization'),
			).toBe(`Bearer ${TOKEN}`);
			await expect(tenant.keys.get_refresh_token()).resolves.toBe(
				'mock-new-refresh',
			);
		} finally {
			db.cleanup();
		}
	},
);

it('sends an empty filter object when requesting a time-off balance report', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({}));
	await client().justworks.api.timeOffBalances.createReport({});
	const [url, init] = fetch.mock.calls[0] ?? [];
	expect(url).toBe(`${HOST}/v1/time-off/balances`);
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/json',
	);
	expect(init?.body).toBe('{}');
});

it('propagates a read failure after successful headers', async () => {
	const stream = new ReadableStream({
		start(controller) {
			controller.error(new Error('Mock body read failure'));
		},
	});
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(stream));
	await expect(client().justworks.api.company.get({})).rejects.toThrow(
		'Mock body read failure',
	);
});

it('uses configured credentials with an empty database and prefers saved credentials', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'justworks');
		const account = createCorsair({
			plugins: [justworks({ key: TOKEN, environment: 'tour' })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		}).justworks;
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async () => new Response(null, { status: 204 }));
		await account.api.company.get({});
		await account.keys.issue_new_dek();
		await expect(account.keys.get_access_token()).resolves.toBeNull();
		await account.api.company.get({});
		await account.keys.set_access_token('   ');
		await account.api.company.get({});
		await account.keys.set_access_token('mock-stored-credential');
		await account.api.company.get({});
		expect(fetch).toHaveBeenCalledTimes(4);
		const origins = fetch.mock.calls.map(
			([url]) => new URL(String(url)).origin,
		);
		expect(origins).toEqual(
			Array(4).fill('https://public-api.tour.justworks.com'),
		);
		const [uninitialized, fallback, blank, saved] = fetch.mock.calls.map(
			([, init]) => new Headers(init?.headers),
		);
		expect(uninitialized?.get('Authorization')).toBe(`Bearer ${TOKEN}`);
		expect(fallback?.get('Authorization')).toBe(`Bearer ${TOKEN}`);
		expect(blank?.get('Authorization')).toBe(`Bearer ${TOKEN}`);
		expect(saved?.get('Authorization')).toBe('Bearer mock-stored-credential');
	} finally {
		db.cleanup();
	}
});
