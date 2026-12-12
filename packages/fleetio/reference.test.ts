import type { CorsairEndpoint } from 'corsair/core';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { createFleetioOperation } from './endpoints';
import { FleetioManifestSchema, fleetioManifest } from './endpoints/manifest';
import type { FleetioOperationId } from './endpoints/operation-types';
import type { FleetioContext } from './index';
import { fleetio } from './index';
import wire from './wire-fixtures.json';

const HOST = 'https://secure.fleetio.com';
const TOKEN = 'mock-fleetio-access-token';
const ACCOUNT = 'mock-fleetio-account-token';
const connector = JSON.stringify(['Token', TOKEN, ACCOUNT]);
const client = () =>
	createCorsair({ plugins: [fleetio({ key: TOKEN, accountToken: ACCOUNT })] });

describe('published Fleetio routes', () => {
	it('validates the manifest and has a fixture for every operation', () => {
		expect(
			FleetioManifestSchema.parse(fleetioManifest)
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
			const invoke = createFleetioOperation(
				id as FleetioOperationId,
			) as CorsairEndpoint<FleetioContext, unknown, unknown>;
			await expect(
				invoke({ key: connector } as FleetioContext, input),
			).resolves.toEqual({ ok: true, status: 204 });
			expect(fetch).toHaveBeenCalledTimes(1);
			const [address, request] = fetch.mock.calls[0] ?? [];
			expect(address).toBe(`${HOST}${url}`);
			expect(request?.method).toBe(method);
			expect(new Headers(request?.headers).get('Account-Token')).toBe(ACCOUNT);
			expect(new Headers(request?.headers).get('X-Api-Version')).toBe(
				'2025-05-05',
			);
			expect(new Headers(request?.headers).get('Authorization')).toBe(
				`Token ${TOKEN}`,
			);
			expect(
				request?.body === undefined ? null : JSON.parse(String(request.body)),
			).toEqual(body);
		},
	);
});

describe('Fleetio API 2025-05-05', () => {
	it('serializes nested filters and sorts and consumes the next cursor', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json({
					records: [{ id: 42, name: 'Unit 42', ownership: 'owned' }],
					next_cursor: 'mock-next-cursor',
				}),
			)
			.mockResolvedValueOnce(Response.json({ records: [], next_cursor: null }));
		const api = client().fleetio.api;
		await expect(
			api.vehicles.list({
				per_page: 1,
				filter: { name: { like: 'Unit' } },
				sort: { name: 'asc' },
			}),
		).resolves.toMatchObject({
			records: [{ id: 42 }],
			next_cursor: 'mock-next-cursor',
		});
		await expect(
			api.vehicles.list({ start_cursor: 'mock-next-cursor' }),
		).resolves.toMatchObject({ records: [] });
		expect(fetch.mock.calls[0]?.[0]).toBe(
			`${HOST}/api/vehicles?per_page=1&filter%5Bname%5D%5Blike%5D=Unit&sort%5Bname%5D=asc`,
		);
		expect(fetch.mock.calls[1]?.[0]).toBe(
			`${HOST}/api/vehicles?start_cursor=mock-next-cursor`,
		);
	});

	it.each(['', ' '])(
		'preserves Fleetio validation messages for a blank name and authorization value (%j)',
		async (value) => {
			const fetch = jest
				.spyOn(globalThis, 'fetch')
				.mockResolvedValueOnce(
					Response.json(
						{ errors: { name: ["can't be blank"] } },
						{ status: 422 },
					),
				)
				.mockResolvedValueOnce(
					Response.json(
						{ errors: { authorization: ["can't be blank"] } },
						{ status: 422 },
					),
				);
			const api = client().fleetio.api;
			await expect(
				api.vehicles.create({
					name: value,
					primary_meter_unit: 'mi',
					vehicle_status_id: 1,
					vehicle_type_id: 2,
				}),
			).rejects.toThrow("Fleetio HTTP 422: name: can't be blank");
			await expect(
				api.webhooks.create({
					url: 'https://example.com/fleetio',
					authorization: value,
				}),
			).rejects.toThrow("Fleetio HTTP 422: authorization: can't be blank");
			expect(fetch).toHaveBeenCalledTimes(2);
		},
	);

	it('does not report an interrupted successful response as a completed read', async () => {
		const aborted = new ReadableStream({
			start(controller) {
				controller.error(new Error('Mock body read failure'));
			},
		});
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(new Response(aborted, { status: 200 }));
		await expect(client().fleetio.api.users.getCurrent({})).rejects.toThrow(
			'Mock body read failure',
		);
	});

	it('masks signing secrets from webhook registration responses', async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			Response.json(
				{
					id: 42,
					url: 'https://example.com/fleetio',
					shared_key: 'mock-signing-secret',
					authorization: 'mock-authorization-value',
				},
				{ status: 201 },
			),
		);
		const response = await client().fleetio.api.webhooks.create({
			url: 'https://example.com/fleetio',
			vehicle_updated: true,
		});
		expect(response).toMatchObject({ id: 42 });
		expect(JSON.stringify(response)).not.toMatch(
			/mock-signing-secret|mock-authorization-value/,
		);
	});

	it.each(['harbor', 'default'])(
		'retains the account header when OAuth refreshes after a 401 for %s',
		async (tenantId) => {
			const db = createTestDatabase();
			try {
				await createIntegrationAndAccount(db.db, 'fleetio', tenantId);
				const oauth = fleetio({
					authType: 'oauth_2',
					key: 'mock-option-fallback',
				});
				expect(
					await oauth.oauthWebhookTenantLinkResolver?.({
						account_token: ACCOUNT,
					}),
				).toEqual({ linkType: 'account_token', externalId: ACCOUNT });
				const corsair = createCorsair({
					plugins: [oauth],
					database: db.db,
					kek: '0123456789abcdef0123456789abcdef',
					multiTenancy: true,
				});
				await corsair.keys.fleetio.issue_new_dek();
				await corsair.keys.fleetio.set_client_id('mock-fleetio-client');
				await corsair.keys.fleetio.set_client_secret('mock-fleetio-secret');
				const tenant = corsair.withTenant(tenantId).fleetio;
				await tenant.keys.issue_new_dek();
				await tenant.keys.set_account_token(ACCOUNT);
				await tenant.keys.set_access_token('mock-expired-token');
				await tenant.keys.set_refresh_token('mock-refresh-token');
				const fetch = jest
					.spyOn(globalThis, 'fetch')
					.mockResolvedValueOnce(
						Response.json({ error: 'Expired' }, { status: 401 }),
					)
					.mockResolvedValueOnce(
						Response.json({
							access_token: TOKEN,
							refresh_token: 'mock-new-refresh-token',
							expires_in: 3600,
						}),
					)
					.mockResolvedValueOnce(Response.json({ records: [] }));
				await expect(tenant.api.vehicles.list({})).resolves.toEqual({
					records: [],
				});
				expect(fetch.mock.calls[1]?.[0]).toBe(`${HOST}/oauth/token`);
				const headers = new Headers(fetch.mock.calls[2]?.[1]?.headers);
				expect(headers.get('authorization')).toBe(`Bearer ${TOKEN}`);
				expect(headers.get('account-token')).toBe(ACCOUNT);
				await expect(tenant.keys.get_refresh_token()).resolves.toBe(
					'mock-new-refresh-token',
				);
			} finally {
				db.cleanup();
			}
		},
	);
});

it('preserves template-defined fields on custom object writes', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }))
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	const api = client().fleetio.api;
	const custom_object = { custom_fields: { note: 'Checked', quantity: 3 } };
	await api.customObjects.create({ key: 'example-template', custom_object });
	await api.customObjects.update({ id: '42', custom_object });
	expect(JSON.parse(String(fetch.mock.calls[0]?.[1]?.body))).toEqual({
		key: 'example-template',
		custom_object,
	});
	expect(JSON.parse(String(fetch.mock.calls[1]?.[1]?.body))).toEqual({
		custom_object,
	});
});

it('uses configured credentials with an empty database and prefers saved credentials', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'fleetio');
		const account = createCorsair({
			plugins: [fleetio({ key: TOKEN, accountToken: ACCOUNT })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		}).fleetio;
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async () => new Response(null, { status: 204 }));
		await account.api.vehicles.list({});
		await account.keys.issue_new_dek();
		await expect(account.keys.get_api_key()).resolves.toBeNull();
		await account.api.vehicles.list({});
		await account.keys.set_api_key('   ');
		await account.keys.set_account_token('   ');
		await account.api.vehicles.list({});
		await account.keys.set_account_token(null);
		await expect(account.keys.get_account_token()).resolves.toBeNull();
		await account.keys.set_api_key('mock-stored-credential');
		await account.api.vehicles.list({});
		await account.keys.set_account_token('mock-stored-secondary-credential');
		await account.api.vehicles.list({});
		expect(fetch).toHaveBeenCalledTimes(5);
		const [uninitialized, fallback, blank, savedKey, saved] =
			fetch.mock.calls.map(([, init]) => new Headers(init?.headers));
		expect(uninitialized?.get('Authorization')).toBe(`Token ${TOKEN}`);
		expect(fallback?.get('Authorization')).toBe(`Token ${TOKEN}`);
		expect(blank?.get('Authorization')).toBe(`Token ${TOKEN}`);
		expect(savedKey?.get('Authorization')).toBe('Token mock-stored-credential');
		expect(savedKey?.get('Account-Token')).toBe(ACCOUNT);
		expect(saved?.get('Authorization')).toBe('Token mock-stored-credential');
		expect(fallback?.get('Account-Token')).toBe(ACCOUNT);
		expect(blank?.get('Account-Token')).toBe(ACCOUNT);
		expect(saved?.get('Account-Token')).toBe(
			'mock-stored-secondary-credential',
		);
	} finally {
		db.cleanup();
	}
});

it('sends multiple nested Fleetio filter values as one comma-separated parameter', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ records: [] }));
	await client().fleetio.api.imports.list({
		filter: { status: { include: ['pending', 'completed'] } },
	});
	const query = new URL(String(fetch.mock.calls[0]?.[0])).searchParams;
	expect(query.getAll('filter[status][include]')).toEqual([
		'pending,completed',
	]);
});
