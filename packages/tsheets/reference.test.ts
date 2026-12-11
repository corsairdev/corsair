import type { CorsairEndpoint } from 'corsair/core';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { createTsheetsOperation } from './endpoints';
import { TsheetsManifestSchema, tsheetsManifest } from './endpoints/manifest';
import type { TsheetsOperationId } from './endpoints/operation-types';
import type { TsheetsContext } from './index';
import { tsheets } from './index';
import wire from './wire-fixtures.json';

const HOST = 'https://rest.tsheets.com';
const TOKEN = 'mock-tsheets-access-token';
const client = () => createCorsair({ plugins: [tsheets({ key: TOKEN })] });

describe('published QuickBooks Time routes', () => {
	it('validates the manifest and has a fixture for every operation', () => {
		expect(
			TsheetsManifestSchema.parse(tsheetsManifest)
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
			const invoke = createTsheetsOperation(
				id as TsheetsOperationId,
			) as CorsairEndpoint<TsheetsContext, unknown, unknown>;
			await expect(
				invoke({ key: TOKEN } as TsheetsContext, input),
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

describe('QuickBooks Time API v1', () => {
	it('sends CSV filters and follows the documented more flag with the next page', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json({
					results: {
						timesheets: { '1': { id: 1, user_id: 12, duration: 3600 } },
					},
					more: true,
				}),
			)
			.mockResolvedValueOnce(
				Response.json({ results: { timesheets: {} }, more: false }),
			);
		const api = client().tsheets.api;
		const params = { ids: [1, 2], limit: 1 };
		await expect(
			api.timesheets.list({ ...params, page: 1 }),
		).resolves.toMatchObject({
			results: { timesheets: { '1': { id: 1 } } },
			more: true,
		});
		await expect(
			api.timesheets.list({ ...params, page: 2 }),
		).resolves.toMatchObject({ more: false });
		expect(fetch.mock.calls[1]?.[0]).toBe(
			`${HOST}/api/v1/timesheets?ids=1%2C2&limit=1&page=2`,
		);
	});

	it.each(['', ' '])(
		'retains vendor diagnostics after a blank first name (%j)',
		async (first_name) => {
			const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
				Response.json(
					{
						error: { message: 'A first name is required.' },
						message: 'A first name is required.',
					},
					{ status: 417 },
				),
			);
			await expect(
				client().tsheets.api.users.update({ data: [{ id: 12, first_name }] }),
			).rejects.toThrow('QuickBooks Time HTTP 417: A first name is required.');
			expect(JSON.parse(String(fetch.mock.calls[0]?.[1]?.body))).toEqual({
				data: [{ id: 12, first_name }],
			});
		},
	);

	it('sends a clock-in with a history hint and preserves mixed item statuses', async () => {
		const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			Response.json({
				results: {
					timesheets: {
						'1': { id: 452, _status_code: 200, _status_message: 'Created' },
						'2': {
							_status_code: 406,
							_status_message: 'Time overlaps an existing entry.',
							_status_extra: 'User worker@example.com has a conflict.',
						},
					},
				},
			}),
		);
		const draft = {
			user_id: 12,
			jobcode_id: 2,
			type: 'regular' as const,
			start: '2026-04-15T09:00:00-04:00',
			end: '',
			origin_hint: 'Imported from dispatch',
		};
		await expect(
			client().tsheets.api.timesheets.create({
				data: [draft, { ...draft, user_id: 13 }],
			}),
		).resolves.toMatchObject({
			results: {
				timesheets: {
					'1': { _status_code: 200 },
					'2': {
						_status_code: 406,
						_status_message: 'Time overlaps an existing entry.',
						_status_extra: 'User [REDACTED] has a conflict.',
					},
				},
			},
		});
		expect(
			JSON.parse(String(fetch.mock.calls[0]?.[1]?.body)).data[0],
		).toMatchObject({ end: '', origin_hint: draft.origin_hint });
	});

	it('leaves a five-minute rate-limit response to the caller', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json(
					{ message: 'Too Many Requests' },
					{ status: 429, headers: { 'Retry-After': '300' } },
				),
			);
		await expect(
			client().tsheets.api.currentUser.get({}),
		).rejects.toMatchObject({ status: 429, retryAfter: 300000 });
		expect(fetch).toHaveBeenCalledTimes(1);
	});

	it.each(['harbor', 'default'])(
		'refreshes OAuth through /grant and retains the rotated token for %s',
		async (tenantId) => {
			const db = createTestDatabase();
			try {
				await createIntegrationAndAccount(db.db, 'tsheets', tenantId);
				const corsair = createCorsair({
					plugins: [
						tsheets({ authType: 'oauth_2', key: 'mock-option-fallback' }),
					],
					database: db.db,
					kek: '0123456789abcdef0123456789abcdef',
					multiTenancy: true,
				});
				await corsair.keys.tsheets.issue_new_dek();
				await corsair.keys.tsheets.set_client_id('mock-time-client');
				await corsair.keys.tsheets.set_client_secret('mock-time-secret');
				const tenant = corsair.withTenant(tenantId).tsheets;
				await tenant.keys.issue_new_dek();
				await tenant.keys.set_access_token('mock-expired-token');
				await tenant.keys.set_expires_at('1');
				await tenant.keys.set_refresh_token('mock-select-refresh');
				const fetch = jest
					.spyOn(globalThis, 'fetch')
					.mockResolvedValueOnce(
						Response.json({
							access_token: TOKEN,
							refresh_token: 'mock-rotated-refresh',
							expires_in: 3600,
						}),
					)
					.mockResolvedValueOnce(
						Response.json({
							results: { users: { '12': { id: 12, first_name: 'Mary' } } },
						}),
					);
				await expect(tenant.api.currentUser.get({})).resolves.toMatchObject({
					results: { users: { '12': { id: 12 } } },
				});
				const [url, init] = fetch.mock.calls[0] ?? [];
				expect(url).toBe(`${HOST}/api/v1/grant`);
				expect(new URLSearchParams(String(init?.body)).get('grant_type')).toBe(
					'refresh_token',
				);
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
	'does not scrub punctuation from errors for a blank password or username (%j)',
	async (value) => {
		const expected = 'The requested value is required.';
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json({ message: expected }, { status: 417 }),
			)
			.mockResolvedValueOnce(
				Response.json({ message: expected }, { status: 417 }),
			);
		const api = client().tsheets.api;
		await expect(
			api.users.update({ data: [{ id: 12, password: value }] }),
		).rejects.toThrow(`QuickBooks Time HTTP 417: ${expected}`);
		await expect(
			api.users.update({ data: [{ username: value }] }),
		).rejects.toThrow(`QuickBooks Time HTTP 417: ${expected}`);
		expect(fetch).toHaveBeenCalledTimes(2);
	},
);

it('uses numeric reverse ordering on the wire and keeps decimal jobcode rates and filter maps', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ results: { timesheets_deleted: {} }, more: false }),
		)
		.mockResolvedValueOnce(
			Response.json({
				results: {
					jobcodes: {
						'42': {
							id: 42,
							billable_rate: 37.5,
							filtered_customfielditems: { '117893': [703671] },
						},
					},
				},
				more: false,
			}),
		);
	const api = client().tsheets.api;
	await api.deletedTimesheets.list({
		modified_since: '2026-04-15T00:00:00Z',
		order_results_reverse: false,
	});
	expect(
		new URL(String(fetch.mock.calls[0]?.[0])).searchParams.get(
			'order_results_reverse',
		),
	).toBe('0');
	await expect(api.jobcodes.list({})).resolves.toMatchObject({
		results: {
			jobcodes: {
				'42': {
					billable_rate: 37.5,
					filtered_customfielditems: { '117893': [703671] },
				},
			},
		},
	});
});

it('drops the employee panel password from effective settings', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			results: {
				effective_settings: {
					'11': { emp_panel_passwd: 'mock-private-panel-password' },
				},
			},
		}),
	);
	const result = await client().tsheets.api.effectiveSettings.list({});
	expect(JSON.stringify(result)).not.toContain('mock-private-panel-password');
});

it('validates clocked and manual entries against their own fields', async () => {
	const invoke = createTsheetsOperation('timesheets.create') as CorsairEndpoint<
		TsheetsContext,
		unknown,
		unknown
	>;
	await expect(
		invoke({ key: TOKEN } as TsheetsContext, {
			data: [
				{
					user_id: 1,
					jobcode_id: 2,
					type: 'manual',
					date: '2026-04-15',
					duration: 3600,
					start: '2026-04-15T09:00:00-04:00',
					end: '2026-04-15T17:00:00-04:00',
				},
			],
		}),
	).rejects.toThrow('Invalid QuickBooks Time input');
});

it('uses configured credentials with an empty database and prefers saved credentials', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'tsheets');
		const account = createCorsair({
			plugins: [tsheets({ key: TOKEN })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		}).tsheets;
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async () => new Response(null, { status: 204 }));
		await account.api.currentUser.get({});
		await account.keys.issue_new_dek();
		await expect(account.keys.get_api_key()).resolves.toBeNull();
		await account.api.currentUser.get({});
		await account.keys.set_api_key('   ');
		await account.api.currentUser.get({});
		await account.keys.set_api_key('mock-stored-credential');
		await account.api.currentUser.get({});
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

it('keeps the project ID when supplemental filters are an empty array', async () => {
	const result = {
		results: { projects: { '1': { id: 12, _status_code: 200 } } },
		supplemental_data: {
			jobcodes: { '13': { id: 13, filtered_customfielditems: [] } },
		},
	};
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json(result));
	await expect(
		client().tsheets.api.projects.create({ data: [{ name: 'Mock project' }] }),
	).resolves.toMatchObject(result);
});

it('sends saved notes and entries by ID when updating a time-off request', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({}));
	const input = {
		data: [
			{ id: 1, time_off_request_notes: [2], time_off_request_entries: [3] },
		],
	};
	await client().tsheets.api.timeOffRequests.update(input);
	expect(JSON.parse(String(fetch.mock.calls[0]?.[1]?.body))).toEqual(input);
});

it.each(['empty', 'unreadable'])(
	'asks callers to check the write outcome when a 200 body is %s',
	async (kind) => {
		const response = new Response(null, { status: 200 });
		if (kind === 'unreadable')
			jest
				.spyOn(response, 'text')
				.mockRejectedValueOnce(new Error('Connection reset'));
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(response);
		await expect(
			client().tsheets.api.projects.create({
				data: [{ name: 'Mock project' }],
			}),
		).rejects.toThrow(/HTTP 200.*Check the outcome before retrying/);
		expect(fetch).toHaveBeenCalledTimes(1);
	},
);

it('uses the configured fallback for an expired access token without a refresh token', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'tsheets');
		const corsair = createCorsair({
			plugins: [tsheets({ authType: 'oauth_2', key: TOKEN })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		await corsair.tsheets.keys.issue_new_dek();
		await corsair.tsheets.keys.set_access_token('mock-expired-token');
		await corsair.tsheets.keys.set_expires_at('1');
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json({}));
		await corsair.tsheets.api.currentUser.get({});
		expect(fetch).toHaveBeenCalledTimes(1);
		expect(
			new Headers(fetch.mock.calls[0]?.[1]?.headers).get('Authorization'),
		).toBe(`Bearer ${TOKEN}`);
	} finally {
		db.cleanup();
	}
});

it('passes string payroll IDs through timesheet filters and time-off supplemental users', async () => {
	const user = { id: 12, payroll_id: 'EMP-42' };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ results: { timesheets: {} } }))
		.mockResolvedValueOnce(
			Response.json({ supplemental_data: { users: { '12': user } } }),
		);
	const api = client().tsheets.api;
	await api.timesheets.list({
		start_date: '2026-04-15',
		payroll_ids: ['EMP-42', 17],
	});
	expect(
		new URL(String(fetch.mock.calls[0]?.[0])).searchParams.get('payroll_ids'),
	).toBe('EMP-42,17');

	await expect(
		api.timesheets.list({
			start_date: '2026-04-15',
			payroll_ids: ['EMP-42,17'],
		}),
	).rejects.toThrow('Invalid QuickBooks Time input');
	expect(fetch).toHaveBeenCalledTimes(1);
	await expect(api.timeOffRequests.list({})).resolves.toMatchObject({
		supplemental_data: { users: { '12': user } },
	});
});
