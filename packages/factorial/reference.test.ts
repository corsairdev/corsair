import type { CorsairEndpoint } from 'corsair/core';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { createFactorialOperation } from './endpoints';
import {
	FactorialManifestSchema,
	factorialManifest,
} from './endpoints/manifest';
import type { FactorialOperationId } from './endpoints/operation-types';
import type { FactorialContext } from './index';
import { factorial } from './index';
import wire from './wire-fixtures.json';

const BASE = 'https://api.factorialhr.com';
const ROOT = '/api/2026-10-01/resources';
const KEY = 'mock-factorial-api-key';
const CHALLENGE = 'mock-factorial-webhook-challenge';
const client = () => createCorsair({ plugins: [factorial({ key: KEY })] });

describe('published Factorial routes', () => {
	it('has a wire fixture for every operation', () => {
		expect(
			FactorialManifestSchema.parse(factorialManifest)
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
			const invoke = createFactorialOperation(
				id as FactorialOperationId,
			) as CorsairEndpoint<FactorialContext, unknown, unknown>;
			const context = {
				key: JSON.stringify(['production', 'api_key', KEY, CHALLENGE]),
			} as FactorialContext;
			await expect(invoke(context, input)).resolves.toEqual({
				ok: true,
				status: 204,
			});
			expect(fetch).toHaveBeenCalledTimes(1);
			const [address, request] = fetch.mock.calls[0] ?? [];
			expect(address).toBe(`${BASE}${url}`);
			expect(request?.method).toBe(method);
			expect(new Headers(request?.headers).get('x-api-key')).toBe(KEY);
			expect(
				request?.body === undefined ? null : JSON.parse(String(request.body)),
			).toEqual(body);
		},
	);
});

describe('Factorial wire examples', () => {
	it('uses the bracketed array filter and follows the documented cursor', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json({
					data: [{ id: '2', company_id: '1', first_name: 'Ana' }],
					meta: {
						end_cursor: '2',
						has_next_page: true,
						has_previous_page: false,
						total: 2,
					},
				}),
			)
			.mockResolvedValueOnce(
				Response.json({
					data: [{ id: '3', company_id: '1' }],
					meta: { end_cursor: '3', has_next_page: false, total: 2 },
				}),
			);
		const api = client().factorial.api;
		await expect(
			api.employees.list({ ids: ['2', '3'], limit: 1 }),
		).resolves.toMatchObject({
			data: [{ id: '2' }],
			meta: { end_cursor: '2', has_next_page: true },
		});
		await expect(
			api.employees.list({ ids: ['2', '3'], limit: 1, after_id: '2' }),
		).resolves.toMatchObject({
			data: [{ id: '3' }],
			meta: { has_next_page: false },
		});
		expect(fetch.mock.calls[0]?.[0]).toBe(
			`${BASE}${ROOT}/employees/employees?ids%5B%5D=2&ids%5B%5D=3&limit=1`,
		);
		expect(fetch.mock.calls[1]?.[0]).toBe(
			`${BASE}${ROOT}/employees/employees?ids%5B%5D=2&ids%5B%5D=3&limit=1&after_id=2`,
		);
	});

	it('sends the employee id and update fields in the documented JSON body', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(new Response(null, { status: 200 }));
		await expect(
			client().factorial.api.employees.update({ id: '2', first_name: 'Ana' }),
		).resolves.toEqual({ ok: true, status: 200 });
		const [url, request] = fetch.mock.calls[0] ?? [];
		expect(url).toBe(`${BASE}${ROOT}/employees/employees/2`);
		expect(request?.method).toBe('PUT');
		expect(JSON.parse(String(request?.body))).toEqual({
			id: '2',
			first_name: 'Ana',
		});
	});

	it('deletes a webhook subscription without sending a body', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(new Response(null, { status: 204 }));
		await expect(
			client().factorial.api.webhookSubscriptions.delete({ id: '1' }),
		).resolves.toEqual({ ok: true, status: 204 });
		expect(fetch).toHaveBeenCalledWith(
			`${BASE}${ROOT}/api_public/webhook_subscriptions/1`,
			expect.objectContaining({ method: 'DELETE', body: undefined }),
		);
	});

	it('uses bearer authentication in the Factorial demo environment', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json({ id: '2', first_name: 'Ana' }));
		const corsair = createCorsair({
			plugins: [
				factorial({
					authType: 'oauth_2',
					key: 'mock-factorial-bearer',
					environment: 'demo',
				}),
			],
		});
		await expect(
			corsair.factorial.api.employees.get({ id: '2' }),
		).resolves.toMatchObject({ id: '2' });
		expect(fetch).toHaveBeenCalledWith(
			`https://api.eu2.demo.factorial.dev${ROOT}/employees/employees/2`,
			expect.objectContaining({
				headers: expect.objectContaining({
					Authorization: 'Bearer mock-factorial-bearer',
				}),
			}),
		);
	});

	it.each(['', ' '])(
		'keeps the validation reason intact for blank identifier and name fields (%j)',
		async (value) => {
			jest
				.spyOn(globalThis, 'fetch')
				.mockResolvedValueOnce(
					Response.json(
						{ errors: { identifier: ["can't be blank"] } },
						{ status: 422 },
					),
				);
			await expect(
				client().factorial.api.employees.update({
					id: '2',
					identifier: value,
					first_name: value,
				}),
			).rejects.toThrow("Factorial HTTP 422: identifier: can't be blank");
		},
	);

	it('refuses unknown write fields before fetch', async () => {
		const fetch = jest.spyOn(globalThis, 'fetch');
		const input = { id: '2', first_name: 'Ana', first_nmae: 'Ana' };
		await expect(
			client().factorial.api.employees.update(input),
		).rejects.toThrow(/Accepted fields: .*first_name/);
		expect(fetch).not.toHaveBeenCalled();
	});

	it('strips identifiers, bank details and challenges from output including an unexpected write answer', async () => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json({
					id: '2',
					birthday_on: '1990-06-06',
					identifier: 'X9001123M',
					bank_number: 'ES0000001111222233334444',
					self_service: { challenge: CHALLENGE, password: 'mock-password' },
				}),
			)
			.mockResolvedValueOnce(
				Response.json([{ identifier: 'X9001123M', challenge: CHALLENGE }]),
			);
		const api = client().factorial.api;
		await expect(api.employees.get({ id: '2' })).resolves.toEqual({
			id: '2',
			birthday_on: '1990-06-06',
			self_service: {},
		});
		await expect(
			api.employees.update({ id: '2', first_name: 'Ana' }),
		).resolves.toEqual({ ok: true, status: 200, body: [{}] });
	});

	it('keeps rate limit metadata if retrying would exceed the retry budget', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json(
					{ message: 'Too Many Requests' },
					{ status: 429, headers: { 'Retry-After': '60' } },
				),
			);
		await expect(
			client().factorial.api.employees.get({ id: '2' }),
		).rejects.toMatchObject({ status: 429, retryAfter: 60_000 });
		expect(fetch).toHaveBeenCalledTimes(1);
	});
});

it('sends the documented deep-object evaluation filter with both values', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	await client().factorial.api.reviewEvaluations.list({
		with_targets_managed_by_filter: {
			manager_employee_id: '5',
			only_direct_reports: true,
		},
	});
	const [url] = fetch.mock.calls[0] ?? [];
	const params = new URL(String(url)).searchParams;
	expect(
		params.get('with_targets_managed_by_filter[manager_employee_id]'),
	).toBe('5');
	expect(
		params.get('with_targets_managed_by_filter[only_direct_reports]'),
	).toBe('true');
});

it('propagates a successful response stream interruption', async () => {
	const stream = new ReadableStream({
		start(controller) {
			controller.error(new Error('Mock body read failure'));
		},
	});
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(stream));
	await expect(client().factorial.api.employees.list({})).rejects.toThrow(
		'Mock body read failure',
	);
});

it('uses configured credentials with an empty database and prefers saved credentials', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'factorial');
		const account = createCorsair({
			plugins: [factorial({ key: KEY, environment: 'demo' })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		}).factorial;
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async () => new Response(null, { status: 204 }));
		await account.api.employees.get({ id: '2' });
		await account.keys.issue_new_dek();
		await expect(account.keys.get_api_key()).resolves.toBeNull();
		await account.api.employees.get({ id: '2' });
		await account.keys.set_api_key('   ');
		await account.api.employees.get({ id: '2' });
		await account.keys.set_api_key('mock-stored-credential');
		await account.api.employees.get({ id: '2' });
		expect(fetch).toHaveBeenCalledTimes(4);
		const origins = fetch.mock.calls.map(
			([url]) => new URL(String(url)).origin,
		);
		expect(origins).toEqual(
			Array(4).fill('https://api.eu2.demo.factorial.dev'),
		);
		const [uninitialized, fallback, blank, saved] = fetch.mock.calls.map(
			([, init]) => new Headers(init?.headers),
		);
		expect(uninitialized?.get('x-api-key')).toBe(KEY);
		expect(fallback?.get('x-api-key')).toBe(KEY);
		expect(blank?.get('x-api-key')).toBe(KEY);
		expect(saved?.get('x-api-key')).toBe('mock-stored-credential');
	} finally {
		db.cleanup();
	}
});

it('refreshes the stored OAuth connection when a configured bearer fallback is present', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'factorial');
		const corsair = createCorsair({
			plugins: [
				factorial({ authType: 'oauth_2', key: 'mock-option-fallback' }),
			],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		await corsair.keys.factorial.issue_new_dek();
		await corsair.keys.factorial.set_client_id('mock-factorial-client');
		await corsair.keys.factorial.set_client_secret('mock-factorial-secret');
		const account = corsair.factorial;
		await account.keys.issue_new_dek();
		await account.keys.set_access_token('mock-expired-factorial-token');
		await account.keys.set_expires_at('1');
		await account.keys.set_refresh_token('mock-factorial-refresh');
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json({
					access_token: 'mock-renewed-factorial-token',
					expires_in: 3600,
				}),
			)
			.mockResolvedValueOnce(Response.json({ id: '2' }));
		await expect(account.api.employees.get({ id: '2' })).resolves.toMatchObject(
			{ id: '2' },
		);
		expect(String(fetch.mock.calls[0]?.[0])).toMatch(/\/api\/oauth\/token$/);
		expect(
			new Headers(fetch.mock.calls[1]?.[1]?.headers).get('Authorization'),
		).toBe('Bearer mock-renewed-factorial-token');
	} finally {
		db.cleanup();
	}
});
