import type { CorsairEndpoint } from 'corsair/core';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { createEmploymentheroOperation } from './endpoints';
import {
	EmploymentheroManifestSchema,
	employmentheroManifest,
} from './endpoints/manifest';
import type { EmploymentheroOperationId } from './endpoints/operation-types';
import type { EmploymentheroContext } from './index';
import { employmenthero } from './index';
import responses from './response-examples.json';
import wire from './wire-fixtures.json';

const HOST = 'https://api.employmenthero.com';
const ORGANISATION = 'ba967883-a3db-44a0-b807-bfac746599f7';
const TOKEN = 'mock-employmenthero-access-token';
const client = () =>
	createCorsair({ plugins: [employmenthero({ key: TOKEN })] });

describe('published Employment Hero routes', () => {
	it('validates the manifest and has a fixture for every operation', () => {
		expect(
			EmploymentheroManifestSchema.parse(employmentheroManifest)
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
			const invoke = createEmploymentheroOperation(
				id as EmploymentheroOperationId,
			) as CorsairEndpoint<EmploymentheroContext, unknown, unknown>;
			await expect(
				invoke({ key: TOKEN } as EmploymentheroContext, input),
			).resolves.toEqual({ ok: true, status: 204 });
			expect(fetch).toHaveBeenCalledTimes(1);
			const [address, request] = fetch.mock.calls[0] ?? [];
			expect(address).toBe(`${HOST}${url}`);
			expect(request?.method).toBe(method);
			expect(new Headers(request?.headers).get('Authorization')).toBe(
				`Bearer ${TOKEN}`,
			);
			expect(
				request?.body === undefined ? null : JSON.parse(String(request.body)),
			).toEqual(body);
		},
	);
});

describe('Employment Hero HR response contracts', () => {
	it.each(responses)(
		'decodes the official $id response',
		async ({ id, response }) => {
			const example = wire.find((route) => route.id === id);
			if (!example) throw new Error('Missing operation example');
			jest
				.spyOn(globalThis, 'fetch')
				.mockResolvedValueOnce(Response.json(response));
			const invoke = createEmploymentheroOperation(
				id as EmploymentheroOperationId,
			) as CorsairEndpoint<EmploymentheroContext, unknown, unknown>;
			await expect(
				invoke({ key: TOKEN } as EmploymentheroContext, example.input),
			).resolves.toBeDefined();
		},
	);

	it('paginates employee pages with page_index and item_per_page', async () => {
		const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			Response.json({
				data: {
					items: [],
					page_index: 2,
					item_per_page: 20,
					total_count: 20,
				},
			}),
		);
		await client().employmenthero.api.employees.list({
			organisation_id: ORGANISATION,
			page_index: 2,
			item_per_page: 20,
		});
		expect(fetch.mock.calls[0]?.[0]).toBe(
			`${HOST}/api/v1/organisations/${ORGANISATION}/employees?page_index=2&item_per_page=20`,
		);
	});

	it.each(['', ' '])(
		'preserves the vendor error for a blank name (%j)',
		async (first_name) => {
			const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
				Response.json(
					{
						errors: [
							{ field: 'first_name', message: 'First name is required.' },
						],
					},
					{ status: 422 },
				),
			);
			const fixture = wire.find(({ id }) => id === 'employees.quickAdd');
			if (!fixture) throw new Error('Missing quick add request example');
			const invoke = createEmploymentheroOperation(
				'employees.quickAdd',
			) as CorsairEndpoint<EmploymentheroContext, unknown, unknown>;
			await expect(
				invoke({ key: TOKEN } as EmploymentheroContext, {
					...fixture.input,
					first_name,
				}),
			).rejects.toThrow(
				'Employment Hero HTTP 422: first_name: First name is required.',
			);
			expect(JSON.parse(String(fetch.mock.calls[0]?.[1]?.body))).toHaveProperty(
				'first_name',
				first_name,
			);
		},
	);

	it('rejects unsupported filters before fetching', async () => {
		const invoke = createEmploymentheroOperation(
			'employees.list',
		) as CorsairEndpoint<EmploymentheroContext, unknown, unknown>;
		await expect(
			invoke({ key: TOKEN } as EmploymentheroContext, {
				organisation_id: ORGANISATION,
				page: 2,
			}),
		).rejects.toThrow('unrecognized input fields');
	});

	it('removes financial identifiers and credentials from employee output', async () => {
		const fixture = responses.find(({ id }) => id === 'employees.get');
		if (!fixture) throw new Error('Missing employee response example');
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			Response.json({
				...fixture.response,
				access_token: TOKEN,
				tax_file_number: '000000001',
				abn: '000000002',
				unique_taxpayer_reference: '000000003',
			}),
		);
		const data = await client().employmenthero.api.employees.get({
			organisation_id: ORGANISATION,
			id: ORGANISATION,
		});
		expect(JSON.stringify(data)).not.toMatch(
			/mock-employmenthero-access-token|000000001|000000002|000000003/,
		);
	});

	it.each([
		['harbor', 'mock-expired-token'],
		['default', 'mock-expired-token'],
		['default', null],
	])(
		'refreshes the per-tenant access token and persists the rotated refresh token for %s with access token %p',
		async (tenantId, accessToken) => {
			const db = createTestDatabase();
			try {
				await createIntegrationAndAccount(db.db, 'employmenthero', tenantId);
				const corsair = createCorsair({
					plugins: [employmenthero({ key: 'mock-option-fallback' })],
					database: db.db,
					kek: '0123456789abcdef0123456789abcdef',
					multiTenancy: true,
				});
				await corsair.keys.employmenthero.issue_new_dek();
				await corsair.keys.employmenthero.set_client_id('mock-client');
				await corsair.keys.employmenthero.set_client_secret(
					'mock-client-secret',
				);
				const tenant = corsair.withTenant(tenantId).employmenthero;
				await tenant.keys.issue_new_dek();
				await tenant.keys.set_access_token(accessToken);
				await tenant.keys.set_expires_at('1');
				await tenant.keys.set_refresh_token('mock-expiring-refresh');
				const fetch = jest
					.spyOn(globalThis, 'fetch')
					.mockResolvedValueOnce(
						Response.json({
							access_token: TOKEN,
							refresh_token: 'mock-rotated-refresh',
							expires_in: 900,
						}),
					)
					.mockResolvedValueOnce(new Response(null, { status: 204 }));
				await expect(tenant.api.organisations.list({})).resolves.toEqual({
					ok: true,
					status: 204,
				});
				const [request, init] = fetch.mock.calls[0] ?? [];
				expect(request).toBe('https://oauth.employmenthero.com/oauth2/token');
				expect(
					Object.fromEntries(new URLSearchParams(String(init?.body))),
				).toEqual({
					client_id: 'mock-client',
					client_secret: 'mock-client-secret',
					grant_type: 'refresh_token',
					refresh_token: 'mock-expiring-refresh',
				});
				expect(
					new Headers(fetch.mock.calls[1]?.[1]?.headers).get('Authorization'),
				).toBe(`Bearer ${TOKEN}`);
				await expect(tenant.keys.get_refresh_token()).resolves.toBe(
					'mock-rotated-refresh',
				);
			} finally {
				db.cleanup();
			}
		},
	);
});

it.each(['', ' '])(
	'preserves the vendor error for a blank polling identifier (%j)',
	async (polling_key) => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json(
					{ message: 'Required field: polling_key.' },
					{ status: 400 },
				),
			);
		await expect(
			client().employmenthero.api.employees.listByPollingStatus({
				organisation_id: ORGANISATION,
				polling_key,
			}),
		).rejects.toThrow('Employment Hero HTTP 400: Required field: polling_key.');
		const [url] = fetch.mock.calls[0] ?? [];
		expect(new URL(String(url)).searchParams.get('polling_key')).toBe(
			polling_key,
		);
	},
);

it('sends an optional-body clock-in and encodes the disciplinary name filter', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }))
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	const api = client().employmenthero.api;
	await api.clockEvent.clockIn({
		organisation_id: ORGANISATION,
		employee_id: ORGANISATION,
	});
	expect(fetch.mock.calls[0]?.[1]?.body).toBe('{}');
	await api.disciplinarySummary.getSummary({
		organisation_id: ORGANISATION,
		start_date: '2026-04-01',
		end_date: '2026-04-15',
		name_filters: { manager: 'Lee', team: 'Support' },
	});
	const params = new URL(String(fetch.mock.calls[1]?.[0])).searchParams;
	expect(params.get('name_filters[manager]')).toBe('Lee');
	expect(params.get('name_filters[team]')).toBe('Support');
});

it('parses free-text employee custom-field records and propagates stream failures', async () => {
	const stream = new ReadableStream({
		start(controller) {
			controller.error(new Error('Mock body read failure'));
		},
	});
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ data: { items: [{ value: 'Optional text' }] } }),
		)
		.mockResolvedValueOnce(new Response(stream));
	const api = client().employmenthero.api;
	await expect(
		api.employeeCustomField.list({
			organisation_id: ORGANISATION,
			employee_id: ORGANISATION,
		}),
	).resolves.toMatchObject({ data: { items: [{ value: 'Optional text' }] } });
	await expect(
		api.employees.list({ organisation_id: ORGANISATION }),
	).rejects.toThrow('Mock body read failure');
});

it('uses configured credentials with an empty database and prefers saved credentials', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'employmenthero');
		const account = createCorsair({
			plugins: [employmenthero({ key: TOKEN })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		}).employmenthero;
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async () => new Response(null, { status: 204 }));
		await account.api.organisations.list({});
		await account.keys.issue_new_dek();
		await expect(account.keys.get_access_token()).resolves.toBeNull();
		await account.api.organisations.list({});
		await account.keys.set_access_token('   ');
		await account.api.organisations.list({});
		await account.keys.set_access_token('mock-stored-credential');
		await account.api.organisations.list({});
		expect(fetch).toHaveBeenCalledTimes(4);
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
