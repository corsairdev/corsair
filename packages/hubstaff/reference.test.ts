import type { CorsairEndpoint } from 'corsair/core';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { createHubstaffOperation } from './endpoints';
import { HubstaffManifestSchema, hubstaffManifest } from './endpoints/manifest';
import type { HubstaffOperationId } from './endpoints/operation-types';
import type { HubstaffContext } from './index';
import { hubstaff } from './index';
import wire from './wire-fixtures.json';

const HOST = 'https://api.hubstaff.com';
const TOKEN = 'mock-hubstaff-access-token';
const SECRET = 'mock-hubstaff-subscription-secret';
const client = () => createCorsair({ plugins: [hubstaff({ key: TOKEN })] });

describe('published Hubstaff v2 routes', () => {
	it('validates the manifest and has a fixture for every operation', () => {
		expect(
			HubstaffManifestSchema.parse(hubstaffManifest)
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
			const invoke = createHubstaffOperation(
				id as HubstaffOperationId,
			) as CorsairEndpoint<HubstaffContext, unknown, unknown>;
			await expect(
				invoke(
					{ key: JSON.stringify([TOKEN, { '19': SECRET }]) } as HubstaffContext,
					input,
				),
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

describe('Hubstaff v2 contract', () => {
	it('reads the cursor from pagination and sends the documented CSV filter', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json({
					projects: [{ id: 841201, name: 'DevSecOps', status: 'active' }],
					pagination: { next_page_start_id: 841202 },
				}),
			)
			.mockResolvedValueOnce(Response.json({ projects: [], pagination: {} }));
		const api = client().hubstaff.api;
		await expect(
			api.projects.list({
				organization_id: 13,
				project_ids: [841201, 841202],
				page_limit: 1,
			}),
		).resolves.toMatchObject({
			projects: [{ id: 841201 }],
			pagination: { next_page_start_id: 841202 },
		});
		await expect(
			api.projects.list({
				organization_id: 13,
				page_start_id: 841202,
				page_limit: 1,
			}),
		).resolves.toMatchObject({ projects: [] });
		expect(fetch.mock.calls[0]?.[0]).toBe(
			`${HOST}/v2/organizations/13/projects?page_limit=1&project_ids=841201%2C841202`,
		);
		expect(fetch.mock.calls[1]?.[0]).toBe(
			`${HOST}/v2/organizations/13/projects?page_start_id=841202&page_limit=1`,
		);
	});

	it('creates a project with its documented request body', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json(
					{ project: { id: 841201, name: 'DevSecOps' } },
					{ status: 201 },
				),
			);
		await expect(
			client().hubstaff.api.projects.create({
				organization_id: 13,
				name: 'DevSecOps',
			}),
		).resolves.toMatchObject({ project: { id: 841201 } });
		const [address, init] = fetch.mock.calls[0] ?? [];
		expect(address).toBe(`${HOST}/v2/organizations/13/projects`);
		expect(init?.method).toBe('POST');
		expect(JSON.parse(String(init?.body))).toEqual({ name: 'DevSecOps' });
	});

	it('deletes a subscription without a body', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(new Response(null, { status: 204 }));
		await expect(
			client().hubstaff.api.webhooks.delete({ webhook_id: '19' }),
		).resolves.toEqual({ ok: true, status: 204 });
		expect(fetch).toHaveBeenLastCalledWith(
			`${HOST}/v2/webhooks/19`,
			expect.objectContaining({ method: 'DELETE', body: undefined }),
		);
	});

	it.each(['', ' '])(
		'keeps the detailed vendor error when a description is blank (%j)',
		async (description) => {
			jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
				Response.json(
					{
						code: 'invalid_request',
						error_code: 5,
						error: 'Request body is invalid.',
						details: [
							{ field: 'description', message: 'Description is required.' },
						],
					},
					{ status: 400 },
				),
			);
			await expect(
				client().hubstaff.api.projects.create({
					organization_id: 13,
					name: 'DevSecOps',
					description,
				}),
			).rejects.toThrow(
				'Hubstaff HTTP 400: 5 invalid_request: Request body is invalid. | description: Description is required.',
			);
		},
	);

	it('keeps Retry-After metadata outside the configured wait limit', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json(
					{ error: 'Too Many Requests' },
					{ status: 429, headers: { 'Retry-After': '60' } },
				),
			);
		await expect(client().hubstaff.api.users.me({})).rejects.toMatchObject({
			status: 429,
			retryAfter: 60_000,
		});
		expect(fetch).toHaveBeenCalledTimes(1);
	});

	it('rejects unknown write fields before fetch', async () => {
		const fetch = jest.spyOn(globalThis, 'fetch');
		const input = {
			organization_id: 13,
			name: 'DevSecOps',
			descriptin: 'Engineering delivery',
		};
		await expect(client().hubstaff.api.projects.create(input)).rejects.toThrow(
			'Accepted fields:',
		);
		expect(fetch).not.toHaveBeenCalled();
	});

	it('refreshes a named tenant PAT and uses the stored secret to activate its subscription', async () => {
		const db = createTestDatabase();
		try {
			await createIntegrationAndAccount(db.db, 'hubstaff', 'harbor');
			const corsair = createCorsair({
				plugins: [hubstaff()],
				database: db.db,
				kek: '0123456789abcdef0123456789abcdef',
				multiTenancy: true,
			});
			await corsair.keys.hubstaff.issue_new_dek();
			const account = corsair.withTenant('harbor').hubstaff;
			await account.keys.issue_new_dek();
			await account.keys.set_refresh_token('mock-old-hubstaff-refresh-token');
			await account.keys.set_webhook_signature(
				JSON.stringify({ '99d53c57-b906-4ae8-a181-4658b4c0801d': SECRET }),
			);
			const fetch = jest
				.spyOn(globalThis, 'fetch')
				.mockResolvedValueOnce(
					Response.json({
						access_token: TOKEN,
						refresh_token: 'mock-new-hubstaff-refresh-token',
						expires_in: 86_400,
					}),
				)
				.mockResolvedValueOnce(
					Response.json({
						webhook: {
							id: '99d53c57-b906-4ae8-a181-4658b4c0801d',
							status: 'active',
						},
					}),
				);
			await expect(
				account.api.webhooks.activate({
					webhook_id: '99d53c57-b906-4ae8-a181-4658b4c0801d',
				}),
			).resolves.toMatchObject({
				webhook: {
					id: '99d53c57-b906-4ae8-a181-4658b4c0801d',
					status: 'active',
				},
			});
			const [tokenUrl, mint] = fetch.mock.calls[0] ?? [];
			const [activateUrl, activate] = fetch.mock.calls[1] ?? [];
			expect(tokenUrl).toBe('https://account.hubstaff.com/access_tokens');
			expect(Object.fromEntries(mint?.body as URLSearchParams)).toEqual({
				grant_type: 'refresh_token',
				refresh_token: 'mock-old-hubstaff-refresh-token',
			});
			expect(activateUrl).toBe(
				`${HOST}/v2/webhooks/99d53c57-b906-4ae8-a181-4658b4c0801d/activate`,
			);
			expect(new Headers(activate?.headers).get('X-Hook-Secret')).toBe(SECRET);
			await expect(account.keys.get_refresh_token()).resolves.toBe(
				'mock-new-hubstaff-refresh-token',
			);
		} finally {
			db.cleanup();
		}
	});
});

it('accepts a one-time payment and an explicit budget clear', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }))
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	const api = client().hubstaff.api;
	await api.teamPayments.create({
		organization_id: 13,
		type: 'one_time',
		members: [{ user_id: 23, amount: 10 }],
	});
	expect(JSON.parse(String(fetch.mock.calls[0]?.[1]?.body))).toEqual({
		type: 'one_time',
		members: [{ user_id: 23, amount: 10 }],
	});
	await api.projects.update({ project_id: 42, budget: null });
	expect(JSON.parse(String(fetch.mock.calls[1]?.[1]?.body))).toEqual({
		budget: null,
	});
});

it('propagates an interrupted successful read and retains invite-link records', async () => {
	const broken = new ReadableStream({
		start(controller) {
			controller.error(new Error('Mock body read failure'));
		},
	});
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(broken));
	const api = client().hubstaff.api;
	await expect(api.projects.list({ organization_id: 13 })).rejects.toThrow(
		'Mock body read failure',
	);
	fetch.mockResolvedValueOnce(
		Response.json({
			invite_link: {
				id: 42,
				url: 'https://example.com/join/example',
				invite_token: 'mock-sensitive-invite',
			},
		}),
	);
	const result = await api.inviteLinks.create({
		organization_id: 13,
		name: 'Example team invitation',
	});
	expect(result).toMatchObject({
		invite_link: { id: 42, url: 'https://example.com/join/example' },
	});
	expect(JSON.stringify(result)).not.toContain('mock-sensitive-invite');
});

it('uses configured credentials with an empty database and prefers saved credentials', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'hubstaff');
		const account = createCorsair({
			plugins: [hubstaff({ key: TOKEN })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		}).hubstaff;
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async () => new Response(null, { status: 204 }));
		await account.api.users.me({});
		await account.keys.issue_new_dek();
		await expect(account.keys.get_api_key()).resolves.toBeNull();
		await account.api.users.me({});
		await account.keys.set_api_key('   ');
		await account.api.users.me({});
		await account.keys.set_api_key('mock-stored-credential');
		await account.api.users.me({});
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

it('requires a specific member selection or an explicit organization-wide settings update', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	const api = client().hubstaff.api;
	await expect(
		api.appAndUrlTrackingSettings.update({
			organization_id: 13,
			app_and_url_tracking: 'off',
		}),
	).rejects.toThrow('Provide either user_ids or apply_to_all_members');
	await expect(
		api.screenshotSettings.update({
			organization_id: 13,
			screenshot_frequency: 1,
			user_ids: [12],
			apply_to_all_members: true,
		}),
	).rejects.toThrow('Provide either user_ids or apply_to_all_members');
	expect(fetch).not.toHaveBeenCalled();
});
